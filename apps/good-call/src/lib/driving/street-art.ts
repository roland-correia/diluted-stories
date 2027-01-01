// The street in small pictures, each 120 x 120: crossings seen from above, and signals made
// with an arm. All drawn by us, from what the Highway Code says they look like. The lessons
// take them from pictures.ts, and the Signs game asks about them.

export interface Picture {
  svg: string;
  /** What is on it, for anyone who can't see it. */
  looks: string;
}

export const INK = '#1c1f22';
const ROAD = '#4a4f55', PATH = '#c9cdd0', WHITE = '#ffffff', YELLOW = '#ffd400', RED = '#ff3b30', AMBER = '#ffb000', GREEN = '#22c55e', BLUE = '#4da3ff';
export const svg = (inside: string) => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">${inside}</svg>`;

// ------------------------------------------------------------------ crossings

/** The road runs up the picture, with a pavement on each side. */
const street = (inside: string) => svg(`<rect x="2" y="2" width="116" height="116" rx="12" fill="${ROAD}"/><path d="M14 2H26V118H14A12 12 0 0 1 2 106V14A12 12 0 0 1 14 2ZM94 2H106A12 12 0 0 1 118 14V106A12 12 0 0 1 106 118H94Z" fill="${PATH}"/>${inside}`);
const stripes = (y: number, height = 24) => [27, 39, 51, 63, 75, 87].map((x) => `<rect x="${x}" y="${y}" width="6" height="${height}" fill="${WHITE}"/>`).join('');
const studs = (y: number) => [30, 40, 50, 60, 70, 80, 90].map((x) => `<rect x="${x - 2}" y="${y}" width="4" height="4" fill="${WHITE}"/>`).join('');
const zigzags = `<path d="M31 118L35 109L31 100L35 91M89 118L85 109L89 100L85 91M31 2L35 11L31 20L35 29M89 2L85 11L89 20L85 29" fill="none" stroke="${WHITE}" stroke-width="2.6"/>`;
const beacon = (x: number, y: number) => `<g transform="translate(${x} ${y})"><path d="M0 8V32" stroke="${INK}" stroke-width="6"/><path d="M0 12V17M0 22V27" stroke="${WHITE}" stroke-width="6"/><circle r="9" fill="#ff9d1c" stroke="${INK}" stroke-width="2"/></g>`;
/** A set of lights, with the ones that are on. */
export const signal = (x: number, y: number, on: string[]) =>
  `<g transform="translate(${x} ${y})"><rect x="-9" y="-22" width="18" height="44" rx="5" fill="${INK}"/>${(
    [
      ['red', -13, RED],
      ['amber', 0, AMBER],
      ['green', 13, GREEN],
    ] as const
  )
    .map(([name, cy, colour]) => `<circle cy="${cy}" r="5.4" fill="${on.includes(name) ? colour : '#4b5258'}"/>`)
    .join('')}</g>`;
export const person = (x: number, y: number, s = 1, colour = WHITE) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-15" r="5" fill="${colour}"/><path d="M0 -8V4M0 4L-6 17M0 4L6 17M0 -7L-8 2M0 -7L8 1" fill="none" stroke="${colour}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
export const bike = (x: number, y: number, s = 1, colour = WHITE) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${colour}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="-11" cy="6" r="7.5"/><circle cx="11" cy="6" r="7.5"/><path d="M-11 6L-5 -6H6L11 6M-5 -6L0 6L6 -6M0 6H-11M-8 -9H-2M6 -6L5 -11H10"/></g>`;
export const horse = (x: number, y: number, s = 1, colour = WHITE) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 -3C-10 -7 2 -7 8 -4L13 -15L21 -11L19 -6L14 -5L11 5L12 18M-16 -3L-19 7M-14 -2L-15 18M-9 4L-8 18M6 5L5 18" fill="none" stroke="${colour}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-15 -4H10V5H-15Z" fill="${colour}"/><circle cx="-1" cy="-22" r="4.4" fill="${colour}"/><path d="M-1 -16V-6M-1 -14L9 -11" stroke="${colour}" stroke-width="4.4" stroke-linecap="round"/></g>`;

