// A load test for the free trial's public content (public.ts, served by public-main.ts).
//
// Starts the public server with WORKERS processes, then several client processes send
// requests as fast as the server answers for SECONDS: the catalogue and first episodes
// for every age, a third of them as a phone or CDN checking whether what it has is
// still current (If-None-Match, answered 304 with no body). It reports requests per
// second, timings and every status, and what that means for people trying the app at
// once. Exits with 1 on any error or unexpected status.
//
//   npm run load:public
//   WORKERS=1 SECONDS=10 npm run load:public

import { fork, spawn } from 'node:child_process';
import { Agent, request } from 'node:http';
import { availableParallelism } from 'node:os';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const PORT = Number(process.env.LOAD_PORT ?? 8798);
const SECONDS = Number(process.env.SECONDS ?? 10);
const WORKERS = Number(process.env.WORKERS ?? Math.max(1, Math.floor(availableParallelism() / 2)));
const CLIENTS = Number(process.env.CLIENTS ?? Math.max(1, Math.floor(availableParallelism() / 2)));
// Kept-alive connections, as from a CDN. A Mac queues at most 128 new connections at once.
const CONNECTIONS = Number(process.env.CONNECTIONS ?? Math.floor(120 / CLIENTS));
const base = `http://127.0.0.1:${PORT}`;
const BANDS = ['under13', '13to15', '16to17', 'adult'];

interface Tally {
  count: number;
  bytes: number;
  statuses: Record<string, number>;
  errors: Record<string, number>;
  /** Milliseconds, one bucket per 0.1 ms up to 100 ms, then one for anything slower. */
  histogram: number[];
}

function get(agent: Agent, path: string, headers: Record<string, string> = {}): Promise<{ status: number; etag?: string; bytes: number }> {
  return new Promise((ok, fail) => {
    const req = request(base + path, { agent, headers }, (res) => {
      let bytes = 0;
      res.on('data', (d: Buffer) => (bytes += d.length));
      res.on('end', () => ok({ status: res.statusCode ?? 0, etag: res.headers.etag, bytes }));
      res.on('error', fail);
    });
    req.on('error', fail);
    req.end();
  });
}

// ------------------------------------------------------------ a client process

async function client() {
  const agent = new Agent({ keepAlive: true, maxSockets: CONNECTIONS });
  // What there is to ask for, and the ETags a phone would already hold.
  const paths: { path: string; etag?: string }[] = [];
  for (const band of BANDS) {
    const cat = await get(agent, `/v1/public/catalogue?ageBand=${band}`);
    paths.push({ path: `/v1/public/catalogue?ageBand=${band}`, etag: cat.etag });
    const body = await new Promise<any>((ok, fail) =>
      request(`${base}/v1/public/catalogue?ageBand=${band}`, { agent }, (res) => {
        let t = '';
        res.on('data', (d) => (t += d));
        res.on('end', () => ok(JSON.parse(t)));
      })
        .on('error', fail)
        .end(),
    );
    for (const c of body.courses) {
      const path = `/v1/public/episodes/${c.id}/${c.modules[0].id}?ageBand=${band}`;
      paths.push({ path, etag: (await get(agent, path)).etag });
    }
  }
  const tally: Tally = { count: 0, bytes: 0, statuses: {}, errors: {}, histogram: new Array(1002).fill(0) };
  const end = Date.now() + SECONDS * 1000;
  let n = 0;
  const loop = async () => {
    while (Date.now() < end) {
      const p = paths[n++ % paths.length];
      const revalidate = n % 3 === 0;
      const started = performance.now();
      try {
        const res = await get(agent, p.path, revalidate && p.etag ? { 'if-none-match': p.etag } : {});
        const ms = performance.now() - started;
        tally.histogram[Math.min(1001, Math.floor(ms * 10))]++;
        tally.statuses[res.status] = (tally.statuses[res.status] ?? 0) + 1;
        tally.bytes += res.bytes;
        tally.count++;
      } catch (error) {
        const code = (error as any).code ?? (error as Error).message;
        tally.errors[code] = (tally.errors[code] ?? 0) + 1;
      }
    }
  };
  await Promise.all(Array.from({ length: CONNECTIONS }, loop));
  agent.destroy();
  process.send!(tally);
}

