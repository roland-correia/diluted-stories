// "Words": the key words from a space's modules, to bring back what was learned. Each space
// has its own. The words are the modules' own (src/lib/takeaways.ts), so there is nothing to
// keep in step. A page or the app hands them over before a round starts (setWords), with only
// those for the player's age, so pages that don't play them never load them.

import type { SetId } from '../site';
import type { Random } from './random';
import type { ChoiceQuestion, GameId, Level, Option } from './types';

export interface SpaceWord {
  term: string;
  meaning: string;
  /** The group its module is in: what is practised, so that what was missed comes back. */
  group: SetId;
  /** The age groups its module is for: 13, 16 and 18, as in src/lib/ages.ts. */
  ages: number[];
}

const banks: Partial<Record<GameId, SpaceWord[]>> = {};
export const setWords = (game: GameId, words: SpaceWord[]) => void (banks[game] = words);
export const isWords = (game: GameId): boolean => game.startsWith('words-');

/** "Reasonable adjustment" and "Reasonable adjustments" are one word, so they are never two of the choices. */
const same = (a: string, b: string) => a.toLowerCase().replace(/s$/, '') === b.toLowerCase().replace(/s$/, '');

/** The groups there are words for. */
export const wordSkills = (game: GameId): string[] => [...new Set((banks[game] ?? []).map((word) => word.group))];

/**
 * Easy: which word is this? With words from other subjects beside it.
 * Medium: what does this word mean?
 * Hard: which word is this? With its closest neighbours beside it.
 */
export function makeWord(game: GameId, skill: string, level: Level, r: Random, id: string): ChoiceQuestion {
  const bank = banks[game]!;
  const word = r.pick(bank.filter((w) => w.group === skill));
  const near = r.shuffle(bank.filter((w) => w.group === skill));
  const far = r.shuffle(bank.filter((w) => w.group !== skill));
  const others: SpaceWord[] = [];
  for (const w of level === 1 ? [...far, ...near] : level === 2 ? r.shuffle([...near, ...far]) : [...near, ...far]) {
    if (others.length === 3) break;
    if (![word, ...others].some((o) => same(o.term, w.term) || same(o.meaning, w.meaning))) others.push(w);
  }
  const means = level === 2;
  const option = (w: SpaceWord, call: Option['call']): Option => ({
    text: means ? w.meaning : w.term,
    call,
    why: means ? (call === 'best' ? `That is what ${w.term} means.` : `That is ${w.term}.`) : `${w.term}: ${w.meaning}`,
  });
  return {
    kind: 'choice',
    id,
    game,
    skill,
    level,
    ...(means ? {} : { scene: [word.meaning] }),
    ask: means ? `What does "${word.term}" mean?` : 'Which word is this?',
    options: r.shuffle([option(word, 'best'), ...others.map((w) => option(w, 'risky'))]),
    method: [means ? `${word.term}: ${word.meaning}` : 'Now try saying it in your own words. That is what makes it stick.'],
  };
}
