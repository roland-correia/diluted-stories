// What Home puts in the spotlight: the week's challenge, and one article, one game and one
// opportunity. They change on Mondays, by the device's own calendar, and the website and the
// app choose them the same way, so both show the same ones all week. New things go first.
//
// Only ids and dates are needed here, so Home doesn't load the games' questions.

import { dayKey } from './game';
import type { GameId } from './games/types';

const WEEK = 7 * 86_400_000;
/** New for four weeks. */
export const NEW_DAYS = 28;

export function mondayOf(now = new Date()): Date {
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  day.setDate(day.getDate() - ((day.getDay() + 6) % 7));
  return day;
}
/** The week, as its Monday: YYYY-MM-DD. */
export const weekKey = (now = new Date()): string => dayKey(mondayOf(now));

/** Weeks since the first challenge, so that lists can be gone through one a week. */
export function weekNumber(now: Date): number {
  const monday = mondayOf(now);
  return Math.round((Date.UTC(monday.getFullYear(), monday.getMonth(), monday.getDate()) - Date.UTC(2026, 11, 28)) / WEEK);
}
export const turn = <T>(list: readonly T[], n: number): T => list[((n % list.length) + list.length) % list.length];

/**
 * The games that take a turn as the week's challenge, one a week: a different subject each
 * time, and all of them fine from 13. Conversations and stories are left out, as they can't be made to
 * six questions, and so are the word games, which depend on someone's age.
 */
export const CHALLENGES: GameId[] = ['budget', 'signals', 'patterns', 'detective', 'fairness', 'numbers', 'deals', 'emails', 'checking', 'payslip', 'reading', 'inbox', 'interview', 'profit', 'rescue', 'odds', 'founder', 'reframe', 'labels', 'charts', 'flags', 'headlines', 'signs', 'pitch', 'handover', 'stopping', 'code', 'theory', 'flaws', 'trades', 'hazards', 'priority', 'repairs', 'upkeep', 'fridge', 'steps', 'watts', 'clinic'];
export const challengeGame = (now = new Date()): GameId => turn(CHALLENGES, weekNumber(now));

export const isNew = (added: string, now = new Date()): boolean => {
  const age = now.getTime() - new Date(added).getTime();
  return age >= 0 && age < NEW_DAYS * 86_400_000;
};

/** This week's one from a list: the newest, then the other new ones a week at a time; with nothing new, each in turn. */
export function pickOfWeek<T>(list: readonly T[], added: (item: T) => string, now = new Date()): T | undefined {
  const out = list.filter((item) => new Date(added(item)) <= now);
  const fresh = out.filter((item) => isNew(added(item), now)).sort((a, b) => added(b).localeCompare(added(a)));
  if (fresh.length) return turn(fresh, weekNumber(now) - weekNumber(new Date(added(fresh[0]))));
  return out.length ? turn(out, weekNumber(now)) : undefined;
}

/** A number for some words, always the same for the same ones. */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
}

interface Opening {
  id: string;
  opens?: string;
  closes: string;
}
/**
 * Opportunities for the week's spotlight, the first choice first. They are open now and close
 * after this week is over, so whoever sees one has time to apply. The order depends only on
 * the week and the id, so one that is added or closes doesn't change the rest.
 */
export function openingsOfWeek<T extends Opening>(list: readonly T[], now = new Date()): T[] {
  const monday = mondayOf(now).getTime();
  const key = weekKey(now);
  const open = list.filter((o) => new Date(o.closes) > now && (!o.opens || new Date(o.opens) <= now));
  const inTime = open.filter((o) => {
    const left = new Date(o.closes).getTime() - monday;
    return left >= WEEK && left <= 5 * WEEK;
  });
  return (inTime.length ? inTime : open).map((o) => ({ o, h: hash(`${key}/${o.id}`) })).sort((a, b) => a.h - b.h).map(({ o }) => o);
}
