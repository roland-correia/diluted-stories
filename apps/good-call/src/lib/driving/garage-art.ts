// The garage's drawings: a car seen five ways, and a close-up of each part, cut open where
// that helps. Each is 320 x 240, drawn by us, flat and plain, with words on the drawing so
// that a name and its part are learned together. What is said about them is in garage.ts.

import { HIGH, WIDE, type Layer, type Moment } from './layers';
import { lamps } from './pictures';

const INK = '#16242c', WALL = '#2d5265', GLOW = '#3a6880', FLOOR = '#1d3745';
const METAL = '#c3ccd2', STEEL = '#8b979f', DARK = '#4c5860', RUBBER = '#272e33', WHITE = '#ffffff', CREAM = '#fff6ea';
const PINK = '#ff7d92', ROSE = '#d9536b', GLASS = '#cfeefb', YELLOW = '#ffd25e', AMBER = '#ffb000', RED = '#ff4d43', GREEN = '#39c978', BLUE = '#5cc4f2', DEEP = '#1f7fb0', COPPER = '#e08a4a', SKIN = '#f0b98d';
const L = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const thin = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;

const box = (x: number, y: number, w: number, h: number, fill: string, r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${L}/>`;
const ball = (x: number, y: number, r: number, fill: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${L}/>`;
const shape = (d: string, fill: string) => `<path d="${d}" fill="${fill}" ${L}/>`;
const line = (d: string, colour = INK, width = 3, more = '') => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
/** A line with a dark edge, for a pipe, a cable or a belt. */
const pipe = (d: string, colour: string, width = 8) => line(d, INK, width + 6) + line(d, colour, width);
const around = (n: number, draw: (degrees: number, i: number) => string) => Array.from({ length: n }, (_, i) => draw((360 / n) * i, i)).join('');
/** The lightning that means electricity, or a spark. */
const bolt = (x: number, y: number, s = 1, colour = YELLOW) => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -16L-9 3H-1L-4 16L9 -3H1Z" fill="${colour}" stroke="${INK}" stroke-width="${2.4 / s}" stroke-linejoin="round"/>`;

/** A name on the drawing, with a line to what it names. */
function tag(text: string, x: number, y: number, to?: [number, number], from?: [number, number]) {
  const wide = text.length * 7.4 + 14;
  const start = from ?? [x, y + (to && to[1] < y ? -11 : 11)];
  return `${to ? `${line(`M${start[0]} ${start[1]}L${to[0]} ${to[1]}`, WHITE, 2)}<circle cx="${to[0]}" cy="${to[1]}" r="3.4" fill="${WHITE}"/>` : ''}<rect x="${(x - wide / 2).toFixed(1)}" y="${y - 11}" width="${wide.toFixed(1)}" height="22" rx="11" fill="${WHITE}"/><text x="${x}" y="${y + 4.6}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13" text-anchor="middle" fill="${INK}">${text}</text>`;
}

const still = (art: string): Layer => ({ art });
const moving = (art: string, seconds: number, at: [number, number], moments: Moment[]): Layer => ({ art, move: { seconds, around: at, moments } });
const turning = (art: string, seconds: number, at: [number, number], by = 360) => moving(art, seconds, at, [{ at: 0, turn: 0 }, { at: 1, turn: by }]);
/** There and back again, with a rest at each end. */
const pushing = (art: string, seconds: number, x: number, y: number, later = 0) => moving(art, seconds, [0, 0], [{ at: 0, x: 0, y: 0 }, { at: 0.15 + later, x: 0, y: 0 }, { at: 0.35 + later, x, y }, { at: 0.6 + later, x, y }, { at: 0.8 + later, x: 0, y: 0 }, { at: 1, x: 0, y: 0 }]);
const blinking = (art: string, seconds: number) => moving(art, seconds, [0, 0], [{ at: 0, show: 1 }, { at: 0.48, show: 1 }, { at: 0.5, show: 0.15 }, { at: 0.98, show: 0.15 }, { at: 1, show: 1 }]);

const spotlight = `<rect width="${WIDE}" height="${HIGH}" fill="${WALL}"/><circle cx="160" cy="120" r="112" fill="${GLOW}"/>`;
const close = (art: string, ...more: Layer[]): Layer[] => [still(spotlight + art), ...more];

// ------------------------------------------------------------------ the car, five ways

const garage = `<rect width="320" height="240" fill="${WALL}"/><rect y="186" width="320" height="54" fill="${FLOOR}"/><path d="M0 186H320" stroke="${INK}" stroke-width="3"/><path d="M34 14H130M190 14H286" stroke="#fff6c9" stroke-width="7" stroke-linecap="round"/><path d="M40 20L16 60H148L124 20ZM196 20L172 60H304L280 20Z" fill="#fff6c9" opacity="0.07"/>`;
const wheel = (x: number, y: number, inside = '') => `${ball(x, y, 28, RUBBER)}${ball(x, y, 18, METAL)}${inside || around(5, (a) => `<path d="M${x} ${y}V${y - 15}" transform="rotate(${a} ${x} ${y})" ${L}/>`)}${ball(x, y, 5, DARK)}`;
const sideBody = 'M26 178V140Q26 124 40 114L60 80Q67 68 82 68H164Q178 68 188 77L222 110Q262 112 282 124Q295 132 295 150V178Z';
const windows = `${shape('M72 110L82 86Q85 79 93 79H120V110Z', GLASS)}${shape('M130 110V79H161Q171 79 178 86L203 110Z', GLASS)}`;

export const bayArt: Record<string, string> = {
  outside: `${garage}<ellipse cx="160" cy="208" rx="146" ry="9" fill="${INK}" opacity="0.45"/>${shape(sideBody, PINK)}${shape('M26 160H295V178H26Z', ROSE)}${windows}<path d="M139 110V98Q139 90 146 90H152L158 110Z" fill="${DARK}"/><rect x="143" y="82" width="12" height="9" rx="4" fill="${DARK}"/>${line('M125 76V160', INK, 2.5)}${line('M100 124H112M152 124H164', INK, 3.5)}${ball(57, 140, 8, ROSE)}${shape('M27 126H38V146H27Z', RED)}${shape('M278 128Q292 132 294 146H278Z', YELLOW)}${line('M196 82L210 97', INK, 4)}${shape('M176 110H192Q198 110 198 117V122H182Q176 122 176 116Z', ROSE)}<path d="M50 178A33 33 0 0 1 114 178ZM206 178A33 33 0 0 1 270 178Z" fill="${INK}"/>${wheel(82, 180)}${wheel(238, 180, `${ball(238, 180, 13, STEEL)}<path d="M246 168A14 14 0 0 1 251 184L244 183A8 8 0 0 0 241 173Z" fill="${RED}" ${thin}/>`)}`,

  bonnet: `<rect width="320" height="240" fill="${WALL}"/>${shape('M34 52L52 6H268L286 52Z', PINK)}${shape('M62 44L74 16H246L258 44Z', ROSE)}${line('M116 18L110 42M160 18V42M204 18L210 42', INK, 2.5)}${shape('M10 52H310V212Q310 232 290 232H30Q10 232 10 212Z', PINK)}${box(24, 58, 272, 144, '#22343e', 10)}${shape('M30 210H96Q92 226 76 226H44Q30 226 30 214ZM224 210H290V214Q290 226 276 226H244Q228 226 224 210Z', YELLOW)}${box(112, 208, 96, 16, DARK, 4)}${line('M120 216H200', STEEL, 3)}
    ${box(112, 84, 96, 76, METAL, 8)}${box(122, 94, 76, 24, STEEL, 5)}${line('M132 126V150M148 126V150M164 126V150M180 126V150', DARK, 7)}${ball(132, 126, 5, RED)}${ball(148, 126, 5, RED)}${ball(164, 126, 5, RED)}${ball(180, 126, 5, RED)}
    ${box(76, 86, 30, 76, DARK, 8)}${ball(91, 104, 9, STEEL)}${ball(91, 144, 11, STEEL)}
    ${box(36, 68, 32, 30, '#f6e9a8', 6)}${box(42, 62, 20, 10, INK, 3)}
    ${ball(104, 180, 16, METAL)}${line('M92 180H116M104 168V192', DARK, 2.5)}
    ${line('M164 160V176', INK, 7)}${line('M164 160V176', YELLOW, 4)}<circle cx="164" cy="184" r="8" fill="none" stroke="${INK}" stroke-width="8"/><circle cx="164" cy="184" r="8" fill="none" stroke="${YELLOW}" stroke-width="4"/>
    ${box(228, 68, 58, 44, '#37474f', 5)}${box(236, 62, 12, 9, RED, 2)}${box(266, 62, 12, 9, INK, 2)}<path d="M242 84V94M237 89H247M267 89H277" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${box(230, 126, 54, 42, '#eafbf2', 8)}<path d="M232 146H282V160Q282 166 276 166H238Q232 166 232 160Z" fill="#62d6a4"/>${ball(256, 126, 9, INK)}
    ${box(34, 160, 34, 34, '#e7f6fd', 8)}<path d="M36 176H66V186Q66 192 60 192H42Q36 192 36 186Z" fill="${BLUE}"/>${box(42, 152, 18, 12, DEEP, 4)}`,

  dashboard: `<rect width="320" height="240" fill="#a9dcf3"/><path d="M0 46H320V72H0Z" fill="#8fc98a"/><path d="M150 46H172L212 72H108Z" fill="#5b646b"/><path d="M161 48V54M161 60V68" stroke="${WHITE}" stroke-width="3"/>${shape('M-4 66Q160 50 324 66V244H-4Z', '#33454f')}${shape('M-4 88Q160 74 324 88V150H-4Z', '#455a66')}<path d="M0 156H320V240H0Z" fill="#22313a"/>
    ${shape('M166 74Q222 46 278 74V112H166Z', INK)}${ball(196, 90, 20, '#1d2a32')}${ball(248, 90, 20, '#1d2a32')}${line('M196 90L186 79', RED, 3)}${around(7, (a) => `<path d="M196 73V77" transform="rotate(${a * 0.72 - 130} 196 90)" stroke="${WHITE}" stroke-width="2"/>`)}<circle cx="241" cy="78" r="4.5" fill="${RED}"/><circle cx="255" cy="78" r="4.5" fill="${AMBER}"/><circle cx="248" cy="90" r="4.5" fill="${GREEN}"/>
    ${box(96, 84, 54, 26, '#10202a', 4)}${line('M104 97H124M104 91H118', BLUE, 3)}${shape('M123 117L133 133H113Z', RED)}
    ${box(38, 88, 46, 18, INK, 5)}${line('M44 94H78M44 100H78', STEEL, 2)}${ball(50, 124, 9, STEEL)}${ball(74, 124, 9, STEEL)}${line('M50 124V118M74 124L79 120', INK, 3)}
    ${pipe('M172 128H196', DARK, 7)}${pipe('M248 128H276', DARK, 7)}<circle cx="222" cy="144" r="44" fill="none" stroke="${INK}" stroke-width="16"/><circle cx="222" cy="144" r="44" fill="none" stroke="#5f737f" stroke-width="10"/>${pipe('M182 144H262M222 144V184', '#5f737f', 8)}${ball(222, 144, 15, DARK)}
    ${shape('M112 170H136L142 214H106Z', '#37474f')}${line('M124 192V166', INK, 9)}${line('M124 192V166', METAL, 5)}${ball(124, 160, 10, INK)}<path d="M120 156V164M124 156V164M128 156V164M120 160H128" stroke="${WHITE}" stroke-width="1.8"/>
    ${pipe('M46 222L84 198', STEEL, 9)}${ball(88, 196, 6, RED)}
    ${box(190, 208, 20, 22, METAL, 4)}${box(216, 208, 24, 22, METAL, 4)}${box(248, 202, 16, 30, METAL, 4)}`,

  underneath: `<rect width="320" height="240" fill="${WALL}"/>${shape('M44 40H262Q304 44 304 84V156Q304 196 262 200H44Q18 200 18 174V66Q18 40 44 40Z', '#3c4c55')}<path d="M100 56H196M100 184H196" stroke="#2c3a42" stroke-width="10" stroke-linecap="round"/>
    ${box(46, 28, 52, 24, RUBBER, 8)}${box(46, 188, 52, 24, RUBBER, 8)}${box(222, 28, 52, 24, RUBBER, 8)}${box(222, 188, 52, 24, RUBBER, 8)}${pipe('M72 54V186', STEEL, 6)}
    ${ball(72, 70, 15, GREEN)}<circle cx="72" cy="70" r="8" fill="none" stroke="${INK}" stroke-width="3"/>${ball(72, 170, 15, GREEN)}<circle cx="72" cy="170" r="8" fill="none" stroke="${INK}" stroke-width="3"/>
    ${pipe('M206 62V178', METAL, 7)}${line('M206 64L236 54M206 176L236 186', INK, 8)}${line('M206 64L236 54M206 176L236 186', METAL, 4)}
    ${box(226, 130, 48, 46, METAL, 6)}${line('M236 142H264M236 153H264M236 164H264', DARK, 4)}${shape('M226 62H266L274 104H226Z', STEEL)}${line('M238 72V96M250 72V96', DARK, 4)}${box(222, 106, 56, 20, COPPER, 5)}
    ${pipe('M226 150H190Q176 150 176 136V120H52', '#a8b2b8', 9)}${box(132, 106, 40, 28, AMBER, 12)}${line('M144 110V130M152 110V130M160 110V130', INK, 2)}${box(36, 106, 54, 28, STEEL, 12)}${pipe('M36 120H14', '#a8b2b8', 9)}`,

  electric: `${garage}<ellipse cx="160" cy="208" rx="146" ry="9" fill="${INK}" opacity="0.45"/>${shape(sideBody, '#6f97aa')}<g opacity="0.55">${windows}</g><path d="M50 178A33 33 0 0 1 114 178ZM206 178A33 33 0 0 1 270 178Z" fill="${INK}"/>${wheel(82, 180)}${wheel(238, 180)}
    ${box(112, 148, 92, 26, GREEN, 5)}${line('M126 150V172M141 150V172M156 150V172M171 150V172M186 150V172', INK, 2)}${ball(238, 140, 15, COPPER)}${ball(238, 140, 5, INK)}${line('M204 160H222V150', INK, 8)}${line('M204 160H222V150', AMBER, 4)}
    ${box(6, 70, 22, 38, WHITE, 5)}<circle cx="17" cy="82" r="4" fill="${GREEN}"/>${line('M17 108V150Q17 166 30 158Q44 150 52 142', INK, 9)}${line('M17 108V150Q17 166 30 158Q44 150 52 142', GREEN, 4)}${ball(57, 138, 8, WHITE)}${line('M57 146V152Q57 158 64 158H112', INK, 8)}${line('M57 146V152Q57 158 64 158H112', AMBER, 4)}
    ${line('M266 206A38 38 0 0 0 276 176', GREEN, 5)}${line('M268 184L277 174L284 185', GREEN, 5)}`,
};

// ------------------------------------------------------------------ outside

const disc = (x: number, y: number, r: number) => `${ball(x, y, r, METAL)}<circle cx="${x}" cy="${y}" r="${r * 0.56}" fill="${STEEL}" ${thin}/>${around(10, (a) => `<circle cx="${x}" cy="${y - r * 0.78}" r="${r * 0.055}" fill="${INK}" transform="rotate(${a} ${x} ${y})"/>`)}${around(5, (a) => `<circle cx="${x}" cy="${y - r * 0.36}" r="${r * 0.07}" fill="${INK}" transform="rotate(${a} ${x} ${y})"/>`)}${ball(x, y, r * 0.15, DARK)}`;
const coin = (x: number, y: number) => `<path d="${Array.from({ length: 7 }, (_, i) => { const a = (Math.PI * 2 * i) / 7 - Math.PI / 2; return `${i ? 'L' : 'M'}${(x + 30 * Math.cos(a)).toFixed(1)} ${(y + 30 * Math.sin(a)).toFixed(1)}`; }).join('')}Z" fill="#e6eaec" ${L}/><circle cx="${x}" cy="${y}" r="20" fill="none" stroke="${STEEL}" stroke-width="2"/><text x="${x}" y="${y + 6}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="17" text-anchor="middle" fill="${INK}">20</text>`;
const topCar = (x: number, y: number, colour: string, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-20" y="-40" width="40" height="80" rx="13" fill="${colour}" ${L}/><path d="M-14 -16Q0 -24 14 -16L12 -3H-12ZM-12 18H12L14 29Q0 34 -14 29Z" fill="${GLASS}" ${thin}/></g>`;
const droplets = [[70, 60], [112, 42], [150, 74], [196, 48], [238, 70], [92, 104], [172, 110], [226, 112], [132, 128], [262, 104]].map(([x, y]) => `<path d="M${x} ${y - 8}c5 7 7 9 7 12a7 7 0 0 1-14 0c0-3 2-5 7-12z" fill="${BLUE}"/>`).join('');

export const partArt: Record<string, Layer[]> = {
  tyres: close(
    `${box(18, 22, 108, 196, RUBBER, 26)}<path d="M46 24V216M72 22V218M98 24V216" stroke="#0e1316" stroke-width="8"/><path d="M22 48L40 40M22 84L40 76M22 120L40 112M22 156L40 148M22 192L40 184M104 40L122 48M104 76L122 84M104 112L122 120M104 148L122 156M104 184L122 192M53 52L65 46M53 88L65 82M53 124L65 118M53 160L65 154M53 196L65 190M79 46L91 52M79 82L91 88M79 118L91 124M79 154L91 160M79 190L91 196" stroke="#4b565d" stroke-width="5" stroke-linecap="round"/>${line('M102 130L168 96M102 142L168 190', WHITE, 2)}<circle cx="98" cy="136" r="9" fill="none" stroke="${WHITE}" stroke-width="3"/>`,
    pushing(coin(232, 94), 4, 0, 30),
    still(`${shape('M166 140H298V206Q298 214 290 214H174Q166 214 166 206Z', RUBBER)}<path d="M190 141V166M214 141V166M250 141V166M274 141V166" stroke="#0e1316" stroke-width="7"/><path d="M168 176H296" stroke="#4b565d" stroke-width="3" stroke-dasharray="4 6"/>${tag('20p', 284, 74, [256, 92], [272, 82])}${tag('Rim hidden: fine', 232, 195)}`),
  ),
  brakes: close(
    `${ball(104, 122, 82, RUBBER)}`,
    turning(disc(104, 122, 66), 3, [104, 122]),
    still(`<path d="M132 58A70 70 0 0 1 174 120L142 121A38 38 0 0 0 119 86Z" fill="${RED}" ${L}/>${box(240, 48, 14, 148, METAL, 3)}${tag('Disc', 104, 214, [104, 180])}`),
    moving(`${box(208, 92, 20, 60, RED, 4)}${box(222, 96, 9, 52, COPPER, 2)}`, 3, [0, 0], [{ at: 0, x: 0 }, { at: 0.3, x: 0 }, { at: 0.45, x: 9 }, { at: 0.75, x: 9 }, { at: 0.9, x: 0 }, { at: 1, x: 0 }]),
    moving(`${box(266, 92, 20, 60, RED, 4)}${box(263, 96, 9, 52, COPPER, 2)}`, 3, [0, 0], [{ at: 0, x: 0 }, { at: 0.3, x: 0 }, { at: 0.45, x: -9 }, { at: 0.75, x: -9 }, { at: 0.9, x: 0 }, { at: 1, x: 0 }]),
    still(`${tag('Pads squeeze it', 242, 24, [228, 92])}${line('M242 35L266 94', WHITE, 2)}<circle cx="267" cy="96" r="3.4" fill="${WHITE}"/>`),
  ),
  lights: close(
    `<path d="M0 196H320V240H0Z" fill="${FLOOR}"/><path d="M0 196H320" stroke="${INK}" stroke-width="3"/>${shape('M-6 196V112Q40 112 66 126Q84 136 84 156V196Z', PINK)}${ball(20, 198, 24, RUBBER)}${ball(20, 198, 13, METAL)}`,
    moving(`<path d="M84 142L320 176V196H150L84 158Z" fill="${YELLOW}" opacity="0.85"/>${tag('Dipped', 236, 214)}`, 6, [0, 0], [{ at: 0, show: 1 }, { at: 0.48, show: 1 }, { at: 0.5, show: 0 }, { at: 0.98, show: 0 }, { at: 1, show: 1 }]),
    moving(`<path d="M84 140L320 52V196H190L84 158Z" fill="#dff1ff" opacity="0.85"/>${tag('Full beam', 226, 40)}`, 6, [0, 0], [{ at: 0, show: 0 }, { at: 0.48, show: 0 }, { at: 0.5, show: 1 }, { at: 0.98, show: 1 }, { at: 1, show: 0 }]),
    still(`${ball(78, 148, 12, YELLOW)}`),
  ),
  windscreen: close(
    `${shape('M44 176L70 30Q160 14 250 30L276 176Q160 190 44 176Z', GLASS)}${droplets}`,
    moving(`${line('M110 182L64 82', INK, 9)}${line('M110 182L64 82', STEEL, 4)}`, 2.6, [110, 182], [{ at: 0, turn: 0 }, { at: 0.5, turn: 72 }, { at: 1, turn: 0 }]),
    moving(`${line('M208 182L162 82', INK, 9)}${line('M208 182L162 82', STEEL, 4)}`, 2.6, [208, 182], [{ at: 0, turn: 0 }, { at: 0.5, turn: 72 }, { at: 1, turn: 0 }]),
    still(`${shape('M30 180Q160 196 290 180V210H30Z', PINK)}<path d="M214 62l5 7 8 1-6 6 1 8-8-3-8 3 1-8-6-6 8-1z" fill="${WHITE}" ${thin}/>${tag('A chip', 274, 24, [222, 66], [262, 35])}${tag('Rubber blade', 92, 216, [74, 106])}`),
  ),
  mirrors: close(
    `<rect x="86" width="148" height="240" fill="#56646d"/><path d="M160 6V30M160 48V72M160 168V192M160 210V234" stroke="${WHITE}" stroke-width="4"/><path d="M103 78L64 240H96L108 86Z" fill="${GREEN}" opacity="0.6"/><path d="M144 80L150 240H196Z" fill="${GREEN}" opacity="0.6"/><path d="M148 92L232 112V196L160 128Z" fill="${RED}" opacity="0.75"/>${topCar(124, 100, PINK, 1.05)}${box(95, 76, 9, 12, ROSE, 3)}${box(144, 76, 9, 12, ROSE, 3)}${topCar(202, 154, BLUE, 0.9)}${tag('Mirror', 44, 44, [98, 80])}${tag('Blind spot', 272, 74, [212, 118])}${tag('You can see here', 72, 222)}`,
  ),
  fuel: close(
    `${shape('M186 20H330V250H186Q166 200 170 130Q172 60 186 20Z', PINK)}${ball(222, 118, 32, ROSE)}${ball(222, 118, 17, INK)}${tag('Petrol is usually green', 102, 214)}${tag('Diesel is black', 76, 26)}<g opacity="0.95">${shape('M14 62H62L74 72H104V84H70L60 96H46L38 128H14Z', DARK)}</g>`,
    pushing(shape('M14 112H70L84 122H150V136H82L70 148H54L46 190H18Z', GREEN), 4, 60, -11),
  ),
  seats: close(
    `${shape('M196 64Q218 62 220 84L226 176H190L184 84Q184 66 196 64Z', DARK)}${shape('M96 170H226V204Q226 210 220 210H108Q96 210 94 196Z', DARK)}${box(188, 26, 26, 36, DARK, 9)}${shape('M150 84Q174 72 184 92L188 172H130Q122 150 130 112Q134 92 150 84Z', BLUE)}${shape('M132 152H186V186H84Q74 186 76 174Q78 162 90 162Z', DEEP)}${ball(162, 48, 21, SKIN)}<path d="M143 42Q148 24 168 27Q184 32 182 52Q172 40 143 42Z" fill="${INK}"/><circle cx="150" cy="50" r="2" fill="${INK}"/>${line('M186 84L128 158L184 166', INK, 11)}${line('M186 84L128 158L184 166', YELLOW, 6)}${tag('As high as your eyes', 82, 24, [190, 40], [152, 30])}${tag('Across your shoulder', 84, 108, [158, 118], [150, 110])}${tag('Low on your hips', 66, 222, [136, 160])}`,
  ),
  boot: close(
    `${shape('M30 92L64 14H256L290 92Z', ROSE)}${shape('M58 80L78 28H242L262 80Z', GLASS)}${shape('M24 92H296V220H24Z', PINK)}${box(48, 100, 224, 96, '#22343e', 10)}${shape('M26 128H44V160H26ZM276 128H294V160H276Z', RED)}${ball(104, 156, 34, RUBBER)}${ball(104, 156, 18, METAL)}${ball(104, 156, 5, DARK)}<path d="M178 122L206 172H150Z" fill="none" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M178 122L206 172H150Z" fill="none" stroke="${RED}" stroke-width="7" stroke-linejoin="round"/>${shape('M218 122L230 116H246L258 122V184H218Z', '#d8f032')}<path d="M220 152H256" stroke="${WHITE}" stroke-width="7"/><path d="M238 117V183" stroke="${INK}" stroke-width="2"/>${tag('Spare', 104, 210)}${tag('Triangle', 178, 210)}${tag('Jacket', 244, 210)}`,
  ),

  // ---------------------------------------------------------------- under the bonnet

  engine: close(
    `${shape('M44 46H276V150H44Z', STEEL)}${[62, 116, 170, 224].map((x) => `<rect x="${x}" y="52" width="36" height="98" fill="#1b2a33" ${thin}/>`).join('')}${shape('M36 150H284V206Q284 216 274 216H46Q36 216 36 206Z', DARK)}<path d="M36 184H284V206Q284 216 274 216H46Q36 216 36 206Z" fill="#d99a35"/>${line('M30 180H290', INK, 11)}${line('M30 180H290', METAL, 5)}${[80, 134, 188, 242].map((x) => `${line(`M${x} 30V50`, INK, 9)}${line(`M${x} 30V44`, WHITE, 5)}`).join('')}`,
    ...[0, 1, 2, 3].map((i): Layer => {
      const x = 62 + i * 54;
      const down = i === 0 || i === 3;
      return moving(`${line(`M${x + 18} 100V176`, INK, 9)}${line(`M${x + 18} 100V176`, METAL, 4)}<rect x="${x + 2}" y="78" width="32" height="28" rx="3" fill="${CREAM}" ${thin}/><path d="M${x + 3} 85H${x + 33}M${x + 3} 91H${x + 33}" stroke="${INK}" stroke-width="1.6"/>`, 1.6, [0, 0], [{ at: 0, y: down ? 0 : 34 }, { at: 0.5, y: down ? 34 : 0 }, { at: 1, y: down ? 0 : 34 }]);
    }),
    moving(bolt(80, 64, 0.8), 1.6, [0, 0], [{ at: 0, show: 1 }, { at: 0.12, show: 0 }, { at: 0.9, show: 0 }, { at: 1, show: 1 }]),
    moving(bolt(188, 64, 0.8), 1.6, [0, 0], [{ at: 0, show: 0 }, { at: 0.42, show: 0 }, { at: 0.5, show: 1 }, { at: 0.62, show: 0 }, { at: 1, show: 0 }]),
    still(`${tag('Spark plug', 52, 20, [80, 34], [88, 24])}${tag('Piston', 284, 72, [258, 96])}${tag('Oil', 160, 224)}`),
  ),
  oil: close(
    `${shape('M70 22H110V200Q110 214 96 214H84Q70 214 70 200Z', DARK)}<rect x="82" y="30" width="16" height="174" rx="6" fill="#1b2a33"/>${line('M160 18V210', INK, 15)}${line('M160 18V210', METAL, 9)}<path d="M155.500 130H164.500V206Q164.500 210 160 210T155.500 206Z" fill="#d99a35"/><circle cx="160" cy="20" r="13" fill="none" stroke="${INK}" stroke-width="12"/><circle cx="160" cy="20" r="13" fill="none" stroke="${YELLOW}" stroke-width="6"/>${line('M150 110H170M150 172H170', INK, 4)}${tag('Most', 226, 110, [172, 110], [206, 110])}${tag('Least', 226, 172, [172, 172], [204, 172])}${tag('It goes in here', 72, 228)}<path d="M186 130V152" stroke="${GREEN}" stroke-width="8" stroke-linecap="round"/><text x="200" y="146" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="14" fill="${WHITE}">Good</text>`,
    moving(`<path d="M160 214c6 8 8 11 8 14a8 8 0 0 1-16 0c0-3 2-6 8-14z" fill="#d99a35" ${thin}/>`, 2.4, [160, 214], [{ at: 0, y: 0, show: 1, size: 0.3 }, { at: 0.5, size: 1, y: 0, show: 1 }, { at: 0.9, y: 22, show: 0 }, { at: 1, y: 22, show: 0, size: 1 }]),
  ),
  coolant: close(
    `${box(22, 58, 96, 120, '#eefcf5', 14)}<path d="M25 104H115V164Q115 175 104 175H36Q25 175 25 164Z" fill="#62d6a4"/>${box(50, 40, 40, 22, INK, 5)}<path d="M26 84H52M26 142H52" stroke="${INK}" stroke-width="4"/>${pipe('M118 86H176', '#62d6a4', 9)}${pipe('M118 158H176', '#62d6a4', 9)}${box(176, 52, 120, 134, DARK, 6)}<path d="M188 62V176M200 62V176M212 62V176M224 62V176M236 62V176M248 62V176M260 62V176M272 62V176M284 62V176" stroke="${STEEL}" stroke-width="3"/>${tag('Most', 88, 84, [54, 84], [68, 84])}${tag('Least', 90, 142, [54, 142], [66, 142])}${tag('Radiator', 236, 30)}${tag('Only open it cold', 78, 214, [70, 54], [34, 204])}`,
    turning(`${around(4, (a) => `<path d="M236 119Q222 96 236 72Q254 88 236 119Z" fill="${CREAM}" ${thin} transform="rotate(${a} 236 119)"/>`)}${ball(236, 119, 9, INK)}`, 2, [236, 119]),
  ),
  battery: close(
    `${box(56, 74, 208, 122, '#37474f', 10)}${box(56, 74, 208, 28, DARK, 10)}${box(84, 54, 32, 24, RED, 4)}${box(204, 54, 32, 24, INK, 4)}<path d="M100 122V150M86 136H114M206 136H234" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/><text x="160" y="184" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="19" text-anchor="middle" fill="${WHITE}">12 V</text>${pipe('M100 56V30H24', RED, 6)}${pipe('M220 56V30H296', DARK, 6)}${tag('Red: plus', 76, 220)}${tag('Black: minus', 236, 220)}`,
    blinking(bolt(160, 130, 1.7), 2),
  ),
  fluid: close(
    `${box(104, 26, 66, 52, '#f6e9a8', 8)}<path d="M106 46H168V68Q168 76 160 76H114Q106 76 106 68Z" fill="#e9cf5a"/>${box(122, 16, 30, 14, INK, 4)}<path d="M106 40H122M106 62H122" stroke="${INK}" stroke-width="3"/>${box(92, 92, 92, 36, METAL, 8)}<rect x="98" y="99" width="62" height="22" fill="#e9cf5a"/>${line('M137 78V94', INK, 12)}${line('M137 78V98', '#e9cf5a', 6)}${pipe('M92 110H52V166', '#e9cf5a', 7)}${ball(52, 190, 30, METAL)}${ball(52, 190, 9, DARK)}<path d="M28 168A32 32 0 0 1 76 168L66 178A18 18 0 0 0 38 178Z" fill="${RED}" ${L}/>${tag('Brake', 120, 206, [72, 192], [96, 206])}${tag('Brake fluid', 232, 44, [160, 58], [188, 46])}`,
    pushing(`${line('M262 62L234 168', INK, 13)}${line('M262 62L234 168', STEEL, 7)}${box(208, 164, 44, 16, RUBBER, 5)}${line('M166 110H246', INK, 11)}${line('M166 110H246', METAL, 5)}<rect x="158" y="99" width="12" height="22" rx="2" fill="${DARK}" ${thin}/>`, 3, -26, 0),
    still(tag('Your foot', 264, 206)),
  ),
  washer: close(
    `${shape('M56 88H176Q188 88 188 100V204Q188 216 176 216H56Q44 216 44 204V100Q44 88 56 88Z', '#e7f6fd')}<path d="M47 128H185V203Q185 213 175 213H57Q47 213 47 203Z" fill="${BLUE}"/>${box(90, 64, 52, 28, DEEP, 7)}<path d="M104 84Q116 70 128 84M116 83V74" fill="none" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>${pipe('M188 190H222V112', DARK, 5)}${shape('M206 110L226 20L306 34V110Z', GLASS)}${box(210, 104, 24, 14, INK, 4)}${tag('Look for this sign', 92, 40, [112, 74])}${tag('Screen wash', 116, 174)}`,
    blinking(`<path d="M222 100Q232 66 252 46M224 100Q242 74 270 62M226 101Q250 86 284 86" fill="none" stroke="${DEEP}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/>`, 1.2),
  ),
  alternator: close(
    `${ball(126, 128, 62, METAL)}${around(8, (a) => `<path d="M126 74V88" transform="rotate(${a} 126 128)" stroke="${DARK}" stroke-width="8" stroke-linecap="round"/>`)}${line('M52 20L70 112M200 20L182 112', INK, 13)}${line('M52 20L70 112M200 20L182 112', DARK, 7)}${box(232, 120, 68, 50, '#37474f', 6)}<path d="M248 140V152M242 146H254M276 146H288" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>${pipe('M182 154H232', RED, 6)}${tag('A belt from the engine', 126, 20)}${tag('Battery', 266, 190)}${tag('It makes electricity', 120, 218)}`,
    turning(`${ball(126, 128, 34, STEEL)}${around(3, (a) => `<path d="M126 128V102" transform="rotate(${a} 126 128)" ${L}/>`)}${ball(126, 128, 9, INK)}`, 1.6, [126, 128]),
    blinking(bolt(208, 130, 0.9), 1.6),
  ),
  belt: close(
    `<path d="M96 30A42 42 0 0 1 138 72L126 174A30 30 0 0 1 66 174L54 72A42 42 0 0 1 96 30Z" fill="none" stroke="${INK}" stroke-width="17" stroke-linejoin="round"/><path d="M96 30A42 42 0 0 1 138 72L126 174A30 30 0 0 1 66 174L54 72A42 42 0 0 1 96 30Z" fill="none" stroke="${DARK}" stroke-width="11" stroke-linejoin="round"/>`,
    moving(`<path d="M96 30A42 42 0 0 1 138 72L126 174A30 30 0 0 1 66 174L54 72A42 42 0 0 1 96 30Z" fill="none" stroke="${YELLOW}" stroke-width="5" stroke-dasharray="3 11"/>`, 0.8, [96, 110], [{ at: 0, turn: 0 }, { at: 1, turn: 0 }]),
    turning(`${ball(96, 72, 33, STEEL)}${around(5, (a) => `<path d="M96 72V46" transform="rotate(${a} 96 72)" ${L}/>`)}${ball(96, 72, 8, INK)}`, 4, [96, 72]),
    turning(`${ball(96, 174, 21, METAL)}${around(3, (a) => `<path d="M96 174V158" transform="rotate(${a} 96 174)" ${L}/>`)}${ball(96, 174, 6, INK)}`, 2, [96, 174]),
    still(`${tag('Lets the air in and out', 220, 44, [124, 64], [146, 52])}${tag('Timing belt', 222, 122, [136, 122], [182, 122])}${tag('Turned by the pistons', 222, 194, [118, 178], [146, 190])}`),
  ),

  // ---------------------------------------------------------------- inside

  warnings: close(
    `${shape('M20 58Q160 4 300 58V196Q160 214 20 196Z', INK)}${(['oil', 'hot', 'brake', 'battery', 'engine', 'abs', 'tyre', 'belt', 'dipped', 'main', 'indicator', 'fog'] as const)
      .map((id, i) => `<g transform="translate(${44 + (i % 4) * 60} ${42 + Math.floor(i / 4) * 50}) scale(0.43)">${lamps[id].svg.replace(/<\/?svg[^>]*>/g, '')}</g>`)
      .join('')}`,
  ),
  dials: close(
    `${ball(92, 116, 70, INK)}${ball(232, 116, 64, INK)}${around(11, (_, i) => `<path d="M92 54V${i % 2 ? 62 : 66}" transform="rotate(${-130 + i * 26} 92 116)" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`)}${around(8, (_, i) => `<path d="M232 60V${i % 2 ? 67 : 71}" transform="rotate(${-130 + i * 37} 232 116)" stroke="${i > 5 ? RED : WHITE}" stroke-width="${i > 5 ? 5 : 3}" stroke-linecap="round"/>`)}<text x="92" y="162" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="15" text-anchor="middle" fill="${WHITE}">mph</text><text x="232" y="158" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13" text-anchor="middle" fill="${WHITE}">x1000</text>${tag('How fast you are going', 92, 212)}${tag('The engine', 236, 212)}${tag('Too fast for it', 246, 22, [286, 92], [262, 33])}`,
    moving(`${line('M92 116V66', RED, 5)}${ball(92, 116, 8, RED)}`, 6, [92, 116], [{ at: 0, turn: -130 }, { at: 0.2, turn: -70 }, { at: 0.26, turn: -66 }, { at: 0.5, turn: -14 }, { at: 0.56, turn: -10 }, { at: 0.8, turn: 24 }, { at: 1, turn: -130 }]),
    moving(`${line('M232 116V72', RED, 5)}${ball(232, 116, 8, RED)}`, 6, [232, 116], [{ at: 0, turn: -110 }, { at: 0.2, turn: -20 }, { at: 0.26, turn: -76 }, { at: 0.5, turn: -10 }, { at: 0.56, turn: -66 }, { at: 0.8, turn: -20 }, { at: 1, turn: -110 }]),
  ),
  steering: close(
    '',
    moving(`<circle cx="160" cy="116" r="78" fill="none" stroke="${INK}" stroke-width="26"/><circle cx="160" cy="116" r="78" fill="none" stroke="#5f737f" stroke-width="19"/>${pipe('M88 116H232M160 116V190', '#5f737f', 16)}${ball(160, 116, 27, DARK)}${shape('M68 98Q86 88 96 104L98 128Q92 140 76 134Q64 128 64 112Z', SKIN)}${shape('M252 98Q234 88 224 104L222 128Q228 140 244 134Q256 128 256 112Z', SKIN)}${line('M68 110H88M68 120H88M252 110H232M252 120H232', INK, 2)}`, 5, [160, 116], [{ at: 0, turn: 0 }, { at: 0.25, turn: -26 }, { at: 0.5, turn: 0 }, { at: 0.75, turn: 26 }, { at: 1, turn: 0 }]),
    still(`${tag('Quarter to three', 160, 222)}`),
  ),
  pedals: close(
    `<path d="M0 190H320V240H0Z" fill="${FLOOR}"/>${tag('Clutch', 70, 212)}${tag('Brake', 160, 212)}${tag('Accelerator', 256, 212)}`,
    pushing(`${line('M70 -50V74', INK, 15)}${line('M70 -50V74', STEEL, 9)}${box(44, 74, 52, 58, METAL, 8)}${line('M56 88V118M70 88V118M84 88V118', DARK, 5)}`, 6, 0, 30, -0.1),
    pushing(`${line('M160 -50V74', INK, 15)}${line('M160 -50V74', STEEL, 9)}${box(128, 74, 64, 54, METAL, 8)}${line('M142 88V114M160 88V114M178 88V114', DARK, 5)}`, 6, 0, 30, 0.1),
    pushing(`${line('M250 -50V74', INK, 15)}${line('M250 -50V74', STEEL, 9)}${box(230, 66, 40, 92, METAL, 8)}${line('M242 82V142M258 82V142', DARK, 5)}`, 6, 0, 24, 0.18),
  ),
  gears: close(
    `${shape('M54 32H202Q216 32 216 46V190Q216 204 202 204H54Q40 204 40 190V46Q40 32 54 32Z', '#22343e')}${line('M76 68V168M128 68V168M180 68V168M76 118H180', INK, 17)}${line('M76 68V168M128 68V168M180 68V168M76 118H180', STEEL, 10)}${[['1', 76, 54], ['2', 76, 194], ['3', 128, 54], ['4', 128, 194], ['5', 180, 54], ['R', 180, 194]].map(([n, x, y]) => `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="18" text-anchor="middle" fill="${n === 'R' ? '#ff9d96' : WHITE}">${n}</text>`).join('')}${tag('Neutral', 268, 118, [186, 118], [236, 118])}${tag('Reverse', 268, 188, [194, 188], [236, 188])}`,
    moving(`${ball(128, 118, 17, INK)}<circle cx="122" cy="112" r="4" fill="${STEEL}"/>`, 8, [128, 118], [{ at: 0, x: 0, y: 0 }, { at: 0.06, x: -52, y: 0 }, { at: 0.12, x: -52, y: -48 }, { at: 0.3, x: -52, y: -48 }, { at: 0.42, x: -52, y: 48 }, { at: 0.58, x: -52, y: 48 }, { at: 0.64, x: -52, y: 0 }, { at: 0.7, x: 0, y: 0 }, { at: 0.76, x: 0, y: -48 }, { at: 0.93, x: 0, y: -48 }, { at: 1, x: 0, y: 0 }]),
  ),
  handbrake: close(
    `<path d="M0 196H320V240H0Z" fill="${FLOOR}"/>${shape('M176 156H282V196H176Z', DARK)}${pipe('M176 180H74', METAL, 4)}${ball(50, 168, 36, RUBBER)}${ball(50, 168, 21, METAL)}<path d="M50 140A28 28 0 0 1 78 168L66 168A16 16 0 0 0 50 152Z" fill="${RED}" ${thin}/>${tag('A cable', 146, 216, [146, 181])}${tag('Back wheels', 64, 220)}`,
    moving(`${line('M232 172L116 172', INK, 19)}${line('M232 172L116 172', STEEL, 12)}${line('M150 172H120', INK, 24)}${line('M150 172H120', RUBBER, 18)}${ball(106, 172, 8, RED)}${ball(232, 172, 11, INK)}`, 4, [232, 172], [{ at: 0, turn: 0 }, { at: 0.15, turn: 0 }, { at: 0.35, turn: 34 }, { at: 0.75, turn: 34 }, { at: 0.9, turn: 0 }, { at: 1, turn: 0 }]),
    still(tag('Press the button to let it down', 160, 26)),
  ),
  stalks: close(
    `<circle cx="160" cy="120" r="70" fill="none" stroke="${INK}" stroke-width="22"/><circle cx="160" cy="120" r="70" fill="none" stroke="#5f737f" stroke-width="15"/>${ball(160, 120, 24, DARK)}${tag('Indicators', 50, 168)}${tag('Wipers', 278, 148)}`,
    moving(`${line('M136 116L40 118', INK, 21)}${line('M136 116L40 118', DARK, 14)}<path d="M50 112L42 118L50 124" fill="none" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`, 4, [150, 116], [{ at: 0, turn: 0 }, { at: 0.1, turn: 0 }, { at: 0.18, turn: 12 }, { at: 0.42, turn: 12 }, { at: 0.5, turn: 0 }, { at: 0.6, turn: 0 }, { at: 0.68, turn: -12 }, { at: 0.92, turn: -12 }, { at: 1, turn: 0 }]),
    still(`${line('M184 116L282 118', INK, 21)}${line('M184 116L282 118', DARK, 14)}`),
    moving(`<path d="M36 34L62 16V26H88V42H62V52Z" fill="${GREEN}" ${thin}/>`, 4, [0, 0], [{ at: 0, show: 0.2 }, { at: 0.58, show: 0.2 }, { at: 0.68, show: 1 }, { at: 0.74, show: 0.2 }, { at: 0.8, show: 1 }, { at: 0.86, show: 0.2 }, { at: 0.92, show: 1 }, { at: 0.95, show: 0.2 }, { at: 1, show: 0.2 }]),
    moving(`<path d="M284 34L258 16V26H232V42H258V52Z" fill="${GREEN}" ${thin}/>`, 4, [0, 0], [{ at: 0, show: 0.2 }, { at: 0.08, show: 0.2 }, { at: 0.18, show: 1 }, { at: 0.24, show: 0.2 }, { at: 0.3, show: 1 }, { at: 0.36, show: 0.2 }, { at: 0.42, show: 1 }, { at: 0.46, show: 0.2 }, { at: 1, show: 0.2 }]),
  ),
  heater: close(
    `${shape('M40 152L72 30Q160 16 248 30L280 152Q160 166 40 152Z', GLASS)}<path d="M62 84Q96 66 128 82T196 80T260 92L252 40Q160 26 74 40Z" fill="${WHITE}" opacity="0.85"/>${shape('M26 158Q160 174 294 158V212H26Z', '#455a66')}${box(70, 170, 180, 12, INK, 5)}${ball(108, 197, 9, STEEL)}${ball(212, 197, 9, STEEL)}${box(142, 188, 36, 18, '#10202a', 4)}<path d="M150 201Q160 191 170 201M155 199V194M160 198V192M165 199V194" fill="none" stroke="${GREEN}" stroke-width="2"/>${tag('Mist', 160, 52)}${tag('Front demister', 160, 226, [160, 202])}`,
    moving(`${[96, 128, 160, 192, 224].map((x) => `<path d="M${x} 158Q${x - 8} 146 ${x} 134T${x} 110M${x - 7} 118L${x} 108L${x + 7} 118" fill="none" stroke="${COPPER}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}`, 2, [0, 0], [{ at: 0, y: 10, show: 0 }, { at: 0.3, y: 2, show: 1 }, { at: 0.8, y: -12, show: 1 }, { at: 1, y: -18, show: 0 }]),
  ),
  hazards: close(
    `${box(26, 52, 124, 124, '#22313a', 18)}<path d="M88 74L124 142H52Z" fill="none" stroke="${RED}" stroke-width="9" stroke-linejoin="round"/><path d="M88 100L104 130H72Z" fill="none" stroke="${RED}" stroke-width="6" stroke-linejoin="round"/>${topCar(232, 118, PINK, 1.9)}${tag('The button', 88, 200)}${tag('All four flash', 232, 218)}`,
    blinking([[196, 48], [268, 48], [196, 188], [268, 188]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${AMBER}" ${thin}/><circle cx="${x}" cy="${y}" r="16" fill="${AMBER}" opacity="0.35"/>`).join(''), 1.2),
  ),

  // ---------------------------------------------------------------- underneath

  exhaust: close(
    `${pipe('M320 96H238', '#a8b2b8', 20)}${shape('M108 52H226Q242 52 242 68V136Q242 152 226 152H108Q92 152 92 136V68Q92 52 108 52Z', STEEL)}<rect x="102" y="62" width="130" height="80" rx="6" fill="#1b2a33"/><path d="M134 62V116M166 142V88M198 62V116" stroke="${METAL}" stroke-width="6"/>${line('M224 104H210V128H180V74H150V128H118V104H104', COPPER, 4)}${pipe('M92 104H44', '#a8b2b8', 20)}${tag('Loud gas in', 264, 30, [284, 96], [276, 40])}${tag('Silencer', 168, 178, [168, 150])}${tag('Quieter gas out', 70, 40, [60, 98])}`,
    ...[0, 1, 2].map((i): Layer => moving(`<circle cx="${24 - i * 2}" cy="${104 - i * 4}" r="${9 + i * 3}" fill="#dfe6ea" opacity="0.8"/>`, 2.4, [24, 104], [{ at: 0, x: 12, y: 0, show: 0, size: 0.4 }, { at: 0.2 + i * 0.1, x: 4, show: 0.8 }, { at: 1, x: -18, y: -26 - i * 12, show: 0, size: 1.5 }])),
  ),
  converter: close(
    `${pipe('M320 116H252', '#a8b2b8', 22)}${pipe('M68 116H0', '#a8b2b8', 22)}${shape('M96 56H224L256 92V140L224 176H96L64 140V92Z', AMBER)}<rect x="100" y="66" width="120" height="100" rx="6" fill="${CREAM}" ${thin}/>${Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<path d="M${112 + c * 19 + (r % 2) * 9} ${70 + r * 19}l7 4v8l-7 4-7-4v-8z" fill="none" stroke="${COPPER}" stroke-width="2"/>`).join('')).join('')}${tag('Dirty gas', 274, 40, [290, 106])}${tag('Cleaner gas', 52, 40, [40, 106])}${tag('Honeycomb inside', 160, 206, [160, 158])}`,
    moving(`${[290, 306, 276].map((x, i) => `<circle cx="${x}" cy="${110 + i * 7}" r="5" fill="${INK}"/>`).join('')}`, 2.4, [0, 0], [{ at: 0, x: 24, show: 0 }, { at: 0.2, show: 1 }, { at: 0.7, show: 1 }, { at: 1, x: -44, show: 0 }]),
    moving(`${[46, 60, 32].map((x, i) => `<circle cx="${x}" cy="${110 + i * 7}" r="5" fill="${WHITE}"/>`).join('')}`, 2.4, [0, 0], [{ at: 0, x: 24, show: 0 }, { at: 0.2, show: 1 }, { at: 0.7, show: 1 }, { at: 1, x: -44, show: 0 }]),
  ),
  clutch: close(
    `${pipe('M0 120H76', METAL, 12)}${shape('M14 78H54V162H14Z', STEEL)}${line('M24 92H44M24 106H44M24 134H44M24 148H44', DARK, 4)}${tag('Engine', 44, 186)}${tag('Gearbox and wheels', 244, 204)}${tag('Two plates', 142, 26, [104, 62])}`,
    turning(`<ellipse cx="96" cy="120" rx="18" ry="66" fill="${METAL}" ${L}/>`, 1, [96, 120], 0),
    moving(`${line('M168 120H300', INK, 18)}${line('M168 120H300', METAL, 12)}<ellipse cx="152" cy="120" rx="18" ry="66" fill="${COPPER}" ${L}/><ellipse cx="152" cy="120" rx="8" ry="26" fill="${DARK}" ${thin}/>${box(212, 88, 62, 64, DARK, 6)}${line('M226 100V140M243 100V140M260 100V140', STEEL, 4)}`, 5, [0, 0], [{ at: 0, x: 0 }, { at: 0.25, x: 0 }, { at: 0.5, x: -36 }, { at: 0.8, x: -36 }, { at: 1, x: 0 }]),
    still(line('M142 37L150 54', WHITE, 2)),
  ),
  gearbox: (() => {
    const gear = (x: number, y: number, r: number, teeth: number, colour: string) => `${around(teeth, (a) => `<rect x="${x - r * 0.13}" y="${y - r - 9}" width="${r * 0.26}" height="16" rx="2" fill="${colour}" ${thin} transform="rotate(${a} ${x} ${y})"/>`)}${ball(x, y, r, colour)}${around(4, (a) => `<circle cx="${x}" cy="${y - r * 0.58}" r="${r * 0.16}" fill="${INK}" transform="rotate(${a + 45} ${x} ${y})"/>`)}${ball(x, y, r * 0.2, DARK)}`;
    return close(
      tag('Low gear: strong, and slow', 104, 222),
      turning(gear(106, 124, 62, 20, METAL), 8, [106, 124]),
      turning(gear(212, 124, 29, 10, COPPER), 4, [212, 124], -360),
      still(`${tag('Turned by the engine', 226, 46, [212, 106])}${line('M106 190V210', WHITE, 2)}`),
    );
  })(),
  suspension: close(
    `<path d="M0 206H110Q136 206 146 196Q160 184 174 196Q184 206 210 206H320V240H0Z" fill="${FLOOR}"/>${shape('M60 6H260V34H60Z', PINK)}${tag('The car', 102, 20)}${tag('A bump', 160, 226)}`,
    moving(`${line('M206 34V130', INK, 21)}${line('M206 34V84', METAL, 8)}${line('M206 84V130', DARK, 14)}<path d="M178 40L234 52L178 64L234 76L178 88L234 100L178 112L234 124" fill="none" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M178 40L234 52L178 64L234 76L178 88L234 100L178 112L234 124" fill="none" stroke="${GREEN}" stroke-width="7" stroke-linejoin="round"/>`, 2.4, [206, 34], [{ at: 0, turn: 0 }, { at: 1, turn: 0 }]),
    moving(`${line('M206 130H120', INK, 15)}${line('M206 130H120', STEEL, 9)}${ball(104, 150, 48, RUBBER)}${ball(104, 150, 28, METAL)}${ball(104, 150, 8, DARK)}`, 2.4, [0, 0], [{ at: 0, y: 8 }, { at: 0.3, y: 8 }, { at: 0.5, y: -8 }, { at: 0.7, y: 8 }, { at: 1, y: 8 }]),
    still(`${tag('Spring', 276, 76, [234, 76], [248, 76])}${tag('Shock absorber', 262, 142, [208, 118])}`),
  ),
  rack: close(
    `${pipe('M160 20V112', METAL, 9)}${tag('From the steering wheel', 218, 34, [164, 60], [180, 45])}${tag('Rack', 160, 196, [160, 128])}`,
    moving(`${line('M66 120H254', INK, 21)}${line('M66 120H254', METAL, 14)}<path d="M104 113V120M114 113V120M124 113V120M134 113V120M144 113V120M154 113V120M164 113V120M174 113V120M184 113V120M194 113V120M204 113V120M214 113V120" stroke="${INK}" stroke-width="3"/>`, 4, [0, 0], [{ at: 0, x: 0 }, { at: 0.25, x: -12 }, { at: 0.5, x: 0 }, { at: 0.75, x: 12 }, { at: 1, x: 0 }]),
    moving(box(34, 76, 30, 88, RUBBER, 9), 4, [49, 120], [{ at: 0, turn: 0 }, { at: 0.25, turn: -24 }, { at: 0.5, turn: 0 }, { at: 0.75, turn: 24 }, { at: 1, turn: 0 }]),
    moving(box(256, 76, 30, 88, RUBBER, 9), 4, [271, 120], [{ at: 0, turn: 0 }, { at: 0.25, turn: -24 }, { at: 0.5, turn: 0 }, { at: 0.75, turn: 24 }, { at: 1, turn: 0 }]),
    moving(`${ball(160, 108, 15, COPPER)}${around(8, (a) => `<path d="M160 96V91" transform="rotate(${a} 160 108)" stroke="${INK}" stroke-width="4"/>`)}`, 4, [160, 108], [{ at: 0, turn: 0 }, { at: 0.25, turn: -60 }, { at: 0.5, turn: 0 }, { at: 0.75, turn: 60 }, { at: 1, turn: 0 }]),
  ),

  // ---------------------------------------------------------------- electric

  pack: close(
    `${shape('M26 92H294L306 176H14Z', DARK)}<path d="M36 100H284L292 160H28Z" fill="#1b2a33"/>${Array.from({ length: 3 }, (_, r) => Array.from({ length: 10 }, (_, c) => `<g><circle cx="${46 + c * 25.4 + (r === 1 ? 0 : 0)}" cy="${112 + r * 18}" r="7" fill="${GREEN}" ${thin}/><circle cx="${46 + c * 25.4}" cy="${112 + r * 18}" r="2.4" fill="${WHITE}"/></g>`).join('')).join('')}${shape('M14 176H306V190H14Z', STEEL)}${pipe('M160 92V46H270', AMBER, 7)}${tag('To the motor', 250, 74)}${tag('Lots of small batteries', 104, 214, [96, 150])}${tag('Heavy, so it sits low', 98, 26)}`,
    blinking(bolt(214, 46, 0.9), 1.8),
  ),
  motor: close(
    `${ball(146, 118, 88, STEEL)}<circle cx="146" cy="118" r="72" fill="#1b2a33" ${thin}/>${around(12, (a) => `<rect x="137" y="50" width="18" height="24" rx="6" fill="${COPPER}" ${thin} transform="rotate(${a} 146 118)"/>`)}`,
    turning(`${ball(146, 118, 40, METAL)}${around(4, (a, i) => `<path d="M146 118L132 82A38 38 0 0 1 160 82Z" fill="${i % 2 ? BLUE : RED}" ${thin} transform="rotate(${a} 146 118)"/>`)}${ball(146, 118, 9, INK)}`, 2.4, [146, 118]),
    still(`${tag('Coils of wire', 262, 40, [188, 62], [220, 46])}${tag('It spins', 270, 118, [184, 118], [238, 118])}${tag('No gears to change', 244, 214)}`),
  ),
  charging: close(
    `${box(22, 26, 74, 112, WHITE, 12)}<rect x="38" y="42" width="42" height="26" rx="4" fill="#1b2a33"/>${shape('M210 24H326V220H210Q190 170 192 120Q194 64 210 24Z', PINK)}${ball(238, 122, 27, WHITE)}${[[229, 114], [247, 114], [229, 130], [247, 130], [238, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${INK}"/>`).join('')}${line('M59 138V176Q59 206 96 206Q150 206 160 160', INK, 13)}${line('M59 138V176Q59 206 96 206Q150 206 160 160', GREEN, 7)}${tag('Charger', 59, 90)}${tag('Look after the cable', 118, 226)}`,
    pushing(`${shape('M140 104H184V112H208V132H184V140H168L160 168H142L148 134Q140 128 140 118Z', DARK)}<circle cx="160" cy="121" r="5" fill="${GREEN}"/>`, 4, 18, 0),
    moving(`<rect x="43" y="47" width="8" height="16" fill="${GREEN}"/>`, 4, [0, 0], [{ at: 0, show: 1 }, { at: 1, show: 1 }]),
    moving(`<rect x="55" y="47" width="8" height="16" fill="${GREEN}"/>`, 4, [0, 0], [{ at: 0, show: 0 }, { at: 0.3, show: 0 }, { at: 0.34, show: 1 }, { at: 0.98, show: 1 }, { at: 1, show: 0 }]),
    moving(`<rect x="67" y="47" width="8" height="16" fill="${GREEN}"/>`, 4, [0, 0], [{ at: 0, show: 0 }, { at: 0.62, show: 0 }, { at: 0.66, show: 1 }, { at: 0.98, show: 1 }, { at: 1, show: 0 }]),
  ),
  slowing: close(
    `<path d="M0 206H320V240H0Z" fill="${FLOOR}"/>${ball(84, 140, 64, RUBBER)}${box(214, 92, 84, 56, GREEN, 8)}${box(298, 108, 10, 24, GREEN, 3)}<path d="M244 110V130M234 120H254M268 120H286" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>${pipe('M148 120H214', AMBER, 7)}${tag('Lift your foot', 84, 30)}${tag('The wheel turns the motor', 104, 222)}${tag('It charges a little', 238, 176)}`,
    turning(`${ball(84, 140, 38, METAL)}${around(5, (a) => `<path d="M84 140V108" transform="rotate(${a} 84 140)" ${L}/>`)}${ball(84, 140, 10, COPPER)}`, 3, [84, 140]),
    moving(`<path d="M150 120H186M176 110L188 120L176 130" fill="none" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, 1.8, [0, 0], [{ at: 0, x: -2, show: 0 }, { at: 0.25, show: 1 }, { at: 0.75, show: 1 }, { at: 1, x: 24, show: 0 }]),
  ),
};
