import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { apiUrl } from '../client/src/api-url.ts';
import { MemoryKeyValue, SyncClient } from '../client/src/sync.ts';
import { setup } from './helpers.ts';

/** A fetch that goes straight to the app, and can be switched off like a lost connection. */
function wire(router: ReturnType<typeof setup>['router']) {
  const state = { online: true, failWith: 0, requests: 0 };
  const fetch = async (url: string, init: { method: string; headers: Record<string, string>; body?: string }) => {
    if (!state.online) throw new TypeError('Network request failed');
    state.requests += 1;
    if (state.failWith) return { status: state.failWith, json: async () => ({ error: 'busy' }) };
    const u = new URL(url);
    const auth = init.headers.authorization;
    const res = await router.handle({
      method: init.method,
      path: u.pathname,
      query: u.searchParams,
      body: init.body ? JSON.parse(init.body) : undefined,
      token: auth?.startsWith('Bearer ') ? auth.slice(7) : undefined,
    });
    return { status: res.status, json: async () => res.body };
  };
  return { state, fetch };
}

async function joined() {
  const ctx = setup();
  const net = wire(ctx.router);
  const storage = new MemoryKeyValue();
  const client = new SyncClient({ base: 'http://api.test/', storage, fetch: net.fetch, newId: randomUUID });
  const userId = await client.joinClass(ctx.cls.code, 'Sam K', '13to15');
  return { ...ctx, net, storage, client, userId };
}

test('answers made offline wait on the device, in order, and are sent once back online', async () => {
  const { client, net, store, userId } = await joined();
  net.state.online = false;
  await client.answer('respect-first/one', 0, 3000);
  await client.answer('respect-first/one', 1, 3000);
  await client.answer('respect-first/two', 0, 3000);
  assert.equal((await client.flush()).waiting, 3);
  assert.equal(store.firstAnswers(userId).size, 0);

  net.state.online = true;
  const result = await client.flush();
  assert.deepEqual(result, { sent: 3, dropped: 0, waiting: 0 });
  const counted = store.firstAnswers(userId);
  assert.equal(counted.get('respect-first/one')?.optionIndex, 0, 'the first answer, made offline, is the one that counts');
  assert.equal(counted.size, 2);
});

test('a send that is retried after the server saved it does not count twice', async () => {
  const { client, store, userId, storage } = await joined();
  // Answered, sent and saved, but the device never heard back, so it is still queued.
  const attempt = { id: randomUUID(), scenarioId: 'respect-first/one', optionIndex: 1, answeredAt: new Date().toISOString() };
  await storage.setItem('gc-pending-attempts', JSON.stringify([attempt]));
  await client.flush();
  await storage.setItem('gc-pending-attempts', JSON.stringify([attempt]));
  assert.deepEqual(await client.flush(), { sent: 1, dropped: 0, waiting: 0 });
  assert.equal([...store.attempts.values()].filter((a) => a.userId === userId).length, 1);
});

test('server trouble keeps answers waiting; a refused answer is dropped', async () => {
  const { client, net } = await joined();
  net.state.online = false;
  await client.answer('consent/four', 0); // not visible to this pupil: 404
  await client.answer('respect-first/one', 1);
  net.state.online = true;

  net.state.failWith = 503;
  assert.deepEqual(await client.flush(), { sent: 0, dropped: 0, waiting: 2 });
  net.state.failWith = 0;
  assert.deepEqual(await client.flush(), { sent: 1, dropped: 1, waiting: 0 });
});

test('answers made during a send are sent straight after it', async () => {
  const { client, store, userId } = await joined();
  await Promise.all([client.answer('respect-first/one', 1), client.answer('respect-first/two', 0)]);
  await client.flush();
  assert.equal(store.firstAnswers(userId).size, 2);
  assert.deepEqual(await client.pending(), []);
});

test('a damaged queue on the device is treated as empty', async () => {
  const { client, storage } = await joined();
  await storage.setItem('gc-pending-attempts', '{not json');
  assert.deepEqual(await client.pending(), []);
  assert.deepEqual(await client.flush(), { sent: 0, dropped: 0, waiting: 0 });
});

