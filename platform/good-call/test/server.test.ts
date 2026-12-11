// The parts around the API: saving in the background, the health check, the headers
// on every reply, and many people using it at the same moment over real HTTP.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Agent, createServer, request, type Server } from 'node:http';
import { mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { listener } from '../server/src/http.ts';
import { MemoryStore } from '../server/src/store.ts';
import { Saver } from '../server/src/persist.ts';
import { content, setup } from './helpers.ts';

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

async function serve(server: Server): Promise<string> {
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('no port');
  return `http://127.0.0.1:${address.port}`;
}

test('saves are gathered up, happen after a change, and a flush writes what is left', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'gc-save-'));
  try {
    const file = join(dir, 'data', 'store.json');
    const store = new MemoryStore();
    const saver = new Saver(store, file, 30);
    store.createOrg('First', 'school');
    for (let i = 0; i < 50; i++) saver.changed();
    await wait(120);
    assert.equal(JSON.parse(readFileSync(file, 'utf8')).orgs.length, 1, 'saved once the changes settled');
    const firstSave = saver.lastSavedAt;

    store.createOrg('Second', 'school');
    saver.changed();
    await saver.flush();
    assert.equal(JSON.parse(readFileSync(file, 'utf8')).orgs.length, 2, 'flush writes straight away');
    assert.notEqual(saver.lastSavedAt, firstSave);
    await saver.flush(); // nothing left: does nothing
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a save that fails is reported, tried again, and recovers', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'gc-save-'));
  try {
    // A file where the folder should be, so the save can't be written.
    const blocked = join(dir, 'blocked');
    writeFileSync(blocked, 'not a folder');
    const store = new MemoryStore();
    const saver = new Saver(store, join(blocked, 'store.json'), 10);
    const errors = console.error;
    console.error = () => {};
    try {
      saver.changed();
      await assert.rejects(saver.flush());
      assert.ok(saver.lastError);
    } finally {
      console.error = errors;
    }
    // The folder can be made now: the next save works and clears the error.
    rmSync(blocked);
    mkdirSync(blocked);
    await saver.flush();
    assert.equal(saver.lastError, null);
    assert.ok(JSON.parse(readFileSync(join(blocked, 'store.json'), 'utf8')).version);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('health check, security headers, and bad addresses', async () => {
  const { router } = setup();
  let healthy = true;
  const server = createServer(listener(router, { health: () => ({ ok: healthy }) }));
  const base = await serve(server);
  try {
    let res = await fetch(`${base}/health`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
    healthy = false;
    assert.equal((await fetch(`${base}/health`)).status, 503);

    res = await fetch(`${base}/v1/catalogue`);
    assert.equal(res.status, 401);
    for (const [name, value] of Object.entries({ 'x-content-type-options': 'nosniff', 'x-frame-options': 'DENY', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' })) {
      assert.equal(res.headers.get(name), value, name);
    }
    assert.match(res.headers.get('content-security-policy') ?? '', /default-src 'none'/);

    res = await fetch(`${base}/v1/classes/%E0%A4%A/results`);
    assert.equal(res.status, 400, 'a badly encoded address is the caller’s mistake, not a server error');
    assert.deepEqual(await res.json(), { error: 'invalid_path' });

    res = await fetch(`${base}/v1/attempts`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"id":' });
    assert.equal(res.status, 400);
    res = await fetch(`${base}/v1/attempts`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: 'x'.repeat(70 * 1024) });
    assert.equal(res.status, 413);
  } finally {
    server.close();
  }
});

test('a whole year group at once over real HTTP: every pupil joins and every answer counts once', async () => {
  const ctx = setup();
  let saves = 0;
  const server = createServer(listener(ctx.router, { trustProxy: true, onWrite: () => saves++ }));
  const base = await serve(server);
  // Kept-alive connections, as from the proxy in front of the server in production.
  // (Hundreds of new connections at the same instant overflow the operating system's
  // queue for them, which on a Mac holds 128.)
  const agent = new Agent({ keepAlive: true, maxSockets: 32 });
  const post = (path: string, body: unknown, token?: string) =>
    new Promise<{ status: number; data: any }>((done, fail) => {
      const text = JSON.stringify(body);
      const headers: Record<string, string> = { 'content-type': 'application/json', 'content-length': String(Buffer.byteLength(text)), 'x-forwarded-for': '198.51.100.20' };
      if (token) headers.authorization = `Bearer ${token}`;
      const req = request(base + path, { method: 'POST', headers, agent }, (res) => {
        let reply = '';
        res.setEncoding('utf8');
        res.on('data', (d) => (reply += d));
        res.on('end', () => done({ status: res.statusCode ?? 0, data: reply ? JSON.parse(reply) : null }));
      });
      req.on('error', fail);
      req.end(text);
    });
  const scenarioIds = content.courses[0].modules[0].scenarios;
  try {
    // Well over the old limit of 120 joins in ten minutes from one address.
    const PUPILS = 200;
    const results = await Promise.all(
      Array.from({ length: PUPILS }, async (_, i) => {
        const joined = await post('/v1/auth/class-code', { code: ctx.cls.code, displayName: `Pupil ${i}`, ageBand: '13to15' });
        assert.equal(joined.status, 201, JSON.stringify(joined.data));
        const answers = await Promise.all(
          scenarioIds.flatMap((scenarioId) => {
            const attempt = { id: randomUUID(), scenarioId, optionIndex: content.scenarios[scenarioId].options[0].index };
            return [post('/v1/attempts', attempt, joined.data.token), post('/v1/attempts', attempt, joined.data.token)];
          }),
        );
        for (const a of answers) assert.ok(a.status === 200 || a.status === 201, JSON.stringify(a.data));
        // Two renewals at once: both work, so neither request signs the pupil out.
        const renewals = await Promise.all([1, 2].map(() => post('/v1/auth/refresh', { refreshToken: joined.data.refreshToken })));
        assert.deepEqual(renewals.map((r) => r.status), [200, 200]);
        return joined.data.userId as string;
      }),
    );
    assert.equal(new Set(results).size, PUPILS);
    for (const id of results) {
      assert.equal(ctx.store.attemptsOf(id).length, scenarioIds.length, 'each answer saved once');
      assert.equal(ctx.store.firstAnswers(id).size, scenarioIds.length);
    }
    assert.equal(ctx.store.studentsOf(ctx.cls.id).length, PUPILS + ctx.pupils.length);
    assert.ok(saves > 0);

    // Wrong codes are still limited, without blocking the right one.
    let refused = 0;
    for (let i = 0; i < 35; i++) if ((await post('/v1/auth/class-code', { code: 'WRONG1', displayName: 'X', ageBand: '13to15' })).status === 429) refused++;
    assert.equal(refused, 5, 'thirty wrong codes, then refused');
  } finally {
    agent.destroy();
    server.close();
  }
});

test('the free trial reads public content: no account, nothing stored, and cacheable', async () => {
  const ctx = setup();
  const server = createServer(listener(ctx.router, {}));
  const base = await serve(server);
  const before = JSON.stringify(ctx.store.snapshot());
  try {
    const res = await fetch(`${base}/v1/public/catalogue?ageBand=13to15`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('cache-control') ?? '', /^public, max-age=300/);
    const etag = res.headers.get('etag');
    assert.ok(etag);
    const catalogue = await res.json();
    const course = catalogue.courses[0];
    assert.equal(course.modules[0].open, true);
    assert.ok(course.modules.slice(1).every((m: any) => !m.open && !m.words), 'only the first episode is open');

    // Asked again with the ETag: nothing to send.
    const again = await fetch(`${base}/v1/public/catalogue?ageBand=13to15`, { headers: { 'if-none-match': etag! } });
    assert.equal(again.status, 304);
    assert.equal(await again.text(), '');
    // As a CDN sends it: weak, and among others.
    const weak = await fetch(`${base}/v1/public/catalogue?ageBand=13to15`, { headers: { 'if-none-match': `"old", W/${etag}` } });
    assert.equal(weak.status, 304);
    assert.equal((await fetch(`${base}/v1/public/catalogue?ageBand=13to15`, { headers: { 'if-none-match': '"old"' } })).status, 200);

    const episode = await fetch(`${base}/v1/public/episodes/${course.id}/${course.modules[0].id}?ageBand=13to15`);
    assert.equal(episode.status, 200);
    assert.ok((await episode.json()).scenarios.length > 0);
    if (course.modules[1]) assert.equal((await fetch(`${base}/v1/public/episodes/${course.id}/${course.modules[1].id}?ageBand=13to15`)).status, 403, 'the rest needs a class');
    assert.equal((await fetch(`${base}/v1/public/episodes/no-such-course/x?ageBand=13to15`)).status, 404);
    assert.equal((await fetch(`${base}/v1/public/catalogue?ageBand=nope`)).status, 400);

    // Different ages see different courses, each with its own ETag.
    const adult = await fetch(`${base}/v1/public/catalogue?ageBand=adult`);
    assert.notEqual(adult.headers.get('etag'), etag);
    assert.ok((await adult.json()).courses.length >= catalogue.courses.length);

    // Signed-in replies are still never cached.
    assert.equal((await fetch(`${base}/v1/catalogue`)).headers.get('cache-control'), 'no-store');
    assert.equal(JSON.stringify(ctx.store.snapshot()), before, 'nothing stored');
  } finally {
    server.close();
  }
});
