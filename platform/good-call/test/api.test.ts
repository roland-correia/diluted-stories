import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { content as fixture, setup } from './helpers.ts';
import { listener } from '../server/src/http.ts';
import { MIN_GROUP } from '../server/src/app.ts';
import { visibleCourses, type Content } from '../server/src/content.ts';

const ids = (courses: any[]) => courses.flatMap((c) => c.modules.map((m: any) => `${c.id}/${m.id}`));

test('a trial needs no account and opens only the first module', async () => {
  const { call } = setup();
  const trial = await call('POST', '/v1/trial/sessions');
  assert.equal(trial.status, 201);
  const token = (trial.body as any).token;

  const cat = await call('GET', '/v1/catalogue?ageBand=13to15', { token });
  const course = (cat.body as any).courses.find((c: any) => c.id === 'respect-first');
  assert.deepEqual(course.modules.map((m: any) => [m.id, m.open]), [['signals', true]]);
  assert.ok(!(cat.body as any).courses.some((c: any) => c.id === 'consent'), 'adult course hidden from 13-15');

  assert.equal((await call('GET', '/v1/episodes/respect-first/signals?ageBand=13to15', { token })).status, 200);
  assert.equal((await call('GET', '/v1/episodes/consent/touch?ageBand=13to15', { token })).status, 403);
  // A trial cannot save answers.
  const attempt = await call('POST', '/v1/attempts', { token, body: { id: randomUUID(), scenarioId: 'respect-first/one', optionIndex: 1 } });
  assert.equal(attempt.status, 403);
});

test('joining by class code makes a pupil in that class, never an adult', async () => {
  const { call, cls, store } = setup();
  assert.equal((await call('POST', '/v1/auth/class-code', { body: { code: 'NOPE99', displayName: 'Sam K', ageBand: '13to15' } })).status, 404);
  assert.equal((await call('POST', '/v1/auth/class-code', { body: { code: cls.code, displayName: 'Sam K', ageBand: 'adult' } })).status, 400);
  assert.equal((await call('POST', '/v1/auth/class-code', { body: { code: cls.code, displayName: '', ageBand: '13to15' } })).status, 400);

  const joined = await call('POST', '/v1/auth/class-code', { body: { code: cls.code.toLowerCase(), displayName: 'Sam K', ageBand: '13to15' } });
  assert.equal(joined.status, 201);
  const userId = (joined.body as any).userId;
  assert.equal(store.membership(userId, cls.orgId)?.role, 'student');
  assert.deepEqual(store.classesOf(userId).map((c) => c.id), [cls.id]);
  const me = await call('GET', '/v1/me', { token: (joined.body as any).token });
  assert.equal((me.body as any).user.displayName, 'Sam K');
});

test('the catalogue leaves out hidden groups, older modules and withdrawn sex education', async () => {
  const { call, pupils, admin, org, store } = setup();
  const pupil = pupils[0].id;
  const see = async () => ids(((await call('GET', '/v1/catalogue', { as: pupil })).body as any).courses);

  assert.deepEqual(await see(), ['respect-first/signals']);

  // The app shows articles, games and spaces for the same age as the modules.
  const age = async () => ((await call('GET', '/v1/catalogue', { as: pupil })).body as any).age;
  assert.equal(await age(), 13);

  // A 16+ pupil in a 16+ school sees the 16+ module too.
  store.users.get(pupil)!.ageBand = '16to17';
  assert.deepEqual(await see(), ['respect-first/signals'], 'the school band still limits it');
  assert.equal(await age(), 13);
  await call('PATCH', `/v1/orgs/${org.id}/settings`, { as: admin.id, body: { ageBand: '16+' } });
  assert.deepEqual(await see(), ['respect-first/signals', 'respect-first/porn']);
  assert.equal(await age(), 16);

  // Withdrawn from sex education: the sex education module goes.
  store.users.get(pupil)!.withdrawnFromSexEducation = true;
  assert.deepEqual(await see(), ['respect-first/signals']);

  // Hidden by the school: the whole course goes.
  const hide = await call('PATCH', `/v1/orgs/${org.id}/course-visibility`, { as: admin.id, body: { course: 'respect-first', shown: false } });
  assert.equal(hide.status, 200);
  assert.deepEqual(await see(), []);
  assert.equal((await call('GET', '/v1/episodes/respect-first/signals', { as: pupil })).status, 404);

  // Another admin, whose screen is out of date, shows a different group: this one stays hidden.
  const other = await call('PATCH', `/v1/orgs/${org.id}/course-visibility`, { as: admin.id, body: { course: 'consent', shown: true } });
  assert.deepEqual(other.body, { hidden: ['respect-first'] });
  assert.deepEqual(await see(), []);

  const change = async (body: object, as = admin.id) => (await call('PATCH', `/v1/orgs/${org.id}/course-visibility`, { as, body })).status;
  assert.equal(await change({ course: 'not-a-course', shown: false }), 400);
  assert.equal(await change({ course: 'respect-first' }), 400);
  assert.equal(await change({ course: 'respect-first', shown: true }, pupil), 403);
  assert.deepEqual(await see(), [], 'none of those changed anything');
});

