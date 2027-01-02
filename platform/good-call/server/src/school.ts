// Routes for staff and schools: registering a school, staff sign-in with email and
// password, invitations, password resets, managing staff and the safeguarding lead,
// managing classes and their pupils, and exporting or deleting a whole school.
//
// Pupils never use these: they join with a class code (app.ts).

import { HttpError, type Request, type Router } from './http.ts';
import type { Class, Membership, MemoryStore, User } from './store.ts';
import { type Content, type OrgAgeBand, isPrivate, moduleOf, orgAgeOf, visibleCourses } from './content.ts';
import { hashPassword, passwordProblem, verifyNothing, verifyPassword } from './passwords.ts';

export interface SchoolContext {
  store: MemoryStore;
  content: Content;
  userOf(req: Request): User;
  requireRole(user: User, orgId: string, roles: string[]): Membership;
  classFor(user: User, classId: string): Class;
  session(userId: string): { token: string; refreshToken: string };
  /** Counts a request against a limit; throws 429 once it is reached. */
  limit(req: Request, name: string, max: number, windowMinutes: number, key?: string): void;
  /** Counts a try against a limit and returns a function that takes it back if the try works. */
  tries(req: Request, name: string, max: number, windowMinutes: number, key?: string): () => void;
}

const ORG_TYPES = ['school', 'college', 'ngo'] as const;
const ORG_BANDS = ['13+', '16+', 'adult'] as const;
const STAFF_ROLES = ['teacher', 'admin'] as const;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const bad = (code: string, message?: string) => new HttpError(400, code, message);
const forbidden = () => new HttpError(403, 'forbidden');
const notFound = () => new HttpError(404, 'not_found');

const text = (value: unknown, field: string, max: number): string => {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw bad('invalid_field', field);
  return value.trim();
};
const oneOf = <T extends string>(value: unknown, allowed: readonly T[], field: string): T => {
  if (typeof value !== 'string' || !(allowed as readonly string[]).includes(value)) throw bad('invalid_field', field);
  return value as T;
};
const email = (value: unknown): string => {
  const e = text(value, 'email', 120).toLowerCase();
  if (!EMAIL.test(e)) throw bad('invalid_field', 'email');
  return e;
};
const newPassword = (value: unknown): string => {
  const problem = passwordProblem(value);
  if (problem) throw bad(problem, 'Use at least 10 characters.');
  return value as string;
};

