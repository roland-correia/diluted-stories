// The Good Call API, version 1. Every route checks who is asking and what their
// role allows here; the database's row-level security repeats the check
// (db/migrations/0001_schema.sql).
//
// Staff, schools and class management are in school.ts.
//
// Not yet built (see README): sign-in with Google, Microsoft or Apple, habits,
// push notifications and the real-time progress stream.

import { randomUUID } from 'node:crypto';
import { HttpError, Router, type Request } from './http.ts';
import type { Tokens } from './tokens.ts';
import { type MemoryStore, type User, type Membership } from './store.ts';
import { type AgeBand, type Call, type Content, type Course, ageOf, canSeeScenario, isPrivate, moduleOf, orgAgeOf, visibleCourses } from './content.ts';
import { Gateway, promptsFor } from './coach/gateway.ts';
import type { Provider } from './coach/providers.ts';
import { RateLimiter } from './ratelimit.ts';
import { addSchoolRoutes } from './school.ts';
import { addPublicRoutes } from './public.ts';

/** Fewer answers than this, and a class's per-scenario figures are not shown, so no one can be singled out. */
export const MIN_GROUP = 5;
const DAY = 86_400_000;

const AGE_BANDS: AgeBand[] = ['under13', '13to15', '16to17', 'adult'];
const ORG_BANDS = ['13+', '16+', 'adult'] as const;
const STYLES = ['encouraging', 'coach', 'calm'] as const;
const BREAKS = ['module', '15', '25', 'off'] as const;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export interface AppDeps {
  store: MemoryStore;
  content: Content;
  tokens: Tokens;
  provider: Provider;
  /** Local development only: sign in as any seeded user. Never in production. */
  devLogin?: boolean;
  /** Request limits for sign-in routes. One is made if not given. */
  limiter?: RateLimiter;
  /**
   * Whether the study coach can be used at all. Off for now: no school can switch it
   * on, and its routes refuse. COACH=on turns it on (see README).
   */
  coachAvailable?: boolean;
}

const bad = (code: string, message?: string) => new HttpError(400, code, message);
const forbidden = () => new HttpError(403, 'forbidden');
const notFound = () => new HttpError(404, 'not_found');

const oneOf = <T extends string>(value: unknown, allowed: readonly T[], field: string): T => {
  if (typeof value !== 'string' || !(allowed as readonly string[]).includes(value)) throw bad('invalid_field', field);
  return value as T;
};
const text = (value: unknown, field: string, max: number): string => {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw bad('invalid_field', field);
  return value.trim();
};