test('attempts are idempotent, the first answer counts, and the verdict comes from the content', async () => {
  const { call, pupils } = setup();
  const as = pupils[0].id;
  const id = randomUUID();

  const first = await call('POST', '/v1/attempts', { as, body: { id, scenarioId: 'respect-first/one', optionIndex: 0, msToAnswer: 4200, call: 'best' } });
  assert.equal(first.status, 201);
  assert.deepEqual((first.body as any).counted, { optionIndex: 0, call: 'risky' }, 'a "call" sent by the device is ignored');

  const retry = await call('POST', '/v1/attempts', { as, body: { id, scenarioId: 'respect-first/one', optionIndex: 0 } });
  assert.equal(retry.status, 200, 'the same id again is a retry, not a new attempt');

  const second = await call('POST', '/v1/attempts', { as, body: { id: randomUUID(), scenarioId: 'respect-first/one', optionIndex: 1 } });
  assert.equal(second.status, 201);
  assert.equal((second.body as any).attempt.isFirst, false);
  assert.deepEqual((second.body as any).counted, { optionIndex: 0, call: 'risky' }, 'the first answer still counts');

  const progress = await call('GET', '/v1/me/progress', { as });
  assert.deepEqual(Object.keys((progress.body as any).answers), ['respect-first/one']);
  assert.deepEqual((progress.body as any).episodesDone, []);
  await call('POST', '/v1/attempts', { as, body: { id: randomUUID(), scenarioId: 'respect-first/two', optionIndex: 0 } });
  assert.deepEqual(((await call('GET', '/v1/me/progress', { as })).body as any).episodesDone, ['respect-first/signals']);

  // Someone else reusing the id is refused.
  assert.equal((await call('POST', '/v1/attempts', { as: pupils[1].id, body: { id, scenarioId: 'respect-first/one', optionIndex: 1 } })).status, 409);
  // Bad input.
  assert.equal((await call('POST', '/v1/attempts', { as, body: { id: 'not-a-uuid', scenarioId: 'respect-first/one', optionIndex: 1 } })).status, 400);
  assert.equal((await call('POST', '/v1/attempts', { as, body: { id: randomUUID(), scenarioId: 'respect-first/one', optionIndex: 3 } })).status, 400);
  assert.equal((await call('POST', '/v1/attempts', { as, body: { id: randomUUID(), scenarioId: 'respect-first/one', optionIndex: '1' } })).status, 400);
  assert.equal((await call('POST', '/v1/attempts', { as, body: { id: randomUUID(), scenarioId: 'nope/none', optionIndex: 1 } })).status, 404);
  // A scenario the pupil cannot see is treated as missing.
  assert.equal((await call('POST', '/v1/attempts', { as, body: { id: randomUUID(), scenarioId: 'consent/four', optionIndex: 0 } })).status, 404);
});

