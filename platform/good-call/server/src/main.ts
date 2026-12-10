// Runs the API: npm start (after npm run import-content).

import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createApp } from './app.ts';
import { loadContent } from './content.ts';
import { listener } from './http.ts';
import { MemoryStore } from './store.ts';
import { Tokens } from './tokens.ts';
import { AnthropicProvider, StubProvider } from './coach/providers.ts';
import { seed, SEED_PASSWORD } from './seed.ts';
import { loadStore, saveStore } from './persist.ts';

const root = resolve(import.meta.dirname, '../..');

// A local .env, if there is one. Values already in the environment win.
const envFile = resolve(root, '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split('\n')) {
    const match = /^\s*([A-Z_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (match && process.env[match[1]] === undefined && match[2] !== '') process.env[match[1]] = match[2];
  }
}

const production = process.env.NODE_ENV === 'production';
const contentFile = resolve(root, 'content/content.json');
if (!existsSync(contentFile)) {
  console.error('No content yet. Run: npm run import-content');
  process.exit(1);
}

const store = new MemoryStore();
// Where the data is kept. DATA_FILE=none keeps it in memory only (it goes on restart).
const dataFile = process.env.DATA_FILE === 'none' ? null : resolve(root, process.env.DATA_FILE ?? 'data/store.json');
if (dataFile && loadStore(store, dataFile)) console.log(`Loaded data from ${dataFile}`);

const provider = process.env.COACH_PROVIDER === 'anthropic' ? new AnthropicProvider() : new StubProvider();
const devLogin = !production && process.env.DEV_LOGIN === 'true';
const app = createApp({ store, content: loadContent(contentFile), tokens: new Tokens(process.env.TOKEN_SECRET), provider, devLogin });

// Expired sign-ins, old trials and coach messages past their time go every hour.
const tidy = () => {
  store.purge();
  if (dataFile) saveStore(store, dataFile);
};
setInterval(tidy, 60 * 60_000).unref();

const port = Number(process.env.PORT ?? 8787);
// 127.0.0.1 keeps it to this computer. HOST=0.0.0.0 lets a phone on the same network
// reach it; in production it sits behind a proxy that serves HTTPS.
const host = process.env.HOST ?? '127.0.0.1';
// Local web testing only, for example CORS_ORIGINS=http://localhost:8081 for Expo's web version.
const allowedOrigins = (process.env.CORS_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean);
const server = createServer(
  listener(app, {
    allowedOrigins,
    trustProxy: process.env.TRUST_PROXY === 'true',
    onWrite: dataFile ? () => saveStore(store, dataFile) : undefined,
  }),
);

server.listen(port, host, async () => {
  console.log(`Good Call API on http://${host}:${port} (coach: ${provider.name}, data: ${dataFile ?? 'memory only'})`);
  if (devLogin && store.orgs.size === 0) {
    const s = await seed(store, { passwords: true });
    tidy();
    console.log(`Seeded Example Academy. Class code ${s.cls.code}.`);
    console.log(`Staff sign-in: admin@example.org or teacher@example.org, password ${SEED_PASSWORD}`);
    console.log(`dev-login ids: admin ${s.admin.id}, teacher ${s.teacher.id}, pupil ${s.pupils[0].id}`);
  }
});

// Save once more on the way out.
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    if (dataFile) saveStore(store, dataFile);
    process.exit(0);
  });
}
