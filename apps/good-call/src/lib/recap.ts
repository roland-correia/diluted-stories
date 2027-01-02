// "Recap": three situations from modules, back again once there has been time to forget them.
// Trying to remember something after a gap helps it stay (docs/learning-science.md, "Back
// again"), and the games already work this way. This does the same for the questions in the
// modules. The website and the app run the same code.
//
// - A good call comes back after a week, then after longer and longer gaps. One that could be
//   better comes back after two days.
// - Once it has gone well after every gap it has stuck, and doesn't come back.
// - There is one a day at most, however many are ready.
// - The three are from different modules where they can be, so no one subject takes it over.
// - Private modules are never in it, because a phone may be shared (src/lib/private.ts).
// - The first answer is still the one that counts for a module. A recap changes nothing there.
//
// Kept on this device as gc-recap (src/data/storage.ts lists it).

import { addDays, POINTS } from './game';
import { randomFrom } from './games/random';
import { isPrivate } from './private';

export const RECAP_KEY = 'gc-recap';
export const RECAP_LENGTH = 3;

type Call = 'best' | 'okay' | 'risky';

/** One question's place in the queue. */
export interface Again {
  /** The day it comes back, YYYY-MM-DD. */
  due: string;
  /** Good calls in a row, the one in its module included. */
  run: number;
  /** How it went the last time it came back. */
  last?: Call;
}
export interface Recaps {
  /** By question id. An answer from before there was a recap isn't here, and can come back straight away. */
  items: Record<string, Again>;
  /** The days a recap was finished. */
  days: string[];
}

/** Days until it comes back: after an answer that could be better, and after one good call, two, and three in a row. */
const SOON = 2;
const GAPS = [7, 21, 60];

export const emptyRecaps = (): Recaps => ({ items: {}, days: [] });

const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
const isCall = (v: unknown): v is Call => v === 'best' || v === 'okay' || v === 'risky';

/** What was saved, with anything missing or the wrong shape left out. */
export function cleanRecaps(saved: unknown): Recaps {
  const out = emptyRecaps();
  if (!saved || typeof saved !== 'object') return out;
  const { items, days } = saved as Partial<Recaps>;
  if (items && typeof items === 'object')
    for (const [id, item] of Object.entries(items))
      if (item && isDay(item.due)) out.items[id] = { due: item.due, run: Number.isInteger(item.run) && item.run > 0 ? item.run : 0, ...(isCall(item.last) ? { last: item.last } : {}) };
  if (Array.isArray(days)) out.days = [...new Set(days.filter(isDay))];
  return out;
}

/** A question has just been answered in its module: when it first comes back. */
export const answeredFirst = (recaps: Recaps, id: string, call: Call, today: string): Recaps => ({
  ...recaps,
  items: { ...recaps.items, [id]: call === 'best' ? { due: addDays(today, GAPS[0]), run: 1 } : { due: addDays(today, SOON), run: 0 } },
});

/** A module is started again: its questions are new once more. */
export const forgotten = (recaps: Recaps, ids: string[]): Recaps => ({ ...recaps, items: Object.fromEntries(Object.entries(recaps.items).filter(([id]) => !ids.includes(id))) });

/** A question came back, and this is how it went: `before` is last time's call, and `call` is today's. */
export function answeredAgain(recaps: Recaps, id: string, before: Call, call: Call, today: string): Recaps {
  const run = call === 'best' ? (recaps.items[id]?.run ?? (before === 'best' ? 1 : 0)) + 1 : 0;
  return { ...recaps, items: { ...recaps.items, [id]: { due: addDays(today, run ? GAPS[Math.min(run, GAPS.length) - 1] : SOON), run, last: call } } };
}

/** All three are done: the day is kept, once. */
export const finishedRecap = (recaps: Recaps, today: string): Recaps => (recaps.days.includes(today) ? recaps : { ...recaps, days: [...recaps.days, today] });

export interface Due {
  id: string;
  /** Its module's key. */
  module: string;
  /** How it went last time. */
  last: Call;
}

/**
 * Three questions to bring back today, or none if there aren't three yet or today's is done. What could have been
 * better comes first, then whatever has waited longest.
 */
export function recapOf(modules: { key: string; ids: string[] }[], progress: Record<string, { call: Call }>, recaps: Recaps, today: string): Due[] {
  if (recaps.days.includes(today)) return [];
  const ready: (Due & { due: string })[] = modules
    .filter((module) => !isPrivate(module.key))
    .flatMap((module) =>
      module.ids.flatMap((id) => {
        const answer = progress[id];
        const item = recaps.items[id];
        if (!answer || (item && (item.run > GAPS.length || item.due > today))) return [];
        return [{ id, module: module.key, last: item?.last ?? answer.call, due: item?.due ?? today }];
      }),
    );
  const order = randomFrom(`recap/${today}`)
    .shuffle(ready)
    .sort((a, b) => Number(a.last === 'best') - Number(b.last === 'best') || (a.due < b.due ? -1 : a.due > b.due ? 1 : 0));
  const picked: typeof order = [];
  // One from each module first, then whatever is next.
  for (const item of order) if (picked.length < RECAP_LENGTH && !picked.some((p) => p.module === item.module)) picked.push(item);
  for (const item of order) if (picked.length < RECAP_LENGTH && !picked.includes(item)) picked.push(item);
  return picked.length === RECAP_LENGTH ? picked.map(({ id, module, last }) => ({ id, module, last })) : [];
}

/** The answers in a new order, so that nobody remembers a place instead of a reason: where each is in the file. */
export function recapOrder(id: string, usual: number[], seed: string): number[] {
  for (let i = 0; ; i++) {
    const order = randomFrom(`recap/${id}/${seed}/${i}`).shuffle(usual);
    if (order.some((n, at) => n !== usual[at])) return order;
  }
}

/** What to say at the end: today's calls beside last time's. */
export function recapEnd(results: { last: Call; now: Call }[]): { title: string; text: string } {
  const of = results.length;
  const before = results.filter((r) => r.last === 'best').length;
  const now = results.filter((r) => r.now === 'best').length;
  const title = now === of ? 'All good calls' : now ? `${now} of ${of} good calls` : 'Worth another look';
  const missed = of - now === 1 ? 'The one that could be better' : 'The ones that could be better';
  const text =
    now === of
      ? before === of
        ? 'You still know these, so they have stuck.'
        : 'That is better than last time, so it is sticking.'
      : now > before
        ? `That is better than last time. ${missed} will come back in two days.`
        : now === before
          ? `The same as last time. ${missed} will come back in two days.`
          : `Forgetting a little is normal, and trying again is what fixes it. ${missed} will come back in two days.`;
  return { title, text };
}

/** What Home says about it, and the page. */
export const recapWords = {
  name: 'Recap',
  ask: 'Still got it?',
  length: 'Three questions',
  empty: { title: 'Nothing to recap today', text: 'The questions you answer in modules come back here after a few days, to help them stick.' },
  done: "Today's recap is done.",
  earned: `It earns ${POINTS.recap} points.`,
  last: 'Last time',
};
