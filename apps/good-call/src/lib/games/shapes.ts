// How each game's questions are put together from its own file. Said once, for both ways of
// loading them: all at once (index.ts), and one game at a time (load.ts).

import type { Bank, Written } from './banks';
import { randomFrom, type Random } from './random';
import type { ChoiceQuestion, Level, OrderQuestion, Question } from './types';

/** Made fresh each time, from a seed. */
const fresh = (at: Record<Level, string[]>, make: (skill: string, level: Level, r: Random, id: string) => Question): Bank => ({ made: { at, make: (skill, level, seed) => make(skill, level, randomFrom(seed), seed) } });

const shuffled = <T>(items: T[], seed: string) => randomFrom(seed).shuffle(items);
/** Written questions with their answers in a new order each time. */
const choices = (bank: ChoiceQuestion[]): Written[] => bank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed) => ({ ...q, options: shuffled(q.options, `${q.id}/${seed}`) }) }));
/** Written questions whose answers always come in the same order: "Scam", "Genuine", "Can't tell". */
const fixed = (bank: ChoiceQuestion[]): Written[] => bank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: () => q }));
/** Things to put in order. */
const orders = (bank: Omit<OrderQuestion, 'shown'>[]): Written[] => bank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed) => ({ ...q, shown: jumbled(q.items.length, `${q.id}/${seed}`) }) }));
/** Never shown already in the right order. */
function jumbled(length: number, seed: string): number[] {
  const inOrder = Array.from({ length }, (_, i) => i);
  for (let i = 0; ; i++) {
    const out = shuffled(inOrder, `${seed}/${i}`);
    if (out.some((n, at) => n !== at)) return out;
  }
}

export const shapes = {
  patterns: (m: typeof import('./patterns')) => fresh(m.patternLevels, m.makePattern),
  numbers: (m: typeof import('./numbers')) => fresh(m.numberLevels, m.makeNumber),
  checking: (m: typeof import('./checking')) => fresh(m.checkLevels, m.makeCheck),
  rota: (m: typeof import('./rota')) => fresh(m.rotaLevels, m.makeRota),
  budget: (m: typeof import('./budget')) => fresh(m.budgetLevels, m.makeBudget),
  deals: (m: typeof import('./deals')) => fresh(m.dealLevels, m.makeDeal),
  payslip: (m: typeof import('./payslip')) => fresh(m.payslipLevels, m.makePayslip),
  odds: (m: typeof import('./odds')) => fresh(m.oddsLevels, m.makeOdds),
  profit: (m: typeof import('./profit')) => fresh(m.profitLevels, m.makeProfit),
  charts: (m: typeof import('./charts')) => fresh(m.chartsLevels, m.makeChart),
  stopping: (m: typeof import('./stopping')) => fresh(m.stoppingLevels, m.makeStopping),
  upkeep: (m: typeof import('./upkeep')) => fresh(m.upkeepLevels, m.makeUpkeep),
  watts: (m: typeof import('./watts')) => fresh(m.wattLevels, m.makeWatts),
  fridge: (m: typeof import('./fridge')) => fresh(m.fridgeLevels, m.makeFridge),
  trades: (m: typeof import('./trades')) => fresh(m.tradesLevels, m.makeTrade),
  code: (m: typeof import('./code')) => fresh(m.codeLevels, m.makeCode),

  reading: (m: typeof import('./reading')): Bank => ({ written: fixed(m.readingBank) }),
  inbox: (m: typeof import('./inbox')): Bank => ({ written: orders(m.inboxBank) }),
  customers: (m: typeof import('./customers')): Bank => ({ written: choices(m.customerBank) }),
  emails: (m: typeof import('./emails')): Bank => ({ written: choices(m.emailBank) }),
  signals: (m: typeof import('./signals')): Bank => ({ written: choices(m.signalBank) }),
  safety: (m: typeof import('./safety')): Bank => ({ written: choices(m.safetyBank) }),
  fairness: (m: typeof import('./fairness')): Bank => ({ written: choices(m.fairnessBank) }),
  flaws: (m: typeof import('./flaws')): Bank => ({ written: choices(m.flawsBank) }),
  flags: (m: typeof import('./flags')): Bank => ({ written: fixed(m.flagsBank) }),
  clinic: (m: typeof import('./clinic')): Bank => ({ written: fixed(m.clinicBank) }),
  reframe: (m: typeof import('./reframe')): Bank => ({ written: choices(m.reframeBank) }),
  founder: (m: typeof import('./founder')): Bank => ({ written: choices(m.founderBank) }),
  labels: (m: typeof import('./labels')): Bank => ({ written: choices(m.labelsBank) }),
  headlines: (m: typeof import('./headlines')): Bank => ({ written: choices(m.headlinesBank) }),
  theory: (m: typeof import('./theory')): Bank => ({ written: choices(m.theoryBank) }),
  signs: (m: typeof import('./signs')): Bank => ({ written: m.signs.map((sign) => ({ id: `signs-${sign.id}`, skill: sign.skill, level: sign.level, build: (seed) => m.signQuestion(sign, seed) })) }),
  priority: (m: typeof import('./priority')): Bank => ({ written: choices(m.priorityBank) }),
  repairs: (m: typeof import('./repairs')): Bank => ({ written: choices(m.repairsBank) }),
  // Some are a road that moves, and some a still one with answers.
  hazards: (m: typeof import('./hazards')): Bank => ({ written: m.hazardsBank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed) => {
    const made = q.build();
    return made.kind === 'choice' ? { ...made, options: shuffled(made.options, `${q.id}/${seed}`) } : made;
  } })) }),
  pitch: (m: typeof import('./pitch')): Bank => ({ written: choices(m.pitchBank) }),
  stories: (m: typeof import('./stories')): Bank => ({
    written: choices(m.storiesBank),
    story: { starts: new Set(m.storiesBank.filter((q) => q.starts).map((q) => q.id)), beginning: m.beginning, onward: m.onward, endingOf: m.endingOf },
  }),
  handover: (m: typeof import('./handover')): Bank => ({ written: fixed(m.handoverBank) }),
  rescue: (m: typeof import('./rescue')): Bank => ({ written: [...orders(m.rescueOrders), ...choices(m.rescueChoices)] }),
  steps: (m: typeof import('./steps')): Bank => ({ written: [...orders(m.stepsOrders), ...choices(m.stepsChoices)] }),
  detective: (m: typeof import('./detective')): Bank => ({ written: fixed(m.detectiveBank) }),
  // "Which part is missing?" keeps its order: Situation, Task, Action, Result.
  interview: (m: typeof import('./interview')): Bank => ({ written: [...orders(m.interviewOrders), ...m.interviewChoices.flatMap((q) => (q.skill === 'missing' ? fixed([q]) : choices([q])))] }),
};

/** A game with a file of its own: all but the word games. */
export type Filed = keyof typeof shapes;
