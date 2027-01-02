import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { content, setup } from './helpers.ts';
import { MIN_GROUP } from '../server/src/app.ts';
import { listener } from '../server/src/http.ts';
import { MemoryStore } from '../server/src/store.ts';
import { loadStore, saveStore } from '../server/src/persist.ts';

const PASSWORD = 'correct horse battery';

async function register(ctx: ReturnType<typeof setup>, overrides: Record<string, unknown> = {}) {
  return ctx.call('POST', '/v1/schools', {
    body: { schoolName: 'Hillside School', type: 'school', ageBand: '13+', name: 'Head H', email: 'head@hillside.example', password: PASSWORD, ...overrides },
  });
}

test('a school registers itself; its admin signs in with email and password', async () => {
  const ctx = setup();
  const res = await register(ctx);
  assert.equal(res.status, 201);
  const { token, refreshToken, orgId, userId } = res.body as any;
  assert.ok(token && refreshToken && orgId && userId);
  assert.equal(ctx.store.membership(userId, orgId)!.role, 'admin');
  assert.equal(ctx.store.users.get(userId)!.ageBand, 'adult');

  assert.equal((await register(ctx)).status, 409, 'the email is taken');
  assert.equal((await register(ctx, { email: 'other@hillside.example', password: 'short' })).status, 400);
  assert.equal((await register(ctx, { email: 'not an email' })).status, 400);

  const login = (email: string, password: string) => ctx.call('POST', '/v1/auth/email', { body: { email, password } });
  assert.equal((await login('HEAD@hillside.example ', PASSWORD)).status, 200, 'email in any case');
  const wrong = await login('head@hillside.example', 'wrong password!');
  const unknown = await login('nobody@hillside.example', PASSWORD);
  assert.equal(wrong.status, 401);
  assert.deepEqual(wrong.body, unknown.body, 'an unknown email and a wrong password look the same');

  // The password's hash never leaves the server.
  const me = (await ctx.call('GET', '/v1/me', { as: userId })).body as any;
  assert.equal(me.email, 'head@hillside.example');
  assert.equal(me.org.name, 'Hillside School');
  assert.doesNotMatch(JSON.stringify(me), /scrypt/);
});

test('staff join by invitation; an invitation works once and runs out', async () => {
  const ctx = setup();
  const { call, admin, teacher, org, clock } = ctx;
  assert.equal((await call('POST', `/v1/orgs/${org.id}/invites`, { as: teacher.id, body: { role: 'teacher' } })).status, 403);
  const made = await call('POST', `/v1/orgs/${org.id}/invites`, { as: admin.id, body: { role: 'teacher' } });
  assert.equal(made.status, 201);
  const { code, id } = made.body as any;
  assert.match(code, /^[A-Z2-9]{5}-[A-Z2-9]{5}$/);

  const open = (await call('GET', `/v1/orgs/${org.id}/invites`, { as: admin.id })).body as any;
  assert.equal(open.invites.length, 1);
  assert.doesNotMatch(JSON.stringify(open), new RegExp(code));

  const join = (c: string, email: string) => call('POST', '/v1/auth/invite', { body: { code: c, name: 'New Teacher', email, password: PASSWORD } });
  const joined = await join(code.toLowerCase().replace('-', ''), 'new@example.org');
  assert.equal(joined.status, 201, 'any case, with or without the dash');
  const newId = (joined.body as any).userId;
  assert.equal(ctx.store.membership(newId, org.id)!.role, 'teacher');
  assert.equal((await join(code, 'again@example.org')).status, 404, 'used once already');

  const second = (await call('POST', `/v1/orgs/${org.id}/invites`, { as: admin.id, body: { role: 'admin' } })).body as any;
  clock.advance(15 * 24 * 60);
  assert.equal((await join(second.code, 'late@example.org')).status, 404, 'expired after 14 days');

  const third = (await call('POST', `/v1/orgs/${org.id}/invites`, { as: admin.id, body: { role: 'teacher' } })).body as any;
  assert.equal((await call('DELETE', `/v1/orgs/${org.id}/invites/${third.id}`, { as: admin.id })).status, 204);
  assert.equal((await join(third.code, 'cancelled@example.org')).status, 404, 'cancelled');
  assert.equal((await call('DELETE', `/v1/orgs/${org.id}/invites/${id}`, { as: admin.id })).status, 404, 'used ones are gone');
});

