// The learner's own record on this device, kept as the website keeps it in a browser
// (apps/good-call/src/scripts/progress.ts and store.ts):
//
//   gc-progress  each question answered: the verdict and which option (its place in the file)
//   gc-me        their character, achievements already announced, the module to continue
//                and their habit plans (the website's gc-profile; that name is taken here
//                by the sign-in, see api.ts)
//   gc-stats     time spent, learning days and questions answered each day
//   gc-games     how the games are going: levels, what is due back, and daily mixes finished
//   gc-recap     when each question answered comes back, and the days a recap was finished
//
// Points, streaks and achievements are never stored: they are worked out each time,
// with the website's own rules (website.ts), from what is here.
//
// The free version and a class each have their own record (a class's keys start
// "pupil:"), so joining a class starts afresh without losing the free one, and signing
// out of a class removes only the class's. A member of staff previewing the modules
// keeps nothing: their record lives in memory and is gone when they leave.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import type { Call } from './content-types';
import { achievements, answeredAgain, answeredFirst, cleanGames, cleanRecaps, currentStreak, dayKey, defaultCharacter, emptyGames, emptyRecaps, finishedRecap, forgotten, GAMES_KEY, isCharacter, keyNow, longestStreak, POINTS, RECAP_KEY, type Character, type Facts, type GamesRecord, type Recaps, type SpaceId } from './website';

export interface Answer {
  call: Call;
  /** The option chosen, by its place in the file. */
  choice: number;
}

export interface Plan {
  /** The module it came from: `${group}/${module}`. */
  key: string;
  name: string;
  cue: string;
  made: string;
  status?: 'done' | 'skipped';
  snoozed?: string;
}

export interface Me {
  character: Character;
  customised: boolean;
  seen: string[];
  /** The module opened most recently, for "Continue" on Home: its key. */
  lastModule?: string;
  plans: Plan[];
  /** The group last chosen in Parenting: a child's age, or 'parent-you'. */
  parenting?: string;
  /** Where they last looked for opportunities: a part of the UK. */
  area?: string;
}

export interface Stats {
  seconds: number;
  days: Record<string, number>;
  answeredDays: string[];
  counts: Record<string, number>;
}

export interface Record_ {
  progress: Record<string, Answer>;
  me: Me;
  stats: Stats;
  games: GamesRecord;
  recaps: Recaps;
}

const KEYS = { progress: 'gc-progress', me: 'gc-me', stats: 'gc-stats', games: GAMES_KEY, recaps: RECAP_KEY } as const;
/** Kept by older versions of the app, and no longer used. */
const RETIRED = ['gc-seasons'];

const emptyMe = (): Me => ({ character: { ...defaultCharacter }, customised: false, seen: [], plans: [] });
const emptyStats = (): Stats => ({ seconds: 0, days: {}, answeredDays: [], counts: {} });
const empty = (): Record_ => ({ progress: {}, me: emptyMe(), stats: emptyStats(), games: emptyGames(), recaps: emptyRecaps() });

let record: Record_ = empty();
let ready = false;
let persist = true;
let prefix = '';
const listeners = new Set<() => void>();
/** Set when answers come back from the server, until what they had earned is noted (see activity.tsx). */
let restored = false;

function emit() {
  listeners.forEach((listener) => listener());
}

function save(key: keyof Record_) {
  if (!persist) return;
  AsyncStorage.setItem(prefix + KEYS[key], JSON.stringify(record[key])).catch(() => undefined);
}

/** Anything missing or the wrong shape is filled from the empty record, so older saves keep working. */
function clean(saved: Partial<Record<keyof Record_, unknown>>): Record_ {
  const out = empty();
  const progress = saved.progress;
  if (progress && typeof progress === 'object') {
    for (const [id, a] of Object.entries(progress as Record<string, Answer>)) {
      if (a && (a.call === 'best' || a.call === 'okay' || a.call === 'risky') && Number.isInteger(a.choice)) out.progress[id] = { call: a.call, choice: a.choice };
    }
  }
  const me = saved.me as Partial<Me> | undefined;
  if (me && typeof me === 'object') {
    const c = (me.character ?? {}) as Partial<Character>;
    out.me = {
      // Anyone whose saved character no longer exists gets the default one, and keeps their name and background.
      character: {
        name: typeof c.name === 'string' ? c.name : '',
        cast: isCharacter(c.cast) ? c.cast : defaultCharacter.cast,
        background: c.background ?? defaultCharacter.background,
      },
      customised: me.customised === true,
      seen: Array.isArray(me.seen) ? me.seen : [],
      plans: Array.isArray(me.plans) ? me.plans.map((plan) => ({ ...plan, key: keyNow(plan.key) })) : [],
      ...(typeof me.lastModule === 'string' ? { lastModule: me.lastModule } : {}),
      ...(typeof me.parenting === 'string' ? { parenting: me.parenting } : {}),
      ...(typeof me.area === 'string' ? { area: me.area } : {}),
    };
  }
  const stats = saved.stats as Partial<Stats> | undefined;
  if (stats && typeof stats === 'object') out.stats = { ...out.stats, ...stats };
  out.games = cleanGames(saved.games);
  out.recaps = cleanRecaps(saved.recaps);
  return out;
}

