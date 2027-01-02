// The questions that have been loaded, by game. The app and the tests load every game at once
// (index.ts). A page of the website loads only the one being played (load.ts).

import type { Game } from './list';
import { randomFrom } from './random';
import type { GameId, Level, Question } from './types';
import { isWords, makeWord, wordSkills } from './words';
import type { beginning, endingOf, onward } from './stories';

/** A written question, and how to put it together in a new order. */
export type Written = { id: string; skill: string; level: Level; build: (seed: string) => Question };

/** A game's questions: made fresh each time, or written. */
export interface Bank {
  made?: { at: Record<Level, string[]>; make: (skill: string, level: Level, seed: string) => Question };
  written?: Written[];
  /** How a story moves on from what was chosen. */
  story?: { starts: Set<string>; beginning: typeof beginning; onward: typeof onward; endingOf: typeof endingOf };
}

const banks: Partial<Record<GameId, Bank>> = {};
export const addBank = (game: GameId, bank: Bank) => void (banks[game] = bank);
/** The words are handed over by the page or the app (words.ts), so there is nothing to load. */
export const hasBank = (game: GameId): boolean => isWords(game) || Boolean(banks[game]);

const bankOf = (game: GameId): Bank => {
  const bank = banks[game];
  if (!bank) throw new Error(`The questions for ${game} have not been loaded.`);
  return bank;
};
/** A game's written questions, if that is the kind it has. */
export const writtenIn = (game: GameId): Written[] | undefined => (isWords(game) ? undefined : bankOf(game).written);
export const storyOf = (game: GameId) => bankOf(game).story!;

/** Every question of a full practice test, in a new order each time. */
export function mockOf(game: Game, seed: string): Question[] {
  const r = randomFrom(`mock/${seed}`);
  // A few from every topic, as in the real one: one from each in turn, until there are enough.
  const spread = (list: Written[], n: number) => {
    const topics = r.shuffle([...new Set(list.map((q) => q.skill))]).map((skill) => r.shuffle(list.filter((q) => q.skill === skill)));
    return Array.from({ length: Math.max(...topics.map((topic) => topic.length)) }, (_, i) => topics.flatMap((topic) => topic.slice(i, i + 1))).flat().slice(0, n);
  };
  return r.shuffle(Object.entries(game.mock!.from).flatMap(([from, n]) => spread(writtenIn(from as GameId)!, n).map((q) => q.build(seed))));
}

/** The skills a game practises at a level. */
export const skillsAt = (game: GameId, level: Level): string[] => (isWords(game) ? wordSkills(game) : [...new Set(bankOf(game).made?.at[level] ?? writtenIn(game)!.filter((q) => q.level === level).map((q) => q.skill))]);

/** A question made fresh from a seed: the same seed is always the same question. */
export function makeQuestion(game: GameId, skill: string, level: Level, seed: string): Question {
  if (isWords(game)) return makeWord(game, skill, level, randomFrom(`${game}/${skill}/${level}/${seed}`), `${game}/${skill}/${level}/${seed}`);
  const maker = bankOf(game).made;
  if (maker) return maker.make(skill, level, `${game}/${skill}/${level}/${seed}`);
  const pool = writtenIn(game)!;
  const fit = pool.filter((q) => q.level === level && q.skill === skill);
  const list = fit.length ? fit : pool.filter((q) => q.level === level);
  return randomFrom(seed).pick(list).build(seed);
}
