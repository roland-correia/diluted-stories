// The visitor's own record: their character, habit plans, time
// spent, learning days and questions answered each day. Kept in this browser's localStorage only, under a
// few keys, and listed on the Diluted Stories cookies page (src/data/storage.ts in the
// root of this repository). Nothing is sent anywhere.
//
// Points, streaks and achievements are not stored. They are worked out each time
// from the saved answers (progress.ts), the time spent and the learning days.

import { readProgress, readRecaps } from './progress';
import {
  achievements,
  POINTS,
  currentStreak,
  dayKey,
  defaultCharacter,
  longestStreak,
  type Character,
  type Facts,
} from '../lib/game';
import { ageNow, ageOf, isAgeBand, mustWait, suits, UNKNOWN_AGE, WAIT_KEY, waitUntil, type AgeBand, type KeptAge } from '../lib/ages';
import { isCharacter } from '../lib/characters';
import { keyNow } from '../lib/moved';
import { cleanGames, GAMES_KEY, type GamesRecord } from '../lib/games/record';

const PROFILE_KEY = 'gc-profile';
const STATS_KEY = 'gc-stats';

/** Sent on `document` whenever the profile or the stats change, so headers and badges can redraw. */
export const PROFILE_EVENT = 'gc:profile';

export interface Profile {
  character: Character;
  /** True once the visitor has saved their character at least once. */
  customised: boolean;
  /** Achievements already announced, so each is only celebrated once. */
  seen: string[];
  /** The module opened most recently, for "Continue" on Home: its key. */
  lastModule?: string;
  /** Habits planned at the end of modules (src/scripts/habits.ts), newest last. */
  plans: Plan[];
  /** The group last chosen in Parenting: a child's age, or 'parents'. */
  parenting?: string;
  /** Where they last looked for opportunities: a part of the UK (src/lib/opportunities-list.ts). */
  area?: string;
  /** The visitor's age group, from their date of birth, so they only see what is written for their age (src/lib/ages.ts). */
  age?: AgeBand;
  /** Under 18: the day they move up to the next group, YYYY-MM-DD. It is their birthday, and it never leaves the device. */
  until?: string;
  /** The day they last moved themselves up a group by giving another date, YYYY-MM-DD. */
  raised?: string;
}

/** Puts an age on a profile, or takes it off. */
export function setAge(profile: Profile, kept?: KeptAge) {
  delete profile.age;
  delete profile.until;
  delete profile.raised;
  Object.assign(profile, kept);
}

/** True for the rest of the day after a date of birth made someone too young, so another can't be tried straight away. */
export function waiting(): boolean {
  try {
    return mustWait(localStorage.getItem(WAIT_KEY));
  } catch {
    return false;
  }
}
export function startWaiting() {
  try {
    localStorage.setItem(WAIT_KEY, waitUntil());
  } catch {
    // Storage blocked: they are asked again next time.
  }
}

/** A habit the visitor planned to try: "When [cue], I'll try [name]." */
export interface Plan {
  /** The module it came from: `${set}/${module}`. */
  key: string;
  name: string;
  cue: string;
  /** The day it was planned, YYYY-MM-DD. */
  made: string;
  /** How it went, once they have said: tried it, or not for them. */
  status?: 'done' | 'skipped';
  /** "Not yet": ask again after this day. */
  snoozed?: string;
}

export interface Stats {
  /** Total seconds spent actively on Good Call. */
  seconds: number;
  /** Seconds spent on each day, keyed YYYY-MM-DD. */
  days: Record<string, number>;
  /** Days on which at least one question was answered. */
  answeredDays: string[];
  /** How many questions were answered each day, keyed YYYY-MM-DD, for the daily goal. */
  counts: Record<string, number>;
}

const emptyProfile = (): Profile => ({
  character: { ...defaultCharacter },
  customised: false,
  seen: [],
  plans: [],
});

const emptyStats = (): Stats => ({ seconds: 0, days: {}, answeredDays: [], counts: {} });

function read<T extends object>(key: string, empty: () => T): T {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    // Fill in anything added since this browser last saved, so older records keep working.
    return saved && typeof saved === 'object' ? { ...empty(), ...saved } : empty();
  } catch {
    return empty();
  }
}

function write(key: string, value: object) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing can block storage. Everything still works for this visit.
  }
  document.dispatchEvent(new CustomEvent(PROFILE_EVENT));
}

export const readProfile = (): Profile => {
  const profile = read(PROFILE_KEY, emptyProfile);
  // Only what a character is now: which one, a name and a background. Anyone whose saved
  // character no longer exists gets the default one, and keeps their name and background.
  const saved: Partial<Character> = profile.character ?? {};
  profile.character = {
    name: typeof saved.name === 'string' ? saved.name : '',
    cast: isCharacter(saved.cast) ? saved.cast : defaultCharacter.cast,
    background: saved.background ?? defaultCharacter.background,
  };
  if (isAgeBand(profile.age)) {
    // Birthdays since it was kept: they move up by themselves.
    const { age, until, raised } = profile;
    setAge(profile, ageNow({ age, ...(until ? { until } : {}), ...(raised ? { raised } : {}) }));
  } else setAge(profile);
  profile.plans = profile.plans.map((plan) => ({ ...plan, key: keyNow(plan.key) }));
  return profile;
};
export const writeProfile = (profile: Profile) => write(PROFILE_KEY, profile);
export const readStats = (): Stats => read(STATS_KEY, emptyStats);
export const writeStats = (stats: Stats) => write(STATS_KEY, stats);

