// The visitor's own record: their character, saved courses, habit plans, time
// spent, learning days and questions answered each day. Kept in this browser's localStorage only, under a
// few keys, and listed on the Diluted Stories cookies page (src/data/storage.ts in the
// root of this repository). Nothing is sent anywhere.
//
// Points, streaks and achievements are not stored. They are worked out each time
// from the saved answers (progress.ts), the time spent and the learning days.

import { readProgress } from './progress';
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
import { cast, type CastId, type CastMember } from '../lib/cast';
import { ageOf, isAgeBand, type AgeBand } from '../lib/ages';
import { cleanGames, GAMES_KEY, type GamesRecord } from '../lib/games/record';

const PROFILE_KEY = 'gc-profile';
const STATS_KEY = 'gc-stats';

/** Sent on `document` whenever the profile or the stats change, so headers and badges can redraw. */
export const PROFILE_EVENT = 'gc:profile';

export interface Profile {
  character: Character;
  /** True once the visitor has saved their character at least once. */
  customised: boolean;
  /** Course ids, most recently saved first. */
  saved: string[];
  /** Achievements already announced, so each is only celebrated once. */
  seen: string[];
  /** The course opened most recently, for "Continue learning". */
  lastCourse?: string;
  /** Habits planned at the end of modules (src/scripts/habits.ts), newest last. */
  plans: Plan[];
  /** The visitor's age group, asked with their name, so they only see courses written for their age (src/lib/ages.ts). */
  age?: AgeBand;
}

/** A habit the visitor planned to try: "When [cue], I'll try [name]." */
export interface Plan {
  /** The module it came from: `${set}/${topic}`. */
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
  saved: [],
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
  // Only what a character is now: who they play, their name and background. Older saves
  // (a drawn character's skin, hair and clothes) become the default character, keeping
  // their name and background.
  const saved: Partial<Character> = profile.character ?? {};
  profile.character = {
    name: typeof saved.name === 'string' ? saved.name : '',
    cast: typeof saved.cast === 'string' ? saved.cast : defaultCharacter.cast,
    background: saved.background ?? defaultCharacter.background,
  };
  if (!isAgeBand(profile.age)) delete profile.age;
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

// Every course and its question ids, written into each page by
// src/components/Catalogue.astro so the scripts can work out completion and points.
export interface CatalogueCourse {
  id: string;
  name: string;
  path: string;
  ids: string[];
  charities: string[];
  /** The youngest age the course is written for (src/lib/ages.ts). */
  minAge: number;
  /** Questions in modules written for an older age than the course, and that age. */
  older: Record<string, number>;
}

let catalogueCache: CatalogueCourse[] | undefined;

/** The visitor's age group as an age (13, 16 or 18), or null before they have said. */
export function visitorAge(): number | null {
  const age = readProfile().age;
  return age ? ageOf(age) : null;
}

/**
 * The courses written for this visitor's age, each with only the questions written for
 * it, so completion, points and achievements count what they can see. Everything,
 * before they have said their age.
 */
export function catalogue(): CatalogueCourse[] {
  if (!catalogueCache) {
    try {
      catalogueCache = JSON.parse(document.getElementById('gc-catalogue')?.textContent ?? '[]');
    } catch {
      catalogueCache = [];
    }
  }
  const age = visitorAge();
  if (age === null) return catalogueCache!;
  return catalogueCache!
    .filter((course) => course.minAge <= age)
    .map((course) => ({ ...course, ids: course.ids.filter((id) => (course.older?.[id] ?? 0) <= age) }));
}

// ---------------------------------------------------------------- what has been earned

export interface CourseState {
  course: CatalogueCourse;
  answered: number;
  total: number;
  good: number;
  complete: boolean;
}

export function courseStates(progress = readProgress()): CourseState[] {
  return catalogue().map((course) => {
    const answers = course.ids.map((id) => progress[id]).filter(Boolean);
    return {
      course,
      answered: answers.length,
      total: course.ids.length,
      good: answers.filter((answer) => answer.call === 'best').length,
      complete: answers.length === course.ids.length && course.ids.length > 0,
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
 * Every point earned: one amount per answer, a bonus for each finished course, and one for
 * each habit tried and each daily mix finished.
 */
export function pointsEarned(progress = readProgress(), profile = readProfile()): number {
  let points = 0;
  for (const answer of Object.values(progress)) points += POINTS[answer.call];
  for (const state of courseStates(progress)) if (state.complete) points += POINTS.courseComplete;
  points += habitsDone(profile) * POINTS.followThrough;
  points += readGames().mixes.length * POINTS.dailyMix;
  return points;
}

export const habitsDone = (profile = readProfile()) => profile.plans.filter((plan) => plan.status === 'done').length;

export function facts(): Facts {
  const progress = readProgress();
  const stats = readStats();
  const profile = readProfile();
  const states = courseStates(progress);
  const days = learningDays(stats);
  const answers = Object.values(progress);
  return {
    answered: answers.length,
    goodCalls: answers.filter((answer) => answer.call === 'best').length,
    coursesStarted: states.filter((state) => state.answered > 0).length,
    coursesCompleted: states.filter((state) => state.complete).length,
    seconds: stats.seconds,
    streak: currentStreak(days),
    bestStreak: longestStreak(days),
    points: pointsEarned(progress, profile),
    customised: profile.customised,
    habitsDone: habitsDone(profile),
    mixes: readGames().mixes.length,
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

/** The painted characters (src/lib/cast.ts) unlocked by finished courses. */
export function unlockedCast(states = courseStates()): Set<string> {
  const done = new Set<string>();
  for (const state of states) if (state.complete) done.add(state.course.id);
  return new Set((Object.keys(cast) as CastId[]).filter((id) => {
    const unlock = (cast[id] as CastMember).unlock;
    return !unlock || done.has(unlock);
  }));
}
