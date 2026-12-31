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

// How wide each small letter is in bold Lexend, as a share of its size. Capitals are up to 0.9.
const LETTER: Record<string, number> = {
  a: 0.66, b: 0.66, c: 0.55, d: 0.65, e: 0.59, f: 0.39, g: 0.67, h: 0.64, i: 0.32, j: 0.32, k: 0.63, l: 0.3, m: 0.96,
  n: 0.64, o: 0.64, p: 0.66, q: 0.66, r: 0.45, s: 0.5, t: 0.4, u: 0.64, v: 0.61, w: 0.83, x: 0.61, y: 0.62, z: 0.55, '-': 0.47,
  // A space that keeps two words on one line.
  '\u00a0': 0.27,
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