export const crossings: Record<string, Picture> = {
  zebra: { looks: 'black and white stripes across a road, with an orange ball on a striped pole at each side', svg: street(`${zigzags}${stripes(48)}${beacon(14, 30)}${beacon(106, 30)}${person(40, 61, 1, INK)}`) },
  parallel: { looks: 'a zebra crossing, with a separate strip for bikes beside it', svg: street(`${zigzags}${stripes(37, 20)}${[30, 42, 54, 66, 78, 90].map((x) => `<rect x="${x - 3}" y="60" width="6" height="4" fill="${WHITE}"/><rect x="${x - 3}" y="84" width="6" height="4" fill="${WHITE}"/>`).join('')}${bike(60, 74, 0.95)}${beacon(14, 24)}${beacon(106, 24)}`) },
  pelican: { looks: 'a crossing with traffic lights, and the amber light is on', svg: street(`${zigzags}${studs(44)}${studs(74)}${person(52, 60)}${signal(106, 60, ['amber'])}<path d="M106 32V35M93 60H90M95 48L92 46M95 72L92 74" stroke="${AMBER}" stroke-width="2.6" stroke-linecap="round"/>`) },
  puffin: { looks: 'a crossing with traffic lights on red, and a sensor pointing at somebody crossing', svg: street(`${zigzags}${studs(44)}${studs(74)}${person(60, 60)}${signal(106, 60, ['red'])}<path d="M14 40L44 46V72L14 46Z" fill="${BLUE}" opacity="0.35"/><rect x="7" y="33" width="14" height="10" rx="3" fill="${INK}"/>`) },
  toucan: { looks: 'a crossing with traffic lights, with somebody walking and a bike side by side', svg: street(`${zigzags}${studs(42)}${studs(76)}${person(40, 60)}${bike(68, 62)}${signal(106, 60, ['red'])}`) },
  equestrian: { looks: 'a crossing with traffic lights, and somebody riding a horse', svg: street(`${zigzags}${studs(40)}${studs(78)}${horse(58, 62)}${signal(106, 60, ['red'])}`) },
  patrol: { looks: 'somebody in a yellow coat, holding a round sign on a pole', svg: svg(`<rect x="2" y="2" width="116" height="116" rx="12" fill="${ROAD}"/><path d="M84 46V112" stroke="${INK}" stroke-width="5"/><circle cx="84" cy="30" r="23" fill="${YELLOW}" stroke="${RED}" stroke-width="6"/><text x="84" y="35" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="14" text-anchor="middle" fill="${INK}">STOP</text><path d="M70 41H98" stroke="${INK}" stroke-width="4"/><circle cx="42" cy="38" r="11" fill="#f0b98d"/><path d="M28 36C28 24 56 24 56 36Z" fill="${INK}"/><path d="M26 56Q42 46 58 56L62 100H22Z" fill="${YELLOW}"/><path d="M24 78H60" stroke="${WHITE}" stroke-width="6"/><path d="M54 60L82 72" stroke="${YELLOW}" stroke-width="10" stroke-linecap="round"/><path d="M34 100V114M50 100V114" stroke="${INK}" stroke-width="8"/>`) },
  island: { looks: 'a road with an island in the middle, and no stripes or lights', svg: street(`<rect x="50" y="42" width="20" height="36" rx="10" fill="${PATH}"/><circle cx="60" cy="50" r="4" fill="${YELLOW}"/><circle cx="60" cy="70" r="4" fill="${YELLOW}"/><path d="M60 4V34M60 86V116" stroke="${WHITE}" stroke-width="3" stroke-dasharray="8 7"/>${person(38, 60)}`) },
};

// ------------------------------------------------------------------ signals with an arm