test('admins manage staff; a school always keeps an admin', async () => {
  const ctx = setup();
  const { call, admin, teacher, org, store } = ctx;
  const list = (await call('GET', `/v1/orgs/${org.id}/staff`, { as: admin.id })).body as any;
  assert.deepEqual(list.staff.map((s: any) => s.role).sort(), ['admin', 'teacher']);
  assert.equal((await call('GET', `/v1/orgs/${org.id}/staff`, { as: teacher.id })).status, 403);

  assert.equal((await call('PATCH', `/v1/orgs/${org.id}/staff/${admin.id}`, { as: admin.id, body: { role: 'teacher' } })).status, 409, 'the only admin');
  assert.equal((await call('DELETE', '/v1/me', { as: admin.id })).status, 409, 'the only admin');
  assert.equal((await call('DELETE', `/v1/orgs/${org.id}/staff/${admin.id}`, { as: admin.id })).status, 409);

  assert.equal((await call('PATCH', `/v1/orgs/${org.id}/staff/${teacher.id}`, { as: admin.id, body: { role: 'admin' } })).status, 200);
  assert.equal((await call('PATCH', `/v1/orgs/${org.id}/staff/${admin.id}`, { as: teacher.id, body: { role: 'teacher' } })).status, 200, 'now there are two');
  assert.equal(store.membership(admin.id, org.id)!.role, 'teacher');

  // Pupils aren't staff.
  const pupil = ctx.pupils[0];
  assert.equal((await call('PATCH', `/v1/orgs/${org.id}/staff/${pupil.id}`, { as: teacher.id, body: { role: 'admin' } })).status, 404);

  assert.equal((await call('DELETE', `/v1/orgs/${org.id}/staff/${admin.id}`, { as: teacher.id })).status, 204);
  assert.equal(store.users.has(admin.id), false, 'leaving the school closes the account');
  assert.equal(store.settingsOf(org.id).dsl, undefined, 'they were the lead: now there is none');
  assert.equal(store.classes.size, 1, 'classes stay');
});

test('password resets: an admin makes a code; it works once, for a day, and signs out old devices', async () => {
  const ctx = setup();
  const { call, admin, org, clock } = ctx;
  const school = (await register(ctx)).body as any;
  const teacherInvite = (await call('POST', `/v1/orgs/${school.orgId}/invites`, { as: school.userId, body: { role: 'teacher' } })).body as any;
  const teacher = (await call('POST', '/v1/auth/invite', { body: { code: teacherInvite.code, name: 'T Two', email: 't2@hillside.example', password: PASSWORD } })).body as any;

  assert.equal((await call('POST', `/v1/orgs/${org.id}/staff/${teacher.userId}/reset`, { as: admin.id })).status, 404, "another school's staff");
  const reset = await call('POST', `/v1/orgs/${school.orgId}/staff/${teacher.userId}/reset`, { as: school.userId });
  assert.equal(reset.status, 201);
  const { code } = reset.body as any;

  const use = (password: string) => call('POST', '/v1/auth/reset', { body: { code, password } });
  assert.equal((await use('short')).status, 400);
  assert.equal((await use('a brand new password')).status, 200);
  assert.equal((await use('another new password')).status, 404, 'once only');
  assert.equal((await call('POST', '/v1/auth/refresh', { body: { refreshToken: teacher.refreshToken } })).status, 401, 'old devices signed out');
  assert.equal((await call('POST', '/v1/auth/email', { body: { email: 't2@hillside.example', password: 'a brand new password' } })).status, 200);

  const late = (await call('POST', `/v1/orgs/${school.orgId}/staff/${teacher.userId}/reset`, { as: school.userId })).body as any;
  clock.advance(25 * 60);
  assert.equal((await call('POST', '/v1/auth/reset', { body: { code: late.code, password: 'too late password' } })).status, 404, 'expired');
});