/** How the games are going (src/lib/games/practice.ts): levels, what is due back, and daily mixes finished. */
export const readGames = (): GamesRecord => cleanGames(read(GAMES_KEY, () => ({})));
export const writeGames = (record: GamesRecord) => write(GAMES_KEY, record);

export function updateProfile(change: (profile: Profile) => void) {
  const profile = readProfile();
  change(profile);
  writeProfile(profile);
}

// ---------------------------------------------------------------- the catalogue

// Every module and its questions, written into each page by src/components/Catalogue.astro,
// so the scripts can work out completion and points.
export interface CatalogueModule {
  /** `${set}/${module}`. */
  key: string;
  name: string;
  /** Its group's name, and its space's: "Porn", "Relationships". */
  group: string;
  space: string;
  spaceName: string;
  path: string;
  ids: string[];
}

/** As written in the page: each question is [id, youngest age, oldest age or 0]. */
type WrittenModule = Omit<CatalogueModule, 'ids'> & { q: [string, number, number][] };

let written: WrittenModule[] | undefined;

/** The visitor's age group as an age (13, 16 or 18). Before they have said, they see what adults see. */
export function visitorAge(): number {
  const age = readProfile().age;
  return age ? ageOf(age) : UNKNOWN_AGE;
}

/** The modules with something for this visitor's age, each with only the questions written for it. */
export function catalogue(): CatalogueModule[] {
  if (!written) {
    try {
      written = JSON.parse(document.getElementById('gc-catalogue')?.textContent ?? '[]') as WrittenModule[];
    } catch {
      written = [];
    }
  }
  const age = visitorAge();
  return written
    .map(({ q, ...module }) => ({ ...module, ids: q.filter(([, minAge, maxAge]) => suits({ minAge, maxAge: maxAge || undefined }, age)).map(([id]) => id) }))
    .filter((module) => module.ids.length > 0);
}

// ---------------------------------------------------------------- what has been earned

export interface ModuleState {
  module: CatalogueModule;
  answered: number;
  total: number;
  good: number;
  complete: boolean;
}

export function moduleStates(progress = readProgress()): ModuleState[] {
  return catalogue().map((module) => {
    const answers = module.ids.map((id) => progress[id]).filter(Boolean);
    return {
      module,
      answered: answers.length,
      total: module.ids.length,
      good: answers.filter((answer) => answer.call === 'best').length,
      complete: answers.length === module.ids.length,
    };
  });
}

/** Days that count towards a streak: at least a minute spent, or a question answered. */
export function learningDays(stats = readStats()): Set<string> {
  const days = new Set(stats.answeredDays);
  for (const [day, seconds] of Object.entries(stats.days)) if (seconds >= 60) days.add(day);
  return days;
}

/**
 * Every point earned: one amount per answer, a bonus for each finished module, and one for
 * each habit tried, each daily mix, weekly challenge and recap finished.
 */
export function pointsEarned(progress = readProgress(), profile = readProfile()): number {
  let points = 0;
  for (const answer of Object.values(progress)) points += POINTS[answer.call];
  for (const state of moduleStates(progress)) if (state.complete) points += POINTS.moduleComplete;
  points += habitsDone(profile) * POINTS.followThrough;
  const games = readGames();
  points += games.mixes.length * POINTS.dailyMix + Object.keys(games.challenges).length * POINTS.weeklyChallenge + readRecaps().days.length * POINTS.recap;
  return points;
}

export const habitsDone = (profile = readProfile()) => profile.plans.filter((plan) => plan.status === 'done').length;

export function facts(): Facts {
  const progress = readProgress();
  const stats = readStats();
  const profile = readProfile();
  const states = moduleStates(progress);
  const days = learningDays(stats);
  const answers = Object.values(progress);
  return {
    answered: answers.length,
    goodCalls: answers.filter((answer) => answer.call === 'best').length,
    spacesStarted: new Set(states.filter((state) => state.answered > 0).map((state) => state.module.space)).size,
    modulesCompleted: states.filter((state) => state.complete).length,
    seconds: stats.seconds,
    streak: currentStreak(days),
    bestStreak: longestStreak(days),
    points: pointsEarned(progress, profile),
    customised: profile.customised,
    habitsDone: habitsDone(profile),
    mixes: readGames().mixes.length,
    challenges: Object.keys(readGames().challenges).length,
  };
}

export function unlockedAchievements(f = facts()): Set<string> {
  return new Set(achievements.filter((a) => a.test(f)).map((a) => a.id));
}

/** Counts `count` new answers towards today: a learning day, and the daily goal. */
export function markAnsweredToday(count = 1) {
  const stats = readStats();
  const today = dayKey();
  if (!stats.answeredDays.includes(today)) stats.answeredDays.push(today);
  stats.counts[today] = (stats.counts[today] ?? 0) + count;
  writeStats(stats);
}