const SKIN = '#f0b98d', VEST = '#d8f032', NAVY = '#24344d';
/** A police officer, from the front or the back. `arms` are drawn over the body. */
const officer = (arms: string, back = false) =>
  svg(
    `<rect x="2" y="2" width="116" height="116" rx="12" fill="#a9cfe2"/><path d="M46 112V88H74V112" fill="none" stroke="${NAVY}" stroke-width="13"/><path d="M40 50Q60 40 80 50L77 92H43Z" fill="${VEST}" stroke="${INK}" stroke-width="2"/><path d="M42 72H78" stroke="${WHITE}" stroke-width="7"/><circle cx="60" cy="30" r="12" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>${
      back ? `<path d="M48 31A12 12 0 0 0 72 31V24H48Z" fill="#5b3b26"/>` : `<circle cx="55.5" cy="31" r="1.7" fill="${INK}"/><circle cx="64.5" cy="31" r="1.7" fill="${INK}"/>`
    }<path d="M46 25Q60 6 74 25Z" fill="${NAVY}"/><path d="M45 25H75" stroke="${INK}" stroke-width="4"/>${arms}`,
  );
const limb = (d: string) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${VEST}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
const palm = (x: number, y: number) => `<path d="M${x - 7} ${y + 8}V${y - 4}a2.4 2.4 0 0 1 4.6 0v-4a2.4 2.4 0 0 1 4.8 0v4a2.4 2.4 0 0 1 4.6 0V${y + 8}Z" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>`;
const fist = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${SKIN}" stroke="${INK}" stroke-width="2"/>`;
/** A car from behind, and the driver's arm out of its window. The driver sits on the right. */
const armOut = (arm: string) => svg(`<rect x="2" y="2" width="116" height="116" rx="12" fill="${ROAD}"/><path d="M22 104V68L32 42H74L84 68V104H72V94H34V104Z" fill="#ff7d92" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M36 48H70L76 66H30Z" fill="#cfeaf6" stroke="${INK}" stroke-width="2.5"/><path d="M26 78H36M70 78H80" stroke="${RED}" stroke-width="6"/>${arm}`);

export const arms: Record<string, Picture> = {
  'police-stop-front': { looks: 'a police officer facing you, with one arm straight up and the palm towards you', svg: officer(`${limb('M78 54L90 34')}${palm(93, 20)}${limb('M42 54L34 76')}${fist(33, 84)}`) },
  'police-stop-behind': { looks: 'a police officer with their back to you, and one arm straight out to the side', svg: officer(`${limb('M42 56L18 56')}${fist(11, 56)}${limb('M78 54L86 76')}${fist(87, 84)}`, true) },
  'police-stop-both': { looks: 'a police officer facing you, with one arm up and the other straight out to the side', svg: officer(`${limb('M42 54L30 34')}${palm(27, 20)}${limb('M78 56L102 56')}${fist(109, 56)}`) },
  'police-come': { looks: 'a police officer facing you, with one arm bent, waving you towards them', svg: officer(`${limb('M78 55L94 62L86 40')}${fist(84, 32)}${limb('M42 54L34 76')}${fist(33, 84)}<path d="M100 26Q108 34 102 44M92 22Q100 18 106 24" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`) },
  'arm-right': { looks: 'a car from behind, with an arm straight out of the window on the right', svg: armOut(`<path d="M80 62H106" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M80 62H106" stroke="${SKIN}" stroke-width="9" stroke-linecap="round"/>`) },
  'arm-left': { looks: 'a car from behind, with an arm out of the window on the right, going round in a circle', svg: armOut(`<path d="M80 62H100" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M80 62H100" stroke="${SKIN}" stroke-width="9" stroke-linecap="round"/><path d="M108 76A16 16 0 1 0 90 78" fill="none" stroke="${WHITE}" stroke-width="3.4" stroke-linecap="round"/><path d="M86 72L90 79L97 75" fill="none" stroke="${WHITE}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`) },
  'arm-slow': { looks: 'a car from behind, with an arm out of the window on the right, moving up and down', svg: armOut(`<path d="M80 62H104" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M80 62H104" stroke="${SKIN}" stroke-width="9" stroke-linecap="round"/><path d="M100 48V34M94 40L100 33L106 40M100 76V92M94 86L100 93L106 86" fill="none" stroke="${WHITE}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`) },
};
