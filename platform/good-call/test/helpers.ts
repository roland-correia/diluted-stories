// Shared set-up: a fresh app on the fixture content, with a clock the test controls.

import { resolve } from 'node:path';
import { createApp } from '../server/src/app.ts';
import { loadContent } from '../server/src/content.ts';
import { MemoryStore } from '../server/src/store.ts';
import { Tokens } from '../server/src/tokens.ts';
import { seedSync } from '../server/src/seed.ts';
import { cost } from '../server/src/passwords.ts';

// Cheap password hashing, so the tests run quickly. The real cost is in passwords.ts.
cost.N = 1024;
cost.p = 1;
import type { CoachPrompt, Provider } from '../server/src/coach/providers.ts';

export const content = loadContent(resolve(import.meta.dirname, 'fixtures/content.json'));

/** A provider that records what it was sent and replies with whatever the test sets. */
export class FakeProvider implements Provider {
  name = 'fake';
  seen: CoachPrompt[] = [];
  next: string | Error = 'Good Call suggests checking in when someone goes quiet.';
  async reply(prompt: CoachPrompt) {
    this.seen.push(prompt);
    if (this.next instanceof Error) throw this.next;
    return this.next;
  }
}

export function setup(options: { content?: typeof content } = {}) {
  let now = new Date('2026-12-10T09:00:00Z');
  const clock = {
    now: () => now,
    advance: (minutes: number) => (now = new Date(now.getTime() + minutes * 60_000)),
  };
  const store = new MemoryStore(() => clock.now());
  const tokens = new Tokens('test-secret', () => clock.now().getTime());
  const provider = new FakeProvider();
  // The coach is off in the product for now; the tests switch it on to keep it working for later.
  const router = createApp({ store, content: options.content ?? content, tokens, provider, devLogin: true, coachAvailable: true });
  const s = seedSync(store);
  const call = async (method: string, path: string, opts: { as?: string; token?: string; body?: unknown } = {}) => {
    const token = opts.token ?? (opts.as ? tokens.sign(opts.as, 'user') : undefined);
    const url = new URL(path, 'http://x');
    return router.handle({ method, path: url.pathname, query: url.searchParams, body: opts.body, token });
  };
  return { store, tokens, provider, router, clock, call, ...s };
}
