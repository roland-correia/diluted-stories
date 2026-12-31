// The rules for the opportunities list the app reads from the website (app/src/opportunities.ts),
// kept apart from the app so the tests can run them.

import { AREAS, KINDS, type Opportunity } from '../../../../apps/good-call/src/lib/opportunities-list.ts';

/** Only entries that are whole and link to a secure page; anything else is left out. */
export function cleanOpportunities(list: unknown): Opportunity[] {
  if (!Array.isArray(list)) return [];
  const words = ['id', 'title', 'org', 'place', 'when', 'pay', 'who', 'closes', 'deadline', 'url', 'checked'] as const;
  return list.filter(
    (o): o is Opportunity =>
      Boolean(o) &&
      typeof o === 'object' &&
      words.every((key) => typeof o[key] === 'string' && o[key].length < 600) &&
      Object.keys(KINDS).includes(o.kind) &&
      Object.keys(AREAS).includes(o.area) &&
      typeof o.minAge === 'number' &&
      o.url.startsWith('https://') &&
      !Number.isNaN(Date.parse(o.closes)) &&
      (o.opens === undefined || !Number.isNaN(Date.parse(o.opens))),
  );
}

/** The day the newest check was made, to tell a newer list from an older one. */
export const newestCheck = (list: Opportunity[]) => list.reduce((last, o) => (o.checked > last ? o.checked : last), '');

/** What is open to this age now, the nearest deadline first. */
export const openTo = (list: Opportunity[], age: number, now = Date.now()) =>
  list.filter((o) => o.minAge <= age && Date.parse(o.closes) > now).sort((a, b) => Date.parse(a.closes) - Date.parse(b.closes));

/** "5 days left", "Closes today", by calendar dates on this device, as on the website. */
export function timeLeft(o: Pick<Opportunity, 'opens' | 'closes'>, now = Date.now()): { text: string; soon: boolean } {
  if (o.opens && Date.parse(o.opens) > now) return { text: 'Not open yet', soon: false };
  const days = Math.round((new Date(o.closes).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 86_400_000);
  return { text: days <= 0 ? 'Closes today' : days === 1 ? 'Closes tomorrow' : `${days} days left`, soon: days <= 7 };
}