/**
 * Opens a record: the free version's, a class's, or (for staff previewing) an empty one
 * kept in memory only. Resolves once it has loaded.
 */
export async function openRecord(mode: 'free' | 'pupil' | 'memory'): Promise<void> {
  persist = mode !== 'memory';
  prefix = mode === 'pupil' ? 'pupil:' : '';
  ready = false;
  restored = false;
  if (!persist) {
    record = empty();
    ready = true;
    emit();
    return;
  }
  const saved: Partial<Record<keyof Record_, unknown>> = {};
  try {
    const pairs = await AsyncStorage.multiGet(Object.values(KEYS).map((key) => prefix + key));
    for (const [key, raw] of pairs) {
      const name = (Object.keys(KEYS) as (keyof Record_)[]).find((k) => prefix + KEYS[k] === key)!;
      try {
        saved[name] = raw ? JSON.parse(raw) : undefined;
      } catch {
        // A damaged entry starts again empty.
      }
    }
  } catch {
    // Storage unavailable: everything still works for this session.
  }
  record = clean(saved);
  ready = true;
  AsyncStorage.multiRemove(RETIRED.map((key) => prefix + key)).catch(() => undefined);
  emit();
}

/**
 * Deletes everything this device keeps in a record, as "Delete my data" does
 * on the website: the open one, or the one named.
 */
export async function eraseRecord(which?: 'free' | 'pupil'): Promise<void> {
  const target = which === undefined ? prefix : which === 'pupil' ? 'pupil:' : '';
  if (target === prefix) {
    record = empty();
    emit();
  }
  await AsyncStorage.multiRemove([...Object.values(KEYS), ...RETIRED].map((key) => target + key)).catch(() => undefined);
}

export const getRecord = () => record;
export const isReady = () => ready;

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The record, kept up to date. */
export function useRecord(): Record_ {
  return useSyncExternalStore(subscribe, getRecord, getRecord);
}

// ---------------------------------------------------------------- changes

/** The stats with one more answer today: a learning day, and one towards the daily goal. */
function withAnswerToday(): Stats {
  const today = dayKey();
  const { stats } = record;
  return {
    ...stats,
    answeredDays: stats.answeredDays.includes(today) ? stats.answeredDays : [...stats.answeredDays, today],
    counts: { ...stats.counts, [today]: (stats.counts[today] ?? 0) + 1 },
  };
}

/** A question answered in a game: it counts towards today, but earns no points of its own. */
export function countAnswer() {
  record = { ...record, stats: withAnswerToday() };
  save('stats');
  emit();
}

export function saveGames(games: GamesRecord) {
  record = { ...record, games };
  save('games');
  emit();
}

/** An answer is final: once one is saved for a question it is never replaced. Returns false if there was one already. */
export function recordAnswer(id: string, answer: Answer): boolean {
  if (record.progress[id]) return false;
  record = { ...record, progress: { ...record.progress, [id]: answer }, stats: withAnswerToday(), recaps: answeredFirst(record.recaps, id, answer.call, dayKey()) };
  save('progress');
  save('recaps');
  save('stats');
  emit();
  return true;
}

/** A question that came back in a recap: how it went, and whether it was the last of them. The first answer stays as it is. */
export function recordAgain(id: string, before: Call, call: Call, last: boolean) {
  const recaps = answeredAgain(record.recaps, id, before, call, dayKey());
  record = { ...record, recaps: last ? finishedRecap(recaps, dayKey()) : recaps, stats: withAnswerToday() };
  save('recaps');
  save('stats');
  emit();
}

