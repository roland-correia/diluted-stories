// How long an opportunity has left, in words.

/** Whole days between two calendar days, by the device's own clock, so "tomorrow" means tomorrow. */
export const daysUntil = (iso: string, now = new Date()): number =>
  Math.round((new Date(iso).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 86_400_000);

/** "Closes today", "Closes tomorrow", "9 days left". */
export function timeLeft(closes: string, now = new Date()): string {
  const days = daysUntil(closes, now);
  return days <= 0 ? 'Closes today' : days === 1 ? 'Closes tomorrow' : `${days} days left`;
}
