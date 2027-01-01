// The road from the driver's seat, for the Hazards game. Everything stands somewhere on a
// real road, in metres: how far along it is, and how far to the right of you. From that, and
// how fast you drive, this works out where it is on the picture and how big, moment by
// moment. The result is a list of layers (layers.ts), which the website and the app move in
// their own ways, and which can be stopped at any moment and drawn as a still picture.

import type { Layer, Moment } from './layers';
import { INK } from './street-art';

/** The far end of the road is here on the picture. Things near you are lower down. */
const FAR_X = 160, FAR_Y = 108;
/** How big a metre is, a metre away from you, and how high up your eyes are. */
const ZOOM = 540, EYES = 0.85;
/** Where the ground under a thing is, on its own drawing. */
export const FOOT: [number, number] = [160, 200];
/** Out of sight: too far to see, or behind you. */
const [NEAREST, FURTHEST] = [2.9, 100];
const STEP = 0.25;

/** Numbers that change in a straight line between the times given. */
export type Line = [time: number, value: number][];
export const along = (line: Line, t: number): number => {
  const next = line.findIndex(([time]) => time >= t);
  if (next === 0) return line[0][1];
  if (next < 0) return line[line.length - 1][1];
  const [[t0, a], [t1, b]] = [line[next - 1], line[next]];
  return t1 === t0 ? b : a + ((b - a) * (t - t0)) / (t1 - t0);
};

export interface Thing {
  /** Its drawing, standing on FOOT. */
  art: string;
  /** How many units of the drawing make a metre. */
  metre: number;
  /** What the drawing covers, so that no more than that is kept in memory: left, top, width, height. */
  box: [number, number, number, number];
  /** Metres along the road, and metres to the right of you. One that moves says when. */
  far: number | Line;
  side: number | Line;
  /** When it can be seen: all the time, if it isn't said. */
  seen?: [from: number, to: number][];
}

export interface Drive {
  seconds: number;
  /** How fast you go, in metres a second. */
  speed: Line;
  sky?: string;
  ground?: string;
  /** From the furthest to the nearest. */
  things: Thing[];
}

/** How far you have gone at each step. */
const gone = (drive: Drive) => {
  const out = [0];
  for (let t = STEP; t <= drive.seconds + 1e-6; t += STEP) out.push(out[out.length - 1] + ((along(drive.speed, t - STEP) + along(drive.speed, t)) / 2) * STEP);
  return out;
};
const round = (n: number, to = 100) => Math.round(n * to) / to;
const place = (z: number, side: number): [number, number] => [FAR_X + (side * ZOOM) / z, FAR_Y + (EYES * ZOOM) / z];
const is = (value: number | Line, t: number) => (typeof value === 'number' ? value : along(value, t));

export const GROUND = '#9fc59a', ROAD = '#565c63', PATH = '#b9bec2', SKY = '#cfe6f2';
/** The left edge of the road, its middle and its right edge, in metres from you. */
export const LEFT = -3.9, MIDDLE = 1.7, RIGHT = 5.2;

const strip = (from: number, to: number, colour: string) => {
  const [a, b] = [place(NEAREST - 0.3, from), place(NEAREST - 0.3, to)];
  return `<path d="M${FAR_X} ${FAR_Y}L${round(a[0])} ${round(a[1])}L${round(b[0])} ${round(b[1])}Z" fill="${colour}"/>`;
};
const still = (drive: Drive) =>
  `<rect width="320" height="${FAR_Y + 1}" fill="${drive.sky ?? SKY}"/><rect y="${FAR_Y}" width="320" height="${240 - FAR_Y}" fill="${drive.ground ?? GROUND}"/>${strip(LEFT - 2, RIGHT + 2, PATH)}${strip(LEFT - 0.12, RIGHT + 0.12, '#dfe3e5')}${strip(LEFT, RIGHT, ROAD)}`;
/** The front of your own car. */
const bonnet = `<path d="M-6 246V232Q70 219 160 218Q250 219 326 232V246Z" fill="#ff7d92" stroke="${INK}" stroke-width="2.5"/><path d="M104 240Q110 228 160 227Q210 228 216 240" fill="none" stroke="#e5647a" stroke-width="3"/>`;

