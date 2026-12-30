// The games: practice for employers' tests, interviews and the first weeks of a job. Each
// one copies the real task, because practice mostly improves the thing you practise
// (src/lib/articles.ts, "What practice can do for employers' tests", lists the research).
//
// The website and the app run this same code, so a game is the same on both.
//   types.ts      what a question is made of
//   patterns, numbers, checking, rota      made fresh each time, from a seed
//   reading, inbox, customers, interview   written, with a reason for every answer
//   practice.ts   what to ask next, how hard, and what comes back
//   record.ts     what is kept on the device
//   figures.ts    the drawings

import { checkLevels, checkSkills, makeCheck } from './checking';
import { customerBank, customerSkills } from './customers';
import { inboxBank, inboxSkills } from './inbox';
import { interviewChoices, interviewOrders, interviewSkills } from './interview';
import { numberLevels, numberSkills, makeNumber } from './numbers';
import { describe, makePattern, patternLevels, patternSkills } from './patterns';
import { randomFrom } from './random';
import { readingBank, readingSkills } from './reading';
import { makeRota, rotaLevels, rotaSkills } from './rota';
import type { GameId, Level, Question } from './types';

export * from './types';
export { describe } from './patterns';
export { randomFrom } from './random';

export interface Game {
  id: GameId;
  name: string;
  /** What you do, in one line. */
  blurb: string;
  /** Where it comes up in real life. */
  why: string;
  /** How to do it well: shown before the first question. */
  tips: string[];
  /** The courses it goes with. */
  courses: string[];
  /** A 24 x 24 line icon. */
  icon: string;
  colour: string;
  skills: Record<string, string>;
  /** Questions in a round. */
  round: number;
  /** Seconds a question, against the clock. Our own limits, not any employer's. */
  seconds: number;
}