test('a teacher releases episodes; pupils cannot open them early', async () => {
  const { call, teacher, pupils, cls, clock } = setup();
  const as = pupils[0].id;
  const tomorrow = new Date(clock.now().getTime() + 24 * 3600_000).toISOString();

  // With no releases set, the course is open.
  assert.equal((await call('GET', '/v1/episodes/respect-first/signals', { as })).status, 200);

  assert.equal((await call('POST', `/v1/classes/${cls.id}/releases`, { as, body: { courseId: 'respect-first', moduleId: 'signals', releaseAt: tomorrow } })).status, 403, 'pupils cannot release');
  const release = await call('POST', `/v1/classes/${cls.id}/releases`, { as: teacher.id, body: { courseId: 'respect-first', moduleId: 'signals', releaseAt: tomorrow } });
  assert.equal(release.status, 201);

  assert.equal((await call('GET', '/v1/episodes/respect-first/signals', { as })).status, 403);
  assert.equal((await call('POST', '/v1/attempts', { as, body: { id: randomUUID(), scenarioId: 'respect-first/one', optionIndex: 1 } })).status, 403);
  const cat = ((await call('GET', '/v1/catalogue', { as })).body as any).courses[0].modules[0];
  assert.equal(cat.open, false);

  clock.advance(24 * 60);
  assert.equal((await call('GET', '/v1/episodes/respect-first/signals', { as })).status, 200);

  assert.equal((await call('POST', `/v1/classes/${cls.id}/releases`, { as: teacher.id, body: { courseId: 'respect-first', moduleId: 'nope', releaseAt: tomorrow } })).status, 400);
  assert.equal((await call('POST', `/v1/classes/${cls.id}/releases`, { as: teacher.id, body: { courseId: 'respect-first', moduleId: 'signals', releaseAt: 'soon' } })).status, 400);
});

/** The fixture, with a question written twice: one version for ages 13 to 15, and one for 16 and over. */
function twoVersions(): Content {
  const content = structuredClone(fixture);
  const [one] = [content.scenarios['respect-first/one']];
  content.scenarios['respect-first/one'] = { ...one, maxAge: 15 };
  content.scenarios['respect-first/one-older'] = { ...one, id: 'respect-first/one-older', minAge: 16, title: 'One, for older pupils' };
  const signals = content.courses[0].modules[0];
  signals.scenarios = ['respect-first/one', 'respect-first/one-older', 'respect-first/two'];
  signals.learned = [
    { from: 'one', text: 'For younger pupils.' },
    { from: 'one-older', text: 'For older pupils.' },
    { from: 'two', text: 'For everyone.' },
  ];
  return content;
}

test('each age gets the version written for it, and never both', async () => {
  const content = twoVersions();
  const at = (age: number) => visibleCourses(content, { hiddenCourses: [], orgAge: 18, userAge: age, withdrawnFromSexEducation: false })[0]?.modules[0];
  assert.deepEqual(at(13).scenarios, ['respect-first/one', 'respect-first/two']);
  assert.deepEqual(at(16).scenarios, ['respect-first/one-older', 'respect-first/two']);
  assert.deepEqual(at(18).scenarios, ['respect-first/one-older', 'respect-first/two']);
  assert.equal(at(0), undefined, 'nothing is written for under-13s');
  assert.deepEqual(at(13).learned.map((l) => l.text), ['For younger pupils.', 'For everyone.']);
  assert.deepEqual(at(16).learned.map((l) => l.text), ['For older pupils.', 'For everyone.']);

  const { call, pupils, store, org, cls, teacher } = setup({ content });
  store.settingsOf(org.id).ageBand = '16+';
  const [younger, older] = pupils;
  store.users.get(older.id)!.ageBand = '16to17';
  const answer = (as: string, scenarioId: string) => call('POST', '/v1/attempts', { as, body: { id: randomUUID(), scenarioId, optionIndex: 1 } });
  assert.equal((await answer(younger.id, 'respect-first/one-older')).status, 404, "a version for older pupils can't be answered");
  assert.equal((await answer(older.id, 'respect-first/one')).status, 404, "nor one for younger pupils");
  const catalogue = async (as: string) => ((await call('GET', '/v1/catalogue', { as })).body as any).courses[0].modules[0].ids;
  assert.deepEqual(await catalogue(younger.id), ['respect-first/one', 'respect-first/two']);
  assert.deepEqual(await catalogue(older.id), ['respect-first/one-older', 'respect-first/two']);

  // Each finishes the module with their own two questions, and the class's results count both.
  for (const [who, first] of [[younger, 'respect-first/one'], [older, 'respect-first/one-older']] as const) {
    assert.equal((await answer(who.id, first)).status, 201);
    assert.equal((await answer(who.id, 'respect-first/two')).status, 201);
    assert.deepEqual(((await call('GET', '/v1/me/progress', { as: who.id })).body as any).episodesDone, ['respect-first/signals']);
  }
  const results = (await call('GET', `/v1/classes/${cls.id}/results`, { as: teacher.id })).body as any;
  assert.deepEqual(results.episodes.map((e: any) => [e.module, e.completed]), [['signals', 2]]);
});

