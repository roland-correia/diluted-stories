import { test } from 'node:test';
import assert from 'node:assert/strict';
import { secureStorage } from '../client/src/secure-storage.ts';
import { SIGN_IN_KEYS, SyncClient } from '../client/src/sync.ts';

/** A store that takes a moment, as a phone's does, and can be made to refuse. */
function store(start: Record<string, string> = {}) {
  const data = new Map(Object.entries(start));
  const wait = () => new Promise((r) => setTimeout(r, 1));
  const s = {
    data,
    refuse: false,
    async getItem(key: string) {
      await wait();
      if (s.refuse) throw new Error('locked');
      return data.get(key) ?? null;
    },
    async setItem(key: string, value: string) {
      await wait();
      if (s.refuse) throw new Error('locked');
      data.set(key, value);
    },
    async removeItem(key: string) {
      await wait();
      if (s.refuse) throw new Error('locked');
      data.delete(key);
    },
  };
  return s;
}
const installed = { 'gc-installed': '1' };
const make = (plain: ReturnType<typeof store>, secure: ReturnType<typeof store>) => secureStorage({ plain, secure, keys: SIGN_IN_KEYS });

test('a sign-in is kept only in secure storage, and everything else only in ordinary storage', async () => {
  const [plain, secure] = [store(installed), store()];
  const s = make(plain, secure);
  await s.setItem('gc-token', 'T');
  await s.setItem('gc-refresh', 'R');
  await s.setItem('gc-progress', 'P');
  assert.deepEqual([...secure.data], [['gc-token', 'T'], ['gc-refresh', 'R']]);
  assert.deepEqual([...plain.data], [['gc-installed', '1'], ['gc-progress', 'P']]);
  assert.equal(await s.getItem('gc-token'), 'T');
  await s.removeItem('gc-token');
  assert.equal(await s.getItem('gc-token'), null);
  assert.equal(secure.data.has('gc-token'), false);
});

test('someone signed in before an update stays signed in, and their sign-in moves across', async () => {
  const [plain, secure] = [store({ 'gc-token': 'old', 'gc-refresh': 'oldR', 'gc-me': '{}' }), store()];
  const s = make(plain, secure);
  assert.equal(await s.getItem('gc-token'), 'old');
  assert.equal(await s.getItem('gc-refresh'), 'oldR');
  assert.deepEqual([...secure.data], [['gc-token', 'old'], ['gc-refresh', 'oldR']]);
  assert.equal(plain.data.has('gc-token') || plain.data.has('gc-refresh'), false);
  assert.equal(plain.data.get('gc-me'), '{}');
});

test('a sign-in left in the Keychain by a deleted app is not used by a new install', async () => {
  const secure = store({ 'gc-token': 'left', 'gc-refresh': 'leftR' });
  const s = make(store(), secure);
  assert.equal(await s.getItem('gc-token'), null);
  assert.equal(secure.data.size, 0);
  await s.setItem('gc-token', 'new');
  assert.equal(await s.getItem('gc-token'), 'new');
});

test('opening the app again keeps the sign-in', async () => {
  const [plain, secure] = [store(), store()];
  await make(plain, secure).setItem('gc-token', 'T');
  assert.equal(await make(plain, secure).getItem('gc-token'), 'T');
});

test('if secure storage refuses, the sign-in is kept and moves across later', async () => {
  const [plain, secure] = [store(installed), store({ 'gc-token': 'stale' })];
  const s = make(plain, secure);
  secure.refuse = true;
  await s.setItem('gc-token', 'newest');
  assert.equal(await s.getItem('gc-token'), 'newest');
  secure.refuse = false;
  assert.equal(await s.getItem('gc-token'), 'newest');
  assert.equal(secure.data.get('gc-token'), 'newest');
  assert.equal(plain.data.has('gc-token'), false);
});

test('reading and saving at the same moment never brings back an old sign-in', async () => {
  const [plain, secure] = [store({ ...installed, 'gc-token': 'old' }), store()];
  const s = make(plain, secure);
  await Promise.all([s.getItem('gc-token'), s.setItem('gc-token', 'new'), s.getItem('gc-token')]);
  assert.equal(await s.getItem('gc-token'), 'new');
  assert.equal(plain.data.has('gc-token'), false);
});

test('the app\'s own client signs in and out through it, leaving nothing behind', async () => {
  const [plain, secure] = [store(), store()];
  const client = new SyncClient({ base: 'http://x', storage: make(plain, secure), newId: () => 'id', fetch: async () => ({ status: 200, json: async () => ({}) }) });
  await client.setSession('T', 'R');
  assert.equal(await client.token(), 'T');
  assert.equal([...plain.data.values()].some((v) => v === 'T' || v === 'R'), false);
  await client.signOut();
  assert.equal(await client.token(), null);
  assert.equal(secure.data.size, 0);
});
