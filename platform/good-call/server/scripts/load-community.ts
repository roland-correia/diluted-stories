// Many people using the community at once, against a real server process: everyone
// joins, writes, reads and reports while moderators work through the queue. Checks that
// nothing unread is ever shown, that no post is lost, and that all of it survives a
// restart. Run: npm run load:community (PEOPLE changes its size).

import { spawn, type ChildProcess } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { Agent, request } from 'node:http';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const PEOPLE = Number(process.env.PEOPLE ?? 1000);
const PORT = 8793;
const KEY = 'load-test-moderator-key-0001';
const folder = mkdtempSync(join(tmpdir(), 'gc-community-'));
const agent = new Agent({ keepAlive: true, maxSockets: 100 });
const times: number[] = [];

function start(): Promise<ChildProcess> {
  const child = spawn(process.execPath, [resolve(import.meta.dirname, '../src/community/main.ts')], {
    env: { ...process.env, COMMUNITY: 'on', COMMUNITY_MODERATORS: `Load:${KEY}`, COMMUNITY_DATA: join(folder, 'data.json'), PORT: String(PORT), TRUST_PROXY: 'true' },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  return new Promise((ready, fail) => {
    child.stdout!.once('data', () => ready(child));
    child.once('exit', (code) => fail(new Error(`server stopped (${code})`)));
  });
}
const stop = (child: ChildProcess) => new Promise<void>((done) => (child.removeAllListeners('exit'), child.once('exit', () => done()), child.kill('SIGTERM')));

function call(method: string, path: string, o: { token?: string; body?: unknown; ip?: number } = {}): Promise<{ status: number; body: any }> {
  const began = performance.now();
  return new Promise((done, fail) => {
    const body = o.body === undefined ? undefined : JSON.stringify(o.body);
    const n = o.ip ?? 0;
    const headers = { 'x-forwarded-for': `10.${(n >> 16) & 255}.${(n >> 8) & 255}.${n & 255}`, ...(o.token ? { authorization: `Bearer ${o.token}` } : {}), ...(body ? { 'content-type': 'application/json', 'content-length': Buffer.byteLength(body) } : {}) };
    const req = request({ port: PORT, method, path: `/v1/community${path}`, agent, headers }, (res) => {
      let text = '';
      res.on('data', (c) => (text += c)).on('end', () => (times.push(performance.now() - began), done({ status: res.statusCode!, body: text ? JSON.parse(text) : null })));
    });
    req.on('error', fail).end(body);
  });
}
const problems: string[] = [];
const expect = (ok: boolean, what: string) => ok || problems.push(what);

let server = await start();
const began = performance.now();
const approved = new Set<string>();
let writing = true;
const moderate = async () => {
  for (;;) {
    const { body } = await call('GET', '/moderation/queue', { token: KEY });
    if (!body.posts.length && !writing) return;
    await Promise.all(body.posts.map(async (p: any) => {
      approved.add(p.id);
      const r = await call('POST', `/moderation/posts/${p.id}`, { token: KEY, body: { decision: 'approve' } });
      expect(r.status === 204 || r.status === 409, `approve: ${r.status}`);
    }));
    if (!body.posts.length) await new Promise((r) => setTimeout(r, 20));
  }
};
const moderators = [moderate(), moderate()];
let written = 0;
await Promise.all(Array.from({ length: PEOPLE }, async (_, i) => {
  const joined = await call('POST', '/members', { body: { adult: true }, ip: i });
  expect(joined.status === 201, `join: ${joined.status}`);
  const token = joined.body.token;
  for (let n = 0; n < 3; n++) {
    const r = await call('POST', '/parenting/posts', { token, ip: i, body: { text: `Something that helped us this week was going out for a walk, day ${n}.` } });
    expect(r.status === 201, `write: ${r.status}`);
    if (r.status === 201) written += 1;
    const page = await call('GET', '/parenting/posts', { token, ip: i });
    expect(page.status === 200, `read: ${page.status}`);
    for (const p of page.body.posts) expect(p.mine || approved.has(p.id), 'an unread post was shown');
    expect((await call('POST', '/parenting/posts', { token, ip: i, body: { text: 'My husband Darren will not help us at all.' } })).status === 422, 'a name got through');
  }
}));
writing = false;
await Promise.all(moderators);
const seconds = (performance.now() - began) / 1000;

const count = async () => {
  const seen = new Set<string>();
  for (let before: string | null = ''; before !== null; ) {
    const { body }: { body: any } = await call('GET', `/parenting/posts${before && `?before=${encodeURIComponent(before)}`}`);
    for (const p of body.posts) seen.add(p.id);
    before = body.next;
  }
  return seen.size;
};
expect((await count()) === written, 'posts are missing');
await stop(server);
server = await start();
expect((await count()) === written, 'posts were lost in the restart');
await stop(server);
agent.destroy();
rmSync(folder, { recursive: true, force: true });

times.sort((a, b) => a - b);
console.log(`${PEOPLE} people, ${written} posts, ${times.length} requests in ${seconds.toFixed(1)} s. Middle ${times[times.length >> 1].toFixed(0)} ms, slowest 1% over ${times[Math.floor(times.length * 0.99)].toFixed(0)} ms.`);
for (const [what, n] of Object.entries(Object.groupBy(problems, (p) => p))) console.log(`PROBLEM ${what} (${n!.length})`);
process.exit(problems.length ? 1 : 0);