export const hasRestored = () => restored;
export const restoredNoted = () => {
  restored = false;
};

/** Answers the server already has (a pupil's, from another device), added without counting them as today's. */
export function mergeAnswers(answers: Record<string, Answer>) {
  const fresh = Object.entries(answers).filter(([id]) => !record.progress[id]);
  if (fresh.length === 0) return;
  record = { ...record, progress: { ...record.progress, ...Object.fromEntries(fresh) } };
  restored = true;
  save('progress');
  emit();
}

/** "Start again": every answer in a module. */
export function clearAnswers(ids: string[]) {
  const progress = { ...record.progress };
  for (const id of ids) delete progress[id];
  record = { ...record, progress, recaps: forgotten(record.recaps, ids) };
  save('progress');
  save('recaps');
  emit();
}

export function updateMe(change: (me: Me) => Me) {
  record = { ...record, me: change(record.me) };
  save('me');
  emit();
}

/** Time spent learning, counted by the activity clock (activity.ts). */
export function addSeconds(seconds: number) {
  if (seconds < 1) return;
  const today = dayKey();
  record = {
    ...record,
    stats: { ...record.stats, seconds: record.stats.seconds + seconds, days: { ...record.stats.days, [today]: (record.stats.days[today] ?? 0) + seconds } },
  };
  save('stats');
  emit();
}

// ---------------------------------------------------------------- what has been earned

export interface ModuleState {
  key: string;
  space: SpaceId;
  answered: number;
  total: number;
  good: number;
  complete: boolean;
}

/** The modules this learner can see, each with its questions for them. */
export type ModuleIds = { key: string; space: SpaceId; ids: string[] }[];

export function moduleStates(modules: ModuleIds, progress = record.progress): ModuleState[] {
  return modules.map(({ key, space, ids }) => {
    const answers = ids.map((q) => progress[q]).filter(Boolean);
    return {
      key,
      space,
      answered: answers.length,
      total: ids.length,
      good: answers.filter((a) => a.call === 'best').length,
      complete: answers.length === ids.length && ids.length > 0,
    };
  });
}

/** Days that count towards a streak: at least a minute spent, or a question answered. */
export function learningDays(stats = record.stats): Set<string> {
  const days = new Set(stats.answeredDays);
  for (const [day, seconds] of Object.entries(stats.days)) if (seconds >= 60) days.add(day);
  return days;
}

export const habitsDone = (me = record.me) => me.plans.filter((plan) => plan.status === 'done').length;

/** Every point earned: one amount per answer, a bonus for each finished module, and one for each habit tried, daily mix, weekly challenge and recap finished. */
export function pointsEarned(modules: ModuleIds, r = record): number {
  let points = 0;
  for (const answer of Object.values(r.progress)) points += POINTS[answer.call];
  for (const state of moduleStates(modules, r.progress)) if (state.complete) points += POINTS.moduleComplete;
  return points + habitsDone(r.me) * POINTS.followThrough + r.games.mixes.length * POINTS.dailyMix + Object.keys(r.games.challenges).length * POINTS.weeklyChallenge + r.recaps.days.length * POINTS.recap;
}

export function factsOf(modules: ModuleIds, r = record): Facts {
  const states = moduleStates(modules, r.progress);
  const days = learningDays(r.stats);
  const answers = Object.values(r.progress);
  return {
    answered: answers.length,
    goodCalls: answers.filter((a) => a.call === 'best').length,
    spacesStarted: new Set(states.filter((s) => s.answered > 0).map((s) => s.space)).size,
    modulesCompleted: states.filter((s) => s.complete).length,
    seconds: r.stats.seconds,
    streak: currentStreak(days),
    bestStreak: longestStreak(days),
    points: pointsEarned(modules, r),
    customised: r.me.customised,
    habitsDone: habitsDone(r.me),
    mixes: r.games.mixes.length,
    challenges: Object.keys(r.games.challenges).length,
  };
}

export const unlockedAchievements = (facts: Facts) => new Set(achievements.filter((a) => a.test(facts)).map((a) => a.id));

/** The plan to ask about now: made before today, not answered, and not put off until later. */
export function dueCheckIn(plans = record.me.plans, today = dayKey()): Plan | undefined {
  return [...plans].reverse().find((plan) => !plan.status && plan.made < today && (!plan.snoozed || plan.snoozed < today));
}