test('a release for a module that no longer exists holds nothing back', async () => {
  const { call, pupils, store, cls, teacher, admin, org } = setup();
  store.setRelease({ classId: cls.id, courseId: 'respect-first', moduleId: 'moved-away', releaseAt: '2027-01-01T00:00:00Z' });
  assert.equal((await call('GET', '/v1/episodes/respect-first/signals', { as: pupils[0].id })).status, 200);
  assert.deepEqual(((await call('GET', `/v1/classes/${cls.id}`, { as: teacher.id })).body as any).releases, []);
  // The same for a hidden group: the switches only send back groups that exist.
  store.settingsOf(org.id).hiddenCourses = ['moved-away', 'consent'];
  assert.deepEqual(((await call('GET', `/v1/dashboards/org?org=${org.id}`, { as: admin.id })).body as any).hiddenCourses, ['consent']);
});

test('a class sees how questions went when they came back, once enough pupils have had a recap', async () => {
  const { call, teacher, pupils, cls, org, store, clock } = setup();
  const answer = (as: string, scenarioId: string, optionIndex: number) => call('POST', '/v1/attempts', { as, body: { id: randomUUID(), scenarioId, optionIndex } });
  const cameBack = async () => ((await call('GET', `/v1/classes/${cls.id}/results`, { as: teacher.id })).body as any).cameBack;
  const everyone = [...pupils];
  for (const name of ['Pupil Four', 'Pupil Five']) {
    const u = store.createUser({ displayName: name, ageBand: '13to15', authProvider: 'dev' });
    store.addMember(u.id, org.id, 'student');
    store.joinClass(cls.id, u.id);
    everyone.push(u);
  }
  // Two of the five make the good call (option 1) the first time.
  for (const [i, p] of everyone.entries()) assert.equal((await answer(p.id, 'respect-first/one', i < 2 ? 1 : 0)).status, 201);
  assert.equal(await cameBack(), null, 'nothing has come back');

  // Again the same day, on another phone, is not coming back.
  for (const p of everyone) await answer(p.id, 'respect-first/one', 1);
  assert.equal(await cameBack(), null);

  // Three days later, four of them have a recap: still too few to show.
  clock.advance(3 * 24 * 60);
  for (const p of everyone.slice(0, 4)) await answer(p.id, 'respect-first/one', 1);
  assert.equal(await cameBack(), null);
  await answer(everyone[4].id, 'respect-first/one', 0);
  assert.deepEqual(await cameBack(), { first: 2 / 5, now: 4 / 5 });

  // The latest time counts, and the first answers are as they were.
  clock.advance(3 * 24 * 60);
  await answer(everyone[4].id, 'respect-first/one', 1);
  assert.deepEqual(await cameBack(), { first: 2 / 5, now: 1 });
  const results = (await call('GET', `/v1/classes/${cls.id}/results`, { as: teacher.id })).body as any;
  assert.equal(results.scenarios.find((s: any) => s.scenarioId === 'respect-first/one').goodCallRate, 2 / 5);
});

