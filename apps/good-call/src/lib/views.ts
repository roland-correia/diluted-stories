// Views: places for the character to stand on the Profile tab and in the builder,
// changed with the "Change view" button (src/scripts/profile.ts). Each is a drawing of
// our own, 400 x 240, with the ground from y 196 down so the character stands on it,
// and a little life in it: traffic, boats, clouds, birds, sheep, twinkling windows.
// The movement is CSS (the .v-* classes in src/styles/global.css), so it stops for
// anyone who asks their device for less motion.
//
// Decoration only: the view's name is written as text on the button.

export const views = ['studio', 'london', 'new-york', 'shanghai', 'mumbai', 'cotswolds', 'seaside', 'lakes'] as const;
export type ViewId = (typeof views)[number];

export const viewNames: Record<ViewId, string> = {
  studio: 'Studio',
  london: 'London',
  'new-york': 'New York',
  shanghai: 'Shanghai',
  mumbai: 'Mumbai',
  cotswolds: 'The Cotswolds',
  seaside: 'The seaside',
  lakes: 'The lakes',
};

export const isView = (value: unknown): value is ViewId => (views as readonly string[]).includes(value as string);

// ---------------------------------------------------------------- helpers

let made = 0;
const r = (x: number, y: number, w: number, h: number, fill: string, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const c = (x: number, y: number, radius: number, fill: string, extra = '') => `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" ${extra}/>`;
const p = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;

const sky = (id: string, stops: [number, string][]) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, col]) => `<stop offset="${o}" stop-color="${col}"/>`).join('')}</linearGradient>`;

const cloud = (x: number, y: number, s: number, fill = '#fff', o = 0.9) =>
  `<g opacity="${o}" transform="translate(${x} ${y}) scale(${s})">${c(0, 0, 10, fill)}${c(12, -5, 13, fill)}${c(26, 0, 10, fill)}${r(-2, 0, 30, 10, fill, 'rx="5"')}</g>`;

/** A row of windows on a building, some lit. */
function windows(x: number, y: number, cols: number, rows: number, w: number, h: number, gap: number, on: string, off: string, seed: number, twinkle = false): string {
  let out = '';
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const lit = (i * 7 + j * 13 + seed) % 5 < 2;
      const cls = twinkle && (i + j + seed) % 7 === 0 ? ' class="v-twinkle"' : '';
      out += `<rect x="${x + i * (w + gap)}" y="${y + j * (h + gap)}" width="${w}" height="${h}" fill="${lit ? on : off}"${cls} style="animation-delay:${((i + j) % 5) * 0.6}s"/>`;
    }
  }
  return out;
}

const bird = (x: number, y: number, s = 1, col = '#2d3340') =>
  `<path d="M${x} ${y}q${3 * s} ${-3 * s} ${6 * s} 0q${3 * s} ${-3 * s} ${6 * s} 0" fill="none" stroke="${col}" stroke-width="1.2" stroke-linecap="round"/>`;

// ---------------------------------------------------------------- the views

function studio(id: string): string {
  return `<defs><radialGradient id="${id}g" cx="0.5" cy="0.62" r="0.6"><stop offset="0" style="stop-color: var(--char-bg, #cfe8df)" stop-opacity="0.55"/><stop offset="1" style="stop-color: var(--char-bg, #cfe8df)" stop-opacity="0"/></radialGradient></defs>
    ${r(0, 0, 400, 240, `url(#${id}g)`)}
    ${r(0, 198, 400, 1.5, 'currentColor', 'opacity="0.12"')}
    <g class="v-float">${c(70, 60, 3, 'currentColor', 'opacity="0.12"')}${c(330, 80, 4, 'currentColor', 'opacity="0.1"')}${c(300, 40, 2, 'currentColor', 'opacity="0.12"')}</g>`;
}

function london(id: string): string {
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    return `<line x1="0" y1="0" x2="${(48 * Math.cos(a)).toFixed(1)}" y2="${(48 * Math.sin(a)).toFixed(1)}" stroke="#e8eef4" stroke-width="0.8"/>${c(+(50 * Math.cos(a)).toFixed(1), +(50 * Math.sin(a)).toFixed(1), 2.6, '#f5f7fa', 'stroke="#c9d3de" stroke-width="0.6"')}`;
  }).join('');
  return `<defs>${sky(`${id}s`, [[0, '#9fc6e8'], [1, '#e9f2f8']])}</defs>
    ${r(0, 0, 400, 240, `url(#${id}s)`)}
    <g class="v-drift">${cloud(40, 34, 1)}${cloud(250, 22, 0.8)}${cloud(470, 44, 1.1)}</g>
    ${p('M300 170V70L312 30L324 70V170Z', '#a8b9ca')}${p('M312 30V170', 'none', 'stroke="#c4d2df" stroke-width="1"')}
    ${r(338, 110, 26, 60, '#b4c3d1')}${r(366, 128, 22, 42, '#a8b9ca')}${r(20, 124, 30, 46, '#b4c3d1')}
    <g transform="translate(92 112)"><g class="v-spin">${c(0, 0, 50, 'none', 'stroke="#dfe7ef" stroke-width="2.4"')}${c(0, 0, 44, 'none', 'stroke="#eef3f8" stroke-width="0.8"')}${spokes}${c(0, 0, 4, '#c9d3de')}</g></g>
    ${p('M92 112L70 172H76L92 120L108 172H114Z', '#c9d3de')}
    ${r(226, 66, 30, 108, '#d8b678')}${r(230, 74, 22, 92, '#e4c48a')}
    ${p('M224 66L241 30L258 66Z', '#5d6b55')}${p('M238 30h6v-10h-6Z', '#d8b678')}
    ${c(241, 90, 9.5, '#f7f1df', 'stroke="#b48a3e" stroke-width="1.6"')}
    <g class="v-clock" style="transform-origin:241px 90px">${p('M241 90V83.6', 'none', 'stroke="#2c2c34" stroke-width="1.2" stroke-linecap="round"')}</g>${p('M241 90L245.4 92.4', 'none', 'stroke="#2c2c34" stroke-width="1.2" stroke-linecap="round"')}
    ${windows(232, 108, 3, 5, 3, 5, 3.4, '#f6dc9a', '#c9a565', 2)}
    ${r(0, 170, 400, 22, '#7ba3c4')}
    <g class="v-wave">${p('M0 178q10 -3 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0', 'none', 'stroke="#d6e6f2" stroke-width="1" opacity="0.7"')}</g>
    ${r(0, 192, 400, 48, '#b9bcc1')}${r(0, 190, 400, 3, '#8f949b')}${r(0, 214, 400, 2, '#a3a7ad')}
    <g transform="translate(26 150)">${r(0, 6, 14, 40, '#c8102e', 'rx="1.5"')}${p('M-1 6Q7 -2 15 6Z', '#c8102e')}${windows(2.6, 12, 2, 3, 3.6, 5, 1.6, '#f2e9d8', '#f2e9d8', 0)}</g>
    <g class="v-drive"><g transform="translate(0 154)">
      ${r(0, 0, 84, 40, '#d62a2a', 'rx="5"')}${r(0, 18, 84, 2, '#a71d1d')}
      ${windows(6, 4, 6, 1, 10, 9, 3, '#dcecf7', '#dcecf7', 0)}${windows(6, 23, 6, 1, 10, 8, 3, '#dcecf7', '#dcecf7', 0)}
      ${r(76, 23, 6, 15, '#dcecf7', 'rx="1"')}${c(18, 41, 6, '#2c2c34')}${c(66, 41, 6, '#2c2c34')}${c(18, 41, 2.2, '#9aa1a8')}${c(66, 41, 2.2, '#9aa1a8')}
    </g></g>
    ${[60, 200, 340].map((x) => `${r(x, 160, 2, 32, '#3c4650')}${c(x + 1, 158, 3.4, '#f4e3a8')}`).join('')}`;
}

function newYork(id: string): string {
  return `<defs>${sky(`${id}s`, [[0, '#5a6bb0'], [0.55, '#c88aa8'], [1, '#f7b97a']])}</defs>
    ${r(0, 0, 400, 240, `url(#${id}s)`)}
    ${c(320, 120, 22, '#ffd59a', 'opacity="0.9"')}
    <g class="v-drift">${cloud(60, 40, 0.9, '#f6d3d8', 0.6)}${cloud(300, 30, 0.7, '#f6d3d8', 0.55)}</g>
    ${p('M126 180V64H132V40H136V20H138V40H142V64H148V180Z', '#3b3f6a')}${p('M120 180V84H156V180Z', '#3b3f6a')}
    ${windows(123, 90, 5, 12, 4, 4, 2.6, '#ffd98a', '#4b4f7c', 3, true)}
    ${p('M268 180V70C268 62 274 56 282 52C290 56 296 62 296 70V180Z', '#4a4e7a')}${p('M276 60Q282 48 288 60M272 68Q282 52 292 68', 'none', 'stroke="#c9cbe0" stroke-width="1.4"')}${p('M282 52V36', 'none', 'stroke="#c9cbe0" stroke-width="1.2"')}
    ${windows(272, 78, 4, 13, 3.4, 4, 2.4, '#ffd98a', '#585c88', 5, true)}
    ${r(10, 100, 40, 80, '#454a78')}${windows(14, 106, 5, 9, 4, 4, 3, '#ffd98a', '#55598a', 1, true)}
    ${r(52, 124, 34, 56, '#3e4272')}${windows(56, 130, 4, 6, 4, 4, 3.4, '#ffd98a', '#4f5384', 7, true)}
    ${r(184, 130, 38, 50, '#4a4e7e')}${windows(188, 136, 5, 6, 3.6, 4, 3, '#ffd98a', '#585c8c', 4, true)}
    ${r(146, 118, 34, 62, '#3b3f6a')}${r(236, 112, 26, 68, '#424676')}${r(306, 104, 44, 76, '#3b3f6a')}${windows(310, 110, 6, 9, 3.4, 4, 3, '#ffd98a', '#4b4f7c', 2, true)}
    ${r(354, 130, 40, 50, '#454a78')}
    <g transform="translate(70 104)">${p('M0 20V8Q8 0 16 8V20Z', '#8a5a3c')}${r(2, 20, 2, 10, '#5c3a26')}${r(12, 20, 2, 10, '#5c3a26')}</g>
    ${r(0, 180, 400, 60, '#4a4b55')}${r(0, 178, 400, 4, '#8a8c96')}${r(0, 214, 400, 26, '#5a5b66')}
    ${[30, 70, 110, 150].map((x) => r(x, 200, 26, 6, '#e8e8e8', 'opacity="0.7"')).join('')}
    <g class="v-drive-slow"><g transform="translate(0 170)">
      ${p('M4 22V12Q6 4 16 4H44Q52 4 56 12L66 14Q70 15 70 20V22Z', '#f5c518')}${r(18, 6, 12, 7, '#cfe6f2', 'rx="1.5"')}${r(32, 6, 13, 7, '#cfe6f2', 'rx="1.5"')}
      ${r(26, -1, 12, 5, '#2c2c34', 'rx="1"')}${p('M4 17H70', 'none', 'stroke="#2c2c34" stroke-width="1.2" stroke-dasharray="3 2"')}
      ${c(16, 23, 5, '#2c2c34')}${c(56, 23, 5, '#2c2c34')}
    </g></g>`;
}

function shanghai(id: string): string {
  const stars = [[30, 20], [90, 40], [150, 18], [220, 30], [350, 22], [380, 54], [60, 70], [310, 64]]
    .map(([x, y], i) => c(x, y, 1.2, '#fff', `class="v-twinkle" style="animation-delay:${i * 0.4}s"`))
    .join('');
  return `<defs>${sky(`${id}s`, [[0, '#0c1433'], [0.7, '#2b2a64'], [1, '#55417c']])}
    <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2f6a"/><stop offset="1" stop-color="#151a3a"/></linearGradient></defs>
    ${r(0, 0, 400, 240, `url(#${id}s)`)}${stars}
    ${c(340, 46, 10, '#f3edd2')}
    ${p('M246 178V54C246 40 250 26 256 14C262 26 266 40 266 54V178Z', '#3d4f7c')}${p('M250 168C252 120 254 70 258 22', 'none', 'stroke="#6f86b8" stroke-width="1" opacity="0.6"')}
    ${p('M214 178V92L220 86V70L226 62L232 70V86L238 92V178Z', '#344470')}${windows(218, 96, 3, 10, 3, 3, 4, '#ffd27a', '#3d4c7a', 3, true)}
    ${p('M282 178V64L300 58V178Z', '#3a4a76')}${r(288, 66, 6, 8, '#2b2a64')}
    <g transform="translate(120 0)">
      ${p('M-3 178L-1 124H1L3 178Z', '#a9a6c4')}${p('M-14 178L-6 132M14 178L6 132', 'none', 'stroke="#a9a6c4" stroke-width="2.4"')}
      ${r(-1.6, 60, 3.2, 70, '#bdb9d6')}${p('M0 60V18', 'none', 'stroke="#d8d4ee" stroke-width="1.4"')}
      ${c(0, 132, 15, '#e5418c')}${c(-4, 127, 5, '#ff8fc0', 'opacity="0.7"')}
      ${c(0, 82, 9, '#e5418c')}${c(-2.6, 79, 3, '#ff8fc0', 'opacity="0.7"')}${c(0, 46, 4, '#e5418c')}
      ${c(0, 132, 15, 'none', 'stroke="#ffd1e6" stroke-width="0.6" class="v-twinkle"')}
    </g>
    ${r(20, 128, 30, 50, '#2f3c68')}${windows(24, 134, 4, 6, 3, 3, 4, '#7ad9ff', '#36447a', 1, true)}${r(60, 140, 26, 38, '#2b3762')}
    ${r(150, 136, 40, 42, '#2f3c68')}${windows(154, 142, 6, 5, 3, 3, 3, '#ffd27a', '#36447a', 6, true)}${r(320, 120, 36, 58, '#2f3c68')}${windows(324, 126, 5, 7, 3, 3, 4, '#7ad9ff', '#36447a', 4, true)}
    ${r(0, 178, 400, 30, `url(#${id}w)`)}
    <g class="v-shimmer">${p('M116 182h10M112 190h16M118 198h8M252 184h8M248 192h14M288 186h10', 'none', 'stroke="#ff8fc0" stroke-width="1.4" stroke-linecap="round" opacity="0.6"')}</g>
    <g class="v-drive-slow"><g transform="translate(0 180)">${p('M0 8H50L44 16H6Z', '#f0e6d0')}${r(10, 0, 30, 8, '#e05a5a', 'rx="2"')}${windows(13, 2, 5, 1, 3, 3, 2.4, '#ffe9a8', '#ffe9a8', 0)}</g></g>
    ${r(0, 208, 400, 32, '#3b3550')}${r(0, 206, 400, 3, '#6d6488')}
    ${Array.from({ length: 20 }, (_, i) => r(i * 20 + 4, 196, 2, 12, '#6d6488')).join('')}${r(0, 196, 400, 2, '#6d6488')}`;
}

function mumbai(id: string): string {
  return `<defs>${sky(`${id}s`, [[0, '#6b5b9a'], [0.45, '#f08a8a'], [1, '#ffc178']])}
    <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a07c"/><stop offset="1" stop-color="#5f6aa0"/></linearGradient></defs>
    ${r(0, 0, 400, 240, `url(#${id}s)`)}
    ${c(296, 150, 26, '#ffe3a3')}
    <g class="v-drift">${cloud(40, 50, 0.9, '#ffd6c4', 0.6)}${cloud(250, 36, 0.7, '#ffd6c4', 0.5)}</g>
    <g class="v-fly">${bird(60, 60)}${bird(80, 52, 0.8)}${bird(100, 66, 0.7)}</g>
    ${r(0, 156, 400, 40, `url(#${id}w)`)}
    <g class="v-shimmer">${p('M270 162h50M260 170h70M276 178h36', 'none', 'stroke="#ffe3a3" stroke-width="1.6" stroke-linecap="round" opacity="0.6"')}</g>
    <g transform="translate(118 0)">
      ${r(-46, 96, 92, 64, '#e0b27a')}${r(-46, 92, 92, 6, '#d29d60')}
      ${p('M-15 160V122Q0 102 15 122V160Z', '#8e6a4a')}${p('M-38 160V134Q-31 124 -24 134V160ZM24 160V134Q31 124 38 134V160Z', '#9a7454')}
      ${[-40, -16, 16, 40].map((x) => `${r(x - 5, 74, 10, 20, '#e0b27a')}${p(`M${x - 6} 74Q${x} 62 ${x + 6} 74Z`, '#d29d60')}${p(`M${x} 62V57`, 'none', 'stroke="#d29d60" stroke-width="1.2"')}`).join('')}
      ${p('M-46 92H46', 'none', 'stroke="#f2cc94" stroke-width="1.2"')}${windows(-40, 100, 10, 1, 4, 4, 4.4, '#f2cc94', '#f2cc94', 0)}
    </g>
    <g class="v-bob">${p('M232 176H262L256 184H238Z', '#7a4a2e')}${p('M246 176V160L256 172Z', '#f5efe0')}</g>
    <g class="v-bob" style="animation-delay:-1.2s">${p('M336 172H358L354 178H340Z', '#5e3a24')}${p('M346 172V160L353 169Z', '#f2dcc0')}</g>
    ${r(0, 196, 400, 44, '#cbb08e')}${r(0, 194, 400, 3, '#a88f70')}
    ${[[358, 1], [384, -1]].map(([x, d]) => `<g class="v-sway" style="transform-origin:${x}px 196px">${p(`M${x} 196C${x - 2 * d} 170 ${x + 2 * d} 150 ${x + 4 * d} 130`, 'none', 'stroke="#6b4a2e" stroke-width="4" stroke-linecap="round"')}${p(`M${x + 4 * d} 130c-14 -2 -24 6 -28 14c10 -8 18 -10 28 -14zm0 0c14 -2 24 6 28 14c-10 -8 -18 -10 -28 -14zm0 0c-6 -12 -2 -22 4 -26c-4 10 -4 18 -4 26zm0 0c-12 6 -16 16 -14 24c2 -10 8 -18 14 -24z`, '#3e8a4a')}</g>`).join('')}`;
}

function cotswolds(id: string): string {
  const cottage = (x: number, w: number, roof: string) => `${r(x, 134, w, 46, '#e3c48a')}${p(`M${x - 4} 136L${x + w / 2} 108L${x + w + 4} 136Z`, roof)}${r(x + w - 14, 104, 8, 18, '#c9a86c')}
    ${windows(x + 6, 144, 2, 1, 9, 9, w - 30, '#f6efd8', '#f6efd8', 0)}${r(x + w / 2 - 5, 160, 10, 20, '#6b4a2e', 'rx="1"')}
    <g class="v-steam" style="transform-origin:${x + w - 10}px 104px">${c(x + w - 10, 98, 3, '#fff', 'opacity="0.7"')}${c(x + w - 7, 90, 4, '#fff', 'opacity="0.5"')}${c(x + w - 3, 81, 5, '#fff', 'opacity="0.35"')}</g>`;
  const sheep = (x: number, y: number, delay: number) => `<g class="v-graze" style="animation-delay:${delay}s;transform-origin:${x}px ${y}px">${c(x, y, 7, '#fbfaf6')}${c(x + 6, y - 2, 6, '#fbfaf6')}${c(x - 6, y - 1, 5.6, '#fbfaf6')}${p(`M${x + 10} ${y - 4}q6 0 6 5t-6 4Z`, '#2c2c34')}${r(x - 5, y + 5, 2, 6, '#2c2c34')}${r(x + 4, y + 5, 2, 6, '#2c2c34')}</g>`;
  return `<defs>${sky(`${id}s`, [[0, '#a6d1ef'], [1, '#eef7fb']])}</defs>
    ${r(0, 0, 400, 240, `url(#${id}s)`)}${c(70, 46, 16, '#fff1b8')}
    <g class="v-drift">${cloud(120, 36, 1)}${cloud(300, 26, 0.8)}${cloud(460, 50, 1)}</g>
    <g class="v-fly">${bird(250, 70, 0.9, '#4a5560')}${bird(268, 62, 0.7, '#4a5560')}</g>
    ${p('M0 150C60 118 120 124 180 136S300 112 400 128V200H0Z', '#9fcb7c')}
    ${p('M0 172C80 150 160 156 240 166S340 154 400 160V200H0Z', '#84b863')}
    ${cottage(244, 54, '#5d6670')}${cottage(306, 44, '#68707a')}
    ${c(118, 140, 22, '#5d9a4a')}${c(104, 150, 16, '#558f43')}${r(114, 150, 7, 32, '#6b4a2e')}
    ${sheep(60, 182, 0)}${sheep(330, 178, -1.6)}${sheep(370, 186, -3)}
    ${r(0, 196, 400, 44, '#78ac58')}
    ${Array.from({ length: 26 }, (_, i) => p(`M${i * 16} 204h14v-8h-14Z`, i % 2 ? '#cdb07a' : '#d9bd86', 'stroke="#b39466" stroke-width="0.6"')).join('')}`;
}

function seaside(id: string): string {
  const hut = (x: number, col: string) => `${r(x, 150, 22, 30, '#fbfaf6')}${[0, 6, 12, 18].map((d) => r(x + d, 150, 3, 30, col)).join('')}${p(`M${x - 3} 152L${x + 11} 140L${x + 25} 152Z`, col)}${r(x + 7, 164, 8, 16, '#f6efe0')}`;
  return `<defs>${sky(`${id}s`, [[0, '#7fc2ea'], [1, '#e8f6fd']])}
    <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9fc8"/><stop offset="1" stop-color="#7fd0d8"/></linearGradient></defs>
    ${r(0, 0, 400, 240, `url(#${id}s)`)}${c(330, 42, 15, '#fff3b0')}
    <g class="v-drift">${cloud(60, 30, 0.9)}${cloud(240, 46, 0.7)}</g>
    <g class="v-fly">${bird(150, 50, 1, '#5a6470')}${bird(172, 42, 0.8, '#5a6470')}</g>
    ${r(0, 128, 400, 56, `url(#${id}w)`)}
    ${p('M300 140H400V146H300Z', '#8a6a4a')}${[306, 322, 338, 354, 370, 386].map((x) => r(x, 146, 2, 26, '#7a5a3a')).join('')}
    <g class="v-drive-slow" style="animation-duration:70s"><g transform="translate(0 132)">${p('M0 8H26L22 13H4Z', '#fbfaf6')}${p('M12 8V-8L22 6Z', '#e0574f')}</g></g>
    <g class="v-wave">${p('M0 176q10 -4 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0', '#e8fbff', 'opacity="0.9"')}</g>
    ${r(0, 180, 400, 60, '#efd9a4')}${r(0, 178, 400, 4, '#e2c98e')}
    ${hut(14, '#3f88c5')}${hut(44, '#e8576b')}${hut(74, '#f2b33d')}${hut(104, '#46a37a')}
    ${p('M150 120L210 112L270 120L330 112', 'none', 'stroke="#8a6a4a" stroke-width="0.8"')}
    ${['#e8576b', '#f2b33d', '#3f88c5', '#46a37a', '#e8576b', '#f2b33d', '#3f88c5', '#46a37a'].map((col, i) => p(`M${156 + i * 22} ${118 - (i % 3)}l5 9l5 -9Z`, col)).join('')}
    ${p('M300 214c4 -6 10 -6 14 0', 'none', 'stroke="#c9aa6c" stroke-width="1.2"')}${c(340, 206, 3.4, '#f4a3b8')}`;
}

function lakes(id: string): string {
  return `<defs>${sky(`${id}s`, [[0, '#8ec4e6'], [1, '#e6f3f8']])}
    <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b97ad"/><stop offset="1" stop-color="#9ccbd3"/></linearGradient></defs>
    ${r(0, 0, 400, 240, `url(#${id}s)`)}
    <g class="v-drift">${cloud(30, 40, 0.8)}${cloud(260, 24, 1)}</g>
    ${p('M0 150L60 80L100 112L160 56L220 120L260 92L320 140L360 100L400 130V160H0Z', '#7d93a6')}
    ${p('M148 70L160 56L172 70L166 68L160 74L154 68Z', '#f4f6f8')}${p('M90 102L100 112L92 108Z', '#f4f6f8')}
    ${p('M0 160L40 128L90 150L140 120L200 156L260 130L320 158L400 136V168H0Z', '#5f8a5a')}
    ${r(0, 160, 400, 36, `url(#${id}w)`)}
    <g opacity="0.3">${p('M0 160L60 190L100 176L160 196L220 172L260 184L320 164L360 178L400 166V160Z', '#7d93a6')}</g>
    <g class="v-shimmer">${p('M60 170h30M180 178h40M280 172h26', 'none', 'stroke="#e6f3f8" stroke-width="1.4" stroke-linecap="round" opacity="0.6"')}</g>
    <g class="v-drive-slow" style="animation-duration:80s"><g transform="translate(0 162)">${p('M0 12H30L26 18H4Z', '#fbfaf6')}${p('M14 12V-10L28 10Z', '#f2b33d')}${p('M13 12V-6L4 10Z', '#fbfaf6')}</g></g>
    ${[[20, 150], [44, 156], [356, 150], [380, 156]].map(([x, y]) => `${p(`M${x} ${y - 34}L${x - 10} ${y}H${x + 10}Z`, '#2f5d3c')}${r(x - 1.5, y, 3, 8, '#5c3a26')}`).join('')}
    ${r(0, 196, 400, 44, '#6f9a52')}${r(0, 194, 400, 3, '#5d8544')}
    ${[30, 90, 150, 250, 330].map((x) => p(`M${x} 210l3 -8l3 8`, 'none', 'stroke="#4f7a3a" stroke-width="1.2"')).join('')}`;
}

const drawers: Record<ViewId, (id: string) => string> = {
  studio,
  london,
  'new-york': newYork,
  shanghai,
  mumbai,
  cotswolds,
  seaside,
  lakes,
};

/** A view as an SVG string, to sit behind the character on its stage. */
export function viewSvg(view: ViewId): string {
  const id = `vw${(made += 1).toString(36)}`;
  return `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" class="view-art view-${view}" aria-hidden="true" focusable="false">${drawers[view](id)}</svg>`;
}