export const games: Game[] = [
  {
    id: 'patterns',
    name: 'What comes next?',
    blurb: 'Spot the rule in a row of shapes, then find the one that follows.',
    why: 'Abstract reasoning tests ask this. They look at how you find a rule, not what you already know.',
    tips: ['Follow one thing at a time: number, shading, shape, direction.', 'Say the rule in words before you look at the answers.', 'If two are left, check which one breaks the rule.'],
    courses: ['work-tests'],
    icon: '<circle cx="5.5" cy="12" r="2.5"/><rect x="10" y="9.5" width="5" height="5" rx="0.8"/><path d="M19.5 9.2l2.6 5h-5.2z"/>',
    colour: '#6b3fa0',
    skills: patternSkills,
    round: 5,
    seconds: 60,
  },
  {
    id: 'numbers',
    name: 'Work it out',
    blurb: 'Pay, discounts, averages and tables: the sums that come up at work.',
    why: 'Numerical reasoning tests use these, and so do rotas, orders and payslips.',
    tips: ['Use a calculator and paper if you like. Many tests allow both.', 'Work out what is being asked before you touch the numbers.', 'Check that the size of your answer makes sense.'],
    courses: ['work-tests', 'administrator'],
    icon: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 7.5h7M8.7 12h.1M12 12h.1M15.3 12h.1M8.7 16h.1M12 16h.1M15.3 16h.1"/>',
    colour: '#2f6690',
    skills: numberSkills,
    round: 5,
    seconds: 90,
  },
  {
    id: 'checking',
    name: 'Spot the slip',
    blurb: 'Compare a record with its copy, and find what was typed wrongly.',
    why: 'Error checking tests are common for office and data entry jobs, and one wrong digit can send a payment to the wrong place.',
    tips: ['Check in small chunks, two or three characters at a time.', 'Look at the middle and end of words, not just the start.', 'Slow is smooth: one careful look beats two quick ones.'],
    courses: ['administrator', 'work-tests'],
    icon: '<rect x="4" y="4" width="11" height="14" rx="2"/><path d="M7 8h5M7 11.5h3"/><circle cx="15.5" cy="14.5" r="3.6"/><path d="M18.2 17.2L21 20"/>',
    colour: '#8a6a1f',
    skills: checkSkills,
    round: 5,
    seconds: 50,
  },
  {
    id: 'reading',
    name: "True, false or can't tell",
    blurb: 'Read a short passage, then decide what it really says.',
    why: 'Verbal reasoning tests use this. It also helps with contracts, policies and long emails.',
    tips: ['Go only by the passage, even if you know better.', '"Can\'t tell" means it does not say, not that you are unsure.', 'Watch for some, most, all, only and unless.'],
    courses: ['work-tests'],
    icon: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/><path d="M15 9.5l1.2 1.2 2-2.4"/>',
    colour: '#004225',
    skills: readingSkills,
    round: 5,
    seconds: 45,
  },
  {
    id: 'rota',
    name: 'The rota',
    blurb: 'Work out who covers which day, from a handful of clues.',
    why: 'Planning a real week means fitting people around leave, college and each other. Logic tests ask for the same thinking.',
    tips: ['Start with the clue that rules out the most.', 'Mark the days somebody cannot do. What is left is often the answer.', 'Stuck? Ask for a step. It shows you which clue to use.'],
    courses: ['administrator', 'work-tests'],
    icon: '<rect x="3.5" y="5" width="17" height="15" rx="2.2"/><path d="M3.5 10h17M9.2 10v10M14.9 10v10M8 3.2v3M16 3.2v3"/>',
    colour: '#b5532a',
    skills: rotaSkills,
    round: 3,
    seconds: 180,
  },
  {
    id: 'inbox',
    name: 'First things first',
    blurb: 'Too much to do? Put the jobs in the order you would do them.',
    why: 'In-tray exercises ask this, and so does every busy morning.',
    tips: ['Could anyone be hurt? That goes first.', 'Look for real times, not loud words.', 'Ask who is stuck until you act.'],
    courses: ['administrator', 'work-tests'],
    icon: '<path d="M4 13.5l2.6-8c.2-.6.8-1 1.4-1h8c.6 0 1.2.4 1.4 1l2.6 8v4.7c0 .7-.6 1.3-1.3 1.3H5.3c-.7 0-1.3-.6-1.3-1.3z"/><path d="M4 13.5h4.5l1.2 2.3h4.6l1.2-2.3H20"/>',
    colour: '#9b2f52',
    skills: inboxSkills,
    round: 4,
    seconds: 60,
  },
  {
    id: 'customers',
    name: 'Turn it round',
    blurb: 'Someone is unhappy. Choose what to say, and see where it goes.',
    why: 'Judgement tests and interviews both ask how you deal with people who are upset.',
    tips: ['Hear the person before you fix the problem.', 'Say what happens next, and when.', 'You can be kind and still say no.'],
    courses: ['customer-service'],
    icon: '<path d="M4 6.2C4 5 5 4 6.2 4h11.6C19 4 20 5 20 6.2v7.6c0 1.2-1 2.2-2.2 2.2H11l-4.5 4v-4h-.3C5 16 4 15 4 13.8z"/><path d="M9 11.3c.8.9 1.8 1.4 3 1.4s2.2-.5 3-1.4M9.3 8h.1M14.7 8h.1"/>',
    colour: '#005c4c',
    skills: customerSkills,
    round: 6,
    seconds: 45,
  },
  {
    id: 'interview',
    name: 'Build the answer',
    blurb: 'Put interview answers together, and find what is missing.',
    why: 'The STAR method is a clear way to answer "Tell me about a time when". It gets easier with practice.',
    tips: ['STAR stands for Situation, Task, Action, Result.', 'Say "I", not "we", for what you did.', 'Finish with what changed and what you learned.'],
    courses: ['interview'],
    icon: '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
    colour: '#c98a2b',
    skills: interviewSkills,
    round: 5,
    seconds: 45,
  },
];

export const gameOf = (id: GameId): Game => games.find((g) => g.id === id)!;
export const gamesFor = (course: string): Game[] => games.filter((g) => g.courses.includes(course));