/** The picture, as layers. */
export function film(drive: Drive): Layer[] {
  const trip = gone(drive);
  const layers = drive.things.map((thing): Layer | null => {
    const moments: Moment[] = [];
    let ever = false;
    trip.forEach((here, i) => {
      const t = Math.min(i * STEP, drive.seconds);
      const z = is(thing.far, t) - here;
      const there = z > NEAREST && z < FURTHEST && (!thing.seen || thing.seen.some(([from, to]) => t >= from - 1e-6 && t <= to + 1e-6));
      ever ||= there;
      const [x, y] = place(Math.max(z, NEAREST), is(thing.side, t));
      moments.push({ at: round(t / drive.seconds, 10000), x: round(x - FOOT[0]), y: round(y - FOOT[1]), size: round(ZOOM / (Math.max(z, NEAREST) * thing.metre), 1000), show: there ? 1 : 0 });
    });
    if (!ever) return null;
    // It comes and goes at once, and doesn't fade.
    const sharp = moments.flatMap((moment, i) => {
      const before = moments[i - 1];
      return before && before.show !== moment.show ? [{ ...moment, at: round(moment.at - 0.0002, 100000), show: before.show }, moment] : [moment];
    });
    return { art: thing.art, box: thing.box, move: { seconds: drive.seconds, around: FOOT, moments: sharp } };
  });
  return [{ art: still(drive) }, ...layers.filter((layer): layer is Layer => Boolean(layer)), { art: bonnet, box: [0, 210, 320, 30] }];
}

// ------------------------------------------------------------------ what stands on a road

const O = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
type At = Pick<Thing, 'far' | 'side' | 'seen'>;
const thing = (metre: number, box: Thing['box'], art: string) => (at: At): Thing => ({ metre, box, art, ...at });
const GLASS = '#bfe0ee', TYRE = '#22262a';

/** A car from behind, on the left-hand side of the road. */
export const carBack = (colour: string) =>
  thing(64, [96, 98, 128, 106], `<path d="M108 190H124V202H108ZM196 190H212V202H196Z" fill="${TYRE}"/><path d="M104 192V146Q104 138 114 136L124 110Q127 104 134 104H186Q193 104 196 110L206 136Q216 138 216 146V192Z" fill="${colour}" ${O}/><path d="M127 112H193L201 136H119Z" fill="${GLASS}" ${O}/><path d="M108 148H124V160H108ZM196 148H212V160H196Z" fill="#a3262d"/><rect x="138" y="160" width="44" height="13" rx="2" fill="#ffd94a"/><path d="M104 180H216" ${O}/>`);
/** The red of its brake lights, and the amber of its right or left indicator, to lay over it. */
export const brakes = thing(64, [96, 140, 128, 28], `<rect x="106" y="146" width="20" height="16" rx="3" fill="#ff2b2b"/><rect x="194" y="146" width="20" height="16" rx="3" fill="#ff2b2b"/><rect x="100" y="140" width="32" height="28" rx="9" fill="#ff5a5a" opacity="0.4"/><rect x="188" y="140" width="32" height="28" rx="9" fill="#ff5a5a" opacity="0.4"/>`);
export const blink = (side: 'left' | 'right') => thing(64, [90, 130, 140, 40], `<circle cx="${side === 'left' ? 107 : 213}" cy="150" r="9" fill="#ffb000"/><circle cx="${side === 'left' ? 107 : 213}" cy="150" r="16" fill="#ffb000" opacity="0.4"/>`);
/** A car from the front, coming towards you. */
export const carFront = (colour: string) =>
  thing(64, [96, 98, 128, 106], `<path d="M108 190H124V202H108ZM196 190H212V202H196Z" fill="${TYRE}"/><path d="M104 192V150Q104 142 114 139L125 111Q128 105 135 105H185Q192 105 195 111L206 139Q216 142 216 150V192Z" fill="${colour}" ${O}/><path d="M129 113H191L200 138H120Z" fill="${GLASS}" ${O}/><circle cx="118" cy="160" r="8" fill="#fff8d6" ${O}/><circle cx="202" cy="160" r="8" fill="#fff8d6" ${O}/><path d="M134 158H186V170H134Z" fill="#30363b"/>`);