test('staff change their own password, which signs out their other devices', async () => {
  const ctx = setup();
  const school = (await register(ctx)).body as any;
  const change = (current: string, password: string) => ctx.call('PATCH', '/v1/me/password', { as: school.userId, body: { current, password } });
  assert.equal((await change('wrong password', 'new password here')).status, 401);
  const ok = await change(PASSWORD, 'new password here');
  assert.equal(ok.status, 200);
  assert.ok((ok.body as any).refreshToken, 'this device stays signed in');
  assert.equal((await ctx.call('POST', '/v1/auth/refresh', { body: { refreshToken: school.refreshToken } })).status, 401);
  assert.equal((await ctx.call('PATCH', '/v1/me/password', { as: ctx.pupils[0].id, body: { current: 'x', password: 'new password here' } })).status, 409, 'pupils have no password');
});

test('teachers see and manage their own classes; admins see every class', async () => {
  const ctx = setup();
  const { call, admin, teacher, org, cls, store, pupils } = ctx;
  const other = store.createUser({ displayName: 'Other O', ageBand: 'adult', authProvider: 'dev' });
  store.addMember(other.id, org.id, 'teacher');
  const otherClass = (await call('POST', '/v1/classes', { as: other.id, body: { orgId: org.id, name: 'Year 10' } })).body as any;

  const mine = (await call('GET', '/v1/classes', { as: teacher.id })).body as any;
  assert.deepEqual(mine.classes.map((c: any) => c.name), ['Year 9 PSHE']);
  assert.equal(mine.classes[0].students, 3);
  const all = (await call('GET', '/v1/classes', { as: admin.id })).body as any;
  assert.equal(all.classes.length, 2);
  assert.equal((await call('GET', '/v1/classes', { as: pupils[0].id })).status, 403);
  assert.equal((await call('GET', `/v1/classes/${otherClass.class.id}`, { as: teacher.id })).status, 403);

  const detail = (await call('GET', `/v1/classes/${cls.id}`, { as: teacher.id })).body as any;
  assert.equal(detail.students.length, 3);
  assert.equal(detail.students[0].started, false);
  assert.ok(detail.courses.some((c: any) => c.id === 'respect-first'));

  assert.equal((await call('PATCH', `/v1/classes/${cls.id}`, { as: teacher.id, body: { name: 'Year 9 RSHE' } })).status, 200);
  assert.equal(store.classes.get(cls.id)!.name, 'Year 9 RSHE');

  // Withdrawal from sex education is set by the school, and hides those modules.
  const set = (body: unknown, as = teacher.id) => call('PATCH', `/v1/classes/${cls.id}/students/${pupils[0].id}`, { as, body });
  assert.equal((await set({ withdrawnFromSexEducation: 'yes' })).status, 400);
  assert.equal((await set({ withdrawnFromSexEducation: true }, other.id)).status, 403);
  assert.equal((await set({ withdrawnFromSexEducation: true })).status, 200);
  assert.equal(store.users.get(pupils[0].id)!.withdrawnFromSexEducation, true);
  assert.equal((await call('PATCH', `/v1/classes/${cls.id}/students/${teacher.id}`, { as: teacher.id, body: { withdrawnFromSexEducation: true } })).status, 404, 'staff are not pupils');

  // Releases: hold a course back, then open it all again.
  await call('POST', `/v1/classes/${cls.id}/releases`, { as: teacher.id, body: { courseId: 'respect-first', moduleId: 'signals', releaseAt: '2026-12-10T09:00:00Z' } });
  assert.equal(store.releases.length, 1);
  assert.equal((await call('DELETE', `/v1/classes/${cls.id}/releases?course=nope`, { as: teacher.id })).status, 400);
  assert.equal((await call('DELETE', `/v1/classes/${cls.id}/releases?course=respect-first`, { as: teacher.id })).status, 204);
  assert.equal(store.releases.length, 0);

  // Removing a pupil deletes their account.
  assert.equal((await call('DELETE', `/v1/classes/${cls.id}/students/${pupils[1].id}`, { as: teacher.id })).status, 204);
  assert.equal(store.users.has(pupils[1].id), false);

  // Deleting a class deletes its pupils too, but not its teacher.
  assert.equal((await call('DELETE', `/v1/classes/${cls.id}`, { as: other.id })).status, 403);
  assert.equal((await call('DELETE', `/v1/classes/${cls.id}`, { as: teacher.id })).status, 204);
  assert.equal(store.classes.has(cls.id), false);
  assert.equal(store.users.has(pupils[0].id), false);
  assert.equal(store.users.has(teacher.id), true);
  const log = (await call('GET', `/v1/orgs/${org.id}/audit-log`, { as: admin.id })).body as any;
  for (const action of ['class-renamed', 'withdrawal-changed', 'course-opened', 'pupil-removed', 'class-deleted']) {
    assert.ok(log.entries.some((e: any) => e.action === action), action);
  }
});

