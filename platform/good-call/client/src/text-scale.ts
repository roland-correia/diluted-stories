// How text grows with the phone's own text size setting. The app does this itself,
// the same way on both phones, because Android 14 and later enlarge line heights less
// than letters, which cuts the bottoms off g and p, and an iPhone doubles headings
// until long words break in two.

/**
 * Lexend from its highest letter to its lowest, as a multiple of its size. Android cuts
 * off whatever doesn't fit in a line.
 */
export const LEXEND_HEIGHT = 1.25;

/** The largest the app takes its text to: twice its size, as WCAG 1.4.4 asks. */
export const MAX_SCALE = 2;

/** The phone's setting, within what the app's screens hold. */
export const textScale = (phone: number | undefined) => Math.min(MAX_SCALE, Math.max(0.85, phone || 1));

/** A size after scaling. Reading text grows in full. Headings, already large, grow less. */
export function grown(size: number, scale: number): number {
  const share = scale <= 1 ? 1 : Math.min(1, Math.max(0.2, 1 - (size - 16) / 22));
  return Math.round(size * (1 + (scale - 1) * share) * 10) / 10;
}

/** The letters and the line they sit on, in points. Tight lines are loosened on Android so nothing is cut off. */
export function textSize(size: number, lineHeight: number, scale: number, android: boolean) {
  const fontSize = grown(size, scale);
  const line = Math.round(fontSize * lineHeight);
  return { fontSize, lineHeight: android ? Math.max(line, Math.ceil(fontSize * LEXEND_HEIGHT)) : line };
}

/**
 * Columns in a grid `inner` points wide: as many of at least `min` as fit. Two at the least,
 * as on the website, or one once enlarged text would break words in two.
 */
export function columnsIn(inner: number, gap: number, min: number, scale: number) {
  const fits = Math.floor((inner + gap) / (min * Math.max(1, scale) + gap));
  const columns = Math.max(scale > 1.3 ? 1 : 2, fits);
  return { columns, width: Math.floor((inner - gap * (columns - 1)) / columns) };
}
