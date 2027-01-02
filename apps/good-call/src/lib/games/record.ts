// The record of how the games are going, kept on this device as gc-games. Apart from the
// questions themselves (index.ts), so pages that only count points do not load them.

import type { GameId, Level } from './types';

export const GAME_IDS: GameId[] = [
  'patterns', 'numbers', 'checking', 'reading', 'rota', 'inbox', 'customers', 'interview', 'emails',
  'budget', 'deals', 'payslip', 'detective', 'odds',
  'profit', 'founder', 'reframe', 'rescue',
  'signals', 'flags', 'safety', 'fairness',
  'charts', 'labels', 'headlines',
  'theory', 'signs', 'stopping', 'hazards', 'priority', 'repairs', 'upkeep', 'handover', 'code', 'flaws', 'trades', 'pitch',
  'stories', 'fridge', 'watts', 'steps', 'clinic',
  'words-relationships', 'words-wellbeing', 'words-living', 'words-money', 'words-work', 'words-skills', 'words-driving', 'words-business', 'words-media', 'words-parenting', 'words-equality',
];
export const isGame = (id: unknown): id is GameId => (GAME_IDS as unknown[]).includes(id);

export const GAMES_KEY = 'gc-games';

export interface SkillRecord {
  seen: number;
  right: number;
  /** How many times in a row it has gone well. */
  run: number;
  /** The day it should come back, YYYY-MM-DD. */
  due: string;
}

export interface GamesRecord {
  levels: Partial<Record<GameId, { level: Level; run: number }>>;
  /** By `${game}/${skill}`. */
  skills: Record<string, SkillRecord>;
  /** Written questions already asked, oldest first, so none repeats until all have been seen. */
  asked: string[];
  /** The days a daily mix was finished. */
  mixes: string[];
  /** How each week's challenge went the first time, by its Monday. */
  challenges: Record<string, { right: number; of: number }>;
  /** Whether to play against the clock. */
  clock: boolean;
}

export const emptyGames = (): GamesRecord => ({ levels: {}, skills: {}, asked: [], mixes: [], challenges: {}, clock: false });

const isLevel = (n: unknown): n is Level => n === 1 || n === 2 || n === 3;
const isDay = (d: unknown): d is string => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d);
const whole = (n: unknown) => (Number.isInteger(n) && (n as number) >= 0 ? (n as number) : 0);

/** Anything missing or the wrong shape is dropped, so an old or damaged record still opens. */
export function cleanGames(saved: unknown): GamesRecord {
  const out = emptyGames();
  if (!saved || typeof saved !== 'object') return out;
  const s = saved as Partial<Record<keyof GamesRecord, unknown>>;
  for (const [id, v] of Object.entries((s.levels ?? {}) as Record<string, { level?: unknown; run?: unknown }>)) {
    if (isGame(id) && v && isLevel(v.level)) out.levels[id] = { level: v.level, run: Number.isInteger(v.run) ? (v.run as number) : 0 };
  }
  for (const [key, v] of Object.entries((s.skills ?? {}) as Record<string, Partial<SkillRecord>>)) {
    const [game, skill] = key.split('/');
    if (isGame(game) && /^[a-z][a-z-]*$/.test(skill ?? '') && v && isDay(v.due)) out.skills[key] = { seen: whole(v.seen), right: whole(v.right), run: whole(v.run), due: v.due };
  }
  if (Array.isArray(s.asked)) out.asked = s.asked.filter((id): id is string => typeof id === 'string');
  if (Array.isArray(s.mixes)) out.mixes = [...new Set(s.mixes.filter(isDay))];
  for (const [week, v] of Object.entries((s.challenges ?? {}) as Record<string, { right?: unknown; of?: unknown }>)) {
    if (isDay(week) && v && whole(v.of) > 0 && whole(v.right) <= whole(v.of)) out.challenges[week] = { right: whole(v.right), of: whole(v.of) };
  }
  out.clock = s.clock === true;
  return out;
}

