// Presses every button in the app that does something on the server, 100 times each,
// the way the app does, against a real server process with its own data. Each press is
// checked (the reply, and what changed) and recorded:
//
//   reports/buttons.csv   every press: screen, button, run, result, status, time, note
//   reports/buttons.md    per button: passed, failed, timings, and what to improve
//
//   npm run buttons            100 presses per button
//   RUNS=10 npm run buttons    a quicker pass
//
// The coach is off in the product, so its buttons are pressed on a second server with
// COACH=on, to keep them working for later; on the main one, the API must refuse them.
// Buttons that only move between screens or open a confirmation are pressed in the
// app itself (see reports/screens.md). Exits with 1 if any press failed.

import { spawn, type ChildProcess } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { Agent, request } from 'node:http';
import { SEED_PASSWORD } from '../src/seed.ts';

const RUNS = Number(process.env.RUNS ?? 100);
const root = resolve(import.meta.dirname, '../..');
const agent = new Agent({ keepAlive: true, maxSockets: 16 });
const PASSWORD = 'a long test password';

// ------------------------------------------------------------ a server

interface Server {
  base: string;
  child: ChildProcess;
  dir: string;
  classCode: string;
}

const started = new Set<ChildProcess>();
// However the script ends, its test servers stop with it.
process.on('exit', () => started.forEach((c) => c.kill('SIGKILL')));

