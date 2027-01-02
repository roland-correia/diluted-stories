// How pressing at a moving road is marked: the way the real test marks it, from 5 down to 0.

import type { HazardQuestion } from './types';

/** Pressing more often than this is guessing, and scores nothing, as in the real test. */
export const TOO_MANY = 8;

/** From 5 for the first moments of the danger down to 1 for the last, and 0 outside it. */
export function hazardPoints(q: HazardQuestion, presses: number[]): number {
  if (presses.length > TOO_MANY) return 0;
  const first = presses.find((t) => t >= q.from && t < q.to);
  return first === undefined ? 0 : 5 - Math.floor(((first - q.from) / (q.to - q.from)) * 5);
}