test('an admin can export the whole school, and delete it by typing its name', async () => {
  const ctx = setup();
  const { call, admin, teacher, org, store, pupils } = ctx;
  store.setCredential(teacher.id, 'teacher@example.org', 'scrypt$1$1$1$x$y');
  assert.equal((await call('GET', `/v1/orgs/${org.id}/export`, { as: teacher.id })).status, 403);
  const exported = await call('GET', `/v1/orgs/${org.id}/export`, { as: admin.id });
  assert.equal(exported.status, 200);
  const data = exported.body as any;
  assert.equal(data.people.length, 5);
  assert.equal(data.classes[0].students.length, 3);
  assert.doesNotMatch(JSON.stringify(data), /scrypt/, 'no password hashes');

  const school = (await register(ctx)).body as any;
  assert.equal((await call('DELETE', `/v1/orgs/${org.id}`, { as: admin.id, body: { confirmName: 'Example' } })).status, 400);
  assert.equal((await call('DELETE', `/v1/orgs/${org.id}`, { as: teacher.id, body: { confirmName: 'Example Academy' } })).status, 403);
  assert.equal((await call('DELETE', `/v1/orgs/${org.id}`, { as: admin.id, body: { confirmName: 'Example Academy' } })).status, 204);
  assert.equal(store.orgs.has(org.id), false);
  for (const id of [admin.id, teacher.id, ...pupils.map((p) => p.id)]) assert.equal(store.users.has(id), false);
  assert.equal(store.classes.size, 0);
  assert.equal(store.audit.some((e) => e.orgId === org.id), false);
  assert.equal(store.orgs.has(school.orgId), true, 'other schools are untouched');
  assert.equal((await call('GET', '/v1/me', { as: admin.id })).status, 401);
});