export function createApp(deps: AppDeps): Router {
  const { store, content, tokens } = deps;
  const gateway = new Gateway(store, content, deps.provider);
  const router = new Router();
  const limiter = deps.limiter ?? new RateLimiter(() => store.now().getTime());
  const coachAvailable = deps.coachAvailable ?? false;
  const coachOn = (enabled: boolean) => coachAvailable && enabled;
  const requireCoach = () => {
    if (!coachAvailable) throw new HttpError(403, 'coach_unavailable');
  };

  /**
   * Limits how often one address (and, where given, one email or account) may call a
   * route. Schools share one address for a whole building, so the limits allow a
   * whole school joining at once while stopping anyone trying codes or passwords at
   * speed.
   */
  function limit(req: Request, name: string, max: number, windowMinutes: number, key?: string) {
    tries(req, name, max, windowMinutes, key);
  }

  /**
   * Counts a try against a limit, like `limit`, and returns a function that takes it
   * back once the try has worked, so only failed tries use the limit up. Counting before
   * the check, not after, means tries made at the same moment can't all slip under it.
   */
  function tries(req: Request, name: string, max: number, windowMinutes: number, key?: string): () => void {
    const who = key === undefined ? `ip:${req.ip ?? 'unknown'}` : `key:${key}`;
    const counted = `${name}:${who}`;
    if (!limiter.take(counted, max, windowMinutes * 60_000)) throw new HttpError(429, 'too_many_requests');
    return () => limiter.refund(counted);
  }

  // ------------------------------------------------------------ who is asking

  /** A short-lived access token and a refresh token, for a new sign-in. */
  const session = (userId: string) => ({ token: tokens.sign(userId, 'user'), refreshToken: store.issueRefreshToken(userId) });

  function userOf(req: Request): User {
    const claims = tokens.verify(req.token);
    if (claims.kind !== 'user') throw forbidden();
    const user = store.users.get(claims.sub);
    if (!user) throw new HttpError(401, 'unauthenticated');
    return user;
  }

  /** A person's school, if they have one. In this version a person belongs to at most one. */
  const orgMembership = (user: User): Membership | undefined => store.membershipsOf(user.id)[0];

  function catalogueFor(user: User): Course[] {
    return visibleCourses(content, {
      hiddenCourses: settingsFor(user)?.hiddenCourses ?? [],
      ...agesFor(user),
      withdrawnFromSexEducation: user.withdrawnFromSexEducation,
    });
  }

  const settingsFor = (user: User) => {
    const membership = orgMembership(user);
    return membership ? store.settingsOf(membership.orgId) : undefined;
  };
  /** Someone sees what suits both their own age and their school's setting. */
  const agesFor = (user: User) => {
    const settings = settingsFor(user);
    return { orgAge: settings ? orgAgeOf(settings.ageBand) : 18, userAge: ageOf(user.ageBand) };
  };

  /** A module as this person sees it, or nothing if they can't. */
  const moduleFor = (user: User, courseId: string, moduleId: string) => catalogueFor(user).find((c) => c.id === courseId)?.modules.find((m) => m.id === moduleId);

  /**
   * Whether a module is open to a pupil. A class that has releases for a group sees only
   * its released modules; a group with none set is open, so nothing is held back unless a
   * teacher chooses to.
   */
  function isReleased(user: User, courseId: string, moduleId: string): boolean {
    const classIds = store.classesOf(user.id).map((c) => c.id);
    if (classIds.length === 0) return true;
    // A release for a module that has since moved or gone holds nothing back.
    const forCourse = store.releases.filter((r) => classIds.includes(r.classId) && r.courseId === courseId && moduleOf(content, courseId, r.moduleId));
    if (forCourse.length === 0) return true;
    const now = store.now().toISOString();
    return forCourse.some((r) => r.moduleId === moduleId && r.releaseAt <= now);
  }

  function requireRole(user: User, orgId: string, roles: string[]): Membership {
    const membership = store.membership(user.id, orgId);
    if (!membership || !roles.includes(membership.role)) throw forbidden();
    return membership;
  }

  function classFor(user: User, classId: string) {
    const cls = store.classes.get(classId);
    if (!cls) throw notFound();
    const membership = store.membership(user.id, cls.orgId);
    const allowed = cls.teacherId === user.id || membership?.role === 'admin';
    if (!allowed) throw forbidden();
    return cls;
  }

  // ------------------------------------------------------------ trial: no account, no personal data

  // Kept for app versions that ask for a trial token. Nothing is stored: the token is
  // all there is. The app now reads the public content below with no token at all.
  router.add('POST', '/v1/trial/sessions', (req) => {
    limit(req, 'trial', 600, 10);
    const id = randomUUID();
    return { status: 201, body: { trialId: id, token: tokens.sign(id, 'trial', 24 * 60 * 60) } };
  });

  // ------------------------------------------------------------ sign-in

  router.add('POST', '/v1/auth/class-code', (req) => {
    // A whole school can join from its one address. What is limited is wrong codes from
    // one address, and joins to one class, so a code that gets out can't flood a class.
    limit(req, 'class-code', 5000, 10);
    const worked = tries(req, 'class-code-wrong', 30, 10);
    const code = text(req.body?.code, 'code', 12);
    const cls = store.classByCode(code);
    if (!cls) {
      // A code the teacher has replaced: say so, so the pupil knows to ask for the new one.
      // It isn't counted as a wrong guess: a whole class trying the old code from the
      // school's one address must not lock out the pupils who have the new one. It lets
      // no one in, so it is no help to anyone guessing.
      if (store.classByRetiredCode(code)) {
        worked();
        throw new HttpError(410, 'class_code_changed');
      }
      throw new HttpError(404, 'unknown_class_code');
    }
    worked();
    limit(req, 'class-join', 300, 10, `class:${cls.id}`);
    const displayName = text(req.body?.displayName, 'displayName', 30);
    const ageBand = oneOf(req.body?.ageBand, AGE_BANDS, 'ageBand');
    if (ageBand === 'adult') throw bad('invalid_field', 'ageBand');
    const user = store.createUser({ displayName, ageBand, authProvider: 'class-code' });
    store.addMember(user.id, cls.orgId, 'student');
    store.joinClass(cls.id, user.id);
    return { status: 201, body: { ...session(user.id), userId: user.id } };
  });

  // A pupil back on a new phone, or after signing out, with a code from their teacher
  // (POST /v1/classes/:id/students/:userId/return-code). It opens the same account, so
  // their answers are there. Any other device still signed in as them is signed out.
  router.add('POST', '/v1/auth/return', (req) => {
    limit(req, 'return', 5000, 10);
    const worked = tries(req, 'return-wrong', 30, 10);
    const userId = store.takeReturnCode(text(req.body?.code, 'code', 20));
    const user = userId ? store.users.get(userId) : undefined;
    if (!user) throw new HttpError(404, 'unknown_return_code');
    worked();
    store.revokeAllRefreshTokens(user.id);
    for (const m of store.membershipsOf(user.id)) store.log(user.id, m.orgId, 'pupil-returned', user.id);
    return { body: { ...session(user.id), userId: user.id, displayName: user.displayName, ageBand: user.ageBand } };
  });

  // A new access token for a refresh token. The refresh token is replaced each time,
  // so a copied one stops working as soon as either copy is used.
  router.add('POST', '/v1/auth/refresh', (req) => {
    const given = req.body?.refreshToken;
    if (typeof given !== 'string' || !given) throw bad('invalid_field', 'refreshToken');
    const rotated = store.rotateRefreshToken(given);
    if (!rotated) throw new HttpError(401, 'invalid_refresh_token');
    return { body: { token: tokens.sign(rotated.userId, 'user'), refreshToken: rotated.token } };
  });

  router.add('POST', '/v1/auth/sign-out', (req) => {
    if (typeof req.body?.refreshToken === 'string') store.revokeRefreshToken(req.body.refreshToken);
    return { status: 204 };
  });

  router.add('POST', '/v1/auth/dev-login', (req) => {
    if (!deps.devLogin || process.env.NODE_ENV === 'production') throw notFound();
    const user = store.users.get(String(req.body?.userId));
    if (!user) throw notFound();
    return { body: session(user.id) };
  });

  // ------------------------------------------------------------ me

  router.add('GET', '/v1/me', (req) => {
    const user = userOf(req);
    const membership = orgMembership(user);
    const org = membership ? store.orgs.get(membership.orgId) : undefined;
    const settings = org ? store.settingsOf(org.id) : undefined;
    return {
      body: {
        user,
        email: store.credentials.get(user.id)?.email ?? null,
        memberships: store.membershipsOf(user.id),
        classes: store.classesOf(user.id).map((c) => ({ id: c.id, name: c.name })),
        org:
          org && settings
            ? {
                id: org.id,
                name: org.name,
                type: org.type,
                coachAvailable,
                coachEnabled: coachOn(settings.coachEnabled),
                // The safeguarding lead still has to confirm the role.
                dslToConfirm: settings.dsl?.userId === user.id && !settings.dsl.confirmedAt,
              }
            : null,
      },
    };
  });

  router.add('PATCH', '/v1/me/settings', (req) => {
    const user = userOf(req);
    const body = req.body ?? {};
    if (body.coachStyle !== undefined) user.coachStyle = oneOf(body.coachStyle, STYLES, 'coachStyle');
    if (body.breaks !== undefined) user.breaks = oneOf(body.breaks, BREAKS, 'breaks');
    if (body.reminders !== undefined) {
      if (typeof body.reminders !== 'boolean') throw bad('invalid_field', 'reminders');
      user.reminders = body.reminders;
    }
    return { body: { user } };
  });

  router.add('GET', '/v1/me/export', (req) => {
    const user = userOf(req);
    const sessions = [...store.coachSessions.values()].filter((s) => s.userId === user.id).map((s) => s.token);
    return {
      body: {
        user,
        memberships: store.membershipsOf(user.id),
        attempts: store.attemptsOf(user.id),
        coachMessages: [...store.coachMessages.values()].filter((m) => sessions.includes(m.sessionToken)),
      },
    };
  });

  router.add('DELETE', '/v1/me', (req) => {
    const user = userOf(req);
    // A school always keeps an admin: another must be made one first.
    for (const m of store.membershipsOf(user.id)) {
      const otherAdmins = store.memberships.filter((o) => o.orgId === m.orgId && o.role === 'admin' && o.userId !== user.id);
      if (m.role === 'admin' && otherAdmins.length === 0) throw new HttpError(409, 'last_admin');
    }
    store.deleteUser(user.id);
    return { status: 204 };
  });

  // The free trial's content, which anyone may read (public.ts).
  addPublicRoutes(router, content);

  // ------------------------------------------------------------ content

  router.add('GET', '/v1/catalogue', (req) => {
    const claims = tokens.verify(req.token);
    if (claims.kind === 'trial') {
      // The trial opens each group's first module and its key words; the rest shows
      // what it contains, locked. The age is chosen on the device and never stored.
      const age = ageOf(req.query.get('ageBand') ? oneOf(req.query.get('ageBand'), AGE_BANDS, 'ageBand') : '13to15');
      const courses = visibleCourses(content, { hiddenCourses: [], orgAge: 18, userAge: age, withdrawnFromSexEducation: false });
      return {
        body: {
          version: content.version,
          courses: courses.map((c) => ({
            id: c.id,
            name: c.name,
            modules: c.modules.map((m, i) => ({ id: m.id, name: m.name, blurb: m.blurb, open: i === 0, words: i === 0 ? m.words : undefined })),
          })),
        },
      };
    }
    const user = userOf(req);
    const { orgAge, userAge } = agesFor(user);
    return {
      body: {
        version: content.version,
        // The age everything else in the app is shown for: articles, games and spaces.
        age: Math.min(orgAge, userAge),
        courses: catalogueFor(user).map((c) => ({
          id: c.id,
          name: c.name,
          modules: c.modules.map((m) => ({ id: m.id, name: m.name, blurb: m.blurb, sexEducation: m.sexEducation, ids: m.scenarios, open: isReleased(user, c.id, m.id), words: m.words })),
        })),
      },
    };
  });

  router.add('GET', '/v1/episodes/:course/:module', (req) => {
    const { course, module } = req.params;
    const claims = tokens.verify(req.token);
    let found = undefined as ReturnType<typeof moduleOf>;
    if (claims.kind === 'trial') {
      const age = ageOf(req.query.get('ageBand') ? oneOf(req.query.get('ageBand'), AGE_BANDS, 'ageBand') : '13to15');
      const visible = visibleCourses(content, { hiddenCourses: [], orgAge: 18, userAge: age, withdrawnFromSexEducation: false });
      const c = visible.find((x) => x.id === course);
      if (!c || c.modules[0]?.id !== module) throw new HttpError(403, 'locked');
      found = c.modules[0];
    } else {
      const user = userOf(req);
      found = moduleFor(user, course, module);
      if (!found) throw notFound();
      if (!isReleased(user, course, module)) throw new HttpError(403, 'not_released');
    }
    return { body: { module: found, scenarios: found!.scenarios.map((id) => content.scenarios[id]) } };
  });

  // ------------------------------------------------------------ learning

  router.add('POST', '/v1/attempts', (req) => {
    const user = userOf(req);
    const body = req.body ?? {};
    if (typeof body.id !== 'string' || !UUID.test(body.id)) throw bad('invalid_field', 'id');
    const scenario = content.scenarios[String(body.scenarioId)];
    if (!scenario || !canSeeScenario(catalogueFor(user), scenario.id)) throw notFound();
    if (!isReleased(user, scenario.course, scenario.module)) throw new HttpError(403, 'not_released');
    const option = scenario.options.find((o) => o.index === body.optionIndex);
    if (!option) throw bad('invalid_field', 'optionIndex');
    const ms = body.msToAnswer === undefined ? null : Number(body.msToAnswer);
    if (ms !== null && !(Number.isInteger(ms) && ms >= 0)) throw bad('invalid_field', 'msToAnswer');

    let result;
    try {
      // The verdict comes from the content, never from the device.
      result = store.recordAttempt({ id: body.id, userId: user.id, scenarioId: scenario.id, optionIndex: option.index, call: option.call, msToAnswer: ms, contentVersion: content.version });
    } catch {
      throw new HttpError(409, 'attempt_id_taken');
    }
    const counted = store.firstAnswers(user.id).get(scenario.id)!;
    return {
      status: result.duplicate ? 200 : 201,
      body: { attempt: { id: result.attempt.id, scenarioId: scenario.id, isFirst: result.attempt.isFirst }, counted: { optionIndex: counted.optionIndex, call: counted.call } },
    };
  });

  router.add('GET', '/v1/me/progress', (req) => {
    const user = userOf(req);
    const answers = store.firstAnswers(user.id);
    const done = catalogueFor(user).flatMap((c) =>
      c.modules.filter((m) => m.scenarios.every((id) => answers.has(id))).map((m) => `${c.id}/${m.id}`),
    );
    return {
      body: {
        answers: Object.fromEntries([...answers].map(([id, a]) => [id, { optionIndex: a.optionIndex, call: a.call }])),
        episodesDone: done,
      },
    };
  });

  // ------------------------------------------------------------ classes

  router.add('POST', '/v1/classes', (req) => {
    const user = userOf(req);
    const orgId = String(req.body?.orgId);
    requireRole(user, orgId, ['teacher', 'admin']);
    const cls = store.createClass(orgId, user.id, text(req.body?.name, 'name', 60));
    store.log(user.id, orgId, 'class-created', cls.id);
    return { status: 201, body: { class: cls } };
  });

  router.add('POST', '/v1/classes/:id/codes', (req) => {
    const user = userOf(req);
    const cls = classFor(user, req.params.id);
    const code = store.changeClassCode(cls.id);
    store.log(user.id, cls.orgId, 'class-code-changed', cls.id);
    return { body: { code } };
  });

  router.add('POST', '/v1/classes/:id/releases', (req) => {
    const user = userOf(req);
    const cls = classFor(user, req.params.id);
    const courseId = String(req.body?.courseId);
    const moduleId = String(req.body?.moduleId);
    if (!moduleOf(content, courseId, moduleId)) throw bad('invalid_field', 'moduleId');
    const releaseAt = new Date(String(req.body?.releaseAt));
    if (Number.isNaN(releaseAt.getTime())) throw bad('invalid_field', 'releaseAt');
    store.setRelease({ classId: cls.id, courseId, moduleId, releaseAt: releaseAt.toISOString() });
    store.log(user.id, cls.orgId, 'episode-released', `${cls.id}:${courseId}/${moduleId}`);
    return { status: 201, body: { ok: true } };
  });

  /**
   * A class's results: completion by module, and per scenario the good-call rate and
   * the most-chosen weaker answer, only once enough pupils have answered. No ranking.
   * Individual answers only where the school has turned on per-student detail.
   * Where questions have come back in a recap, how the class did then beside the first time.
   */
  function classResults(classId: string) {
    const cls = store.classes.get(classId)!;
    const settings = store.settingsOf(cls.orgId);
    const students = store.studentsOf(classId).map((id) => store.users.get(id)!).filter(Boolean);
    const answers = new Map(students.map((s) => [s.id, store.firstAnswers(s.id)]));
    // Each pupil finishes a module by answering the questions written for their age.
    const theirs = new Map(students.map((s) => [s.id, catalogueFor(s)]));
    const finished = (pupil: string, courseId: string, moduleId: string) => {
      const module = theirs.get(pupil)!.find((c) => c.id === courseId)?.modules.find((m) => m.id === moduleId);
      return Boolean(module) && module!.scenarios.every((id) => answers.get(pupil)!.has(id));
    };
    // What is private stays private: never by name, and not at all until enough pupils have
    // answered that nobody can be picked out.
    const answeredBy = (id: string) => students.filter((st) => answers.get(st.id)!.has(id)).length;
    const scenarioIds = [...new Set([...answers.values()].flatMap((a) => [...a.keys()]))].filter((id) => !isPrivate(content, id) || answeredBy(id) >= MIN_GROUP);

    const scenarios = scenarioIds.map((id) => {
      const s = content.scenarios[id];
      const chosen = students.map((st) => answers.get(st.id)!.get(id)).filter((a) => a !== undefined);
      const enough = chosen.length >= MIN_GROUP;
      const weaker = new Map<number, number>();
      for (const a of chosen) if (a.call !== 'best') weaker.set(a.optionIndex, (weaker.get(a.optionIndex) ?? 0) + 1);
      const topWeaker = [...weaker].sort((x, y) => y[1] - x[1])[0];
      return {
        scenarioId: id,
        title: s?.title,
        answered: chosen.length,
        goodCallRate: enough ? chosen.filter((a) => a.call === 'best').length / chosen.length : null,
        mostChosenWeaker: enough && topWeaker ? s?.options.find((o) => o.index === topWeaker[0])?.text ?? null : null,
      };
    });

    const episodes = content.courses.flatMap((c) =>
      c.modules
        .filter((m) => m.scenarios.some((id) => scenarioIds.includes(id)))
        .map((m) => ({ course: c.id, courseName: c.name, module: m.id, name: m.name, completed: students.filter((st) => finished(st.id, c.id, m.id)).length })),
    );

    // A later answer counts as coming back once two days have passed; the latest one is used. What
    // is private is left out, and there is nothing to see until enough pupils have had a recap.
    const pairs = students.map((st) => {
      const latest = new Map<string, Call>();
      for (const a of store.attemptsOf(st.id)) {
        const first = answers.get(st.id)!.get(a.scenarioId);
        if (first && !a.isFirst && Date.parse(a.createdAt) - Date.parse(first.createdAt) >= 2 * DAY && !isPrivate(content, a.scenarioId)) latest.set(a.scenarioId, a.call);
      }
      return [...latest].map(([id, call]) => ({ first: answers.get(st.id)!.get(id)!.call, now: call }));
    });
    const back = pairs.flat();
    const good = (which: 'first' | 'now') => back.filter((pair) => pair[which] === 'best').length / back.length;
    const cameBack = pairs.filter((p) => p.length > 0).length >= MIN_GROUP ? { first: good('first'), now: good('now') } : null;

    return {
      class: { id: cls.id, name: cls.name },
      students: students.length,
      cameBack,
      notStarted: students.filter((st) => answers.get(st.id)!.size === 0).map((st) => st.displayName),
      episodes,
      scenarios,
      perStudent: settings.perStudentDetail
        ? students.map((st) => ({ name: st.displayName, answers: Object.fromEntries([...answers.get(st.id)!].filter(([id]) => !isPrivate(content, id)).map(([id, a]) => [id, a.call])) }))
        : undefined,
    };
  }

  router.add('GET', '/v1/classes/:id/results', (req) => {
    const user = userOf(req);
    classFor(user, req.params.id);
    return { body: classResults(req.params.id) };
  });

  // ------------------------------------------------------------ organisation admin

  router.add('PATCH', '/v1/orgs/:id/course-visibility', (req) => {
    const user = userOf(req);
    requireRole(user, req.params.id, ['admin']);
    const { course, shown } = req.body ?? {};
    if (!content.courses.some((c) => c.id === course)) throw bad('invalid_field', 'course');
    if (typeof shown !== 'boolean') throw bad('invalid_field', 'shown');
    // One group at a time, never the whole list: two admins switching different groups at the
    // same moment must not undo each other.
    const settings = store.settingsOf(req.params.id);
    const others = settings.hiddenCourses.filter((id) => id !== course);
    settings.hiddenCourses = shown ? others : [...others, course];
    store.log(user.id, req.params.id, 'course-visibility', `${course} ${shown ? 'shown' : 'hidden'}`);
    return { body: { hidden: settings.hiddenCourses } };
  });

  router.add('PATCH', '/v1/orgs/:id/settings', (req) => {
    const user = userOf(req);
    requireRole(user, req.params.id, ['admin']);
    // Changes go on a copy, saved only if every field is valid.
    const saved = store.settingsOf(req.params.id);
    const settings = structuredClone(saved);
    const body = req.body ?? {};
    // The safeguarding lead is chosen from the staff (PATCH /v1/orgs/:id/staff/:userId)
    // and confirms it themselves (POST /v1/orgs/:id/dsl/confirm), not here.
    if (body.ageBand !== undefined) settings.ageBand = oneOf(body.ageBand, ORG_BANDS, 'ageBand');
    if (body.perStudentDetail !== undefined) {
      if (typeof body.perStudentDetail !== 'boolean') throw bad('invalid_field', 'perStudentDetail');
      settings.perStudentDetail = body.perStudentDetail;
    }
    if (body.sessionLimitMinutes !== undefined) {
      const minutes = Number(body.sessionLimitMinutes);
      if (!Number.isInteger(minutes) || minutes < 5 || minutes > 60) throw bad('invalid_field', 'sessionLimitMinutes');
      settings.sessionLimitMinutes = minutes;
    }
    if (body.coachEnabled !== undefined) {
      if (typeof body.coachEnabled !== 'boolean') throw bad('invalid_field', 'coachEnabled');
      if (body.coachEnabled) requireCoach();
      if (body.coachEnabled && !settings.dsl?.confirmedAt) throw new HttpError(409, 'dsl_not_confirmed');
      settings.coachEnabled = body.coachEnabled;
    }
    Object.assign(saved, settings);
    store.log(user.id, req.params.id, 'settings-changed', Object.keys(body).join(','));
    return { body: { settings: saved } };
  });

  /**
   * The school's activity, newest first, each entry with who did it as the school knows
   * them now. Someone who has since left, or a pupil (whose coach session paused),
   * isn't named. With ?all=true, every entry ever kept, for downloading; otherwise
   * the latest 100 and a summary of the last 7 days.
   */
  router.add('GET', '/v1/orgs/:id/audit-log', (req) => {
    const user = userOf(req);
    const orgId = req.params.id;
    requireRole(user, orgId, ['admin']);
    const actor = (id: string) => {
      const member = store.membership(id, orgId);
      if (!member) return null;
      if (member.role === 'student') return 'A pupil';
      return store.users.get(id)?.displayName ?? null;
    };
    const named = (e: ReturnType<typeof store.auditOf>[number]) => ({ actor: actor(e.actorId), actorId: e.actorId, action: e.action, target: e.target, at: e.at });
    const all = store.auditOf(orgId);
    if (req.query.get('all') === 'true') {
      const entries = [...all].reverse().map(named);
      store.log(user.id, orgId, 'activity-downloaded', String(entries.length));
      return { body: { entries } };
    }
    const since = new Date(store.now().getTime() - 7 * 24 * 60 * 60_000).toISOString();
    const week = all.filter((e) => e.at >= since);
    const count = (key: (e: (typeof week)[number]) => string) => {
      const counts = new Map<string, number>();
      for (const e of week) counts.set(key(e), (counts.get(key(e)) ?? 0) + 1);
      return [...counts].sort((a, b) => b[1] - a[1]);
    };
    return {
      body: {
        total: all.length,
        summary: {
          since,
          changes: week.length,
          actions: count((e) => e.action).map(([action, n]) => ({ action, count: n })),
          people: count((e) => e.actorId).map(([id, n]) => ({ actor: actor(id), count: n })),
        },
        entries: all.slice(-100).reverse().map(named),
      },
    };
  });

  router.add('GET', '/v1/orgs/:id/flags', (req) => {
    const user = userOf(req);
    if (!store.membership(user.id, req.params.id)?.isDsl) throw forbidden();
    const flags = [...store.flags.values()].filter((f) => f.orgId === req.params.id).map((f) => {
      const message = store.coachMessages.get(f.messageId);
      const session = message ? store.coachSessions.get(message.sessionToken) : undefined;
      const pupil = session ? store.users.get(session.userId) : undefined;
      return {
        id: f.id,
        category: f.category,
        status: f.status,
        createdAt: f.createdAt,
        pupil: pupil ? { name: pupil.displayName, classes: store.classesOf(pupil.id).map((c) => c.name) } : null,
        message: message?.redactedText ?? null,
      };
    });
    return { body: { flags } };
  });

  router.add('PATCH', '/v1/flags/:id', (req) => {
    const user = userOf(req);
    const flag = store.flags.get(req.params.id);
    if (!flag) throw notFound();
    if (!store.membership(user.id, flag.orgId)?.isDsl) throw forbidden();
    if (req.body?.status !== 'acknowledged') throw bad('invalid_field', 'status');
    flag.status = 'acknowledged';
    store.log(user.id, flag.orgId, 'flag-acknowledged', flag.id);
    return { body: { flag } };
  });

  // ------------------------------------------------------------ dashboards

  router.add('GET', '/v1/dashboards/student', (req) => {
    const user = userOf(req);
    const answers = store.firstAnswers(user.id);
    const courses = catalogueFor(user);
    const modulesDone = courses.flatMap((c) => c.modules.filter((m) => m.scenarios.every((id) => answers.has(id))));
    const calls = [...answers.values()];
    return {
      body: {
        episodesDone: modulesDone.length,
        keyWordsLearned: modulesDone.reduce((n, m) => n + m.words.length, 0),
        // Private to the pupil: never shown to anyone else, never ranked.
        goodCallRate: calls.length ? calls.filter((a) => a.call === 'best').length / calls.length : null,
        answered: calls.length,
      },
    };
  });

  router.add('GET', '/v1/dashboards/teacher', (req) => {
    const user = userOf(req);
    const classId = req.query.get('class');
    if (!classId) throw bad('invalid_field', 'class');
    classFor(user, classId);
    return { body: classResults(classId) };
  });

  router.add('GET', '/v1/dashboards/org', (req) => {
    const user = userOf(req);
    const orgId = req.query.get('org') ?? '';
    requireRole(user, orgId, ['admin']);
    const settings = store.settingsOf(orgId);
    const classes = [...store.classes.values()].filter((c) => c.orgId === orgId);
    const students = new Set(classes.flatMap((c) => store.studentsOf(c.id)));
    const active = classes.filter((c) => store.studentsOf(c.id).some((id) => store.firstAnswers(id).size > 0));
    return {
      body: {
        classes: classes.length,
        activeClasses: active.length,
        students: students.size,
        // Only groups that still exist, so the switches can send the list back as it is.
        hiddenCourses: settings.hiddenCourses.filter((id) => content.courses.some((c) => c.id === id)),
        ageBand: settings.ageBand,
        dsl: settings.dsl ? { name: settings.dsl.name, confirmed: Boolean(settings.dsl.confirmedAt) } : null,
        coachAvailable,
        coachEnabled: coachOn(settings.coachEnabled),
        perStudentDetail: settings.perStudentDetail,
        sessionLimitMinutes: settings.sessionLimitMinutes,
        org: store.orgs.get(orgId),
        // Every group of modules, for the switches that hide them, with the age it starts at.
        courses: content.courses.map((c) => ({ id: c.id, name: c.name, full: c.full, space: c.spaceName, minAge: c.minAge })),
        staff: store.memberships.filter((m) => m.orgId === orgId && m.role !== 'student').map((m) => ({ id: m.userId, name: store.users.get(m.userId)?.displayName, role: m.role, isDsl: m.isDsl })),
      },
    };
  });

  // ------------------------------------------------------------ coach

  router.add('POST', '/v1/coach/sessions', (req) => {
    requireCoach();
    const user = userOf(req);
    const membership = orgMembership(user);
    if (membership && !store.settingsOf(membership.orgId).coachEnabled) throw new HttpError(403, 'coach_off');
    const courseId = req.body?.courseId === undefined ? undefined : String(req.body.courseId);
    const moduleId = req.body?.moduleId === undefined ? undefined : String(req.body.moduleId);
    if (courseId && moduleId && !moduleFor(user, courseId, moduleId)) throw notFound();
    const token = randomUUID();
    const session = { token, userId: user.id, style: user.coachStyle, courseId, moduleId, strikes: 0, paused: false, createdAt: store.stamp() };
    store.coachSessions.set(token, session);
    return { status: 201, body: { sessionToken: token, prompts: promptsFor(session) } };
  });

  router.add('POST', '/v1/coach/sessions/:token/messages', async (req) => {
    requireCoach();
    const user = userOf(req);
    const session = store.coachSessions.get(req.params.token);
    if (!session || session.userId !== user.id) throw notFound();
    const membership = orgMembership(user);
    const settings = membership ? store.settingsOf(membership.orgId) : undefined;
    if (settings && !settings.coachEnabled) throw new HttpError(403, 'coach_off');

    // The session limit, with a break prompt.
    const minutes = (store.now().getTime() - new Date(session.createdAt).getTime()) / 60_000;
    if (settings && minutes >= settings.sessionLimitMinutes) {
      return { body: { status: 'paused', reply: 'Time for a break. Stand up, stretch, and come back later.', label: 'AI' } };
    }

    let question: string;
    if (req.body?.promptId !== undefined) {
      question = promptsFor(session)[String(req.body.promptId)] ?? '';
      if (!question) throw bad('invalid_field', 'promptId');
    } else {
      // Under-13s choose from the fixed questions only, so none of their own words are sent.
      if (user.ageBand === 'under13') throw new HttpError(403, 'tap_to_ask_only');
      question = text(req.body?.text, 'text', 500);
    }

    const rosterNames = store.classesOf(user.id).flatMap((c) => store.studentsOf(c.id).map((id) => store.users.get(id)?.displayName ?? ''));
    const names = [user.displayName, ...rosterNames].flatMap((n) => n.split(/\s+/)).filter((n) => n.replace(/\W/g, '').length > 1);
    const places = membership ? [store.orgs.get(membership.orgId)?.name ?? ''] : [];

    // Each answer from the model costs money: a pupil gets 20 in ten minutes. The safety
    // check still runs on every message, inside the gateway.
    const modelAllowed = limiter.take(`coach:key:${user.id}`, 20, 10 * 60_000);
    const module = session.courseId && session.moduleId ? moduleFor(user, session.courseId, session.moduleId) : undefined;
    const result = await gateway.handle({ session, user, module, orgId: membership?.orgId, question, names, places, modelAllowed });
    return { body: result };
  });

  router.add('POST', '/v1/coach/messages/:id/report', (req) => {
    const user = userOf(req);
    const message = store.coachMessages.get(req.params.id);
    const session = message ? store.coachSessions.get(message.sessionToken) : undefined;
    if (!message || session?.userId !== user.id) throw notFound();
    store.coachReports.push({ messageId: message.id, reason: typeof req.body?.reason === 'string' ? req.body.reason.slice(0, 300) : '', createdAt: store.stamp() });
    return { status: 201, body: { ok: true } };
  });

  addSchoolRoutes(router, { store, content, userOf, requireRole, classFor, session, limit, tries });

  return router;
}
