// Seasons: a course taken one module a week, over a school half-term, instead of all
// at once. Each module is an episode; the season ends with a finale: a recap, a short
// key-word check and a certificate the visitor keeps on their own device.
//
// A season only plans the weeks. Every module stays open in the course itself, and a
// visitor (or a teacher) can open the next episode early at any time.
// The visitor's own season (when they started, and what they opened early) is saved
// by src/scripts/seasons.ts.

import type { SetId } from './site';

export interface Season {
  id: string;
  name: string;
  blurb: string;
  set: SetId;
  /** The course's modules, in the order they are released. */
  episodes: string[];
}

export const DAYS_BETWEEN_EPISODES = 7;

export const seasons: Season[] = [
  {
    id: 'group-chat',
    name: 'Group chat',
    blurb: 'Growing up online, one week at a time: pile-ons, nudes and the law, scams, fakes, strangers and the feed. For ages 13 and up.',
    set: 'online-teen',
    episodes: ['chat', 'nudes', 'scams', 'ai', 'strangers', 'feeds'],
  },
  {
    id: 'test-ready',
    name: 'Test ready',
    blurb: "Get ready for employers' online tests, one kind a week: work style questions, judgement tests, in-trays and video interviews.",
    set: 'work-tests',
    episodes: ['tests', 'style', 'warehouse', 'public', 'in-tray', 'video'],
  },
];

/** A fixed shuffle, so the key-word check is the same on every visit and every device. */
export function seededShuffle<T>(items: T[], seed: string): T[] {
  let state = 2166136261;
  for (let i = 0; i < seed.length; i++) state = Math.imul(state ^ seed.charCodeAt(i), 16777619) >>> 0;
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    state ^= state << 13;
    state >>>= 0;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    const j = state % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