export function addSchoolRoutes(router: Router, ctx: SchoolContext) {
  const { store, content, userOf, requireRole, classFor, session, limit, tries } = ctx;

  const admins = (orgId: string) => store.memberships.filter((m) => m.orgId === orgId && m.role === 'admin');
  const staffOf = (orgId: string) => store.memberships.filter((m) => m.orgId === orgId && m.role !== 'student');

  /** A member of staff of this school, other than pupils. */
  function staffMember(orgId: string, userId: string): Membership {
    const m = store.membership(userId, orgId);
    if (!m || m.role === 'student') throw notFound();
    return m;
  }

  /** A pupil in this class. */
  function pupilIn(cls: Class, userId: string): User {
    const inClass = store.studentsOf(cls.id).includes(userId);
    const user = store.users.get(userId);
    if (!inClass || !user || store.membership(userId, cls.orgId)?.role !== 'student') throw notFound();
    return user;
  }

  function staffView(m: Membership) {
    const user = store.users.get(m.userId);
    return { id: m.userId, name: user?.displayName ?? '', email: store.credentials.get(m.userId)?.email ?? null, role: m.role, isDsl: m.isDsl };
  }

  // ------------------------------------------------------------ registering a school

  router.add('POST', '/v1/schools', async (req) => {
    limit(req, 'register', 10, 60);
    const body = req.body ?? {};
    const schoolName = text(body.schoolName, 'schoolName', 100);
    const type = oneOf(body.type ?? 'school', ORG_TYPES, 'type');
    const ageBand = oneOf(body.ageBand ?? '13+', ORG_BANDS, 'ageBand') as OrgAgeBand;
    const name = text(body.name, 'name', 60);
    const address = email(body.email);
    const password = newPassword(body.password);
    if (store.credentialByEmail(address)) throw new HttpError(409, 'email_taken');

    const passwordHash = await hashPassword(password);
    // Checked again after the wait: two sign-ups with one email can't both succeed.
    if (store.credentialByEmail(address)) throw new HttpError(409, 'email_taken');
    const org = store.createOrg(schoolName, type, ageBand);
    const user = store.createUser({ displayName: name, ageBand: 'adult', authProvider: 'email' });
    store.setCredential(user.id, address, passwordHash);
    store.addMember(user.id, org.id, 'admin');
    store.log(user.id, org.id, 'school-registered', org.id);
    return { status: 201, body: { ...session(user.id), userId: user.id, orgId: org.id } };
  });

  // ------------------------------------------------------------ staff sign-in

  router.add('POST', '/v1/auth/email', async (req) => {
    const body = req.body ?? {};
    const address = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    // A staffroom signs in from one address, many at the same moment, so the limit per
    // address is loose. Guessing one person's password is held to 10 tries.
    limit(req, 'login', 600, 10);
    const fromHere = tries(req, 'login-wrong', 100, 10);
    const forEmail = tries(req, 'login-email-wrong', 10, 15, address);
    const credential = address ? store.credentialByEmail(address) : undefined;
    const ok = credential ? await verifyPassword(password, credential.passwordHash) : await verifyNothing(password);
    if (!ok || !credential || !store.users.has(credential.userId)) throw new HttpError(401, 'invalid_credentials');
    fromHere();
    forEmail();
    return { body: { ...session(credential.userId), userId: credential.userId } };
  });

  router.add('POST', '/v1/auth/invite', async (req) => {
    limit(req, 'invite', 300, 10);
    const worked = tries(req, 'invite-wrong', 30, 10);
    const body = req.body ?? {};
    const code = text(body.code, 'code', 20);
    const name = text(body.name, 'name', 60);
    const address = email(body.email);
    const password = newPassword(body.password);
    if (!store.openInvite(code)) throw new HttpError(404, 'unknown_invite');
    if (store.credentialByEmail(address)) throw new HttpError(409, 'email_taken');

    const passwordHash = await hashPassword(password);
    // Looked up again after the wait, so one invitation makes one account.
    const invite = store.openInvite(code);
    if (!invite) throw new HttpError(404, 'unknown_invite');
    if (store.credentialByEmail(address)) throw new HttpError(409, 'email_taken');
    const user = store.createUser({ displayName: name, ageBand: 'adult', authProvider: 'email' });
    store.setCredential(user.id, address, passwordHash);
    store.addMember(user.id, invite.orgId, invite.role);
    invite.usedBy = user.id;
    worked();
    store.log(user.id, invite.orgId, 'staff-joined', `${user.id}:${invite.role}`);
    return { status: 201, body: { ...session(user.id), userId: user.id } };
  });

  router.add('POST', '/v1/auth/reset', async (req) => {
    limit(req, 'reset', 300, 10);
    const worked = tries(req, 'reset-wrong', 30, 10);
    const code = text(req.body?.code, 'code', 20);
    const password = newPassword(req.body?.password);
    const passwordHash = await hashPassword(password);
    const userId = store.takeResetCode(code);
    const credential = userId ? store.credentials.get(userId) : undefined;
    if (!userId || !credential) throw new HttpError(404, 'unknown_reset_code');
    worked();
    credential.passwordHash = passwordHash;
    // Every device signed in with the old password is signed out.
    store.revokeAllRefreshTokens(userId);
    for (const m of store.membershipsOf(userId)) store.log(userId, m.orgId, 'password-reset', userId);
    return { body: { ...session(userId), userId } };
  });

  router.add('PATCH', '/v1/me/password', async (req) => {
    const user = userOf(req);
    limit(req, 'password', 10, 15, user.id);
    const credential = store.credentials.get(user.id);
    if (!credential) throw new HttpError(409, 'no_password');
    const current = typeof req.body?.current === 'string' ? req.body.current : '';
    const password = newPassword(req.body?.password);
    if (!(await verifyPassword(current, credential.passwordHash))) throw new HttpError(401, 'invalid_credentials');
    const passwordHash = await hashPassword(password);
    // The account may have been removed, or its password reset, while the hashing ran.
    if (!store.users.has(user.id) || store.credentials.get(user.id) !== credential) throw new HttpError(401, 'invalid_credentials');
    credential.passwordHash = passwordHash;
    store.revokeAllRefreshTokens(user.id);
    for (const m of store.membershipsOf(user.id)) store.log(user.id, m.orgId, 'password-changed', user.id);
    return { body: session(user.id) };
  });

  // ------------------------------------------------------------ staff and invitations (admins)

  router.add('GET', '/v1/orgs/:id/staff', (req) => {
    requireRole(userOf(req), req.params.id, ['admin']);
    return { body: { staff: staffOf(req.params.id).map(staffView) } };
  });

  router.add('POST', '/v1/orgs/:id/invites', (req) => {
    const user = userOf(req);
    const orgId = req.params.id;
    requireRole(user, orgId, ['admin']);
    const role = oneOf(req.body?.role, STAFF_ROLES, 'role');
    const { invite, code } = store.createInvite(orgId, role, user.id);
    store.log(user.id, orgId, 'invite-created', `${invite.id}:${role}`);
    return { status: 201, body: { id: invite.id, code, role, expiresAt: invite.expiresAt } };
  });

  router.add('GET', '/v1/orgs/:id/invites', (req) => {
    requireRole(userOf(req), req.params.id, ['admin']);
    const now = store.stamp();
    const open = [...store.invites.values()].filter((i) => i.orgId === req.params.id && !i.usedBy && i.expiresAt > now);
    return { body: { invites: open.map((i) => ({ id: i.id, role: i.role, createdAt: i.createdAt, expiresAt: i.expiresAt })) } };
  });

  router.add('DELETE', '/v1/orgs/:id/invites/:inviteId', (req) => {
    const user = userOf(req);
    requireRole(user, req.params.id, ['admin']);
    const invite = store.invites.get(req.params.inviteId);
    // Only an open invitation can be cancelled; a used one has already made an account.
    if (!invite || invite.orgId !== req.params.id || invite.usedBy) throw notFound();
    store.invites.delete(invite.id);
    store.log(user.id, req.params.id, 'invite-cancelled', invite.id);
    return { status: 204 };
  });

  router.add('PATCH', '/v1/orgs/:id/staff/:userId', (req) => {
    const user = userOf(req);
    const orgId = req.params.id;
    requireRole(user, orgId, ['admin']);
    const target = staffMember(orgId, req.params.userId);
    const body = req.body ?? {};
    const role = body.role === undefined ? undefined : oneOf(body.role, STAFF_ROLES, 'role');
    if (body.isDsl !== undefined && typeof body.isDsl !== 'boolean') throw bad('invalid_field', 'isDsl');
    // A school always keeps at least one admin.
    if (role === 'teacher' && target.role === 'admin' && admins(orgId).length === 1) throw new HttpError(409, 'last_admin');

    if (role) target.role = role;
    const settings = store.settingsOf(orgId);
    if (body.isDsl === true) {
      // One safeguarding lead per school. A new one confirms the role themselves, and
      // the coach stays off until they do.
      for (const m of staffOf(orgId)) m.isDsl = false;
      target.isDsl = true;
      const person = store.users.get(target.userId)!;
      settings.dsl = { userId: target.userId, name: person.displayName, email: store.credentials.get(target.userId)?.email ?? '', confirmedAt: '' };
      settings.coachEnabled = false;
    } else if (body.isDsl === false && target.isDsl) {
      target.isDsl = false;
      settings.dsl = undefined;
      settings.coachEnabled = false;
    }
    store.log(user.id, orgId, 'staff-changed', `${target.userId}:${Object.keys(body).join(',')}`);
    return { body: { staff: staffView(target) } };
  });

  router.add('DELETE', '/v1/orgs/:id/staff/:userId', (req) => {
    const user = userOf(req);
    const orgId = req.params.id;
    requireRole(user, orgId, ['admin']);
    const target = staffMember(orgId, req.params.userId);
    if (target.userId === user.id) throw new HttpError(409, 'use_account_deletion');
    if (target.role === 'admin' && admins(orgId).length === 1) throw new HttpError(409, 'last_admin');
    // A member of staff belongs to one school, so leaving it closes their account.
    // Their classes stay, for an admin to manage.
    store.deleteUser(target.userId);
    store.log(user.id, orgId, 'staff-removed', target.userId);
    return { status: 204 };
  });

  router.add('POST', '/v1/orgs/:id/staff/:userId/reset', (req) => {
    const user = userOf(req);
    const orgId = req.params.id;
    requireRole(user, orgId, ['admin']);
    const target = staffMember(orgId, req.params.userId);
    if (!store.credentials.has(target.userId)) throw new HttpError(409, 'no_password');
    const reset = store.createResetCode(target.userId);
    store.log(user.id, orgId, 'reset-code-created', target.userId);
    return { status: 201, body: reset };
  });

  // The safeguarding lead confirms the role on their own account.
  router.add('POST', '/v1/orgs/:id/dsl/confirm', (req) => {
    const user = userOf(req);
    const orgId = req.params.id;
    const settings = store.settings.get(orgId);
    if (!store.membership(user.id, orgId)?.isDsl || settings?.dsl?.userId !== user.id) throw forbidden();
    settings.dsl.confirmedAt = store.stamp();
    store.log(user.id, orgId, 'dsl-confirmed', user.id);
    return { body: { dsl: settings.dsl } };
  });

  // ------------------------------------------------------------ classes (teachers and admins)

  /** The modules a school's pupils can be given, group by group, with each one's youngest age. */
  function coursesFor(orgId: string) {
    const settings = store.settingsOf(orgId);
    const courses = visibleCourses(content, { hiddenCourses: settings.hiddenCourses, orgAge: orgAgeOf(settings.ageBand), userAge: 18, withdrawnFromSexEducation: false });
    return courses.map((c) => ({
      id: c.id,
      name: c.name,
      space: c.spaceName,
      modules: c.modules.map((m) => ({ id: m.id, name: m.name, full: m.full, minAge: m.minAge, sexEducation: m.sexEducation })),
    }));
  }

  router.add('GET', '/v1/classes', (req) => {
    const user = userOf(req);
    const membership = store.membershipsOf(user.id)[0];
    if (!membership || membership.role === 'student') throw forbidden();
    const classes = [...store.classes.values()].filter((c) => c.orgId === membership.orgId && (membership.role === 'admin' || c.teacherId === user.id));
    return {
      body: {
        classes: classes.map((c) => ({
          id: c.id,
          name: c.name,
          code: c.code,
          teacher: store.users.get(c.teacherId)?.displayName ?? null,
          mine: c.teacherId === user.id,
          students: store.studentsOf(c.id).length,
        })),
      },
    };
  });

  router.add('GET', '/v1/classes/:id', (req) => {
    const user = userOf(req);
    const cls = classFor(user, req.params.id);
    const students = store.studentsOf(cls.id).map((id) => store.users.get(id)).filter((u): u is User => Boolean(u));
    return {
      body: {
        class: { id: cls.id, name: cls.name, code: cls.code, orgId: cls.orgId, teacher: store.users.get(cls.teacherId)?.displayName ?? null },
        students: students.map((s) => ({ id: s.id, name: s.displayName, ageBand: s.ageBand, started: store.firstAnswers(s.id).size > 0, withdrawnFromSexEducation: s.withdrawnFromSexEducation })),
        // Only those whose module still exists: one that has moved or gone holds nothing back.
        releases: store.releases.filter((r) => r.classId === cls.id && moduleOf(content, r.courseId, r.moduleId)),
        courses: coursesFor(cls.orgId),
        now: store.stamp(),
      },
    };
  });

  router.add('PATCH', '/v1/classes/:id', (req) => {
    const user = userOf(req);
    const cls = classFor(user, req.params.id);
    cls.name = text(req.body?.name, 'name', 60);
    store.log(user.id, cls.orgId, 'class-renamed', cls.id);
    return { body: { class: cls } };
  });

  router.add('DELETE', '/v1/classes/:id', (req) => {
    const user = userOf(req);
    const cls = classFor(user, req.params.id);
    store.deleteClass(cls.id);
    store.log(user.id, cls.orgId, 'class-deleted', cls.id);
    return { status: 204 };
  });

  // Opens every module in a group again: the group goes back to having no releases.
  router.add('DELETE', '/v1/classes/:id/releases', (req) => {
    const user = userOf(req);
    const cls = classFor(user, req.params.id);
    const courseId = req.query.get('course');
    if (!courseId || !content.courses.some((c) => c.id === courseId)) throw bad('invalid_field', 'course');
    store.releases = store.releases.filter((r) => !(r.classId === cls.id && r.courseId === courseId));
    store.log(user.id, cls.orgId, 'course-opened', `${cls.id}:${courseId}`);
    return { status: 204 };
  });

  // Only the school records whether a pupil is withdrawn from sex education.
  router.add('PATCH', '/v1/classes/:id/students/:userId', (req) => {
    const user = userOf(req);
    const cls = classFor(user, req.params.id);
    const pupil = pupilIn(cls, req.params.userId);
    if (typeof req.body?.withdrawnFromSexEducation !== 'boolean') throw bad('invalid_field', 'withdrawnFromSexEducation');
    pupil.withdrawnFromSexEducation = req.body.withdrawnFromSexEducation;
    store.log(user.id, cls.orgId, 'withdrawal-changed', pupil.id);
    return { body: { student: { id: pupil.id, withdrawnFromSexEducation: pupil.withdrawnFromSexEducation } } };
  });

  // Pupils have no password. This makes a code, for the teacher to pass on, that lets
  // one pupil back into their own account once (POST /v1/auth/return in app.ts).
  router.add('POST', '/v1/classes/:id/students/:userId/return-code', (req) => {
    const user = userOf(req);
    const cls = classFor(user, req.params.id);
    const pupil = pupilIn(cls, req.params.userId);
    const made = store.createReturnCode(pupil.id);
    store.log(user.id, cls.orgId, 'return-code-created', pupil.id);
    return { status: 201, body: made };
  });

  // A pupil's account exists only for their class, so removing them deletes it.
  router.add('DELETE', '/v1/classes/:id/students/:userId', (req) => {
    const user = userOf(req);
    const cls = classFor(user, req.params.id);
    const pupil = pupilIn(cls, req.params.userId);
    store.deleteUser(pupil.id);
    store.log(user.id, cls.orgId, 'pupil-removed', pupil.id);
    return { status: 204 };
  });

  // ------------------------------------------------------------ the whole school (admins)

  router.add('GET', '/v1/orgs/:id/export', (req) => {
    const user = userOf(req);
    const orgId = req.params.id;
    requireRole(user, orgId, ['admin']);
    const memberIds = new Set(store.memberships.filter((m) => m.orgId === orgId).map((m) => m.userId));
    const classes = [...store.classes.values()].filter((c) => c.orgId === orgId);
    store.log(user.id, orgId, 'school-exported', orgId);
    // Each pupil can download all of their own answers. The school's copy leaves out the
    // private ones, and says how many.
    const attempts = [...memberIds].flatMap((id) => store.attemptsOf(id));
    const shared = attempts.filter((a) => !isPrivate(content, a.scenarioId));
    return {
      body: {
        exportedAt: store.stamp(),
        org: store.orgs.get(orgId),
        settings: store.settingsOf(orgId),
        staff: staffOf(orgId).map(staffView),
        classes: classes.map((c) => ({ ...c, students: store.studentsOf(c.id), releases: store.releases.filter((r) => r.classId === c.id) })),
        people: [...memberIds].map((id) => store.users.get(id)).filter(Boolean),
        attempts: shared,
        privateAttemptsLeftOut: attempts.length - shared.length,
        flags: [...store.flags.values()].filter((f) => f.orgId === orgId),
        audit: [...store.auditOf(orgId)],
      },
    };
  });

  router.add('DELETE', '/v1/orgs/:id', (req) => {
    const user = userOf(req);
    const orgId = req.params.id;
    requireRole(user, orgId, ['admin']);
    const org = store.orgs.get(orgId)!;
    // The school's name, typed out, so it can't be done by a slip of the finger.
    if (typeof req.body?.confirmName !== 'string' || req.body.confirmName.trim() !== org.name) throw bad('confirm_name');
    store.deleteOrg(orgId);
    return { status: 204 };
  });
}