test('an expired access token is renewed once and the request retried', async () => {
  const { client, clock, store, userId, storage } = await joined();
  const firstRefresh = await storage.getItem('gc-refresh');
  clock.advance(20); // past the 15-minute access token
  await Promise.all([client.answer('respect-first/one', 1), client.answer('respect-first/two', 0)]);
  await client.flush();
  assert.equal(store.firstAnswers(userId).size, 2);
  const secondRefresh = await storage.getItem('gc-refresh');
  assert.ok(secondRefresh && secondRefresh !== firstRefresh, 'the refresh token was replaced');
  assert.equal(store.refreshTokens.size, 2, 'one renewal for both requests');
  clock.advance(2);
  store.purge();
  assert.equal(store.refreshTokens.size, 1, 'the old token is gone a minute later');
});

test('a sign-in that cannot be renewed signs the device out; answers wait, then go on sign-out', async () => {
  const ctx = setup();
  const net = wire(ctx.router);
  const storage = new MemoryKeyValue();
  let signedOut = 0;
  const client = new SyncClient({ base: 'http://api.test', storage, fetch: net.fetch, newId: randomUUID, onSignedOut: () => (signedOut += 1) });
  await client.joinClass(ctx.cls.code, 'Sam K', '13to15');
  ctx.store.refreshTokens.clear(); // as if it expired
  ctx.clock.advance(20);
  await client.answer('respect-first/one', 1);
  const result = await client.flush();
  assert.equal(result.waiting, 1);
  assert.equal(signedOut, 1);
  assert.equal(await client.token(), null);

  // Joining again makes a new account; the old account's answer is not sent under it.
  const newId = await client.joinClass(ctx.cls.code, 'Sam K', '13to15');
  assert.deepEqual(await client.pending(), []);
  assert.equal(ctx.store.firstAnswers(newId).size, 0);
});

test('signing out sends what it can, then forgets the sign-in and the queue', async () => {
  const { client, net, store, userId } = await joined();
  await client.answer('respect-first/one', 1);
  await client.flush();
  net.state.online = false;
  await client.answer('respect-first/two', 0);
  await client.signOut();
  assert.equal(await client.token(), null);
  assert.deepEqual(await client.pending(), []);
  assert.equal(store.firstAnswers(userId).size, 1);
});

test('after the account is deleted, the device forgets it without asking the server again', async () => {
  const { client, net, store, userId } = await joined();
  net.state.online = false;
  await client.answer('respect-first/one', 0);
  // The account is gone (as after DELETE /v1/me). Offline, any request would throw.
  store.deleteUser(userId);
  await client.forget();
  assert.equal(await client.token(), null);
  assert.deepEqual(await client.pending(), [], 'answers from the deleted account are not kept');
  net.state.online = true;
  assert.deepEqual(await client.flush(), { sent: 0, dropped: 0, waiting: 0 }, 'nothing left to send');
});

test("staff sign in through the same client; a pupil's waiting answers are never sent under a staff account", async () => {
  const ctx = await joined();
  ctx.net.state.online = false;
  const scenarioId = Object.keys((await import('./helpers.ts')).content.scenarios)[0];
  await ctx.client.answer(scenarioId, 0);
  ctx.net.state.online = true;

  const school = await ctx.client.signIn('/v1/schools', { schoolName: 'Hillside', name: 'Head H', email: 'head@hillside.example', password: 'correct horse battery' });
  assert.ok(school.orgId);
  assert.deepEqual(await ctx.client.pending(), [], 'the queue is cleared');
  const me = await ctx.client.request('GET', '/v1/me');
  assert.equal(me.data.org.name, 'Hillside');

  await assert.rejects(ctx.client.signIn('/v1/auth/email', { email: 'head@hillside.example', password: 'wrong password!' }), /invalid_credentials/);
  const again = await ctx.client.signIn('/v1/auth/email', { email: 'head@hillside.example', password: 'correct horse battery' });
  assert.equal(again.userId, school.userId);
});

test('a release build needs an HTTPS API address; development falls back to the local server', () => {
  assert.equal(apiUrl(undefined, true), 'http://localhost:8787');
  assert.equal(apiUrl('http://192.168.1.20:8787', true), 'http://192.168.1.20:8787');
  assert.equal(apiUrl('https://api.example.test', false), 'https://api.example.test');
  assert.throws(() => apiUrl(undefined, false), /not set/);
  assert.throws(() => apiUrl('', false), /not set/);
  assert.throws(() => apiUrl('http://api.example.test', false), /https/);
});
