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

// How wide each letter is in extra bold Lexend, the widest a name is set in, as a share of its
// size and rounded up. Anything else counts as 0.9. test/text-scale.test.ts reads the font itself.
export const LETTER: Record<string, number> = {
  a: 0.68, b: 0.68, c: 0.55, d: 0.67, e: 0.59, f: 0.4, g: 0.68, h: 0.66, i: 0.34, j: 0.34, k: 0.66, l: 0.33, m: 0.99,
  n: 0.66, o: 0.66, p: 0.68, q: 0.68, r: 0.48, s: 0.51, t: 0.41, u: 0.66, v: 0.62, w: 0.85, x: 0.63, y: 0.64, z: 0.58,
  A: 0.7, B: 0.71, C: 0.71, D: 0.79, E: 0.66, F: 0.63, G: 0.79, H: 0.79, I: 0.59, J: 0.68, K: 0.75, L: 0.62, M: 0.89,
  N: 0.82, O: 0.83, P: 0.68, Q: 0.83, R: 0.71, S: 0.64, T: 0.7, U: 0.78, V: 0.72, W: 1, X: 0.72, Y: 0.71, Z: 0.7,
  '-': 0.48, '&': 0.8, '%': 1.03, '@': 0.97,
  // A space that keeps two words on one line.
  '\u00a0': 0.34,
};

/** A name's longest word, in widths of its own size. `spacing` is the space added after each letter. */
export const longestWord = (name: string, spacing = 0) =>
  Math.max(0, ...name.split(/[ \n]+/).map((word) => [...word].reduce((sum, letter) => sum + (LETTER[letter] ?? 0.9) + spacing, 0)));

/** The size at which every word of a name stays whole in `room` points, with a hair to spare: `size`, or as much less as it takes. */
export const wholeWords = (size: number, name: string, room: number, spacing = 0) =>
  Math.min(size, Math.floor(((room * 0.98) / Math.max(0.1, longestWord(name, spacing))) * 10) / 10);

/**
 * Columns in a grid `inner` points wide: as many of at least `min` as fit. Two at the least,
 * as on the website, or one once enlarged text would break words in two.
 */
export function columnsIn(inner: number, gap: number, min: number, scale: number) {
  const fits = Math.floor((inner + gap) / (min * Math.max(1, scale) + gap));
  const columns = Math.max(scale > 1.3 ? 1 : 2, fits);
  return { columns, width: Math.floor((inner - gap * (columns - 1)) / columns) };
}
