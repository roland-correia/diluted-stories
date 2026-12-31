// "Today", at the end of Home: one article and one opportunity, for the visitor's age. The
// website and the app choose them the same way, so both show the same two on the same day.

/** Whole days between two calendar days, by the device's own clock, so "tomorrow" means tomorrow. */
export const daysUntil = (iso: string, now = new Date()): number =>
  Math.round((new Date(iso).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 86_400_000);

/** How many days there have been, so that a list can be gone through one a day. */
const dayNumber = (now: Date) => Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);

/** Today's one from a list: a different one each day, and all of them before any comes again. */
export const pickOfDay = <Item>(list: readonly Item[], now = new Date()): Item | undefined => (list.length ? list[dayNumber(now) % list.length] : undefined);

/**
 * An opportunity that closes soon: today's one of those with two to fourteen days left, so
 * there is time to apply, or else the next to close. Only the next twelve to close count, as
 * the website's Home carries no more than it needs.
 */
export function closingSoon<Item extends { closes: string; opens?: string }>(list: readonly Item[], now = new Date()): Item | undefined {
  const open = list.filter((o) => new Date(o.closes) > now && (!o.opens || new Date(o.opens) <= now)).sort((a, b) => a.closes.localeCompare(b.closes)).slice(0, 12);
  return pickOfDay(open.filter((o) => daysUntil(o.closes, now) >= 2 && daysUntil(o.closes, now) <= 14), now) ?? open[0];
}

/** "Closes today", "Closes tomorrow", "9 days left". */
export function timeLeft(closes: string, now = new Date()): string {
  const days = daysUntil(closes, now);
  return days <= 0 ? 'Closes today' : days === 1 ? 'Closes tomorrow' : `${days} days left`;
}
