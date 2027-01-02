// What a game question is made of. The website (src/scripts/games.ts) and the app
// (platform/good-call/app/src/screens/Games.tsx) draw these; nothing here draws anything.

import type { Layer } from '../driving/layers';

export type GameId =
  | 'patterns' | 'numbers' | 'checking' | 'reading' | 'rota' | 'inbox' | 'customers' | 'interview' | 'emails'
  | 'budget' | 'deals' | 'payslip' | 'detective' | 'odds'
  | 'profit' | 'founder' | 'reframe' | 'rescue'
  | 'signals' | 'flags' | 'safety' | 'fairness'
  | 'charts' | 'labels' | 'headlines'
  | 'theory' | 'signs' | 'stopping' | 'hazards' | 'priority' | 'repairs' | 'upkeep' | 'handover' | 'code' | 'flaws' | 'trades' | 'pitch'
  | 'stories' | 'fridge' | 'watts' | 'steps' | 'clinic'
  | 'words-relationships' | 'words-wellbeing' | 'words-living' | 'words-money' | 'words-work' | 'words-skills' | 'words-driving' | 'words-business' | 'words-media' | 'words-parenting' | 'words-equality';

/** Easy, medium, hard. */
export type Level = 1 | 2 | 3;

export type Shape = 'circle' | 'square' | 'triangle' | 'arrow';
export type Fill = 'empty' | 'half' | 'full';

/** One drawing in a pattern. */
export interface Figure {
  shape: Shape;
  count: number;
  fill: Fill;
  /** Degrees clockwise from pointing up. Only arrows turn. */
  turn: number;
  /** A small dot in a corner: 0 top left, 1 top right, 2 bottom right, 3 bottom left. */
  dot?: number;
}

export interface Table {
  caption: string;
  head: string[];
  rows: string[][];
}

/** Bars side by side. The scale can start above 0, as it does in a chart that wants to impress. */
export interface Chart {
  caption: string;
  /** What is counted: "hours", "%", or "£000" for thousands of pounds. */
  unit: string;
  from: number;
  to: number;
  bars: { label: string; value: number }[];
}

/** One line of a conversation. */
export interface Line {
  from: 'them' | 'me';
  text: string;
}

interface Base {
  /** The same id always means the same question. */
  id: string;
  game: GameId;
  /** What it practises, so it can come back if it was hard: a key of the game's `skills`. */
  skill: string;
  level: Level;
  /** What to do, as a sentence. */
  ask: string;
  /** What to know first, a paragraph each. */
  scene?: string[];
  table?: Table;
  /** Lines to follow in order, each with its number. */
  program?: { caption: string; lines: string[] };
  chart?: Chart;
  chat?: { with: string; lines: Line[] };
  /** One picture to look at, and what is in it for anyone who can't see it. */
  picture?: Picture;
  /** Figures in order, with a gap at the end. `grid` is three across. */
  figures?: { items: Figure[]; grid: boolean };
  /** How to get there, step by step. Shown after every answer, right or wrong. */
  method: string[];
  /** A picture to show with the answer, and its name. */
  reveal?: Picture & { name: string };
}

export interface Picture {
  svg: string;
  /** What is in it, for anyone who can't see it. */
  says: string;
  /** As wide as the page, for one with a lot in it. */
  wide?: boolean;
}

export interface Option {
  text?: string;
  figure?: Figure;
  /** `okay` is close, but not the best one. */
  call: 'best' | 'okay' | 'risky';
  why: string;
}

export interface ChoiceQuestion extends Base {
  kind: 'choice';
  options: Option[];
}

export interface CheckRow {
  label: string;
  original: string;
  copy: string;
  /** What is different, for a row that does not match. */
  why?: string;
}

export interface CheckQuestion extends Base {
  kind: 'check';
  rows: CheckRow[];
}

export interface OrderQuestion extends Base {
  kind: 'order';
  /** What each place is called: First, Next… or Situation, Task… */
  slots: string[];
  /** In the right order. */
  items: { text: string; why: string }[];
  /** The order to show them in: places in `items`. */
  shown: number[];
}

export interface RotaClue {
  text: string;
  /** Who works when, as places in `days`, by person. */
  test: (days: number[]) => boolean;
}

export interface RotaQuestion extends Base {
  kind: 'rota';
  people: string[];
  days: string[];
  clues: RotaClue[];
  /** The day each person works, by person. */
  solution: number[];
  /** One step of working out at a time: what a clue shows, and who it places (-1 if it only narrows things down). */
  steps: { person: number; day: number; why: string }[];
}

/** A road that moves. Press when something starts to go wrong. */
export interface HazardQuestion extends Base {
  kind: 'hazard';
  film: Layer[];
  seconds: number;
  /** When the danger can first be seen, and when it is too late, in seconds. */
  from: number;
  to: number;
  /** What it turned out to be. */
  what: string;
}

export type Question = ChoiceQuestion | CheckQuestion | OrderQuestion | RotaQuestion | HazardQuestion;
