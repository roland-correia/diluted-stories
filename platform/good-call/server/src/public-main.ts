// Runs the public content server on its own: npm run start:public.
//
// It serves only what the free trial reads (public.ts) and the health check. It holds
// no data, so it runs one process per processor core here (WORKERS to change that)
// and as many machines as are needed, behind a CDN that keeps its replies. The main
// API (main.ts) serves the same routes too, for local use and small pilots.

import cluster from 'node:cluster';
import { createServer } from 'node:http';
import { availableParallelism } from 'node:os';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadContent } from './content.ts';
import { listener, Router } from './http.ts';
import { addPublicRoutes } from './public.ts';

const root = resolve(import.meta.dirname, '../..');
const contentFile = resolve(root, 'content/content.json');
if (!existsSync(contentFile)) {
  console.error('No content yet. Run: npm run import-content');
  process.exit(1);
}
const workers = Math.max(1, Number(process.env.WORKERS ?? availableParallelism()));
const port = Number(process.env.PORT ?? 8788);
const host = process.env.HOST ?? '127.0.0.1';

if (cluster.isPrimary && workers > 1) {
  // The first process starts the others and replaces any that stop unexpectedly.
  let stopping = false;
  for (let i = 0; i < workers; i++) cluster.fork();
  cluster.on('exit', (worker, code) => {
    if (stopping) return;
    console.error(`Worker ${worker.process.pid} stopped (${code}); starting another`);
    cluster.fork();
  });
  const stop = () => {
    stopping = true;
    for (const w of Object.values(cluster.workers ?? {})) w?.process.kill('SIGTERM');
    setTimeout(() => process.exit(0), 11_000).unref();
    cluster.on('exit', () => Object.keys(cluster.workers ?? {}).length === 0 && process.exit(0));
  };
  process.on('SIGTERM', stop);
  process.on('SIGINT', stop);
  console.log(`Good Call public content on http://${host}:${port}, ${workers} processes`);
} else {
  const router = new Router();
  addPublicRoutes(router, loadContent(contentFile));
  let stopping = false;
  const allowedOrigins = (process.env.CORS_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean);
  const server = createServer(listener(router, { allowedOrigins, health: () => ({ ok: !stopping, stopping }) }));
  server.requestTimeout = 30_000;
  server.headersTimeout = 66_000;
  server.keepAliveTimeout = 65_000;
  server.listen(port, host, () => {
    if (workers === 1) console.log(`Good Call public content on http://${host}:${port}, 1 process`);
  });
  const stop = () => {
    stopping = true;
    server.close(() => process.exit(0));
    server.closeIdleConnections();
    setTimeout(() => server.closeAllConnections(), 10_000).unref();
  };
  process.on('SIGTERM', stop);
  process.on('SIGINT', stop);
}