export const LEVELS: Record<Level, string> = { 1: 'Warm-up', 2: 'Steady', 3: 'Stretch' };
export const levels: Level[] = [1, 2, 3];

const made: Partial<Record<GameId, { at: Record<Level, string[]>; make: (skill: string, level: Level, seed: string) => Question }>> = {
  patterns: { at: patternLevels, make: (skill, level, seed) => makePattern(skill, level, randomFrom(seed), seed) },
  numbers: { at: numberLevels, make: (skill, level, seed) => makeNumber(skill, level, randomFrom(seed), seed) },
  checking: { at: checkLevels, make: (skill, level, seed) => makeCheck(skill, level, randomFrom(seed), seed) },
  rota: { at: rotaLevels, make: (skill, level, seed) => makeRota(skill, level, randomFrom(seed), seed) },
};

type Written = { id: string; skill: string; level: Level; build: (seed: string) => Question };
const mixed = <T>(items: T[], seed: string) => randomFrom(seed).shuffle(items);
/** Never shown already in the right order. */
function jumbled(length: number, seed: string): number[] {
  const inOrder = Array.from({ length }, (_, i) => i);
  for (let i = 0; ; i++) {
    const out = mixed(inOrder, `${seed}/${i}`);
    if (out.some((n, at) => n !== at)) return out;
  }
}

export const written: Partial<Record<GameId, Written[]>> = {
  reading: readingBank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: () => q })),
  inbox: inboxBank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed) => ({ ...q, shown: jumbled(q.items.length, `${q.id}/${seed}`) }) })),
  customers: customerBank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed) => ({ ...q, options: mixed(q.options, `${q.id}/${seed}`) }) })),
  interview: [
    ...interviewOrders.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed: string): Question => ({ ...q, shown: jumbled(q.items.length, `${q.id}/${seed}`) }) })),
    // "Which part is missing?" keeps its order: Situation, Task, Action, Result.
    ...interviewChoices.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed: string): Question => (q.skill === 'missing' ? q : { ...q, options: mixed(q.options, `${q.id}/${seed}`) }) })),
  ],
};

/** The skills a game practises at a level. */
export const skillsAt = (game: GameId, level: Level): string[] => [...new Set(made[game]?.at[level] ?? written[game]!.filter((q) => q.level === level).map((q) => q.skill))];

/** A question made fresh from a seed: the same seed is always the same question. */
export function makeQuestion(game: GameId, skill: string, level: Level, seed: string): Question {
  const maker = made[game];
  if (maker) return maker.make(skill, level, `${game}/${skill}/${level}/${seed}`);
  const pool = written[game]!;
  const fit = pool.filter((q) => q.level === level && q.skill === skill);
  const list = fit.length ? fit : pool.filter((q) => q.level === level);
  return randomFrom(seed).pick(list).build(seed);
}

/** A question in words, to be read aloud: before the answer, then what comes after it. */
export function spoken(q: Question): string[] {
  const out = [...(q.scene ?? [])];
  if (q.table) out.push(q.table.caption + '.', ...q.table.rows.map((row) => `${row.map((cell, i) => (i ? `${q.table!.head[i]}: ${cell}` : cell)).join(', ')}.`));
  if (q.chat) out.push(...q.chat.lines.map((line) => `${line.from === 'me' ? 'You' : q.chat!.with.split(',')[0]}: ${line.text}`));
  if (q.figures) out.push(...q.figures.items.map((f) => `${describe(f)}.`));
  if (q.kind === 'rota') out.push(...q.clues.map((c) => c.text));
  out.push(q.ask);
  if (q.kind === 'choice') out.push(...q.options.map((o) => `${o.text ?? describe(o.figure!)}.`.replace(/([.!?])\.$/, '$1')));
  if (q.kind === 'check') out.push(...q.rows.map((row) => `${row.label}. Original: ${row.original}. Copy: ${row.copy}.`));
  if (q.kind === 'order') out.push(...q.shown.map((i) => q.items[i].text));
  return out;
}