/** A car from the side, with its front to the right. */
export const carSide = (colour: string) =>
  thing(52, [44, 120, 232, 84], `<path d="M54 184V160Q54 150 70 148L96 126Q100 122 108 122H172Q180 122 186 127L212 147Q262 150 264 166V184Z" fill="${colour}" ${O}/><path d="M104 130H134V147H84ZM141 130H170L196 147H141Z" fill="${GLASS}" ${O}/><path d="M145 146V140A8 8 0 0 1 161 140V146Z" fill="#4a3022"/><path d="M254 160H264V168H254Z" fill="#fff8d6"/><circle cx="96" cy="184" r="16" fill="${TYRE}"/><circle cx="96" cy="184" r="7" fill="#c9ced2"/><circle cx="220" cy="184" r="16" fill="${TYRE}"/><circle cx="220" cy="184" r="7" fill="#c9ced2"/>`);
/** A van from behind: too tall to see over. */
export const van = (colour: string) =>
  thing(62, [94, 54, 132, 150], `<path d="M106 190H124V202H106ZM196 190H214V202H196Z" fill="${TYRE}"/><path d="M100 192V68Q100 60 108 60H212Q220 60 220 68V192Z" fill="${colour}" ${O}/><path d="M160 60V192" ${O}/><path d="M112 74H150V106H112ZM170 74H208V106H170Z" fill="${GLASS}" ${O}/><path d="M104 140H113V164H104ZM207 140H216V164H207Z" fill="#a3262d"/><rect x="140" y="168" width="40" height="12" rx="2" fill="#ffd94a"/>`);
export const bus = thing(48, [90, 46, 140, 158], `<path d="M102 190H120V202H102ZM200 190H218V202H200Z" fill="${TYRE}"/><path d="M96 192V60Q96 50 106 50H214Q224 50 224 60V192Z" fill="#d93a32" ${O}/><path d="M108 62H212V112H108Z" fill="${GLASS}" ${O}/><rect x="128" y="120" width="64" height="18" rx="3" fill="#20252a"/><path d="M138 129H182" stroke="#ffcf4a" stroke-width="5" stroke-dasharray="9 5"/><path d="M100 150H110V172H100ZM210 150H220V172H210Z" fill="#7e1a1a"/>`);
export const busBlink = thing(48, [196, 136, 50, 50], '<circle cx="216" cy="160" r="9" fill="#ffb000"/><circle cx="216" cy="160" r="18" fill="#ffb000" opacity="0.4"/>');
/** A lorry from the front. */
export const lorry = thing(46, [92, 32, 136, 172], `<path d="M104 190H124V202H104ZM196 190H216V202H196Z" fill="${TYRE}"/><path d="M98 192V44Q98 38 104 38H216Q222 38 222 44V192Z" fill="#e9edf0" ${O}/><path d="M104 96H216V192H104Z" fill="#2f7a68" ${O}/><path d="M112 104H208V146H112Z" fill="${GLASS}" ${O}/><circle cx="118" cy="170" r="8" fill="#fff8d6" ${O}/><circle cx="202" cy="170" r="8" fill="#fff8d6" ${O}/>`);
/** A lorry from behind. */
export const lorryBack = (colour: string, signal = false) => thing(46, [70, 32, 160, 172], `<path d="M104 190H124V202H104ZM196 190H216V202H196Z" fill="${TYRE}"/><path d="M98 192V44Q98 38 104 38H216Q222 38 222 44V192Z" fill="${colour}" ${O}/><path d="M160 42V176M98 176H222" ${O}/><path d="M104 180H118V188H104ZM202 180H216V188H202Z" fill="#a3262d"/>${signal ? '<circle cx="106" cy="166" r="10" fill="#ffb000"/><circle cx="106" cy="166" r="20" fill="#ffb000" opacity="0.4"/>' : ''}`);

