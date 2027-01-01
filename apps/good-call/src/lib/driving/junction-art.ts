// Junctions seen from above, 320 x 240, for the Priority game: roads, lines, cars with a
// letter on them, and a dashed arrow for where each one is going. Everybody drives on the
// left. You are always the pink car at the bottom.

import { HIGH, WIDE } from './layers';
import { bike as bikeSide, INK, person as personFront, signal } from './street-art';

export { signal };

const GRASS = '#8fc79a', ROAD = '#4a4f55', WHITE = '#ffffff', YELLOW = '#ffd400';
export const COLOURS = { You: '#ff7d92', A: '#4da3ff', B: '#ffc02e', C: '#b58cff' };
export type Who = keyof typeof COLOURS;
/** The middle of the junction, and how far the middle of a lane is from the middle of the road. */
export const X = 160, Y = 118, L = 16;
export const HALF = 33;

export type Side = 'N' | 'E' | 'S' | 'W';
const at = (n: number) => Math.round(n * 10) / 10;

/** A whole picture, from the ground up. */
export const view = (...inside: string[]) => `<svg viewBox="0 0 ${WIDE} ${HIGH}" xmlns="http://www.w3.org/2000/svg"><rect width="${WIDE}" height="${HIGH}" rx="14" fill="${GRASS}"/>${inside.join('')}</svg>`;

const arm = (side: Side) => (side === 'N' ? `M${X - HALF} 0H${X + HALF}V${Y}H${X - HALF}Z` : side === 'S' ? `M${X - HALF} ${HIGH}H${X + HALF}V${Y}H${X - HALF}Z` : side === 'W' ? `M0 ${Y - HALF}H${X}V${Y + HALF}H0Z` : `M${WIDE} ${Y - HALF}H${X}V${Y + HALF}H${WIDE}Z`);
/** Roads that meet in the middle, with a broken line along each. */
export const roads = (sides: Side[]) => {
  const lines = { N: `M${X} 0V${Y - HALF - 8}`, S: `M${X} ${HIGH}V${Y + HALF + 8}`, W: `M0 ${Y}H${X - HALF - 8}`, E: `M${WIDE} ${Y}H${X + HALF + 8}` };
  // With three, the road that carries on straight keeps its line, and the third one ends at it.
  const upright = sides.includes('N') && sides.includes('S');
  const middle = sides.length === 4 ? Object.values(lines).join('') : `${upright ? `M${X} 0V${HIGH}` : `M0 ${Y}H${WIDE}`}${lines[sides.find((side) => (upright ? 'EW' : 'NS').includes(side))!]}`;
  return `${[...sides.map(arm), `M${X - HALF} ${Y - HALF}h${HALF * 2}v${HALF * 2}h-${HALF * 2}Z`].map((d) => `<path d="${d}" fill="${ROAD}"/>`).join('')}<path d="${middle}" fill="none" stroke="${WHITE}" stroke-width="2.4" stroke-dasharray="11 9"/>`;
};
/** One straight road up the picture. */
export const straight = `<path d="M${X - HALF} 0H${X + HALF}V${HIGH}H${X - HALF}Z" fill="${ROAD}"/><path d="M${X} 0V${HIGH}" stroke="${WHITE}" stroke-width="2.4" stroke-dasharray="11 9"/>`;
/** A road with room for only one car, and a wider place to pass on one side. */
export const narrow = (place: 'left' | 'right') => `<path d="M140 0H180V${HIGH}H140Z" fill="${ROAD}"/><path d="${place === 'left' ? 'M140 82L108 100V152L140 170Z' : 'M180 82L212 100V152L180 170Z'}" fill="${ROAD}"/>`;

/** Lines across the lane that comes in from a side: two broken ones to give way, one solid one to stop. */
export const giveWay = (side: Side) => {
  const two = (d: (gap: number) => string) => `<path d="${d(0)}${d(5)}" stroke="${WHITE}" stroke-width="3" stroke-dasharray="6 4"/>`;
  if (side === 'S') return two((g) => `M${X - HALF} ${Y + HALF + 3 + g}H${X}`);
  if (side === 'N') return two((g) => `M${X} ${Y - HALF - 3 - g}H${X + HALF}`);
  if (side === 'W') return two((g) => `M${X - HALF - 3 - g} ${Y - HALF}V${Y}`);
  return two((g) => `M${X + HALF + 3 + g} ${Y}V${Y + HALF}`);
};
export const stopLine = (side: 'S' | 'N') => `<path d="${side === 'S' ? `M${X - HALF} ${Y + HALF + 5}H${X}` : `M${X} ${Y - HALF - 5}H${X + HALF}`}" stroke="${WHITE}" stroke-width="5"/>`;

