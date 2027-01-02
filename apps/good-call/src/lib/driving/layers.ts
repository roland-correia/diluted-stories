// A picture made of layers, so that one part of it can move: a brake disc that turns, a
// piston that goes up and down. The website moves a layer with the browser's own animations
// (src/scripts/layers.ts) and the app with its own (components/Layers.tsx), both from the
// same list of moments. It moves for a few seconds and then rests, so nothing keeps moving
// beside what someone is reading, and a button plays it again. With reduced motion, it stays
// where its first moment puts it until it is asked to play.

/** Where a layer is at one moment. What a moment leaves out is worked out from those around it. */
export interface Moment {
  /** How far through, from 0 to 1. */
  at: number;
  /** Moved from where it was drawn, in the picture's own units. */
  x?: number;
  y?: number;
  /** Turned, in degrees. */
  turn?: number;
  size?: number;
  /** 0 can't be seen, 1 can. */
  show?: number;
}

export interface Layer {
  /** What is inside its <svg>. */
  art: string;
  /** The part of the picture it can be drawn in, if that is less than all of it: left, top, width, height. */
  box?: [number, number, number, number];
  move?: {
    /** How long it takes, before it starts again. */
    seconds: number;
    /** The point it turns and grows around. */
    around: [number, number];
    moments: Moment[];
  };
}

/** How long a picture moves before it rests: at least this many seconds, in whole rounds, so it ends as it began. */
export const PLAYS = 8;
export const playsFor = (layers: Layer[]): number => {
  const longest = Math.max(0, ...layers.map((layer) => layer.move?.seconds ?? 0));
  return longest && longest * Math.ceil(PLAYS / longest);
};

/** With reduced motion, a film is shown as still pictures instead, this many seconds apart. */
export const HOLD = 0.5;

/** Every picture made of layers is this big. */
export const WIDE = 320;
export const HIGH = 240;

/** The part of the picture that a layer covers. */
export const boxOf = (layer: Pick<Layer, 'box'>): [left: number, top: number, width: number, height: number] => layer.box ?? [0, 0, WIDE, HIGH];

const PLAIN: Required<Omit<Moment, 'at'>> = { x: 0, y: 0, turn: 0, size: 1, show: 1 };
export type Track = keyof typeof PLAIN;

/** One thing that changes: when, and to what. Empty if it never does. */
export function track(moments: Moment[], what: Track): { at: number[]; to: number[] } {
  const given = moments.filter((moment) => moment[what] !== undefined);
  if (!given.length) return { at: [], to: [] };
  const at = given.map((moment) => moment.at);
  const to = given.map((moment) => moment[what]!);
  // From the start to the end, whatever the list leaves out.
  if (at[0] > 0) { at.unshift(0); to.unshift(to[0]); }
  if (at[at.length - 1] < 1) { at.push(1); to.push(to[to.length - 1]); }
  return { at, to };
}

/** Where a layer is at any moment between 0 and 1. */
export function placeAt(moments: Moment[], at: number): Required<Omit<Moment, 'at'>> {
  const place = { ...PLAIN };
  for (const what of Object.keys(PLAIN) as Track[]) {
    const line = track(moments, what);
    if (!line.at.length) continue;
    const next = line.at.findIndex((moment) => moment >= at);
    if (next <= 0) place[what] = line.to[next === 0 ? 0 : line.to.length - 1];
    else {
      const [from, to] = [line.at[next - 1], line.at[next]];
      const part = to === from ? 1 : (at - from) / (to - from);
      place[what] = line.to[next - 1] + (line.to[next] - line.to[next - 1]) * part;
    }
  }
  return place;
}

/** The whole picture as it is at one moment, as one drawing that doesn't move. `over` is drawn on top. */
export function stillOf(layers: Layer[], seconds = 0, over = ''): string {
  const inside = layers.map(({ art, move }) => {
    if (!move) return art;
    const { x, y, turn, size, show } = placeAt(move.moments, seconds / move.seconds);
    if (show <= 0) return '';
    const [left, top] = move.around;
    return `<g opacity="${show}" transform="translate(${left + x} ${top + y}) rotate(${turn}) scale(${size}) translate(${-left} ${-top})">${art}</g>`;
  });
  return `<svg viewBox="0 0 ${WIDE} ${HIGH}" xmlns="http://www.w3.org/2000/svg">${inside.join('')}${over}</svg>`;
}

/** How a layer of a web page looks at one moment. `at` is from 0 to 1. */
export function lookAt(layer: Pick<Layer, 'box' | 'move'>, at: number): { opacity: string; transform: string } {
  const { x, y, turn, size, show } = placeAt(layer.move!.moments, at);
  const [, , width, height] = boxOf(layer);
  return { opacity: String(show), transform: `translate(${(x / width) * 100}%,${(y / height) * 100}%) rotate(${turn}deg) scale(${size})` };
}

/** A layer as a web page has it, where its first moment puts it. src/scripts/layers.ts moves it. */
export function layerSvg(layer: Layer): string {
  const { art, box, move } = layer;
  const [left, top, width, height] = boxOf(layer);
  const style = box ? [`left:${(left / WIDE) * 100}%;top:${(top / HIGH) * 100}%;width:${(width / WIDE) * 100}%;height:${(height / HIGH) * 100}%`] : [];
  if (move) {
    const rest = lookAt(layer, 0);
    style.push(`transform-origin:${((move.around[0] - left) / width) * 100}% ${((move.around[1] - top) / height) * 100}%;opacity:${rest.opacity};transform:${rest.transform}`);
  }
  const moves = move ? ` data-move="${JSON.stringify({ box, move }).replaceAll('"', '&quot;')}"` : '';
  return `<svg class="layer" viewBox="${left} ${top} ${width} ${height}" aria-hidden="true"${moves}${style.length ? ` style="${style.join(';')}"` : ''}>${art}</svg>`;
}
