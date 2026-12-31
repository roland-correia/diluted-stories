// A short way to write a bank of questions: what happens, the best answer, one that is close
// and one to avoid, each with its reason. Used by detective, signals, fairness, safety and
// emails.

import type { ChoiceQuestion, GameId, Level } from './types';

export type Reply = [text: string, why: string];

export interface Item {
  id: string;
  level: Level;
  skill: string;
  /** What to know first, a paragraph each. */
  scene?: string | string[];
  /** A message or something said, and who it is from. */
  from?: string;
  says?: string | string[];
  ask?: string;
  best: Reply;
  okay?: Reply;
  risky: Reply | Reply[];
  /** What to take away from it. */
  tip: string;
}

const list = <T>(x: T | T[]): T[] => (Array.isArray(x) ? x : [x]);

export const bankOf = (game: GameId, ask: string, items: Item[]): ChoiceQuestion[] =>
  items.map((q) => ({
    kind: 'choice',
    id: `${game}-${q.id}`,
    game,
    skill: q.skill,
    level: q.level,
    ask: q.ask ?? ask,
    ...(q.scene ? { scene: list(q.scene) } : {}),
    ...(q.from ? { chat: { with: q.from, lines: list(q.says!).map((text) => ({ from: 'them' as const, text })) } } : {}),
    options: [
      { text: q.best[0], why: q.best[1], call: 'best' as const },
      ...(q.okay ? [{ text: q.okay[0], why: q.okay[1], call: 'okay' as const }] : []),
      ...(Array.isArray(q.risky[0]) ? (q.risky as Reply[]) : [q.risky as Reply]).map(([text, why]) => ({ text, why, call: 'risky' as const })),
    ],
    method: [q.tip],
  }));
