// Runs the community on its own: npm run start:community.
//
// Off unless it is switched on: it starts only with COMMUNITY=on and at least one
// moderator, because nothing appears until a person has read it. Read "The community"
// in the README before opening it to anyone.
//
//   COMMUNITY=on
//   COMMUNITY_MODERATORS=name:key,name:key    a key of at least 24 characters each
//   CORS_ORIGINS=https://...                  the website's address
//   COMMUNITY_DATA=data/community.json        where it is kept
//   PORT=8789  HOST=127.0.0.1  TRUST_PROXY=true (behind a proxy that sets the address)

import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { listener } from '../http.ts';
import { Saver } from '../persist.ts';
import { createCommunity } from './routes.ts';
import { CommunityStore } from './store.ts';

const quit = (why: string): never => {
  console.error(why);
  process.exit(1);
};
if (process.env.COMMUNITY !== 'on') quit('The community is off. Set COMMUNITY=on to run it (see README, "The community").');
const moderators = new Map<string, string>();
for (const pair of (process.env.COMMUNITY_MODERATORS ?? '').split(',').map((p) => p.trim()).filter(Boolean)) {
  const colon = pair.indexOf(':');
  const [name, key] = [pair.slice(0, colon).trim(), pair.slice(colon + 1).trim()];
  if (colon < 1 || key.length < 24) quit(`COMMUNITY_MODERATORS: each one is name:key, with a key of at least 24 characters.`);
  moderators.set(name, key);
}
if (moderators.size === 0) quit('The community needs at least one moderator (COMMUNITY_MODERATORS).');

const store = new CommunityStore();
const file = resolve(import.meta.dirname, '../../..', process.env.COMMUNITY_DATA ?? 'data/community.json');
if (existsSync(file)) store.restore(JSON.parse(readFileSync(file, 'utf8')));
const saver = new Saver(store, file);
setInterval(() => {
  store.purge();
  saver.changed();
}, 60 * 60_000).unref();

let stopping = false;
const server = createServer(
  listener(createCommunity({ store, moderators }), {
    allowedOrigins: (process.env.CORS_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean),
    trustProxy: process.env.TRUST_PROXY === 'true',
    onWrite: () => saver.changed(),
    health: () => ({ ok: !stopping && !saver.lastError, stopping }),
  }),
);
server.requestTimeout = 30_000;
server.headersTimeout = 66_000;
server.keepAliveTimeout = 65_000;
const port = Number(process.env.PORT ?? 8789);
const host = process.env.HOST ?? '127.0.0.1';
server.listen(port, host, () => console.log(`Good Call community on http://${host}:${port}, ${moderators.size} moderator${moderators.size === 1 ? '' : 's'} (their page: /moderate)`));

async function stop() {
  if (stopping) return;
  stopping = true;
  const closed = new Promise<void>((done) => server.close(() => done()));
  server.closeIdleConnections();
  setTimeout(() => server.closeAllConnections(), 10_000).unref();
  await closed;
  await saver.flush().catch((error) => {
    console.error('The last save failed', error);
    process.exitCode = 1;
  });
  process.exit();
}
process.on('SIGINT', () => void stop());
process.on('SIGTERM', () => void stop());
