// A pupil getting back into their own account with a code from their teacher: the
// same account and answers, once, for the right pupil only.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { MemoryStore } from '../server/src/store.ts';
import { content, setup } from './helpers.ts';

async function joined() {
  const ctx = setup();
  const join = async (displayName: string) =>
    (await ctx.call('POST', '/v1/auth/class-code', { body: { code: ctx.cls.code, displayName, ageBand: '13to15' } })).body as { token: string; refreshToken: string; userId: string };
  const sam = await join('Sam K');
  const make = (as: string, pupil = sam.userId, cls = ctx.cls.id) => ctx.call('POST', `/v1/classes/${cls}/students/${pupil}/return-code`, { as });
  const comeBack = (code: string) => ctx.call('POST', '/v1/auth/return', { body: { code } });
  return { ...ctx, join, sam, make, comeBack };
}

/** The status and error code of a call, whether it is thrown or returned. */
async function outcome(promise: Promise<any>) {
  try {
    const res = await promise;
    return { status: res.status ?? 200, error: res.body?.error, body: res.body };
  } catch (e: any) {
    return { status: e.status, error: e.code ?? e.message, body: undefined };
  }
}

test('a return code opens the same account with its answers, once, however it is typed', async () => {
  const { call, teacher, sam, make, comeBack, store } = await joined();
  const scenarioId = Object.keys(content.scenarios)[0];
  await call('POST', '/v1/attempts', { token: sam.token, body: { id: randomUUID(), scenarioId, optionIndex: 0 } });
  const before = (await call('GET', '/v1/me/progress', { token: sam.token })).body as any;
  assert.ok(before.answers[scenarioId]);
  const people = store.users.size;

  const { code } = (await make(teacher.id)).body as { code: string };
  const back = (await comeBack(` ${code.toLowerCase().replace('-', ' ')} `)).body as any;
  assert.equal(back.userId, sam.userId);
  assert.equal(back.displayName, 'Sam K');
  assert.equal(back.ageBand, '13to15');
  assert.equal(store.users.size, people, 'no new pupil is made');
  assert.deepEqual((await call('GET', '/v1/me/progress', { token: back.token })).body, before);

  const again = await outcome(comeBack(code));
  assert.equal(again.status, 404);
  assert.equal(again.error, 'unknown_return_code');
});

test('coming back signs out the old phone, and the new one stays signed in', async () => {
  const { call, teacher, sam, make, comeBack } = await joined();
  const { code } = (await make(teacher.id)).body as { code: string };
  const back = (await comeBack(code)).body as any;
  assert.equal((await outcome(call('POST', '/v1/auth/refresh', { body: { refreshToken: sam.refreshToken } }))).status, 401);
  assert.equal((await outcome(call('POST', '/v1/auth/refresh', { body: { refreshToken: back.refreshToken } }))).status, 200);
});

test('codes run out after a day, are replaced by a newer one, and go with the account', async () => {
  const { teacher, sam, make, comeBack, clock, store } = await joined();
  const first = (await make(teacher.id)).body as { code: string };
  const second = (await make(teacher.id)).body as { code: string };
  assert.equal((await outcome(comeBack(first.code))).status, 404, 'the newer code replaces it');
  clock.advance(24 * 60);
  assert.equal((await outcome(comeBack(second.code))).status, 404, 'run out');

  const third = (await make(teacher.id)).body as { code: string };
  store.deleteUser(sam.userId);
  assert.equal(store.returnCodes.size, 0);
  assert.equal((await outcome(comeBack(third.code))).status, 404);
});

test("only the class's teacher or an admin of its school can make one, and only for a pupil in the class", async () => {
  const { call, store, org, teacher, admin, pupils, sam, make } = await joined();
  assert.equal((await outcome(make(admin.id))).status, 201);
  assert.equal((await outcome(make(pupils[0].id))).status, 403, 'not a pupil, even a classmate');
  assert.equal((await outcome(make(sam.userId))).status, 403, 'not the pupil themselves');

  const other = store.createUser({ displayName: 'Other T', ageBand: 'adult', authProvider: 'dev' });
  store.addMember(other.id, org.id, 'teacher');
  assert.equal((await outcome(make(other.id))).status, 403, "not another teacher's class");
  const theirs = store.createClass(org.id, other.id, 'Year 10');
  assert.equal((await outcome(make(other.id, sam.userId, theirs.id))).status, 404, 'not through a class they are not in');
  // Staff have their own reset codes: this never opens a staff account.
  assert.equal((await outcome(make(admin.id, teacher.id))).status, 404);
  const reset = store.createResetCode(teacher.id);
  assert.equal((await outcome(call('POST', '/v1/auth/return', { body: { code: reset.code } }))).status, 404);
});

test('making and using a code are both in the activity log, without the code', async () => {
  const { teacher, org, sam, make, comeBack, store } = await joined();
  const { code } = (await make(teacher.id)).body as { code: string };
  await comeBack(code);
  const log = store.auditOf(org.id).slice(-2);
  assert.deepEqual(log.map((e) => [e.action, e.actorId, e.target]), [['return-code-created', teacher.id, sam.userId], ['pupil-returned', sam.userId, sam.userId]]);
  assert.ok(!JSON.stringify(store.snapshot()).includes(code.replace('-', '')) && !JSON.stringify(store.snapshot()).includes(code), 'the code itself is never kept');
});

test('guessing is limited, and a whole class coming back at once is not', async () => {
  const { teacher, join, make, comeBack } = await joined();
  const pupils = await Promise.all(Array.from({ length: 60 }, (_, i) => join(`Pupil ${i}`)));
  const codes = await Promise.all(pupils.map(async (p) => ((await make(teacher.id, p.userId)).body as any).code as string));
  const back = await Promise.all(codes.map((c) => outcome(comeBack(c))));
  assert.deepEqual(back.map((b) => b.body?.userId), pupils.map((p) => p.userId), 'each code opens its own account');
  const guesses = [];
  for (let i = 0; i < 31; i++) guesses.push((await outcome(comeBack('AAAAA-AAAAA'))).status);
  assert.deepEqual([...new Set(guesses.slice(0, 30))], [404]);
  assert.equal(guesses[30], 429);
});

test('codes survive a restart, and older saved data without any still loads', async () => {
  const { teacher, sam, make, store, clock } = await joined();
  const { code } = (await make(teacher.id)).body as { code: string };
  const saved = JSON.parse(JSON.stringify(store.snapshot()));
  const restarted = new MemoryStore(clock.now);
  restarted.restore(structuredClone(saved));
  assert.equal(restarted.takeReturnCode(code), sam.userId);
  delete saved.returnCodes;
  const older = new MemoryStore(clock.now);
  older.restore(saved);
  assert.equal(older.returnCodes.size, 0);
});