const SKIN = ['#f0b98d', '#8a5a3c', '#c98a5e'];
/** Somebody walking to the right, or to the left. */
export const person = (o: { coat: string; legs?: string; hair?: string; skin?: number; left?: boolean; run?: boolean }) =>
  thing(82, [118, 56, 84, 148], `<g${o.left ? ' transform="translate(320 0) scale(-1 1)"' : ''}><path d="${o.run ? 'M158 136L132 164L122 190M162 136L186 158L188 198' : 'M158 136L146 168L138 198M162 136L174 166L178 198'}" fill="none" stroke="${o.legs ?? '#2b3a55'}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M146 92Q160 82 174 92L172 140H146Z" fill="${o.coat}" ${O}/><path d="${o.run ? 'M152 100L132 120M168 100L190 112' : 'M152 100L142 128M168 100L180 126'}" fill="none" stroke="${o.coat}" stroke-width="11" stroke-linecap="round"/><circle cx="162" cy="72" r="14" fill="${SKIN[o.skin ?? 0]}" ${O}/><path d="M147 74Q146 56 162 56Q174 57 175 66Q160 64 156 80Q149 82 147 74Z" fill="${o.hair ?? '#3b2a20'}"/></g>`);
/** A child: shorter, and with a bigger head. */
export const child = (o: { coat: string; skin?: number; left?: boolean; hair?: string }) =>
  thing(100, [112, 78, 96, 126], `<g${o.left ? ' transform="translate(320 0) scale(-1 1)"' : ''}><path d="M156 152L134 172L124 192M164 152L184 170L184 198" fill="none" stroke="#2b3a55" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M145 118Q160 109 175 118L173 156H146Z" fill="${o.coat}" ${O}/><path d="M152 124L130 138M170 124L192 128" fill="none" stroke="${o.coat}" stroke-width="10" stroke-linecap="round"/><circle cx="162" cy="98" r="16" fill="${SKIN[o.skin ?? 1]}" ${O}/><path d="M145 100Q144 80 162 80Q176 81 177 92Q160 89 155 107Q147 108 145 100Z" fill="${o.hair ?? '#20170f'}"/></g>`);
export const ball = thing(90, [126, 132, 68, 70], `<circle cx="160" cy="167" r="32" fill="#ffd400" ${O}/><path d="M160 135A32 32 0 0 1 192 167H160ZM160 199A32 32 0 0 1 128 167H160Z" fill="#e5352b"/>`);
export const dog = thing(110, [102, 126, 118, 76], `<path d="M122 168L112 198M134 172L138 198M178 172L170 198M186 168L200 196" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M116 152Q110 136 104 134M116 150H180Q196 150 196 164T180 178H124Q112 172 116 150Z" fill="#a9713a" ${O}/><path d="M104 134L118 156" stroke="#a9713a" stroke-width="8" stroke-linecap="round"/><path d="M178 154Q180 132 196 132Q214 134 216 148Q206 158 194 158Z" fill="#a9713a" ${O}/><path d="M186 134L180 152L192 150Z" fill="#6f4620"/>`);
/** Somebody on a bike, from behind. `look` turns their head to the right. */
export const cyclist = (look = false) =>
  thing(80, [122, 54, 76, 148], `<path d="M160 138V198" stroke="${TYRE}" stroke-width="9" stroke-linecap="round"/><path d="M152 132L146 168M168 132L174 160" stroke="#2b3a55" stroke-width="13" stroke-linecap="round"/><path d="M140 94Q160 82 180 94L176 138H144Z" fill="#ff8a1f" ${O}/><path d="M142 98L134 126M178 98L186 126" stroke="#ff8a1f" stroke-width="10" stroke-linecap="round"/><path d="M143 112H177" stroke="#fff" stroke-width="6"/>${look ? `<circle cx="163" cy="72" r="14" fill="${SKIN[0]}" ${O}/><path d="M172 74l7 2l-6 4" fill="${SKIN[0]}" ${O}/>` : `<circle cx="160" cy="72" r="14" fill="#5b3b26" ${O}/>`}<path d="M144 70Q146 55 161 55T178 70Z" fill="#f4f7f9" ${O}/>`);