test('class results hide small groups, never rank, and show names only where the school allows', async () => {
  const { call, teacher, pupils, cls, admin, org, store } = setup();
  for (const p of pupils) await call('POST', '/v1/attempts', { as: p.id, body: { id: randomUUID(), scenarioId: 'respect-first/one', optionIndex: 0 } });

  let results = (await call('GET', `/v1/classes/${cls.id}/results`, { as: teacher.id })).body as any;
  assert.equal(results.students, 3);
  assert.equal(results.scenarios[0].answered, 3);
  assert.equal(results.scenarios[0].goodCallRate, null, `fewer than ${MIN_GROUP} answers: no rate`);
  assert.equal(results.scenarios[0].mostChosenWeaker, null);
  assert.equal(results.perStudent, undefined);
  assert.ok(!JSON.stringify(results).match(/rank|leader|top/i));

  // Two more pupils join and answer.
  for (const name of ['Pupil Four', 'Pupil Five']) {
    const u = store.createUser({ displayName: name, ageBand: '13to15', authProvider: 'dev' });
    store.addMember(u.id, org.id, 'student');
    store.joinClass(cls.id, u.id);
    await call('POST', '/v1/attempts', { as: u.id, body: { id: randomUUID(), scenarioId: 'respect-first/one', optionIndex: 1 } });
  }
  results = (await call('GET', `/v1/classes/${cls.id}/results`, { as: teacher.id })).body as any;
  assert.equal(results.scenarios[0].goodCallRate, 2 / 5);
  assert.equal(results.scenarios[0].mostChosenWeaker, 'Keep going.');
  assert.deepEqual(results.notStarted, []);

  await call('PATCH', `/v1/orgs/${org.id}/settings`, { as: admin.id, body: { perStudentDetail: true } });
  results = (await call('GET', `/v1/classes/${cls.id}/results`, { as: teacher.id })).body as any;
  assert.equal(results.perStudent.length, 5);

  // Pupils, and teachers of other classes, cannot see it.
  assert.equal((await call('GET', `/v1/classes/${cls.id}/results`, { as: pupils[0].id })).status, 403);
  const other = store.createUser({ displayName: 'Other Teacher', ageBand: 'adult', authProvider: 'dev' });
  store.addMember(other.id, org.id, 'teacher');
  assert.equal((await call('GET', `/v1/classes/${cls.id}/results`, { as: other.id })).status, 403);
  // The admin can.
  assert.equal((await call('GET', `/v1/dashboards/teacher?class=${cls.id}`, { as: admin.id })).status, 200);
});

test('school settings: admins only, all-or-nothing, and the coach needs a confirmed DSL', async () => {
  const { call, admin, teacher, org, store } = setup();
  const settings = (body: unknown, as = admin.id) => call('PATCH', `/v1/orgs/${org.id}/settings`, { as, body });
  const staff = (userId: string, body: unknown) => call('PATCH', `/v1/orgs/${org.id}/staff/${userId}`, { as: admin.id, body });

  assert.equal((await settings({ ageBand: '16+' }, teacher.id)).status, 403);

  // One bad field and nothing changes.
  assert.equal((await settings({ ageBand: '16+', sessionLimitMinutes: 99 })).status, 400);
  assert.equal(store.settingsOf(org.id).ageBand, '13+');

  // No safeguarding lead: no coach.
  assert.equal((await staff(admin.id, { isDsl: false })).status, 200);
  assert.equal(store.settingsOf(org.id).dsl, undefined);
  assert.equal((await settings({ coachEnabled: true })).status, 409, 'no DSL');

  // A lead is chosen from the staff, and must confirm it themselves.
  assert.equal((await staff(teacher.id, { isDsl: true })).status, 200);
  assert.equal((await settings({ coachEnabled: true })).status, 409, 'chosen but not confirmed');
  assert.equal((await call('POST', `/v1/orgs/${org.id}/dsl/confirm`, { as: admin.id })).status, 403, 'only the lead confirms');
  const me = (await call('GET', '/v1/me', { as: teacher.id })).body as any;
  assert.equal(me.org.dslToConfirm, true);
  assert.equal((await call('POST', `/v1/orgs/${org.id}/dsl/confirm`, { as: teacher.id })).status, 200);
  assert.equal((await settings({ coachEnabled: true })).status, 200);
  assert.equal(store.settingsOf(org.id).coachEnabled, true);
  // Only the lead sees flags.
  assert.equal((await call('GET', `/v1/orgs/${org.id}/flags`, { as: teacher.id })).status, 200);
  assert.equal((await call('GET', `/v1/orgs/${org.id}/flags`, { as: admin.id })).status, 403);

  // A new lead switches the coach off until they confirm; there is only ever one.
  assert.equal((await staff(admin.id, { isDsl: true })).status, 200);
  assert.equal(store.settingsOf(org.id).coachEnabled, false);
  assert.equal(store.membership(teacher.id, org.id)!.isDsl, false);

  const log = (await call('GET', `/v1/orgs/${org.id}/audit-log`, { as: admin.id })).body as any;
  assert.ok(log.entries.some((e: any) => e.action === 'settings-changed'));
  assert.ok(log.entries.some((e: any) => e.action === 'dsl-confirmed'));
  assert.equal(log.entries[0].action, 'staff-changed', 'newest first');
  assert.equal(log.entries[0].actor, 'Admin A');
  assert.equal((await call('GET', `/v1/orgs/${org.id}/audit-log`, { as: teacher.id })).status, 403);

  const dash = (await call('GET', `/v1/dashboards/org?org=${org.id}`, { as: admin.id })).body as any;
  assert.deepEqual(dash.dsl, { name: 'Admin A', confirmed: false });
  assert.equal(dash.students, 3);
});

