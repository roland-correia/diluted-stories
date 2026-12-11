// A load test: starts a real API process, with its own data file, and acts out a busy
// lesson. Every pupil joins at once, reads the courses, answers an episode (sending each
// answer twice, as a phone on a poor connection does), checks their progress and renews
// their sign-in twice at the same moment, and asks the coach two questions. A staffroom
// signs in at once, and teachers and the admin read the dashboards throughout.
// Afterwards it checks that every answer was saved exactly once, restarts the server and
// checks again. Last, it stops the server in the middle of a burst of answers, as a
// deploy does, and checks that every answer the server said it had saved is still there.
//
//   npm run load                 600 pupils in 20 classes, all from one school address
//   PUPILS=2000 CLASSES=60 HISTORY=200000 npm run load
//
// HISTORY puts that many earlier answers in the store first, to see how the server
// copes with a year's worth of data. Exits with 1 if anything unexpected happened.

import { spawn, type ChildProcess } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { Agent, request } from 'node:http';
import { MemoryStore } from '../src/store.ts';
import { seed, SEED_PASSWORD } from '../src/seed.ts';
import { saveStore } from '../src/persist.ts';
import { loadContent } from '../src/content.ts';

const PUPILS = Number(process.env.PUPILS ?? 600);
const CLASSES = Number(process.env.CLASSES ?? 20);
const HISTORY = Number(process.env.HISTORY ?? 0);
const STAFF = Number(process.env.STAFF ?? 40);
const PORT = Number(process.env.LOAD_PORT ?? 8797);
const root = resolve(import.meta.dirname, '../..');
const base = `http://127.0.0.1:${PORT}`;
// One address for the whole school, as a school's network shows to the internet.
const SCHOOL_IP = '203.0.113.7';

// ------------------------------------------------------------ measuring

const timings = new Map<string, number[]>();
const statuses = new Map<string, Map<number, number>>();
const surprises: string[] = [];

// Requests reach the server over a pool of kept-alive connections, as they do from the
// HTTPS proxy in front of it in production. (Hundreds of brand-new connections at the
// same instant overflow the operating system's queue for new connections: 128 on a Mac.
// That is the machine, not the server: a bare Node server fails the same way.)
const CONNECTIONS = Number(process.env.CONNECTIONS ?? 64);
const agent = new Agent({ keepAlive: true, maxSockets: CONNECTIONS });

function send(method: string, path: string, headers: Record<string, string>, body?: string): Promise<{ status: number; text: string }> {
  return new Promise((ok, fail) => {
    const req = request(base + path, { method, headers, agent }, (res) => {
      let text = '';
      res.setEncoding('utf8');
      res.on('data', (d) => (text += d));
      res.on('end', () => ok({ status: res.statusCode ?? 0, text }));
      res.on('error', fail);
    });
    req.on('error', fail);
    req.end(body);
  });
}

async function call(label: string, method: string, path: string, opts: { token?: string; body?: unknown; expect?: number[]; quiet?: boolean } = {}) {
  const headers: Record<string, string> = { 'x-forwarded-for': SCHOOL_IP };
  const body = opts.body === undefined ? undefined : JSON.stringify(opts.body);
  if (body !== undefined) {
    headers['content-type'] = 'application/json';
    headers['content-length'] = String(Buffer.byteLength(body));
  }
  if (opts.token) headers.authorization = `Bearer ${opts.token}`;
  const started = performance.now();
  let status = 0;
  let data: any = null;
  try {
    const res = await send(method, path, headers, body);
    status = res.status;
    try {
      data = res.text ? JSON.parse(res.text) : null;
    } catch {
      data = res.text;
    }
  } catch (error) {
    if (!opts.quiet) surprises.push(`${label}: ${(error as any).code ?? (error as Error).message}`);
  }
  const ms = performance.now() - started;
  (timings.get(label) ?? timings.set(label, []).get(label)!).push(ms);
  const counts = statuses.get(label) ?? statuses.set(label, new Map()).get(label)!;
  counts.set(status, (counts.get(status) ?? 0) + 1);
  const expect = opts.expect ?? [200, 201];
  if (status && !expect.includes(status)) surprises.push(`${label}: ${status} ${JSON.stringify(data)}`);
  return { status, data };
}