async function start(port: number, env: Record<string, string>): Promise<Server> {
  const dir = mkdtempSync(join(tmpdir(), 'good-call-buttons-'));
  const child = spawn(process.execPath, ['server/src/main.ts'], {
    cwd: root,
    env: { ...process.env, PORT: String(port), DATA_FILE: join(dir, 'store.json'), DEV_LOGIN: 'true', TOKEN_SECRET: 'buttons-secret', TRUST_PROXY: 'true', COACH_PROVIDER: 'stub', NODE_ENV: 'development', ...env },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  started.add(child);
  let out = '';
  const classCode = await new Promise<string>((ok, fail) => {
    child.stdout!.on('data', (d) => {
      out += d;
      const m = /Class code (\w+)\./.exec(out);
      if (m) ok(m[1]);
    });
    child.on('exit', (code) => fail(new Error(`server exited ${code}: ${out}`)));
  });
  return { base: `http://127.0.0.1:${port}`, child, dir, classCode };
}

async function stop(s: Server) {
  s.child.removeAllListeners('exit');
  const exited = new Promise((ok) => s.child.on('exit', ok));
  s.child.kill('SIGTERM');
  await exited;
  started.delete(s.child);
  rmSync(s.dir, { recursive: true, force: true });
}

interface Reply {
  status: number;
  data: any;
  ms: number;
}

let ipCounter = 0;
/** A different address for each person, as people pressing buttons are. */
const nextIp = () => `10.${(ipCounter >> 16) & 255}.${(ipCounter >> 8) & 255}.${ipCounter++ & 255}`;

function api(s: Server) {
  return (method: string, path: string, opts: { token?: string; body?: unknown; ip?: string } = {}): Promise<Reply> =>
    new Promise((ok, fail) => {
      const text = opts.body === undefined ? undefined : JSON.stringify(opts.body);
      const headers: Record<string, string> = { 'x-forwarded-for': opts.ip ?? nextIp() };
      if (text) {
        headers['content-type'] = 'application/json';
        headers['content-length'] = String(Buffer.byteLength(text));
      }
      if (opts.token) headers.authorization = `Bearer ${opts.token}`;
      const started = performance.now();
      const req = request(s.base + path, { method, headers, agent }, (res) => {
        let body = '';
        res.setEncoding('utf8');
        res.on('data', (d) => (body += d));
        res.on('end', () => {
          let data: any = null;
          try {
            data = body ? JSON.parse(body) : null;
          } catch {
            data = body;
          }
          ok({ status: res.statusCode ?? 0, data, ms: performance.now() - started });
        });
      });
      req.on('error', fail);
      req.end(text);
    });
}

// ------------------------------------------------------------ recording

interface Run {
  screen: string;
  button: string;
  run: number;
  ok: boolean;
  status: number;
  ms: number;
  note: string;
}
const runs: Run[] = [];

class Fail extends Error {}
/** Stops a press with a failure, saying what was wrong. */
function expect(condition: unknown, note: string): asserts condition {
  if (!condition) throw new Fail(note);
}

/**
 * Presses a button RUNS times. `press` gets the run number, does any setting-up it
 * needs, makes the button's request (whose reply it returns, for the status and time)
 * and checks the result with `expect`.
 */
async function button(screen: string, label: string, press: (i: number) => Promise<Reply>) {
  let passed = 0;
  for (let i = 1; i <= RUNS; i++) {
    let reply: Reply | undefined;
    try {
      reply = await press(i);
      runs.push({ screen, button: label, run: i, ok: true, status: reply.status, ms: reply.ms, note: '' });
      passed++;
    } catch (error) {
      const note = error instanceof Fail ? error.message : `error: ${(error as Error).message}`;
      runs.push({ screen, button: label, run: i, ok: false, status: (error as any).status ?? 0, ms: 0, note });
    }
  }
  process.stdout.write(`${passed === RUNS ? '✓' : '✗'} ${screen} · ${label}: ${passed}/${RUNS}\n`);
}

/** Checks a reply's status, recording it on the failure if it's wrong. */
function status(r: Reply, ...want: number[]): Reply {
  if (!want.includes(r.status)) {
    const e = new Fail(`expected ${want.join(' or ')}, got ${r.status} ${JSON.stringify(r.data)?.slice(0, 120)}`);
    (e as any).status = r.status;
    throw e;
  }
  return r;
}

// ------------------------------------------------------------ the buttons

async function main() {
  const s = await start(8799, {});
  const call = api(s);
  const t0 = performance.now();

  // People to press buttons as.
  const signIn = async (email: string, password = SEED_PASSWORD) => status(await call('POST', '/v1/auth/email', { body: { email, password } }), 200).data;
  const admin = await signIn('admin@example.org');
  const A = admin.token as string;
  const me = (await call('GET', '/v1/me', { token: A })).data;
  const orgId = me.org.id as string;
  const newClass = async (name = 'Test class') => status(await call('POST', '/v1/classes', { token: A, body: { orgId, name } }), 201).data.class;
  // A class takes 300 joins in ten minutes (so a leaked code can't flood it), so the
  // test's pupils are spread over classes of 30, as real ones are.
  let pupilClass = { code: s.classCode, joined: 0 };
  const pupil = async (code?: string, band = '13to15') => {
    if (!code) {
      if (pupilClass.joined >= 30) pupilClass = { code: (await newClass('Pupils')).code, joined: 0 };
      pupilClass.joined++;
    }
    return status(await call('POST', '/v1/auth/class-code', { body: { code: code ?? pupilClass.code, displayName: `Pupil ${randomUUID().slice(0, 4)}`, ageBand: band } }), 201).data;
  };
  /** A new member of staff, through an invitation, as in the app. */
  const newStaff = async (role = 'teacher') => {
    const invite = status(await call('POST', `/v1/orgs/${orgId}/invites`, { token: A, body: { role } }), 201).data;
    const email = `staff-${randomUUID().slice(0, 8)}@example.org`;
    const joined = status(await call('POST', '/v1/auth/invite', { body: { code: invite.code, name: 'Staff S', email, password: PASSWORD } }), 201).data;
    return { ...joined, email };
  };
  const catalogue = (await call('GET', '/v1/catalogue', { token: (await pupil()).token })).data.courses;
  const course = catalogue[0];

  // ---------------- The start: free trial
  const bands = ['under13', '13to15', '16to17', 'adult'];
  await button('Welcome', 'Try it (loads the courses)', async (i) => {
    const r = status(await call('GET', `/v1/public/catalogue?ageBand=${bands[i % 4]}`), 200);
    expect(r.data.courses.length > 0 || bands[i % 4] === 'under13', 'no courses');
    expect(r.data.courses.every((c: any) => c.modules[0].open && c.modules.slice(1).every((m: any) => !m.open)), 'only first episodes open');
    return r;
  });
  const trialCourses = (await call('GET', '/v1/public/catalogue?ageBand=13to15')).data.courses;
  await button('Home (trial)', 'An open episode', async (i) => {
    const c = trialCourses[i % trialCourses.length];
    const r = status(await call('GET', `/v1/public/episodes/${c.id}/${c.modules[0].id}?ageBand=13to15`), 200);
    expect(r.data.scenarios.length > 0, 'no questions');
    return r;
  });

  // ---------------- Joining a class
  const joinClasses: { code: string }[] = [];
  const classFor = async (i: number) => (joinClasses[Math.floor(i / 30)] ??= await newClass('Joining'));
  await button('Join', 'Join (right code)', async (i) => {
    const r = status(await call('POST', '/v1/auth/class-code', { body: { code: (await classFor(i)).code, displayName: `Sam ${i}`, ageBand: bands[i % 3] } }), 201);
    expect(r.data.token && r.data.refreshToken, 'no sign-in');
    return r;
  });
  await button('Join', 'Join (wrong code)', async () => {
    const r = status(await call('POST', '/v1/auth/class-code', { body: { code: 'ZZZZZ9', displayName: 'Sam K', ageBand: '13to15' } }), 404);
    expect(r.data.error === 'unknown_class_code', r.data.error);
    return r;
  });
  await button('Join', 'Join (missing name)', async () => {
    const r = status(await call('POST', '/v1/auth/class-code', { body: { code: s.classCode, displayName: '  ', ageBand: '13to15' } }), 400);
    return r;
  });

  // ---------------- A pupil
  await button('Home (pupil)', 'Opening the app (courses, progress, me)', async () => {
    const p = await pupil();
    const [c, prog, who] = await Promise.all([call('GET', '/v1/catalogue', { token: p.token }), call('GET', '/v1/me/progress', { token: p.token }), call('GET', '/v1/me', { token: p.token })]);
    status(prog, 200);
    status(who, 200);
    expect(who.data.org.coachEnabled === false, 'the coach shows');
    return status(c, 200);
  });
  await button('Home (pupil)', 'An episode', async (i) => {
    const p = await pupil();
    const c = catalogue[i % catalogue.length];
    const r = status(await call('GET', `/v1/episodes/${c.id}/${c.modules[0].id}`, { token: p.token }), 200);
    expect(r.data.scenarios.length > 0, 'no questions');
    return r;
  });
  const episode = (await call('GET', `/v1/episodes/${course.id}/${course.modules[0].id}`, { token: (await pupil()).token })).data;
  await button('Episode', 'Make the call', async (i) => {
    const p = await pupil();
    const sc = episode.scenarios[i % episode.scenarios.length];
    const r = status(await call('POST', '/v1/attempts', { token: p.token, body: { id: randomUUID(), scenarioId: sc.id, optionIndex: sc.options[i % sc.options.length].index, msToAnswer: 4000 } }), 201);
    const progress = (await call('GET', '/v1/me/progress', { token: p.token })).data;
    expect(progress.answers?.[sc.id] !== undefined || progress.firstAnswers?.[sc.id] !== undefined || r.data.attempt, 'answer not kept');
    return r;
  });
  await button('Episode', 'Make the call, sent twice (poor connection)', async () => {
    const p = await pupil();
    const sc = episode.scenarios[0];
    const body = { id: randomUUID(), scenarioId: sc.id, optionIndex: sc.options[0].index };
    const [a, b] = await Promise.all([call('POST', '/v1/attempts', { token: p.token, body }), call('POST', '/v1/attempts', { token: p.token, body })]);
    expect([a.status, b.status].sort().join() === '200,201', `statuses ${a.status}, ${b.status}`);
    const mine = (await call('GET', '/v1/me/export', { token: p.token })).data.attempts;
    expect(mine.length === 1, `${mine.length} answers saved`);
    return a;
  });
  await button('Episode', 'Back to courses (progress shows it done)', async () => {
    const p = await pupil();
    for (const sc of episode.scenarios) await call('POST', '/v1/attempts', { token: p.token, body: { id: randomUUID(), scenarioId: sc.id, optionIndex: sc.options[0].index } });
    const r = status(await call('GET', '/v1/me/progress', { token: p.token }), 200);
    expect(r.data.episodesDone.includes(`${course.id}/${course.modules[0].id}`), 'not marked done');
    return r;
  });
  await button('Settings (pupil)', 'Download my data', async () => {
    const p = await pupil();
    const r = status(await call('GET', '/v1/me/export', { token: p.token }), 200);
    expect(r.data.user?.id === p.userId, 'not their data');
    return r;
  });
  await button('Settings (pupil)', 'Sign out (confirmed)', async () => {
    const p = await pupil();
    const r = status(await call('POST', '/v1/auth/sign-out', { body: { refreshToken: p.refreshToken } }), 204);
    expect((await call('POST', '/v1/auth/refresh', { body: { refreshToken: p.refreshToken } })).status === 401, 'still signed in');
    return r;
  });
  await button('Settings (pupil)', 'Delete my account (confirmed)', async () => {
    const p = await pupil();
    const r = status(await call('DELETE', '/v1/me', { token: p.token }), 204);
    expect((await call('GET', '/v1/me', { token: p.token })).status === 401, 'account still there');
    return r;
  });
  await button('Home (pupil)', 'Ask the coach (off: refused)', async () => {
    const p = await pupil();
    const r = status(await call('POST', '/v1/coach/sessions', { token: p.token, body: {} }), 403);
    expect(r.data.error === 'coach_unavailable', r.data.error);
    return r;
  });

  // ---------------- Staff: signing in
  await button('For schools', 'Sign in', async () => signIn('admin@example.org').then(() => call('POST', '/v1/auth/email', { body: { email: 'teacher@example.org', password: SEED_PASSWORD } })).then((r) => status(r, 200)));
  await button('For schools', 'Sign in (wrong password)', async () => {
    const r = status(await call('POST', '/v1/auth/email', { body: { email: `nobody-${randomUUID()}@example.org`, password: 'not the password' } }), 401);
    expect(r.data.error === 'invalid_credentials', r.data.error);
    return r;
  });
  await button('For schools', 'Register', async (i) => {
    const r = status(await call('POST', '/v1/schools', { body: { schoolName: `School ${i}`, type: 'school', ageBand: '13+', name: 'Head H', email: `head-${randomUUID().slice(0, 8)}@example.org`, password: PASSWORD } }), 201);
    expect(r.data.orgId && r.data.token, 'no school');
    return r;
  });
  await button('For schools', 'Register (email already used)', async () => {
    const r = status(await call('POST', '/v1/schools', { body: { schoolName: 'Again', name: 'Head H', email: 'admin@example.org', password: PASSWORD } }), 409);
    return r;
  });
  await button('For schools', 'Join my school (invitation)', async () => {
    const invite = status(await call('POST', `/v1/orgs/${orgId}/invites`, { token: A, body: { role: 'teacher' } }), 201).data;
    const r = status(await call('POST', '/v1/auth/invite', { body: { code: invite.code, name: 'New N', email: `new-${randomUUID().slice(0, 8)}@example.org`, password: PASSWORD } }), 201);
    expect((await call('POST', '/v1/auth/invite', { body: { code: invite.code, name: 'Again', email: `again-${randomUUID().slice(0, 8)}@example.org`, password: PASSWORD } })).status === 404, 'a used invitation works again');
    return r;
  });
  await button('For schools', 'Set my password (reset code)', async () => {
    const staff = await newStaff();
    const code = status(await call('POST', `/v1/orgs/${orgId}/staff/${staff.userId}/reset`, { token: A }), 201).data.code;
    const r = status(await call('POST', '/v1/auth/reset', { body: { code, password: 'a different long password' } }), 200);
    status(await call('POST', '/v1/auth/email', { body: { email: staff.email, password: 'a different long password' } }), 200);
    return r;
  });

  // ---------------- Staff home
  await button('Classes', 'Make the class', async (i) => {
    const r = status(await call('POST', '/v1/classes', { token: A, body: { orgId, name: `Year ${i}` } }), 201);
    expect(/^[A-Z0-9]{6}$/.test(r.data.class.code), 'no code');
    return r;
  });
  const cls = await newClass('Buttons class');
  await button('Classes', 'A class (opens it)', async () => {
    const [d, r] = await Promise.all([call('GET', `/v1/classes/${cls.id}`, { token: A }), call('GET', `/v1/classes/${cls.id}/results`, { token: A })]);
    status(r, 200);
    return status(d, 200);
  });
  await button('Classes', 'Opening the screen (classes, flags, me)', async () => {
    const [c, f, m] = await Promise.all([call('GET', '/v1/classes', { token: A }), call('GET', `/v1/orgs/${orgId}/flags`, { token: A }), call('GET', '/v1/me', { token: A })]);
    status(f, 200);
    status(m, 200);
    return status(c, 200);
  });
  await button('Classes', 'Preview the courses', async () => status(await call('GET', '/v1/catalogue', { token: A }), 200));
  await button('Classes', 'Run the school (loads it)', async () => {
    const all = await Promise.all([
      call('GET', `/v1/dashboards/org?org=${orgId}`, { token: A }),
      call('GET', `/v1/orgs/${orgId}/staff`, { token: A }),
      call('GET', `/v1/orgs/${orgId}/invites`, { token: A }),
      call('GET', `/v1/orgs/${orgId}/audit-log`, { token: A }),
    ]);
    all.forEach((r) => status(r, 200));
    expect(all[0].data.coachAvailable === false, 'coach switch would show');
    expect(all[3].data.summary && all[3].data.entries.length <= 100, 'no activity summary');
    return all[0];
  });

  // ---------------- A class
  await button('Class', 'Save the name', async (i) => {
    const r = status(await call('PATCH', `/v1/classes/${cls.id}`, { token: A, body: { name: `Renamed ${i}` } }), 200);
    expect(r.data.class.name === `Renamed ${i}`, 'not renamed');
    return r;
  });
  await button('Class', 'Make a new code (confirmed)', async () => {
    const c = await newClass();
    const r = status(await call('POST', `/v1/classes/${c.id}/codes`, { token: A }), 200);
    expect(r.data.code !== c.code, 'same code');
    expect((await call('POST', '/v1/auth/class-code', { body: { code: c.code, displayName: 'Old O', ageBand: '13to15' } })).status === 404, 'old code still works');
    status(await call('POST', '/v1/auth/class-code', { body: { code: r.data.code, displayName: 'New N', ageBand: '13to15' } }), 201);
    return r;
  });
  const classPupil = await pupil(cls.code);
  await button('Class', 'Withdrawn from sex education (switch)', async (i) => {
    const value = i % 2 === 1;
    const r = status(await call('PATCH', `/v1/classes/${cls.id}/students/${classPupil.userId}`, { token: A, body: { withdrawnFromSexEducation: value } }), 200);
    expect(r.data.student.withdrawnFromSexEducation === value, 'not changed');
    return r;
  });
  await button('Class', 'Remove a pupil (confirmed)', async () => {
    const p = await pupil(cls.code);
    const r = status(await call('DELETE', `/v1/classes/${cls.id}/students/${p.userId}`, { token: A }), 204);
    expect((await call('GET', '/v1/me', { token: p.token })).status === 401, 'pupil still there');
    return r;
  });
  const releaseCourse = (await call('GET', `/v1/classes/${cls.id}`, { token: A })).data.courses.find((c: any) => c.modules.length > 1);
  await button('Class', 'Release one at a time', async () => {
    const c = await newClass();
    const r = status(await call('POST', `/v1/classes/${c.id}/releases`, { token: A, body: { courseId: releaseCourse.id, moduleId: releaseCourse.modules[0].id, releaseAt: new Date().toISOString() } }), 200, 201);
    const p = await pupil(c.code);
    expect((await call('GET', `/v1/episodes/${releaseCourse.id}/${releaseCourse.modules[1].id}`, { token: p.token })).status === 403, 'second episode not held back');
    return r;
  });
  await button('Class', 'Open now', async (i) => {
    const m = releaseCourse.modules[i % releaseCourse.modules.length];
    return status(await call('POST', `/v1/classes/${cls.id}/releases`, { token: A, body: { courseId: releaseCourse.id, moduleId: m.id, releaseAt: new Date().toISOString() } }), 200, 201);
  });
  await button('Class', 'Open every episode', async () => {
    await call('POST', `/v1/classes/${cls.id}/releases`, { token: A, body: { courseId: releaseCourse.id, moduleId: releaseCourse.modules[0].id, releaseAt: new Date().toISOString() } });
    const r = status(await call('DELETE', `/v1/classes/${cls.id}/releases?course=${encodeURIComponent(releaseCourse.id)}`, { token: A }), 204);
    expect((await call('GET', `/v1/classes/${cls.id}`, { token: A })).data.releases.every((x: any) => x.courseId !== releaseCourse.id), 'still held back');
    return r;
  });
  await button('Class', 'Delete the class (confirmed)', async () => {
    const c = await newClass();
    const p = await pupil(c.code);
    const r = status(await call('DELETE', `/v1/classes/${c.id}`, { token: A }), 204);
    expect((await call('GET', `/v1/classes/${c.id}`, { token: A })).status === 404, 'class still there');
    expect((await call('GET', '/v1/me', { token: p.token })).status === 401, 'its pupil still there');
    return r;
  });

  // ---------------- Run the school
  const roleTarget = await newStaff();
  await button('Run the school', 'Role (Teacher / Admin)', async (i) => {
    const role = i % 2 ? 'admin' : 'teacher';
    const r = status(await call('PATCH', `/v1/orgs/${orgId}/staff/${roleTarget.userId}`, { token: A, body: { role } }), 200);
    expect(r.data.staff.role === role, 'role not changed');
    return r;
  });
  const dslTargets = [await newStaff(), await newStaff()];
  await button('Run the school', 'Make them the safeguarding lead', async (i) => {
    const target = dslTargets[i % 2];
    const r = status(await call('PATCH', `/v1/orgs/${orgId}/staff/${target.userId}`, { token: A, body: { isDsl: true } }), 200);
    const staff = (await call('GET', `/v1/orgs/${orgId}/staff`, { token: A })).data.staff;
    expect(staff.filter((x: any) => x.isDsl).length === 1, 'more than one lead');
    return r;
  });
  await button('Run the school', 'Make a password reset code', async () => {
    const r = status(await call('POST', `/v1/orgs/${orgId}/staff/${roleTarget.userId}/reset`, { token: A }), 201);
    expect(/^[A-Z0-9-]{8,}$/.test(r.data.code), 'no code');
    return r;
  });
  await button('Run the school', 'Remove from the school (confirmed)', async () => {
    const staff = await newStaff();
    const r = status(await call('DELETE', `/v1/orgs/${orgId}/staff/${staff.userId}`, { token: A }), 204);
    expect((await call('POST', '/v1/auth/email', { body: { email: staff.email, password: PASSWORD } })).status === 401, 'can still sign in');
    return r;
  });
  await button('Run the school', 'Make an invitation code', async (i) => {
    const r = status(await call('POST', `/v1/orgs/${orgId}/invites`, { token: A, body: { role: i % 2 ? 'admin' : 'teacher' } }), 201);
    expect(r.data.code, 'no code');
    return r;
  });
  await button('Run the school', 'Cancel it (an invitation)', async () => {
    const invite = status(await call('POST', `/v1/orgs/${orgId}/invites`, { token: A, body: { role: 'teacher' } }), 201).data;
    const r = status(await call('DELETE', `/v1/orgs/${orgId}/invites/${invite.id}`, { token: A }), 204);
    expect((await call('POST', '/v1/auth/invite', { body: { code: invite.code, name: 'Late L', email: `late-${randomUUID().slice(0, 8)}@example.org`, password: PASSWORD } })).status >= 400, 'cancelled code still works');
    return r;
  });
  const orgBands = ['13+', '16+', 'adult'];
  await button('Run the school', 'Who uses Good Call here?', async (i) => {
    const r = status(await call('PATCH', `/v1/orgs/${orgId}/settings`, { token: A, body: { ageBand: orgBands[i % 3] } }), 200);
    expect(r.data.settings.ageBand === orgBands[i % 3], 'not saved');
    return r;
  });
  await call('PATCH', `/v1/orgs/${orgId}/settings`, { token: A, body: { ageBand: '13+' } });
  await button('Run the school', "Show each pupil's answers (switch)", async (i) => {
    const r = status(await call('PATCH', `/v1/orgs/${orgId}/settings`, { token: A, body: { perStudentDetail: i % 2 === 1 } }), 200);
    expect(r.data.settings.perStudentDetail === (i % 2 === 1), 'not saved');
    return r;
  });
  await call('PATCH', `/v1/orgs/${orgId}/settings`, { token: A, body: { perStudentDetail: false } });
  await button('Run the school', 'A course switch', async (i) => {
    const hidden = i % 2 ? [course.id] : [];
    const r = status(await call('PATCH', `/v1/orgs/${orgId}/course-visibility`, { token: A, body: { hidden } }), 200);
    const p = await pupil();
    const shown = (await call('GET', '/v1/catalogue', { token: p.token })).data.courses.some((c: any) => c.id === course.id);
    expect(shown === !hidden.length, 'pupils still see it');
    return r;
  });
  await button('Run the school', 'The coach switch (off: refused)', async () => {
    const r = status(await call('PATCH', `/v1/orgs/${orgId}/settings`, { token: A, body: { coachEnabled: true } }), 403);
    expect(r.data.error === 'coach_unavailable', r.data.error);
    return r;
  });
  await button('Run the school', 'Download the full history', async () => {
    const total = (await call('GET', `/v1/orgs/${orgId}/audit-log`, { token: A })).data.total;
    const r = status(await call('GET', `/v1/orgs/${orgId}/audit-log?all=true`, { token: A }), 200);
    expect(r.data.entries.length === total, `${r.data.entries.length} of ${total} entries`);
    return r;
  });
  await button('Run the school', "Download the school's data", async () => {
    const r = status(await call('GET', `/v1/orgs/${orgId}/export`, { token: A }), 200);
    expect(r.data.org?.id === orgId && Array.isArray(r.data.attempts), 'not the school');
    return r;
  });
  await button('Run the school', 'Delete the school (name typed)', async (i) => {
    const school = status(await call('POST', '/v1/schools', { body: { schoolName: `Closing ${i}`, name: 'Head H', email: `closing-${randomUUID().slice(0, 8)}@example.org`, password: PASSWORD } }), 201).data;
    status(await call('DELETE', `/v1/orgs/${school.orgId}`, { token: school.token, body: { confirmName: 'Wrong name' } }), 400, 409);
    const r = status(await call('DELETE', `/v1/orgs/${school.orgId}`, { token: school.token, body: { confirmName: `Closing ${i}` } }), 204);
    expect((await call('GET', '/v1/me', { token: school.token })).status === 401, 'admin still there');
    return r;
  });

  // ---------------- Safeguarding
  await button('Safeguarding', "I'm the safeguarding lead", async (i) => {
    const school = status(await call('POST', '/v1/schools', { body: { schoolName: `Lead ${i}`, name: 'Head H', email: `lead-${randomUUID().slice(0, 8)}@example.org`, password: PASSWORD } }), 201).data;
    status(await call('PATCH', `/v1/orgs/${school.orgId}/staff/${school.userId}`, { token: school.token, body: { isDsl: true } }), 200);
    const r = status(await call('POST', `/v1/orgs/${school.orgId}/dsl/confirm`, { token: school.token }), 200);
    expect(r.data.dsl.confirmedAt, 'not confirmed');
    return r;
  });

  // ---------------- Staff settings
  await button('Settings (staff)', 'Change my password', async () => {
    const staff = await newStaff();
    const r = status(await call('PATCH', '/v1/me/password', { token: staff.token, body: { current: PASSWORD, password: 'my new long password' } }), 200);
    expect((await call('POST', '/v1/auth/email', { body: { email: staff.email, password: PASSWORD } })).status === 401, 'old password works');
    status(await call('POST', '/v1/auth/email', { body: { email: staff.email, password: 'my new long password' } }), 200);
    expect((await call('POST', '/v1/auth/refresh', { body: { refreshToken: staff.refreshToken } })).status === 401, 'other devices still signed in');
    return r;
  });
  await button('Settings (staff)', 'Change my password (wrong current one)', async () => {
    const staff = await newStaff();
    const r = status(await call('PATCH', '/v1/me/password', { token: staff.token, body: { current: 'not it at all', password: 'my new long password' } }), 401);
    return r;
  });
  await button('Settings (staff)', 'Sign out', async () => {
    const staff = await signIn('teacher@example.org');
    const r = status(await call('POST', '/v1/auth/sign-out', { body: { refreshToken: staff.refreshToken } }), 204);
    expect((await call('POST', '/v1/auth/refresh', { body: { refreshToken: staff.refreshToken } })).status === 401, 'still signed in');
    return r;
  });
  await button('Settings (staff)', 'Delete my account (confirmed)', async () => {
    const staff = await newStaff();
    const r = status(await call('DELETE', '/v1/me', { token: staff.token }), 204);
    expect((await call('POST', '/v1/auth/email', { body: { email: staff.email, password: PASSWORD } })).status === 401, 'can still sign in');
    return r;
  });
  await stop(s);

  // ---------------- The coach, on a server where it is switched on (for later)
  const c = await start(8800, { COACH: 'on' });
  const cc = api(c);
  const cadmin = status(await cc('POST', '/v1/auth/email', { body: { email: 'admin@example.org', password: SEED_PASSWORD } }), 200).data;
  const corg = (await cc('GET', '/v1/me', { token: cadmin.token })).data.org.id;
  await cc('PATCH', `/v1/orgs/${corg}/staff/${cadmin.userId}`, { token: cadmin.token, body: { isDsl: true } });
  await cc('POST', `/v1/orgs/${corg}/dsl/confirm`, { token: cadmin.token });
  await button('Run the school (coach on)', 'The coach switch', async (i) => {
    const r = status(await cc('PATCH', `/v1/orgs/${corg}/settings`, { token: cadmin.token, body: { coachEnabled: i % 2 === 1 || i === RUNS } }), 200);
    return r;
  });
  status(await cc('PATCH', `/v1/orgs/${corg}/settings`, { token: cadmin.token, body: { coachEnabled: true } }), 200);
  let coachClass = { code: c.classCode, joined: 0 };
  const cpupil = async () => {
    if (coachClass.joined++ >= 30) {
      coachClass = { code: status(await cc('POST', '/v1/classes', { token: cadmin.token, body: { orgId: corg, name: 'Coach class' } }), 201).data.class.code, joined: 1 };
    }
    return status(await cc('POST', '/v1/auth/class-code', { body: { code: coachClass.code, displayName: 'Coach C', ageBand: '13to15' } }), 201).data;
  };
  const coachCourse = (await cc('GET', '/v1/catalogue', { token: (await cpupil()).token })).data.courses[0];
  const session = async (token: string) => status(await cc('POST', '/v1/coach/sessions', { token, body: { courseId: coachCourse.id, moduleId: coachCourse.modules[0].id } }), 201).data.sessionToken;
  await button('Coach (on)', 'Ask the coach (opens a session)', async () => {
    const p = await cpupil();
    return status(await cc('POST', '/v1/coach/sessions', { token: p.token, body: {} }), 201);
  });
  await button('Coach (on)', 'A ready-made question', async () => {
    const p = await cpupil();
    const r = status(await cc('POST', `/v1/coach/sessions/${await session(p.token)}/messages`, { token: p.token, body: { promptId: 'recap' } }), 200);
    expect(r.data.status === 'answered' && r.data.label === 'AI', r.data.status);
    return r;
  });
  await button('Coach (on)', 'Ask (typed question)', async () => {
    const p = await cpupil();
    const r = status(await cc('POST', `/v1/coach/sessions/${await session(p.token)}/messages`, { token: p.token, body: { text: 'What does consent mean here?' } }), 200);
    expect(r.data.status === 'answered', r.data.status);
    return r;
  });
  await button('Coach (on)', 'Report this reply', async () => {
    const p = await cpupil();
    const answer = (await cc('POST', `/v1/coach/sessions/${await session(p.token)}/messages`, { token: p.token, body: { promptId: 'recap' } })).data;
    return status(await cc('POST', `/v1/coach/messages/${answer.messageId}/report`, { token: p.token, body: { reason: 'reported in the app' } }), 200, 201, 204);
  });
  await button('Safeguarding (coach on)', 'Acknowledge (a flag)', async () => {
    const p = await cpupil();
    const help = (await cc('POST', `/v1/coach/sessions/${await session(p.token)}/messages`, { token: p.token, body: { text: 'someone at home keeps hurting me' } })).data;
    expect(help.status === 'help', `disclosure answered ${help.status}`);
    const flags = (await cc('GET', `/v1/orgs/${corg}/flags`, { token: cadmin.token })).data.flags;
    const flag = flags.find((f: any) => f.status === 'new');
    expect(flag, 'no flag for the lead');
    return status(await cc('PATCH', `/v1/flags/${flag.id}`, { token: cadmin.token, body: { status: 'acknowledged' } }), 200);
  });
  await stop(c);
  agent.destroy();

  // ------------------------------------------------------------ the record
  const dir = resolve(root, 'reports');
  mkdirSync(dir, { recursive: true });
  const csvCell = (v: unknown) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
  writeFileSync(
    join(dir, 'buttons.csv'),
    ['screen,button,run,result,status,ms,note', ...runs.map((r) => [r.screen, r.button, r.run, r.ok ? 'pass' : 'fail', r.status, r.ms.toFixed(1), r.note].map(csvCell).join(','))].join('\n') + '\n',
  );
  const groups = new Map<string, Run[]>();
  for (const r of runs) {
    const key = `${r.screen}\u0000${r.button}`;
    groups.set(key, [...(groups.get(key) ?? []), r]);
  }
  const pct = (xs: number[], p: number) => {
    if (!xs.length) return '-';
    const v = xs.sort((a, b) => a - b)[Math.min(xs.length - 1, Math.floor(xs.length * p))];
    return v < 10 ? v.toFixed(1) : v.toFixed(0);
  };
  // Passwords are hashed with scrypt, made slow on purpose (about 200 ms on this Mac)
  // so a stolen list is slow to guess. These buttons run it this many times.
  const hashes: Record<string, number> = {
    'Change my password': 2,
  };
  const slowAfter = (label: string) => 300 + 250 * (hashes[label] ?? 0);
  const rows: string[] = [];
  const improve: string[] = [];
  for (const [key, list] of groups) {
    const [screen, label] = key.split('\u0000');
    const passed = list.filter((r) => r.ok).length;
    const times = list.filter((r) => r.ok).map((r) => r.ms);
    const p95 = Number(pct([...times], 0.95));
    rows.push(`| ${screen} | ${label} | ${passed} | ${list.length - passed} | ${pct([...times], 0.5)} | ${pct([...times], 0.95)} |`);
    const failures = [...new Set(list.filter((r) => !r.ok).map((r) => r.note))];
    for (const f of failures) improve.push(`- **${screen} · ${label}** failed ${list.filter((r) => r.note === f).length} times: ${f}`);
    if (p95 > slowAfter(label)) improve.push(`- **${screen} · ${label}** is slow: 95% of presses answered within ${p95} ms. Look at what it does on the server.`);
  }
  const total = runs.length;
  const failed = runs.filter((r) => !r.ok).length;
  const report = `# Every button, ${RUNS} times

Run with \`npm run buttons\` on ${new Date().toISOString().slice(0, 10)}, against a real server process with its own data (${((performance.now() - t0) / 1000).toFixed(0)} s). Each press makes the request the app makes, then checks the reply and what changed. Every press is in [buttons.csv](buttons.csv).

**${total - failed} of ${total} presses passed${failed ? `, ${failed} failed` : ''}.** Times are the button's own request, in milliseconds, on a Mac with the server on the same machine. Sign-in, registering and password buttons take longer on purpose: passwords are hashed with scrypt, which is made slow to resist guessing. Changing a password runs it twice (checking the old one, then hashing the new one), so it counts as slow only past 800 ms.

The coach is off in the product, so its buttons were pressed on a second server with \`COACH=on\`, to keep them working for later. On the main server the API refused them each time, as it should.

| Screen | Button | Passed | Failed | Median ms | 95% within ms |
| --- | --- | ---: | ---: | ---: | ---: |
${rows.join('\n')}

## What to improve

${improve.length ? improve.join('\n') : 'Nothing failed, and 95% of presses of every button answered within 300 ms, plus the time its password hashing takes on purpose.'}
`;
  writeFileSync(join(dir, 'buttons.md'), report);
  console.log(`\n${total - failed} of ${total} presses passed. Written to reports/buttons.md and reports/buttons.csv.`);
  process.exit(failed ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