test('sign-in routes are rate limited, by address and by email', async () => {
  const ctx = setup();
  await register(ctx);
  const login = (ip: string) => ctx.router.handle({ method: 'POST', path: '/v1/auth/email', query: new URLSearchParams(), body: { email: 'head@hillside.example', password: 'wrong password!' }, token: undefined, ip });
  for (let i = 0; i < 10; i++) assert.equal((await login(`10.0.0.${i}`)).status, 401);
  assert.equal((await login('10.0.1.1')).status, 429, 'too many tries for one email, from anywhere');
  ctx.clock.advance(16);
  assert.equal((await login('10.0.1.1')).status, 401, 'the window has passed');

  // A whole class joining from one school address is fine.
  const join = (n: number) => ctx.router.handle({ method: 'POST', path: '/v1/auth/class-code', query: new URLSearchParams(), body: { code: ctx.cls.code, displayName: `Pupil ${n}`, ageBand: '13to15' }, token: undefined, ip: '192.0.2.7' });
  for (let i = 0; i < 35; i++) assert.equal((await join(i)).status, 201);
  // Up to 300 joins to one class in ten minutes, however many addresses they come from.
  const joinFrom = (n: number) => ctx.router.handle({ method: 'POST', path: '/v1/auth/class-code', query: new URLSearchParams(), body: { code: ctx.cls.code, displayName: `Pupil ${n}`, ageBand: '13to15' }, token: undefined, ip: `198.51.100.${n % 250}` });
  for (let i = 35; i < 300; i++) assert.equal((await joinFrom(i)).status, 201);
  assert.equal((await joinFrom(300)).status, 429, 'a class code that has got out can’t flood the class');
  const other = ctx.store.createClass(ctx.org.id, ctx.teacher.id, 'Year 10');
  const toOther = await ctx.router.handle({ method: 'POST', path: '/v1/auth/class-code', query: new URLSearchParams(), body: { code: other.code, displayName: 'New', ageBand: '13to15' }, token: undefined, ip: '192.0.2.7' });
  assert.equal(toOther.status, 201, 'other classes are unaffected');
  ctx.clock.advance(11);
  assert.equal((await joinFrom(301)).status, 201, 'the window has passed');
});