/** The same from the side, going left. */
export const cyclistSide = thing(74, [94, 50, 130, 154], `<g transform="translate(320 0) scale(-1 1)"><circle cx="122" cy="174" r="25" fill="none" stroke="${TYRE}" stroke-width="6"/><circle cx="198" cy="174" r="25" fill="none" stroke="${TYRE}" stroke-width="6"/><path d="M122 174L146 138H186L198 174M146 138L160 174L186 138M160 174H122M186 138L182 124H196" fill="none" stroke="#2f9e8f" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M146 132L166 150L162 176" fill="none" stroke="#2b3a55" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="M142 134L160 92L176 100L160 138Z" fill="#ff8a1f" ${O}/><path d="M166 102L190 124" stroke="#ff8a1f" stroke-width="10" stroke-linecap="round"/><circle cx="174" cy="76" r="13" fill="${SKIN[1]}" ${O}/><path d="M159 74Q160 60 175 60T190 73Z" fill="#f4f7f9" ${O}/></g>`);

/** A house, a tree, a lamp post: what the road goes past. */
export const house = (wall: string, door: string, roof = '#a6624f') =>
  thing(26, [56, 30, 208, 172], `<path d="M64 200V92H256V200Z" fill="${wall}" ${O}/><path d="M54 94L96 40H224L266 94Z" fill="${roof}" ${O}/><path d="M82 110H116V138H82ZM204 110H238V138H204ZM82 156H116V186H82ZM204 156H238V186H204ZM143 110H177V138H143Z" fill="${GLASS}" ${O}/><path d="M145 156H175V200H145Z" fill="${door}" ${O}/>`);
export const tree = (leaf = '#4f9a63') => thing(34, [106, 34, 108, 168], `<path d="M152 200V130H168V200Z" fill="#7b5738" ${O}/><path d="M160 40C196 40 212 70 204 96C212 124 186 142 160 140C134 142 108 124 116 96C108 70 124 40 160 40Z" fill="${leaf}" ${O}/>`);
export const hedge = thing(34, [60, 118, 200, 84], `<path d="M66 200V142Q70 124 92 130Q106 116 128 128Q146 116 166 128Q186 116 204 128Q232 120 254 142V200Z" fill="#4f9a63" ${O}/>`);
export const lamp = thing(32, [140, 20, 46, 182], `<path d="M158 200V34Q158 26 168 26H178" fill="none" stroke="#5d666d" stroke-width="5"/><path d="M172 24H186V32H172Z" fill="#fff3c4" ${O}/>`);
export const busStop = thing(56, [140, 50, 40, 152], `<path d="M160 200V60" stroke="#5d666d" stroke-width="5"/><rect x="146" y="54" width="28" height="30" rx="4" fill="#d93a32" ${O}/><path d="M152 70H168" stroke="#fff" stroke-width="5"/>`);
const poleStripes = [0, 1, 2, 3, 4].map((i) => `<rect x="156.5" y="${92 + i * 22}" width="7" height="11" fill="#fff"/>`).join('');
export const beacon = thing(44, [144, 60, 32, 142], `<path d="M160 200V84" stroke="${INK}" stroke-width="7"/>${poleStripes}<circle cx="160" cy="76" r="13" fill="#ff9d1c" ${O}/>`);
/** Traffic lights, with one light on. */
export const lights = (on: 'green' | 'amber' | 'red') =>
  thing(50, [142, 54, 36, 148], `<path d="M160 200V126" stroke="#5d666d" stroke-width="6"/><rect x="146" y="58" width="28" height="70" rx="8" fill="${INK}"/>${(['red', 'amber', 'green'] as const).map((name, i) => `<circle cx="160" cy="${71 + i * 22}" r="8.6" fill="${name === on ? { red: '#ff3b30', amber: '#ffb000', green: '#22c55e' }[name] : '#4b5258'}"/>`).join('')}`);
