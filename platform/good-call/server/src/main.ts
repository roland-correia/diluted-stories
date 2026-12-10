// Runs the API locally: npm start (after npm run import-content).

import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createApp } from './app.ts';
import { loadContent } from './content.ts';
import { listener } from './http.ts';
import { MemoryStore } from './store.ts';
import { Tokens } from './tokens.ts';
import { AnthropicProvider, StubProvider } from './coach/providers.ts';
import { seed } from './seed.ts';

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
const provider = process.env.COACH_PROVIDER === 'anthropic' ? new AnthropicProvider() : new StubProvider();
const devLogin = !production && process.env.DEV_LOGIN === 'true';
const app = createApp({ store, content: loadContent(contentFile), tokens: new Tokens(process.env.TOKEN_SECRET), provider, devLogin });

const port = Number(process.env.PORT ?? 8787);
// Local web testing only, for example CORS_ORIGINS=http://localhost:8081 for Expo's web version.
const allowedOrigins = (process.env.CORS_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean);
createServer(listener(app, { allowedOrigins })).listen(port, '127.0.0.1', () => {
  console.log(`Good Call API on http://127.0.0.1:${port} (coach: ${provider.name})`);
  if (devLogin) {
    const s = seed(store);
    console.log(`Seeded Example Academy. Class code ${s.cls.code}.`);
    console.log(`dev-login ids: admin ${s.admin.id}, teacher ${s.teacher.id}, pupil ${s.pupils[0].id}`);
  }
});