const tag = (say: string, x: number, y: number) => {
  const wide = say.length * 7.2 + 12;
  return `<rect x="${at(x - wide / 2)}" y="${y - 9.5}" width="${at(wide)}" height="19" rx="9.5" fill="${WHITE}" stroke="${INK}" stroke-width="2"/><text x="${x}" y="${y + 4.6}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13" text-anchor="middle" fill="${INK}">${say}</text>`;
};
export const label = tag;

/** A car from above. `turn` is which way it faces: 0 up, 90 right. Its indicator is lit on the side it signals. */
export function car(who: Who | '', x: number, y: number, turn: number, o: { signal?: 'left' | 'right'; colour?: string; brake?: boolean } = {}): string {
  const light = o.signal ? `<path d="M${o.signal === 'left' ? -10 : 10} -14v5M${o.signal === 'left' ? -10 : 10} 10v5" stroke="#ff9d1c" stroke-width="5" stroke-linecap="round"/>` : '';
  return `<g transform="translate(${at(x)} ${at(y)}) rotate(${turn}) scale(1.28)"><rect x="-10" y="-18" width="20" height="36" rx="7" fill="${o.colour ?? (who ? COLOURS[who] : '#d5dadd')}" stroke="${INK}" stroke-width="2"/><path d="M-7 -8Q0 -12 7 -8L6 -2H-6ZM-6 8H6L7 13Q0 15 -7 13Z" fill="#cfeaf6" stroke="${INK}" stroke-width="1.4"/>${light}${o.brake ? '<path d="M-8 18h4M4 18h4" stroke="#ff3b30" stroke-width="4" stroke-linecap="round"/>' : ''}</g>${who ? tag(who, at(x), at(y)) : ''}`;
}

/** Where a car starts: which road it comes in on. */
const START: Record<Side, [number, number, number]> = { S: [X - L, 206, 0], N: [X + L, 27, 180], W: [52, Y - L, 90], E: [268, Y + L, 270] };
const OUT: Record<Side, [number, number]> = { N: [X - L, 18], S: [X + L, 222], E: [282, Y - L], W: [38, Y + L] };