// ------------------------------------------------------------ the test

function percentile(histogram: number[], total: number, p: number) {
  let seen = 0;
  for (let i = 0; i < histogram.length; i++) {
    seen += histogram[i];
    if (seen >= total * p) return i >= 1001 ? '>100' : (i / 10).toFixed(1);
  }
  return '-';
}

async function main() {
  const server = spawn(process.execPath, ['server/src/public-main.ts'], { cwd: root, env: { ...process.env, PORT: String(PORT), WORKERS: String(WORKERS) }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise<void>((ok, fail) => {
    server.stdout!.on('data', (d) => String(d).includes('public content on') && ok());
    server.on('exit', (code) => fail(new Error(`server exited ${code}`)));
  });
  // Wait until every worker answers.
  for (let i = 0; i < 50; i++) {
    try {
      if ((await get(new Agent(), '/health')).status === 200) break;
    } catch {
      /* not yet */
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  console.log(`Public content: ${WORKERS} server processes, ${CLIENTS} client processes × ${CONNECTIONS} connections, ${SECONDS} s…`);

  const tallies = await Promise.all(
    Array.from(
      { length: CLIENTS },
      () =>
        new Promise<Tally>((ok, fail) => {
          const child = fork(import.meta.filename, [], { env: { ...process.env, LOAD_ROLE: 'client', CONNECTIONS: String(CONNECTIONS) } });
          child.on('message', (m) => ok(m as Tally));
          child.on('exit', (code) => code && fail(new Error(`client exited ${code}`)));
        }),
    ),
  );
  server.kill('SIGTERM');
  const exited = await new Promise<number | null>((ok) => server.on('exit', ok));

  const total: Tally = { count: 0, bytes: 0, statuses: {}, errors: {}, histogram: new Array(1002).fill(0) };
  for (const t of tallies) {
    total.count += t.count;
    total.bytes += t.bytes;
    for (const [k, v] of Object.entries(t.statuses)) total.statuses[k] = (total.statuses[k] ?? 0) + v;
    for (const [k, v] of Object.entries(t.errors)) total.errors[k] = (total.errors[k] ?? 0) + v;
    t.histogram.forEach((v, i) => (total.histogram[i] += v));
  }
  const perSecond = total.count / SECONDS;
  const surprises = [
    ...Object.entries(total.errors).map(([k, v]) => `${v}× ${k}`),
    ...Object.entries(total.statuses)
      .filter(([k]) => k !== '200' && k !== '304')
      .map(([k, v]) => `${v}× status ${k}`),
    ...(exited !== 0 ? [`server exited with ${exited}`] : []),
  ];

  console.log(`\nRequests: ${total.count.toLocaleString('en-GB')} (${Math.round(perSecond).toLocaleString('en-GB')} a second)`);
  console.log(`Statuses: ${Object.entries(total.statuses).map(([k, v]) => `${k}×${v.toLocaleString('en-GB')}`).join(', ')}`);
  console.log(`Timings: p50 ${percentile(total.histogram, total.count, 0.5)} ms, p95 ${percentile(total.histogram, total.count, 0.95)} ms, p99 ${percentile(total.histogram, total.count, 0.99)} ms`);
  console.log(`Sent: ${(total.bytes / 1e6 / SECONDS).toFixed(0)} MB a second`);
  // Someone trying the app loads the courses once, then an episode every minute or two:
  // about one request a minute each, before anything a CDN or the phone keeps.
  // Measured with the clients on the same machine, so it is a floor, not a ceiling.
  console.log(`\nAt one request a minute per person, ${WORKERS === 1 ? 'this one process alone keeps' : `these ${WORKERS} processes alone keep`} up with about ${Math.round(perSecond * 60).toLocaleString('en-GB')} people at once, with no CDN.`);
  console.log(surprises.length ? `\n${surprises.length} unexpected results:\n  ${surprises.join('\n  ')}` : '\nNo unexpected results.');
  process.exit(surprises.length ? 1 : 0);
}

if (process.env.LOAD_ROLE === 'client') client();
else main();