export const cones = thing(70, [140, 148, 40, 54], `<path d="M146 200H174L164 152H156Z" fill="#ff7a1a" ${O}/><path d="M152 180H168" stroke="#fff" stroke-width="7"/>`);
export const puddle = (wide: number) => flat(wide, 3, '#9cc3d6');
/** A door that opens into the road, on the right of a parked car. */
export const door = thing(64, [206, 104, 56, 90], `<path d="M212 138L250 130V178L212 186Z" fill="#3f78b5" ${O}/><path d="M213 134L222 112L250 108V130Z" fill="${GLASS}" ${O}/>`);
/** A pushchair, seen from the side. */
export const pushchair = thing(92, [112, 104, 96, 98], `<path d="M122 112L146 166H188L196 128Q170 104 150 128" fill="#7b52c7" ${O}/><path d="M122 112L112 106" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="148" cy="188" r="11" fill="${TYRE}"/><circle cx="186" cy="188" r="11" fill="${TYRE}"/><path d="M148 166V180M186 166V180" stroke="${INK}" stroke-width="4"/>`);

/** Something painted on the road, or lying on it: wide, and long, in metres. Drawn as it looks from 9 metres. */
function flat(wide: number, long: number, colour: string, stripes = 0) {
  const from = 9;
  const point = (side: number, z: number): [number, number] => {
    const [x, y] = place(z, side);
    const foot = place(from, 0);
    return [round(x - foot[0] + FOOT[0]), round(y - foot[1] + FOOT[1])];
  };
  const shape = (a: number, b: number) => `M${point(a, from).join(' ')}L${point(b, from).join(' ')}L${point(b, from + long).join(' ')}L${point(a, from + long).join(' ')}Z`;
  const parts = stripes ? Array.from({ length: stripes }, (_, i) => shape(-wide / 2 + (i * wide) / stripes, -wide / 2 + ((i + 0.55) * wide) / stripes)) : [shape(-wide / 2, wide / 2)];
  const half = (wide / 2) * (ZOOM / from) + 2;
  const top = point(0, from + long)[1] - 2;
  return thing(ZOOM / from, [Math.max(-90, FOOT[0] - half), top, Math.min(500, half * 2), 204 - top], `<path d="${parts.join('')}" fill="${colour}"/>`);
}
const dash = flat(0.16, 2.6, '#f4f6f7');
const stripe = flat(RIGHT - LEFT - 0.3, 2.6, '#f4f6f7', 9);
const stop = flat(MIDDLE - LEFT, 0.35, '#f4f6f7');
export const zebra = (far: number): Thing => stripe({ far, side: (LEFT + RIGHT) / 2 });
export const stopLine = (far: number): Thing => stop({ far, side: (LEFT + MIDDLE) / 2 });
/** The broken line along the middle. */
export const dashes = (to: number, every = 9, but: [number, number] = [0, 0]): Thing[] => Array.from({ length: Math.floor((to - 4) / every) }, (_, i) => 5 + i * every).filter((far) => far < but[0] || far > but[1]).map((far) => dash({ far, side: MIDDLE }));
/** Where another road joins from the left: a gap in the pavement. */
export const sideRoad = (far: number, long = 7): Thing => flat(40, long, ROAD)({ far, side: LEFT - 20 });

/** Where a place on the road is on the picture, at one moment: `up` metres off the ground. */
export function seenAt(drive: Drive, t: number, far: number, side: number, up = 0): [number, number] {
  const z = far - gone(drive)[Math.round(t / STEP)];
  const [x, y] = place(z, side);
  return [round(x), round(y - (up * ZOOM) / z)];
}

/** The furthest first, so that near things are drawn over them. Things on the ground come before all that stand on it. */
export const inOrder = (...things: (Thing | Thing[])[]): Thing[] => {
  const ground = (t: Thing) => t.metre === ZOOM / 9;
  const first = (t: Thing) => (typeof t.far === 'number' ? t.far : t.far[0][1]);
  return things.flat().sort((a, b) => Number(ground(b)) - Number(ground(a)) || first(b) - first(a));
};