test('a pupil can export and delete their own data', async () => {
  const { call, pupils, store } = setup();
  const as = pupils[0].id;
  await call('POST', '/v1/attempts', { as, body: { id: randomUUID(), scenarioId: 'respect-first/one', optionIndex: 1 } });
  await call('PATCH', '/v1/me/settings', { as, body: { coachStyle: 'calm', breaks: '15' } });
  assert.equal((await call('PATCH', '/v1/me/settings', { as, body: { breaks: '10' } })).status, 400);

  const exported = (await call('GET', '/v1/me/export', { as })).body as any;
  assert.equal(exported.user.coachStyle, 'calm');
  assert.equal(exported.attempts.length, 1);

  assert.equal((await call('DELETE', '/v1/me', { as })).status, 204);
  assert.equal(store.users.has(as), false);
  assert.equal([...store.attempts.values()].filter((a) => a.userId === as).length, 0);
  assert.equal((await call('GET', '/v1/me', { as })).status, 401);
});

test('tokens: tampered, expired and wrong-kind tokens are refused', async () => {
  const { call, tokens, pupils, clock } = setup();
  const good = tokens.sign(pupils[0].id, 'user');
  assert.equal((await call('GET', '/v1/me', { token: good })).status, 200);
  assert.equal((await call('GET', '/v1/me')).status, 401);
  // Change a character that carries signature bits, so the tamper is always real.
  const flip = (c: string) => (c === 'A' ? 'B' : 'A');
  assert.equal((await call('GET', '/v1/me', { token: good.slice(0, -3) + flip(good.at(-3)!) + good.slice(-2) })).status, 401);
  // Another spelling of the same signature, using the last character's spare bits, is refused too.
  const last = good.at(-1)!;
  const sibling = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'[('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'.indexOf(last)) | 1];
  assert.notEqual(sibling, last);
  assert.equal((await call('GET', '/v1/me', { token: good.slice(0, -1) + sibling })).status, 401);
  const [h, , s] = good.split('.');
  const forged = Buffer.from(JSON.stringify({ sub: pupils[1].id, kind: 'user', exp: 9e9 })).toString('base64url');
  assert.equal((await call('GET', '/v1/me', { token: `${h}.${forged}.${s}` })).status, 401);
  assert.equal((await call('GET', '/v1/me', { token: tokens.sign('x', 'trial') })).status, 403);
  clock.advance(16);
  assert.equal((await call('GET', '/v1/me', { token: good })).status, 401, 'access tokens last 15 minutes');
});

test('dev login is off unless asked for', async () => {
  const { router, admin } = setup();
  const res = await router.handle({ method: 'POST', path: '/v1/auth/dev-login', query: new URLSearchParams(), body: { userId: admin.id }, token: undefined });
  assert.equal(res.status, 200);
  const { createApp } = await import('../server/src/app.ts');
  const { MemoryStore } = await import('../server/src/store.ts');
  const { Tokens } = await import('../server/src/tokens.ts');
  const { content, FakeProvider } = await import('./helpers.ts');
  const off = createApp({ store: new MemoryStore(), content, tokens: new Tokens('x'), provider: new FakeProvider() });
  const refused = await off.handle({ method: 'POST', path: '/v1/auth/dev-login', query: new URLSearchParams(), body: { userId: admin.id }, token: undefined });
  assert.equal(refused.status, 404);
});

