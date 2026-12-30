import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { createCommunity, PAGE } from '../server/src/community/routes.ts';
import { CommunityStore, DECLINED_DAYS } from '../server/src/community/store.ts';
import { rules } from '../../../apps/good-call/src/lib/community.ts';

const KEY = 'a-long-made-up-key-for-tests-1';
const KEY2 = 'a-long-made-up-key-for-tests-2';
const FINE = 'Bedtime has been hard all week but a story helped us.';

function open() {
  let now = Date.parse('2026-12-30T09:00:00Z');
  const store = new CommunityStore(() => new Date(now));
  const router = createCommunity({ store, moderators: new Map([['Ana', KEY], ['Bo', KEY2]]) });
  const call = async (method: string, path: string, o: { token?: string; body?: unknown; ip?: string } = {}) => {
    const url = new URL(path, 'http://x');
    const r = await router.handle({ method, path: url.pathname, query: url.searchParams, body: o.body, token: o.token, ip: o.ip ?? '1.1.1.1' });
    return { status: r.status, body: r.body as any, raw: r.raw, headers: r.headers };
  };
  const join = async () => (await call('POST', '/v1/community/members', { body: { adult: true } })).body.token as string;
  const write = (token: string, text = FINE, parentId?: string) => call('POST', '/v1/community/parenting/posts', { token, body: parentId ? { text, parentId } : { text } });
  const decide = (id: string, body: object, token = KEY) => call('POST', `/v1/community/moderation/posts/${id}`, { token, body });
  const read = async (token?: string) => (await call('GET', '/v1/community/parenting/posts', { token })).body.posts as any[];
  return { store, call, join, write, decide, read, tick: (minutes: number) => (now += minutes * 60_000) };
}

test('nothing appears until a moderator has read it', async () => {
  const c = open();
  const [a, b] = [await c.join(), await c.join()];
  const post = await c.write(a);
  assert.equal(post.status, 201);
  assert.equal(post.body.status, 'waiting');
  assert.deepEqual(await c.read(), []);
  assert.deepEqual(await c.read(b), []);
  assert.equal((await c.read(a))[0].status, 'waiting', 'its writer can see it is waiting');
  assert.equal((await c.decide(post.body.id, { decision: 'approve' })).status, 204);
  const [seen] = await c.read(b);
  assert.deepEqual([seen.text, seen.mine, seen.status], [FINE, false, 'live']);
  assert.match(seen.alias, /^[A-Z][a-z]+ [A-Z][a-z]+ \d\d$/);
  assert.ok(!('memberId' in seen), 'no id that could link posts to a member');
});

test('the filter runs on the server too, so skipping the page changes nothing', async () => {
  const c = open();
  const token = await c.join();
  for (const [text, kind] of [
    ['My husband Darren never helps with bedtime at all', 'name'],
    ['Call me on 07700 900123 if you want to talk more', 'contact'],
    ['Have a look at www.example.com for the best offers', 'link'],
    ['hi', 'length'],
    ['a'.repeat(1501), 'length'],
  ]) {
    const r = await c.write(token, text);
    assert.equal(r.status, 422, text.slice(0, 40));
    assert.ok(r.body.problems.some((p: any) => p.kind === kind));
  }
  assert.equal(c.store.posts.size, 0);
  // Words only: anything else in the request is refused.
  assert.equal((await c.call('POST', '/v1/community/parenting/posts', { token, body: { text: FINE, image: 'data:image/png;base64,AA' } })).body.error, 'text_only');
  assert.equal((await c.call('POST', '/v1/community/parenting/posts', { token, body: { text: { a: 1 } } })).status, 400);
});

test('adults only, and only in the spaces that have a community', async () => {
  const c = open();
  assert.equal((await c.call('POST', '/v1/community/members', { body: {} })).status, 400);
  assert.equal((await c.call('POST', '/v1/community/members', { body: { adult: 'yes' } })).status, 400);
  assert.equal((await c.write('not-a-token')).status, 401);
  assert.equal((await c.call('GET', '/v1/community/equality/posts')).status, 404);
});