test('data survives a restart, and expired things are tidied away', async () => {
  const ctx = setup();
  const school = (await register(ctx)).body as any;
  await ctx.call('POST', '/v1/attempts', { as: ctx.pupils[0].id, body: { id: crypto.randomUUID(), scenarioId: Object.keys((await import('./helpers.ts')).content.scenarios)[0], optionIndex: 0 } });
  await ctx.call('POST', '/v1/trial/sessions');

  const dir = mkdtempSync(join(tmpdir(), 'gc-'));
  try {
    const file = join(dir, 'data', 'store.json');
    saveStore(ctx.store, file);
    assert.doesNotMatch(readFileSync(file, 'utf8'), new RegExp(school.refreshToken), 'refresh tokens are kept only as hashes');
    const again = new MemoryStore(() => ctx.clock.now());
    assert.equal(loadStore(again, file), true);
    assert.deepEqual(again.snapshot(), ctx.store.snapshot());
    assert.equal(again.credentialByEmail('head@hillside.example')!.userId, school.userId);
    assert.equal(loadStore(new MemoryStore(), join(dir, 'missing.json')), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }

  ctx.clock.advance(61 * 24 * 60);
  ctx.store.purge();
  assert.equal(ctx.store.trialSessions.size, 0);
  assert.equal(ctx.store.refreshTokens.size, 0, 'sign-ins unused for 60 days are gone');
});

test('over HTTP: every change is saved, reads are not, and the address comes from the proxy only when trusted', async () => {
  const ctx = setup();
  let saves = 0;
  const seen: (string | undefined)[] = [];
  const original = ctx.router.handle.bind(ctx.router);
  ctx.router.handle = (req) => (seen.push(req.ip), original(req));
  for (const trustProxy of [false, true]) {
    const server = createServer(listener(ctx.router, { trustProxy, onWrite: () => saves++ }));
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address() as { port: number };
    const base = `http://127.0.0.1:${port}`;
    await fetch(`${base}/v1/catalogue`, { headers: { 'x-forwarded-for': '203.0.113.9' } });
    await fetch(`${base}/v1/trial/sessions`, { method: 'POST', headers: { 'x-forwarded-for': '203.0.113.9' } });
    server.close();
  }
  assert.equal(saves, 2, 'one save per POST, none for GETs');
  assert.deepEqual(seen.map((ip) => (ip === '203.0.113.9' ? 'proxy' : 'socket')), ['socket', 'socket', 'proxy', 'proxy']);
});

test('activity: a summary of the last 7 days, the latest 100, and every entry ever to download', async () => {
  const { call, store, org, admin, teacher, clock } = setup();
  for (let i = 0; i < 3; i++) store.log(teacher.id, org.id, 'class-renamed', `c${i}`);
  clock.advance(8 * 24 * 60); // a week and a day later
  for (let i = 0; i < 150; i++) store.log(admin.id, org.id, i % 2 ? 'invite-created' : 'class-created', `x${i}`);
  store.log(teacher.id, org.id, 'class-renamed', 'latest');
  const total = store.audit.filter((e) => e.orgId === org.id).length;

  const log = (await call('GET', `/v1/orgs/${org.id}/audit-log`, { as: admin.id })).body as any;
  assert.equal(log.total, total);
  assert.equal(log.entries.length, 100);
  assert.equal(log.entries[0].target, 'latest', 'newest first');
  assert.equal(log.entries[0].actor, 'Teacher T');
  assert.equal(log.summary.changes, 151, 'only the last 7 days');
  assert.deepEqual(log.summary.actions.slice(0, 2).map((a: any) => [a.action, a.count]), [['class-created', 75], ['invite-created', 75]]);
  assert.deepEqual(log.summary.people.map((p: any) => [p.actor, p.count]), [['Admin A', 150], ['Teacher T', 1]]);

  const everything = (await call('GET', `/v1/orgs/${org.id}/audit-log?all=true`, { as: admin.id })).body as any;
  assert.equal(everything.entries.length, total, 'every entry, however old');
  assert.equal(everything.entries.at(-1).target, store.audit.find((e) => e.orgId === org.id)!.target, 'oldest last');
  assert.equal(store.audit.at(-1)!.action, 'activity-downloaded', 'the download is itself recorded');
  assert.equal((await call('GET', `/v1/orgs/${org.id}/audit-log?all=true`, { as: teacher.id })).status, 403);
});

test('private modules are never shown by name, and only counted once enough pupils have answered', async () => {
  // The fixture's module, made private.
  const quiet = structuredClone(content);
  quiet.courses.find((c) => c.id === 'respect-first')!.modules.find((m) => m.id === 'signals')!.private = true;
  const { call, store, org, cls, teacher, admin, pupils } = setup({ content: quiet });
  const answer = (as: string) => call('POST', '/v1/attempts', { as, body: { id: randomUUID(), scenarioId: 'respect-first/one', optionIndex: 0 } });
  const results = async () => (await call('GET', `/v1/classes/${cls.id}/results`, { as: teacher.id })).body as any;
  await call('PATCH', `/v1/orgs/${org.id}/settings`, { as: admin.id, body: { perStudentDetail: true } });

  // One pupil has opened it, and nothing says so, even with names switched on.
  assert.equal((await answer(pupils[0].id)).status, 201);
  let seen = await results();
  assert.deepEqual([seen.scenarios, seen.episodes], [[], []]);
  assert.ok(seen.perStudent.length > 0);
  for (const pupil of seen.perStudent) assert.deepEqual(pupil.answers, {});

  // With enough answers, the class is counted together, and still nobody is named.
  for (const p of pupils.slice(1)) await answer(p.id);
  for (let i = pupils.length; i < MIN_GROUP; i++) {
    const u = store.createUser({ displayName: `Pupil ${i + 1}`, ageBand: '13to15', authProvider: 'dev' });
    store.addMember(u.id, org.id, 'student');
    store.joinClass(cls.id, u.id);
    await answer(u.id);
  }
  seen = await results();
  assert.equal(seen.scenarios[0].answered, MIN_GROUP);
  for (const pupil of seen.perStudent) assert.deepEqual(pupil.answers, {});

  // Nor does the school's download. The pupil's own has everything.
  const school = (await call('GET', `/v1/orgs/${org.id}/export`, { as: admin.id })).body as any;
  assert.deepEqual([school.attempts, school.privateAttemptsLeftOut], [[], MIN_GROUP]);
  assert.equal(((await call('GET', '/v1/me/export', { as: pupils[0].id })).body as any).attempts.length, 1);
});