test('over HTTP: JSON in and out, bad JSON, unknown routes, wrong methods and allowed origins', async () => {
  const { router } = setup();
  const server = createServer(listener(router, { allowedOrigins: ['http://localhost:8081'] }));
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  try {
    const trial = await fetch(`${base}/v1/trial/sessions`, { method: 'POST' });
    assert.equal(trial.status, 201);
    assert.equal(trial.headers.get('cache-control'), 'no-store');
    assert.ok((await trial.json()).token);

    const badJson = await fetch(`${base}/v1/auth/class-code`, { method: 'POST', body: '{nope', headers: { 'content-type': 'application/json' } });
    assert.equal(badJson.status, 400);
    assert.equal((await fetch(`${base}/v1/nothing`)).status, 404);
    assert.equal((await fetch(`${base}/v1/trial/sessions`)).status, 405);
    const big = await fetch(`${base}/v1/auth/class-code`, { method: 'POST', body: 'x'.repeat(70_000) });
    assert.equal(big.status, 413);

    const preflight = await fetch(`${base}/v1/me`, { method: 'OPTIONS', headers: { origin: 'http://localhost:8081' } });
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers.get('access-control-allow-origin'), 'http://localhost:8081');
    const other = await fetch(`${base}/v1/me`, { method: 'OPTIONS', headers: { origin: 'https://elsewhere.example' } });
    assert.equal(other.status, 403);
    assert.equal(other.headers.get('access-control-allow-origin'), null);
    const plain = await fetch(`${base}/v1/trial/sessions`, { method: 'POST', headers: { origin: 'https://elsewhere.example' } });
    assert.equal(plain.headers.get('access-control-allow-origin'), null, 'no CORS header for other sites');
    const signOut = await fetch(`${base}/v1/auth/sign-out`, { method: 'POST', body: '{}', headers: { origin: 'http://localhost:8081' } });
    assert.equal(signOut.status, 204);
    assert.equal(signOut.headers.get('access-control-allow-origin'), 'http://localhost:8081');
  } finally {
    server.close();
  }
});

test('refresh tokens: replaced ones stop after a minute, expire, and go when the account is deleted', async () => {
  const { call, cls, clock, store } = setup();
  const joined = (await call('POST', '/v1/auth/class-code', { body: { code: cls.code, displayName: 'Sam K', ageBand: '13to15' } })).body as any;
  assert.ok(joined.refreshToken);
  assert.ok(![...store.refreshTokens.keys()].includes(joined.refreshToken), 'only a hash is kept');

  const renewed = await call('POST', '/v1/auth/refresh', { body: { refreshToken: joined.refreshToken } });
  assert.equal(renewed.status, 200);
  const next = (renewed.body as any).refreshToken;
  assert.notEqual(next, joined.refreshToken);
  // A reply lost on a poor connection, or two renewals at once: the old one still works briefly.
  const retried = await call('POST', '/v1/auth/refresh', { body: { refreshToken: joined.refreshToken } });
  assert.equal(retried.status, 200, 'still works within the minute');
  assert.notEqual((retried.body as any).refreshToken, next, 'with a new token of its own');
  clock.advance(1.05);
  assert.equal((await call('POST', '/v1/auth/refresh', { body: { refreshToken: joined.refreshToken } })).status, 401, 'refused after the minute');
  assert.equal((await call('POST', '/v1/auth/refresh', { body: { refreshToken: next } })).status, 200, 'the new one is unaffected');
  assert.equal((await call('POST', '/v1/auth/refresh', { body: {} })).status, 400);
  assert.equal((await call('GET', '/v1/me', { token: (renewed.body as any).token })).status, 200);

  // Sign-out revokes it at once, with no minute's grace.
  const third = (await call('POST', '/v1/auth/refresh', { body: { refreshToken: (retried.body as any).refreshToken } })).body as any;
  assert.equal((await call('POST', '/v1/auth/sign-out', { body: { refreshToken: third.refreshToken } })).status, 204);
  assert.equal((await call('POST', '/v1/auth/refresh', { body: { refreshToken: third.refreshToken } })).status, 401);

  // Expiry.
  const again = (await call('POST', '/v1/auth/class-code', { body: { code: cls.code, displayName: 'Ali B', ageBand: '13to15' } })).body as any;
  clock.advance(61 * 24 * 60);
  assert.equal((await call('POST', '/v1/auth/refresh', { body: { refreshToken: again.refreshToken } })).status, 401);

  // Account deletion.
  const last = (await call('POST', '/v1/auth/class-code', { body: { code: cls.code, displayName: 'Jo C', ageBand: '13to15' } })).body as any;
  await call('DELETE', '/v1/me', { token: last.token });
  assert.equal((await call('POST', '/v1/auth/refresh', { body: { refreshToken: last.refreshToken } })).status, 401);
});