test('a report hides a post at once; one a moderator has kept stays up', async () => {
  const c = open();
  const [a, b, d] = [await c.join(), await c.join(), await c.join()];
  const { id } = (await c.write(a)).body;
  await c.decide(id, { decision: 'approve' });
  const report = (token: string, reason = 'unkind') => c.call('POST', `/v1/community/posts/${id}/report`, { token, body: { reason } });
  assert.equal((await report(b, 'toString')).status, 400);
  assert.equal((await report(b)).status, 204);
  assert.deepEqual(await c.read(d), []);
  const queue = (await c.call('GET', '/v1/community/moderation/queue', { token: KEY })).body;
  assert.deepEqual(queue.posts[0].reports, ['It is unkind, hateful or foul']);
  await c.decide(id, { decision: 'approve' });
  assert.equal((await c.read(d)).length, 1);
  assert.equal((await report(d)).status, 204);
  assert.equal((await c.read(b)).length, 1, 'reports alone cannot silence someone a moderator has kept');
  assert.equal((await c.call('GET', '/v1/community/moderation/queue', { token: KEY })).body.waiting, 1, 'but it is read again');
  await c.decide(id, { decision: 'decline', rule: rules[2].title });
  assert.deepEqual(await c.read(b), []);
});

test('a declined writer learns which rule, and can ask for one more look', async () => {
  const c = open();
  const a = await c.join();
  const { id } = (await c.write(a)).body;
  assert.equal((await c.decide(id, { decision: 'decline' })).status, 400, 'a rule must be given');
  await c.decide(id, { decision: 'decline', rule: rules[0].title });
  assert.equal((await c.read(a))[0].rule, rules[0].title);
  const appeal = () => c.call('POST', `/v1/community/posts/${id}/appeal`, { token: a });
  assert.equal((await appeal()).status, 204);
  assert.equal((await c.read(a))[0].status, 'waiting');
  await c.decide(id, { decision: 'decline', rule: rules[0].title }, KEY2);
  assert.equal((await appeal()).status, 409);
  assert.deepEqual(c.store.decisions.map((d) => d.moderator), ['Ana', 'Bo']);
  c.tick((DECLINED_DAYS + 1) * 24 * 60);
  c.store.purge();
  assert.equal(c.store.posts.size, 0);
});

test('someone who may be in danger is read first', async () => {
  const c = open();
  const a = await c.join();
  await c.write(a);
  c.tick(5);
  const r = await c.write(a, 'I feel like I want to end my life some days');
  assert.equal(r.body.needsHelp, true);
  const { posts } = (await c.call('GET', '/v1/community/moderation/queue', { token: KEY })).body;
  assert.equal(posts[0].id, r.body.id);
  assert.equal(posts[0].urgent, true);
});

test('people can delete what they wrote, and only that; leaving deletes everything', async () => {
  const c = open();
  const [a, b] = [await c.join(), await c.join()];
  const { id } = (await c.write(a)).body;
  await c.decide(id, { decision: 'approve' });
  const reply = (await c.write(b, 'We had the same with ours last winter.', id)).body;
  await c.decide(reply.id, { decision: 'approve' });
  assert.equal((await c.read())[0].replies.length, 1);
  assert.equal((await c.write(b, 'A reply to a reply is not allowed here.', reply.id)).status, 404);
  assert.equal((await c.call('DELETE', `/v1/community/posts/${id}`, { token: b })).status, 403);
  // Reported, then deleted by its writer: off show, but moderators still see it.
  await c.call('POST', `/v1/community/posts/${reply.id}/report`, { token: a, body: { reason: 'danger' } });
  await c.call('DELETE', `/v1/community/posts/${reply.id}`, { token: b });
  assert.equal((await c.read(b))[0].replies.length, 0);
  assert.equal((await c.call('GET', '/v1/community/moderation/queue', { token: KEY })).body.posts[0].status, 'withdrawn');
  await c.decide(reply.id, { decision: 'approve' });
  assert.ok(!c.store.posts.has(reply.id));
  assert.equal((await c.call('DELETE', '/v1/community/members/me', { token: a })).status, 204);
  assert.deepEqual(await c.read(), []);
  assert.equal((await c.call('GET', '/v1/community/members/me', { token: a })).status, 401);
  assert.ok(!JSON.stringify(c.store.snapshot()).includes(FINE));
});