/** A dashed line with a head at its end. */
export function arrow(d: string, end: [number, number], turn: number, colour: string): string {
  const head = `<path d="M-7 5L0 -7L7 5Z" fill="${colour}" stroke="${INK}" stroke-width="1.4" transform="translate(${end[0]} ${end[1]}) rotate(${turn})"/>`;
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity="0.5"/><path d="${d}" fill="none" stroke="${colour}" stroke-width="3.6" stroke-dasharray="7 6" stroke-linecap="round"/>${head}`;
}

/** A car that comes in on one road, and its way to another. */
export function goes(who: Who, from: Side, to: Side, o: { signal?: 'left' | 'right'; back?: number } = {}): string {
  const [x0, y0, turn] = START[from];
  const away = o.back ?? 0;
  const [x, y] = from === 'S' ? [x0, y0 + away] : from === 'N' ? [x0, y0 - away] : from === 'W' ? [x0 - away, y0] : [x0 + away, y0];
  const [ex, ey] = OUT[to];
  const upright = from === 'S' || from === 'N';
  const nose = upright ? [x, y + (from === 'S' ? -28 : 28)] : [x + (from === 'W' ? 28 : -28), y];
  // Straight on, or round the corner where the two lanes cross.
  const across = upright === (to === 'N' || to === 'S');
  const [cx, cy] = upright ? [x, ey] : [ex, y];
  const before = upright ? [x, cy + (from === 'S' ? 20 : -20)] : [cx + (from === 'W' ? -20 : 20), y];
  const d = across ? `M${nose[0]} ${nose[1]}L${ex} ${ey}` : `M${nose[0]} ${nose[1]}L${before[0]} ${before[1]}Q${cx} ${cy} ${upright ? cx + (ex > cx ? 20 : -20) : cx} ${upright ? cy : cy + (ey > cy ? 20 : -20)}L${ex} ${ey}`;
  return arrow(d, [ex, ey], { N: 0, E: 90, S: 180, W: 270 }[to], COLOURS[who]) + car(who, x, y, turn, { signal: o.signal });
}

// ------------------------------------------------------------------ roundabouts

const RING = 50;
/** A roundabout with four roads. */
export const roundabout = (small = false) =>
  `${(['N', 'E', 'S', 'W'] as Side[]).map((side) => `<path d="${arm(side)}" fill="${ROAD}"/>`).join('')}<circle cx="${X}" cy="${Y}" r="76" fill="${ROAD}"/><path d="M${X} 0V${Y - 80}M${X} ${HIGH}V${Y + 80}M0 ${Y}H${X - 80}M${WIDE} ${Y}H${X + 80}" stroke="${WHITE}" stroke-width="2.4" stroke-dasharray="8 7"/>${
    small ? `<circle cx="${X}" cy="${Y}" r="16" fill="${WHITE}"/>` : `<circle cx="${X}" cy="${Y}" r="26" fill="${GRASS}" stroke="${WHITE}" stroke-width="3"/>`
  }<path d="M${X - HALF} ${Y + 73}H${X}M${X} ${Y - 73}H${X + HALF}M${X - 73} ${Y - HALF}V${Y}M${X + 73} ${Y}V${Y + HALF}" stroke="${WHITE}" stroke-width="3" stroke-dasharray="6 4"/>`;
/** A point on the way round: 0 is the top, and it goes the way that the cars do. */
export const ring = (degrees: number, r = RING): [number, number] => [at(X + r * Math.sin((degrees * Math.PI) / 180)), at(Y - r * Math.cos((degrees * Math.PI) / 180))];
/** A car already going round. */
export const going = (who: Who, degrees: number, o: { signal?: 'left' | 'right' } = {}) => car(who, ...ring(degrees), degrees + 90, o);
/** An arrow round the ring, from one place to another. */
export function round(who: Who, from: number, to: number): string {
  const [a, b] = [ring(from), ring(to)];
  return arrow(`M${a[0]} ${a[1]}A${RING} ${RING} 0 ${(to - from + 360) % 360 > 180 ? 1 : 0} 1 ${b[0]} ${b[1]}`, b, to + 90, COLOURS[who]);
}
/** A car waiting to come in. */
export const waits = (who: Who, side: Side, o: { signal?: 'left' | 'right' } = {}) => {
  const [x, y, turn] = { S: [X - L, 217, 0], N: [X + L, 18, 180], W: [57, Y - L, 90], E: [263, Y + L, 270] }[side];
  return car(who, x, y, turn, o);
};

// ------------------------------------------------------------------ people, bikes and the rest

const plate = (x: number, y: number, inside: string) => `<circle cx="${x}" cy="${y}" r="17" fill="${INK}"/><g transform="translate(${x} ${y})">${inside}</g>`;
export const walker = (x: number, y: number) => plate(x, y, personFront(0, 1, 0.66, YELLOW));
export const cyclist = (x: number, y: number) => plate(x, y, bikeSide(0, 1, 0.72, YELLOW));
export const zebraAcross = (y: number) => [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${X - HALF + 3 + i * 11}" y="${y}" width="6" height="26" fill="${WHITE}"/>`).join('');
export const box = `<path d="M${X - HALF} ${Y - HALF}h${HALF * 2}v${HALF * 2}h-${HALF * 2}ZM${X - HALF} ${Y - HALF}l${HALF * 2} ${HALF * 2}M${X + HALF} ${Y - HALF}l-${HALF * 2} ${HALF * 2}M${X} ${Y - HALF}l${HALF} ${HALF}l-${HALF} ${HALF}l-${HALF} -${HALF}Z" fill="none" stroke="${YELLOW}" stroke-width="2.6"/>`;
export const bus = (x: number, y: number, blink = false) =>
  `<g transform="translate(${x} ${y}) scale(1.15)"><rect x="-13" y="-34" width="26" height="68" rx="5" fill="#e0483d" stroke="${INK}" stroke-width="2"/><path d="M-10 -30H10V-22H-10Z" fill="#cfeaf6"/><path d="M-7 -14H7V22H-7Z" fill="#b93a30"/>${blink ? '<path d="M13 -30v8M13 22v8" stroke="#ff9d1c" stroke-width="6" stroke-linecap="round"/>' : ''}</g>${tag('Bus', x, y)}`;
export const ambulance = (x: number, y: number) =>
  `<g transform="translate(${x} ${y}) scale(1.1)"><rect x="-12" y="-24" width="24" height="48" rx="5" fill="#ffe34d" stroke="${INK}" stroke-width="2"/><path d="M-9 -17H9V-10H-9Z" fill="#cfeaf6"/><path d="M-9 -5H-2M2 -5H9" stroke="#2f7bff" stroke-width="6" stroke-linecap="round"/><path d="M0 4V16M-6 10H6" stroke="#1f9d55" stroke-width="5"/></g>`;
export const tram = (y: number) =>
  `<path d="M0 ${y - 7}H${WIDE}M0 ${y + 7}H${WIDE}" stroke="#aeb6bb" stroke-width="2.4"/><rect x="206" y="${y - 13}" width="112" height="26" rx="8" fill="#2f9e8f" stroke="${INK}" stroke-width="2"/><path d="M212 ${y - 9}V${y + 9}" stroke="#cfeaf6" stroke-width="5"/>${tag('Tram', 262, y)}`;
/** A sign at the side of the road. */
export const sign = (svg: string, x: number, y: number, size = 46) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${size}" height="${size}" `);