const pct = (sorted: number[], p: number) => sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))];

function report() {
  const rows = [...timings].map(([label, list]) => {
    const s = [...list].sort((a, b) => a - b);
    const codes = [...statuses.get(label)!].map(([c, n]) => `${c}×${n}`).join(' ');
    return [label, String(s.length), pct(s, 50).toFixed(0), pct(s, 95).toFixed(0), pct(s, 99).toFixed(0), s.at(-1)!.toFixed(0), codes];
  });
  const head = ['request', 'count', 'p50 ms', 'p95 ms', 'p99 ms', 'max ms', 'statuses'];
  const widths = head.map((h, i) => Math.max(h.length, ...rows.map((r) => r[i].length)));
  const line = (r: string[]) => r.map((c, i) => (i === 0 || i === 6 ? c.padEnd(widths[i]) : c.padStart(widths[i]))).join('  ');
  console.log(line(head));
  for (const r of rows) console.log(line(r));
}

// ------------------------------------------------------------ the server

function start(dataFile: string): Promise<ChildProcess> {
  const child = spawn(process.execPath, ['server/src/main.ts'], {
    cwd: root,
    env: { ...process.env, PORT: String(PORT), DATA_FILE: dataFile, DEV_LOGIN: 'true', TOKEN_SECRET: 'load-test-secret', TRUST_PROXY: 'true', COACH: 'on', COACH_PROVIDER: 'stub', NODE_ENV: 'development' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let errors = '';
  child.stderr!.on('data', (d) => (errors += d));
  return new Promise((ok, fail) => {
    const timer = setTimeout(() => fail(new Error(`server did not start: ${errors}`)), 60_000);
    child.stdout!.on('data', (d) => {
      if (String(d).includes('Good Call API on')) {
        clearTimeout(timer);
        ok(child);
      }
    });
    child.on('exit', (code) => fail(new Error(`server exited with ${code}: ${errors}`)));
  });
}

function stop(child: ChildProcess): Promise<number | null> {
  return new Promise((ok) => {
    child.removeAllListeners('exit');
    child.on('exit', (code) => ok(code));
    child.kill('SIGTERM');
  });
}

// ------------------------------------------------------------ the data to start from

async function prepare(dataFile: string) {
  const content = loadContent(join(root, 'content/content.json'));
  const store = new MemoryStore();
  const s = await seed(store, { passwords: true });
  // The coach is on, and there is a staffroom of teachers with the seeded password.
  store.settingsOf(s.org.id).coachEnabled = true;
  const hash = store.credentials.get(s.admin.id)!.passwordHash;
  for (let i = 0; i < STAFF; i++) {
    const t = store.createUser({ displayName: `Teacher ${i}`, ageBand: 'adult', authProvider: 'email' });
    store.addMember(t.id, s.org.id, 'teacher');
    store.setCredential(t.id, `teacher${i}@example.org`, hash);
  }
  // Earlier answers, spread over earlier pupils in an older class.
  const scenarioIds = Object.keys(content.scenarios);
  const old = store.createClass(s.org.id, s.teacher.id, 'Last year');
  const perPupil = Math.min(scenarioIds.length, 40);
  for (let i = 0; i * perPupil < HISTORY; i++) {
    const pupil = store.createUser({ displayName: `Old ${i}`, ageBand: '16to17', authProvider: 'class-code' });
    store.addMember(pupil.id, s.org.id, 'student');
    store.joinClass(old.id, pupil.id);
    for (let j = 0; j < perPupil && i * perPupil + j < HISTORY; j++) {
      const scenario = content.scenarios[scenarioIds[(i + j) % scenarioIds.length]];
      store.recordAttempt({ id: randomUUID(), userId: pupil.id, scenarioId: scenario.id, optionIndex: scenario.options[0].index, call: scenario.options[0].call, msToAnswer: 4000, contentVersion: content.version });
    }
  }
  saveStore(store, dataFile);
  return s;
}

// ------------------------------------------------------------ the lesson

async function main() {
  const dir = mkdtempSync(join(tmpdir(), 'good-call-load-'));
  const dataFile = join(dir, 'store.json');
  console.log(`Preparing: ${HISTORY} earlier answers…`);
  const seeded = await prepare(dataFile);
  let server = await start(dataFile);
  const began = performance.now();
  try {
    const admin = await call('staff sign-in', 'POST', '/v1/auth/email', { body: { email: 'admin@example.org', password: SEED_PASSWORD } });
    let adminToken = admin.data.token as string;
    const orgId = seeded.org.id;

    const classes = await Promise.all(
      Array.from({ length: CLASSES }, (_, i) => call('make a class', 'POST', '/v1/classes', { token: adminToken, body: { orgId, name: `Class ${i + 1}` } })),
    );
    const codes = classes.map((c) => ({ id: c.data.class.id as string, code: c.data.class.code as string }));

    console.log(`Staffroom: ${STAFF} teachers sign in at once…`);
    await Promise.all(
      Array.from({ length: STAFF }, (_, i) => call('staffroom sign-in', 'POST', '/v1/auth/email', { body: { email: `teacher${i}@example.org`, password: SEED_PASSWORD } })),
    );
    const pupilsDone: { token: string; scenarios: any[] }[] = [];

    console.log(`Lesson: ${PUPILS} pupils in ${CLASSES} classes, all at once…`);
    let teachersReading = true;
    const dashboards = (async () => {
      while (teachersReading) {
        await Promise.all([
          ...codes.slice(0, 5).map((c) => call('class results', 'GET', `/v1/classes/${c.id}/results`, { token: adminToken })),
          call('school dashboard', 'GET', `/v1/dashboards/org?org=${orgId}`, { token: adminToken }),
          call('class list', 'GET', '/v1/classes', { token: adminToken }),
        ]);
      }
    })();

    const answered = await Promise.all(
      Array.from({ length: PUPILS }, async (_, i) => {
        const cls = codes[i % codes.length];
        const joined = await call('join a class', 'POST', '/v1/auth/class-code', { body: { code: cls.code, displayName: `Pupil ${i} L`, ageBand: '13to15' } });
        if (joined.status !== 201) return 0;
        let token = joined.data.token as string;
        await call('me', 'GET', '/v1/me', { token });
        const catalogue = await call('catalogue', 'GET', '/v1/catalogue', { token });
        const course = catalogue.data?.courses?.[i % catalogue.data.courses.length];
        const module = course?.modules.find((m: any) => m.open);
        if (!module) return 0;
        const episode = await call('episode', 'GET', `/v1/episodes/${course.id}/${module.id}`, { token });
        const scenarios: any[] = episode.data?.scenarios ?? [];
        // Each answer is sent twice at once: the second must not count again.
        await Promise.all(
          scenarios.flatMap((sc) => {
            const attempt = { id: randomUUID(), scenarioId: sc.id, optionIndex: sc.options[i % sc.options.length].index, msToAnswer: 3000 + i };
            return [call('answer', 'POST', '/v1/attempts', { token, body: attempt }), call('answer (resent)', 'POST', '/v1/attempts', { token, body: attempt })];
          }),
        );
        await call('progress', 'GET', '/v1/me/progress', { token });
        const coach = await call('coach: start', 'POST', '/v1/coach/sessions', { token, body: { courseId: course.id, moduleId: module.id } });
        if (coach.data?.sessionToken) {
          await call('coach: tap a question', 'POST', `/v1/coach/sessions/${coach.data.sessionToken}/messages`, { token, body: { promptId: 'recap' } });
          await call('coach: type a question', 'POST', `/v1/coach/sessions/${coach.data.sessionToken}/messages`, { token, body: { text: `What does the key word in ${module.name} mean?` } });
        }
        await call('pupil dashboard', 'GET', '/v1/dashboards/student', { token });
        // Two renewals at the same moment with the same refresh token, as two requests
        // finding the access token expired together on a slow connection.
        const [a, b] = await Promise.all([
          call('renew sign-in', 'POST', '/v1/auth/refresh', { body: { refreshToken: joined.data.refreshToken } }),
          call('renew sign-in', 'POST', '/v1/auth/refresh', { body: { refreshToken: joined.data.refreshToken } }),
        ]);
        token = (a.data?.token ?? b.data?.token) as string;
        await call('me (renewed)', 'GET', '/v1/me', { token });
        pupilsDone.push({ token, scenarios });
        return scenarios.length;
      }),
    );
    teachersReading = false;
    await dashboards;
    const lessonSeconds = (performance.now() - began) / 1000;
    const expected = answered.reduce((n, x) => n + x, 0);

    // Every answer saved, once.
    const count = async () => {
      const exported = await call('download school data', 'GET', `/v1/orgs/${orgId}/export`, { token: adminToken });
      const fresh = new Set(exported.data.classes.filter((c: any) => codes.some((x) => x.id === c.id)).flatMap((c: any) => c.students));
      const mine = exported.data.attempts.filter((a: any) => fresh.has(a.userId));
      return { all: mine.length, first: mine.filter((a: any) => a.isFirst).length, pupils: fresh.size };
    };
    const before = await count();
    console.log(`\nLesson took ${lessonSeconds.toFixed(1)} s. Answers expected ${expected}, saved ${before.all} (${before.first} counted), pupils ${before.pupils}.`);
    if (before.all !== expected || before.first !== expected) surprises.push(`answers: expected ${expected}, saved ${before.all}, counted ${before.first}`);
    if (before.pupils !== PUPILS) surprises.push(`pupils: expected ${PUPILS}, found ${before.pupils}`);

    // A restart keeps everything.
    const code = await stop(server);
    if (code !== 0) surprises.push(`server exited with ${code} on SIGTERM`);
    server = await start(dataFile);
    const again = await call('staff sign-in', 'POST', '/v1/auth/email', { body: { email: 'admin@example.org', password: SEED_PASSWORD } });
    adminToken = again.data.token as string;
    const after = await count();
    console.log(`After a restart: ${after.all} of those answers are still there, from ${after.pupils} pupils.`);
    if (after.all !== before.all || after.pupils !== before.pupils) surprises.push(`after restart: ${after.all} answers from ${after.pupils} pupils, expected ${before.all} from ${before.pupils}`);

    // A deploy in the middle of a lesson: the server is told to stop while answers are
    // still arriving. Answers it confirmed must all be there after it starts again;
    // the rest get no reply, and the app sends them again later.
    const burst = pupilsDone.flatMap((p) => p.scenarios.map((sc) => ({ token: p.token, body: { id: randomUUID(), scenarioId: sc.id, optionIndex: sc.options[0].index } })));
    const sent = burst.map((b) => call('answer during a deploy', 'POST', '/v1/attempts', { token: b.token, body: b.body, expect: [200, 201, 503], quiet: true }).then((r) => ({ id: b.body.id, status: r.status })));
    await new Promise((done) => setTimeout(done, 40));
    const stopped = stop(server);
    const outcomes = await Promise.all(sent);
    if ((await stopped) !== 0) surprises.push('server did not exit cleanly during the deploy');
    const confirmed = new Set(outcomes.filter((o) => o.status === 200 || o.status === 201).map((o) => o.id));
    server = await start(dataFile);
    adminToken = (await call('staff sign-in', 'POST', '/v1/auth/email', { body: { email: 'admin@example.org', password: SEED_PASSWORD } })).data.token;
    const saved = new Set((await call('download school data', 'GET', `/v1/orgs/${orgId}/export`, { token: adminToken })).data.attempts.map((a: any) => a.id));
    const lost = [...confirmed].filter((id) => !saved.has(id));
    console.log(`Deploy mid-lesson: ${confirmed.size} of ${burst.length} answers confirmed before the stop; ${lost.length} of those lost.`);
    if (lost.length) surprises.push(`deploy: ${lost.length} confirmed answers were lost`);
  } finally {
    await stop(server);
    rmSync(dir, { recursive: true, force: true });
  }

  console.log('');
  report();
  if (surprises.length) {
    const grouped = new Map<string, number>();
    for (const s of surprises) grouped.set(s.slice(0, 160), (grouped.get(s.slice(0, 160)) ?? 0) + 1);
    console.log(`\n${surprises.length} unexpected results:`);
    for (const [s, n] of [...grouped].slice(0, 20)) console.log(`  ${n}× ${s}`);
    process.exit(1);
  }
  console.log('\nNo unexpected results.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