test('moderation needs a key, and guessing is limited', async () => {
  const c = open();
  const a = await c.join();
  const { id } = (await c.write(a)).body;
  assert.equal((await c.decide(id, { decision: 'approve' }, a)).status, 401);
  for (let i = 0; i < 30; i++) await c.call('GET', '/v1/community/moderation/queue', { token: `guess-${i}`, ip: '9.9.9.9' });
  assert.equal((await c.call('GET', '/v1/community/moderation/queue', { token: 'guess', ip: '9.9.9.9' })).status, 429);
  assert.equal((await c.call('GET', '/v1/community/moderation/queue', { token: KEY, ip: '9.9.9.9' })).status, 200, 'the real key still works');
  // Two moderators at the same moment: one decision counts.
  const both = await Promise.all([c.decide(id, { decision: 'approve' }), c.decide(id, { decision: 'decline', rule: rules[0].title }, KEY2)]);
  assert.deepEqual(both.map((r) => r.status), [204, 409]);
  // A person stopped from posting can still read and delete.
  const second = (await c.write(a)).body.id;
  await c.decide(second, { decision: 'decline', rule: rules[5].title, block: true });
  assert.equal((await c.write(a)).body.error, 'blocked');
  assert.equal((await c.call('DELETE', `/v1/community/posts/${second}`, { token: a })).status, 204);
});

test('posting is limited to six an hour', async () => {
  const c = open();
  const a = await c.join();
  const statuses: number[] = [];
  for (let i = 0; i < 8; i++) statuses.push((await c.write(a)).status);
  assert.deepEqual(statuses, [201, 201, 201, 201, 201, 201, 429, 429]);
  c.tick(61);
  assert.equal((await c.write(a)).status, 201);
});

test('pages show every post once, newest first, even when several share a moment', async () => {
  const c = open();
  for (let i = 0; i < 53; i++) {
    const { member } = c.store.addMember();
    const post = c.store.addPost({ space: 'parenting', member, text: `Post ${i}`, urgent: false });
    c.store.setStatus(post, 'live');
    if (i % 7 === 0) c.tick(1);
  }
  const seen: string[] = [];
  let before = '';
  for (let pages = 0; pages < 9; pages++) {
    const { posts, next } = (await c.call('GET', `/v1/community/parenting/posts${before && `?before=${encodeURIComponent(before)}`}`)).body;
    assert.ok(posts.length <= PAGE);
    seen.push(...posts.map((p: any) => p.text));
    if (!next) break;
    before = next;
  }
  assert.deepEqual(seen, Array.from({ length: 53 }, (_, i) => `Post ${52 - i}`));
  assert.equal((await c.call('GET', '/v1/community/parenting/posts?before=x')).status, 400);
});

test('everything survives a restart, and the token itself is never kept', async () => {
  const c = open();
  const a = await c.join();
  const { id } = (await c.write(a)).body;
  await c.decide(id, { decision: 'approve' });
  const saved = JSON.stringify(c.store.snapshot());
  assert.ok(!saved.includes(a));
  const again = new CommunityStore();
  again.restore(JSON.parse(saved));
  assert.equal(JSON.stringify(again.snapshot()), saved);
  assert.ok(again.memberByToken(a));
  assert.equal(again.page('parenting', null, 5).posts.length, 1);
});

test('it is off, and will not start without a moderator', () => {
  const main = resolve(import.meta.dirname, '../server/src/community/main.ts');
  const run = (env: Record<string, string>) => spawnSync(process.execPath, [main], { env: { PATH: process.env.PATH!, ...env }, encoding: 'utf8', timeout: 10_000 });
  assert.match(run({}).stderr, /The community is off/);
  assert.match(run({ COMMUNITY: 'on' }).stderr, /at least one moderator/);
  assert.match(run({ COMMUNITY: 'on', COMMUNITY_MODERATORS: 'Ana:short' }).stderr, /at least 24 characters/);
});
