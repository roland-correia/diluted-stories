// Draws a visitor's character as SVG, from the choices saved in their profile.
// - avatarSvg: a head-and-shoulders portrait in a circle, for small places (the
//   greeting on Home, "Playing as" on each card, the course unlock preview).
// - characterSvg: the full-length character, which src/scripts/stage.ts animates on
//   the Profile tab and in the character builder, and src/lib/scenes.ts puts in scenes.
//
// The style is a friendly, animated-film look of our own: a big head on a small,
// chunky body (about three and a half heads tall), large eyes with two catchlights,
// thick expressive brows, a button nose, rosy cheeks, full hair with a sheen, and
// soft light from the top left so everything looks rounded. Eye colour follows the
// hair and skin chosen. Both drawings share one head, drawn around (0, 0), so the
// two always match.
//
// The drawings are decoration: wherever they appear, the character's name is
// written as text too.

import { accessories, type AccessoryId } from '../lib/courses';
import { hasArt, type Pose } from '../lib/cast';
import { castAvatarSvg, castSvg } from './cast-art';
import {
  backgrounds,
  bonusBackgrounds,
  bottomColours,
  bottoms,
  facialHair,
  hairColours,
  hairStyles,
  outfits,
  skins,
  tops,
  type Character,
} from '../lib/game';

// ---------------------------------------------------------------- colour

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const hexOf = (c: number[]) => `#${c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')}`;

/** Darken (negative) or lighten (positive) a #rrggbb colour by a fraction. */
function shade(hex: string, amount: number): string {
  return hexOf(rgb(hex).map((c) => (amount < 0 ? c * (1 + amount) : c + (255 - c) * amount)));
}

/** Mix two colours: 0 is all `a`, 1 is all `b`. */
function mix(a: string, b: string, t: number): string {
  const [x, y] = [rgb(a), rgb(b)];
  return hexOf(x.map((c, i) => c + (y[i] - c) * t));
}

export function backgroundColour(character: Character): string {
  const bg = character.background;
  return typeof bg === 'number' ? (backgrounds[bg] ?? backgrounds[0]) : bonusBackgrounds[bg]?.colour ?? backgrounds[0];
}

// Every saved choice is checked, so an old or damaged save still draws a character.
function pick<T extends readonly string[]>(list: T, value: unknown): T[number] {
  return (list as readonly string[]).includes(value as string) ? (value as T[number]) : list[0];
}

// Eye colours that go with each hair colour (black, dark brown, brown, blonde, red, grey).
const EYES = ['#4a2c1c', '#5c3820', '#7a5a2e', '#3f86c4', '#4f8a3c', '#5d86a6'];

function palette(character: Character) {
  const skinIndex = Number.isInteger(character.skin) ? character.skin : 2;
  const skin = skins[skinIndex] ?? skins[2];
  const hairIndex = Number.isInteger(character.hairColour) ? character.hairColour : 0;
  const hair = hairColours[hairIndex] ?? hairColours[0];
  const top = tops[character.top] ?? tops[0];
  const dark = skinIndex >= 3;
  // Deeper skin tones nearly always come with brown eyes.
  const eye = dark ? EYES[hairIndex === 5 ? 1 : 0] : (EYES[hairIndex] ?? EYES[1]);
  // Shadows on skin are warm, as light passes through it.
  const skinShadow = mix(shade(skin, dark ? -0.24 : -0.16), '#b8442e', dark ? 0.06 : 0.14);
  return {
    skin,
    skinLight: shade(skin, dark ? 0.12 : 0.16),
    skinShadow,
    skinLine: mix(shade(skin, dark ? -0.45 : -0.36), '#7a2a1e', 0.2),
    blush: mix(skin, '#ff5a4e', dark ? 0.22 : 0.34),
    lip: mix(skin, dark ? '#6a2a26' : '#c2524a', dark ? 0.5 : 0.55),
    hair,
    hairLight: shade(hair, hairIndex === 0 ? 0.3 : 0.26),
    hairDark: shade(hair, -0.32),
    brow: shade(hair, hairIndex === 3 || hairIndex === 5 ? -0.3 : -0.08),
    eye,
    top,
    topLight: shade(top, 0.18),
    topDark: shade(top, -0.26),
    bottom: bottomColours[character.bottomColour] ?? bottomColours[0],
    shoe: '#2c2c34',
  };
}
type Palette = ReturnType<typeof palette>;

// Each drawing needs its own ids for gradients and clips, so several can share a page.
let drawn = 0;
const ids = () => {
  const n = (drawn += 1).toString(36);
  return (name: string) => `gc${n}-${name}`;
};
type Ids = ReturnType<typeof ids>;

// ---------------------------------------------------------------- the head, around (0, 0)
//
// Face from y -23 (forehead) to 23 (chin), x -20 to 20. Eyes on y 2.4, x ±8.4; brows on
// y -9; nose on y 8; mouth on y 15; ears on x ±20.4. Hair reaches up to y -31 (a bun to
// -41), and the neck runs down to y 38.

// Three face shapes: oval, rounder and a squarer jaw (see `face` in src/lib/game.ts).
const FACES = [
  'M-20 -4C-20 -17 -11 -23 0 -23C11 -23 20 -17 20 -4C20 9 15 19 7 22C4 23.2 -4 23.2 -7 22C-15 19 -20 9 -20 -4Z',
  'M-20.6 -4C-20.6 -17 -11.4 -23 0 -23C11.4 -23 20.6 -17 20.6 -4C20.6 10.4 13.6 21.4 4 23C1.6 23.4 -1.6 23.4 -4 23C-13.6 21.4 -20.6 10.4 -20.6 -4Z',
  'M-20 -4C-20 -17 -11 -23 0 -23C11 -23 20 -17 20 -4C20 6 18.4 13 14.6 17.6C11 21.6 5 23 0 23C-5 23 -11 21.6 -14.6 17.6C-18.4 13 -20 6 -20 -4Z',
];

const mirrorX = (d: string) =>
  d.replace(/([MLCQH])([^MLCQHVZ]*)/g, (_m, cmd: string, args: string) => {
    const nums = args.trim().split(/[\s,]+|(?=-)/).filter(Boolean).map(Number);
    if (cmd === 'H') return `H${nums.map((x) => +(-x).toFixed(2)).join(' ')}`;
    return `${cmd}${nums.map((n, i) => (i % 2 === 0 ? +(-n).toFixed(2) : n)).join(' ')}`;
  });

/** Hair: what sits behind the head (and shoulders), and what sits in front of the face. */
function hair(style: Character['hair'], c: Palette, id: Ids): { back: string; front: string } {
  const fill = `url(#${id('hair')})`;
  const sheen = (d: string, w = 2.2) => `<path d="${d}" fill="none" stroke="${c.hairLight}" stroke-width="${w}" stroke-linecap="round" opacity="0.5"/>`;
  const strand = (d: string) => `<path d="${d}" fill="none" stroke="${c.hairDark}" stroke-width="0.7" stroke-linecap="round" opacity="0.5"/>`;
  const both = (d: string) => `<path d="${d}" fill="${fill}"/><path d="${mirrorX(d)}" fill="${fill}"/>`;
  switch (style) {
    case 'long':
      return {
        back: `<path d="M-24 -6C-25.2 -23 -12.6 -32 0 -32C12.6 -32 25.2 -23 24 -6L26 30C26.4 38.6 21.6 43 15 43H-15C-21.6 43 -26.4 38.6 -26 30Z" fill="${fill}"/>
          ${strand('M-21 8C-22 20 -21 30 -19 40')}${strand('M21 8C22 20 21 30 19 40')}`,
        front: `<path d="M-21.8 0C-23 -17.4 -13.4 -29 0 -29C13.6 -29 23 -18 21.8 0C20.4 -6.6 18 -10.6 14.2 -13.2C8 -10.4 -0.4 -11.2 -6.8 -15.8C-9.4 -12 -14 -9.2 -17.8 -6.8C-19.4 -5 -20.8 -2.6 -21.8 0Z" fill="${fill}"/>
          ${both('M-21.8 -6C-24.6 8 -23.6 22 -19 31L-15.8 29.6C-19 20 -19 8 -17.4 -6Z')}
          ${sheen('M-12 -23.6C-6 -27 4 -27.4 11 -23.4')}${strand('M-6.8 -15.8C-2 -20 6 -21 12 -17')}
          ${sheen('M-20.4 -2C-21.6 8 -21 18 -18.4 26', 1.2)}${sheen('M20.4 -2C21.6 8 21 18 18.4 26', 1.2)}`,
      };
    case 'curly': {
      const cloud = [
        [-17, -18, 8.6], [-6, -25, 9.4], [7, -25, 9.4], [17.6, -17, 8.6], [0, -29, 8], [-23, -6, 7.6], [23.4, -6, 7.6],
        [-23, 7, 6.8], [23.4, 7, 6.8], [-20, 18, 5.8], [20.4, 18, 5.8],
      ];
      const row = [[-17, -8.6], [-13, -12.6], [-7.6, -14.6], [-2, -15.4], [3.6, -15.2], [9, -14], [13.6, -11.6], [17.4, -7.8]];
      return {
        back:
          cloud.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('') +
          cloud.map(([x, y, r]) => `<circle cx="${x - r * 0.32}" cy="${y - r * 0.36}" r="${r * 0.42}" fill="${c.hairLight}" opacity="0.3"/>`).join(''),
        front: `<path d="M-21 -3C-21.4 -18 -12 -26.6 0 -26.6C12 -26.6 21.4 -18 21 -3C19 -8.6 14 -12.4 7 -12.8C3 -11.4 -3 -11.4 -7 -12.8C-14 -12.4 -19 -8.6 -21 -3Z" fill="${fill}"/>
          ${row.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.7" fill="${fill}"/><circle cx="${x - 1}" cy="${y - 1.1}" r="1.4" fill="${c.hairLight}" opacity="0.4"/>`).join('')}`,
      };
    }
    case 'buzz':
      return {
        back: '',
        front: `<path d="M-20.6 -2.4C-21.4 -16.6 -12 -26.6 0 -26.6C12 -26.6 21.4 -16.6 20.6 -2.4C18.6 -9.6 14 -14.8 0 -15.6C-14 -14.8 -18.6 -9.6 -20.6 -2.4Z" fill="${fill}" opacity="0.95"/>
          <path d="M-20.6 -2.4C-21.4 -16.6 -12 -26.6 0 -26.6C12 -26.6 21.4 -16.6 20.6 -2.4" fill="none" stroke="${c.hairDark}" stroke-width="0.6" stroke-dasharray="0.5 1.2" opacity="0.5"/>
          ${sheen('M-10 -22C-4 -24.6 4 -24.6 10 -22', 1.6)}`,
      };
    case 'bun':
      return {
        back: `<circle cx="0" cy="-33" r="8.4" fill="${fill}"/><path d="M-5 -37.6C-1.4 -40 4 -39 6 -35" fill="none" stroke="${c.hairLight}" stroke-width="1.6" opacity="0.5" stroke-linecap="round"/>
          <path d="M-6.6 -26.6C-3 -24.8 3 -24.8 6.6 -26.6" fill="none" stroke="${c.hairDark}" stroke-width="2" opacity="0.6" stroke-linecap="round"/>`,
        front: `<path d="M-21.4 -1C-22 -17.6 -12 -28 0 -28C12 -28 22 -17.6 21.4 -1C19.8 -8.6 16.4 -13 10.8 -14.8C5.4 -16.4 1.8 -16 0 -13.6C-1.8 -16 -5.4 -16.4 -10.8 -14.8C-16.4 -13 -19.8 -8.6 -21.4 -1Z" fill="${fill}"/>
          ${sheen('M-14 -21.4C-9 -25.6 -3 -26 -0.8 -23.6')}${sheen('M14 -21.4C9 -25.6 3 -26 0.8 -23.6')}${strand('M0 -13.6V-27.4')}
          <path d="M-20.6 2C-21.6 6 -20.8 9 -19.2 11" fill="none" stroke="${c.hair}" stroke-width="1" stroke-linecap="round"/>`,
      };
    case 'waves':
      return {
        back: `<path d="M-23.6 -4C-24.8 -21.6 -12.6 -31 0 -31C12.6 -31 24.8 -21.6 23.6 -4C25 6 22 12 25 19C22.4 25 16.6 24 15 20.6H-15C-16.6 24 -22.4 25 -25 19C-22 12 -25 6 -23.6 -4Z" fill="${fill}"/>
          ${strand('M-22 4C-20 9 -23 13 -21 18')}${strand('M22 4C20 9 23 13 21 18')}`,
        front: `<path d="M-21.6 -1.6C-22.2 -18.6 -11.6 -29.4 0.8 -29.4C13.8 -29.4 22.6 -18.4 21.6 -1.6C18.8 -7.4 16.8 -11.4 13.8 -14.6C10.6 -10.8 3.8 -8.8 -3.4 -10.8C-9.4 -12.4 -13.4 -11.4 -16.4 -8.2C-18.6 -6.4 -20.4 -4.2 -21.6 -1.6Z" fill="${fill}"/>
          ${sheen('M-11 -24C-4 -27.4 6 -27.2 12.6 -22.4')}${strand('M-3.4 -10.8C2 -13.6 9 -13.8 13.8 -14.6')}`,
      };
    case 'braids': {
      const braid = (side: number) =>
        [10, 17, 24, 31, 38]
          .map((y, i) => {
            const x = side * (19.6 + (i % 2 ? 0.8 : 0) + i * 0.3);
            return `<ellipse cx="${x}" cy="${y}" rx="4.4" ry="4.4" fill="${fill}"/><path d="M${x - 3} ${y - 1.4}Q${x} ${y + 1.6} ${x + 3} ${y - 1.4}" fill="none" stroke="${c.hairDark}" stroke-width="0.7" opacity="0.6"/>`;
          })
          .join('') + `<circle cx="${side * 21.4}" cy="43.4" r="2.2" fill="#e2456b"/><path d="M${side * 21.4} 45.4L${side * 20.4} 49M${side * 21.4} 45.4L${side * 22.6} 49" stroke="${c.hair}" stroke-width="1.4" stroke-linecap="round"/>`;
      return {
        back: '',
        front: `<path d="M-21.4 -1C-22 -17.6 -12 -28 0 -28C12 -28 22 -17.6 21.4 -1C19.8 -8.6 16.4 -13 10.8 -14.8C5.4 -16.4 1.8 -16 0 -13.6C-1.8 -16 -5.4 -16.4 -10.8 -14.8C-16.4 -13 -19.8 -8.6 -21.4 -1Z" fill="${fill}"/>
          <path d="M-21.4 -1C-22.4 3 -21.6 6 -20 8.4L-17.6 7.4C-18.6 5 -18.8 2 -18.2 -1.4Z" fill="${fill}"/><path d="M21.4 -1C22.4 3 21.6 6 20 8.4L17.6 7.4C18.6 5 18.8 2 18.2 -1.4Z" fill="${fill}"/>
          ${braid(-1)}${braid(1)}
          ${sheen('M-14 -21.4C-9 -25.6 -3 -26 -0.8 -23.6')}${sheen('M14 -21.4C9 -25.6 3 -26 0.8 -23.6')}${strand('M0 -13.6V-27.4')}`,
      };
    }
    case 'spiky':
      return {
        back: '',
        front: `<path d="M-21.4 -2C-23.4 -14 -18 -24 -10 -28L-12 -34.6L-4 -30.4L-1 -37.6L4 -31L10.4 -35.6L11.6 -28.4C18.4 -25 23.6 -16 21.4 -2C20 -7.4 18 -10.4 15.6 -12.2L16.6 -6.6L11 -11.4L9.6 -6.8L5.6 -11.6L2.4 -7.4L-1 -12L-4.6 -7.6L-7 -12.4L-11.2 -8L-12.4 -12.8C-16.6 -10.4 -19.4 -7 -21.4 -2Z" fill="${fill}"/>
          ${sheen('M-12 -24C-6 -27.4 4 -27.8 12 -23.6')}${strand('M-4 -30.4L-2 -22M4 -31L3 -22M10.4 -35.6L7 -24')}`,
      };
    case 'short':
    default:
      return {
        back: '',
        front: `<path d="M-21.2 -1C-23 -17 -13.6 -30 1 -30C15.6 -30 23.4 -18.6 21.2 -1C19.8 -7.4 17.4 -11.6 13.6 -13.8C12.4 -11 9.8 -9.6 6.8 -9.8C7.8 -11.6 8 -13.2 7.4 -14.4C4.4 -11.8 -0.4 -10.8 -5 -11.6C-3.8 -12.6 -3.4 -14 -3.6 -15C-7.4 -12.6 -12 -11.8 -15.8 -12.2C-18.4 -9.6 -20.2 -6 -21.2 -1Z" fill="${fill}"/>
          <path d="M-7 -28.4L-5.4 -33.2L-2 -29.6L1.4 -34.4L3.8 -29.4L8 -32.8L9.2 -27.6Z" fill="${fill}"/>
          ${sheen('M-12 -23C-6 -27.6 6 -27.8 13 -22.6')}${strand('M-5 -11.6C-1 -16 6 -18.6 13.6 -13.8')}${strand('M-15.8 -12.2C-11 -17.4 -4 -20 3 -19')}`,
      };
  }
}

/** Something worn on the head or face, in head coordinates. */
function headItem(item: AccessoryId, c: Palette): string {
  switch (item) {
    case 'beanie':
      return `<path d="M-22.6 -8C-23 -23.4 -12.4 -33 0 -33C12.4 -33 23 -23.4 22.6 -8Z" fill="#d04a3c"/>
        <path d="M-14 -27C-8 -30.4 8 -30.4 14 -27M-19 -20C-12 -24 12 -24 19 -20M-21.6 -13.6C-14 -17 14 -17 21.6 -13.6" fill="none" stroke="#a83a2f" stroke-width="0.9" opacity="0.7"/>
        <rect x="-23.8" y="-11.4" width="47.6" height="7.6" rx="3.6" fill="#a83a2f"/>
        <path d="M-16 -9.6H16" stroke="#c4473a" stroke-width="0.8" stroke-dasharray="1.4 1.4"/>
        <circle cx="0" cy="-35.6" r="5.2" fill="#f3e7d4"/><circle cx="-1.6" cy="-37.2" r="1.8" fill="#fff" opacity="0.7"/>`;
    case 'cap':
      return `<path d="M-22.2 -9C-22.2 -24.6 -12 -31.6 0 -31.6C12 -31.6 22.2 -24.6 22.2 -9Z" fill="#2f6aa0"/>
        <path d="M-1.6 -31.2C-1 -24 -1 -16 -0.6 -9.4" fill="none" stroke="#25547a" stroke-width="0.8"/>
        <circle cx="0" cy="-31.4" r="1.6" fill="#25547a"/><circle cx="-9" cy="-20" r="3" fill="#fff" opacity="0.9"/>
        <path d="M-2 -10H31C34.6 -10 34.6 -4.6 31 -4.6H-2Z" fill="#25547a"/>
        <path d="M-16 -22C-11 -27 -3 -28.4 4 -26.6" fill="none" stroke="#fff" stroke-width="1.4" opacity="0.25" stroke-linecap="round"/>`;
    case 'headband':
      return `<path d="M-21 -9C-16 -21 -8 -24.4 0 -24.4C8 -24.4 16 -21 21 -9" fill="none" stroke="#e2456b" stroke-width="4.4" stroke-linecap="round"/>
        <path d="M-16 -16.4C-11 -21.6 -5 -22.8 0 -22.8" fill="none" stroke="#fff" stroke-width="1" opacity="0.45" stroke-linecap="round"/>
        <path d="M12 -19.4L18 -25.6L19.4 -18.4ZM12 -19.4L5.6 -24.8L5 -17.6Z" fill="#e2456b"/><circle cx="12" cy="-19.4" r="1.8" fill="#c23257"/>`;
    case 'headphones':
      return `<path d="M-22.6 2C-23.6 -22 -12.4 -33.6 0 -33.6C12.4 -33.6 23.6 -22 22.6 2" fill="none" stroke="#2b2b33" stroke-width="3.6" stroke-linecap="round"/>
        <rect x="-27.4" y="-5" width="8.4" height="14" rx="4" fill="#6a46a8"/><rect x="19" y="-5" width="8.4" height="14" rx="4" fill="#6a46a8"/>
        <rect x="-26.2" y="-3" width="2" height="10" rx="1" fill="#fff" opacity="0.25"/>`;
    case 'headset':
      return `<path d="M-22.6 2C-23.6 -22 -12.4 -33.6 0 -33.6C12.4 -33.6 23.6 -22 22.6 2" fill="none" stroke="#2b2b33" stroke-width="3" stroke-linecap="round"/>
        <rect x="-27" y="-4.4" width="7.6" height="12.6" rx="3.6" fill="#2f6aa0"/><rect x="19.4" y="-4.4" width="7.6" height="12.6" rx="3.6" fill="#2f6aa0"/>
        <path d="M-22.6 8C-22.6 15.6 -16 19 -8.6 19" fill="none" stroke="#2b2b33" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="-7.4" cy="19" r="2.4" fill="#2b2b33"/>`;
    case 'flower':
      return [0, 72, 144, 216, 288]
        .map((a) => `<circle cx="${(15 + 4 * Math.cos((a * Math.PI) / 180)).toFixed(2)}" cy="${(-21 + 4 * Math.sin((a * Math.PI) / 180)).toFixed(2)}" r="3.4" fill="#f7a6bb"/>`)
        .join('') + '<circle cx="15" cy="-21" r="2.4" fill="#f6d36b"/><circle cx="14.2" cy="-21.8" r="0.8" fill="#fff" opacity="0.7"/>';
    case 'stars':
      return '<path class="c-sparkle" d="M22 -31l1.8 3.8 4.2.6-3 3 .7 4.2-3.7-2-3.7 2 .7-4.2-3-3 4.2-.6z" fill="#f6d36b"/><path class="c-sparkle" d="M-25 -19l1 2 2.2.3-1.6 1.6.4 2.2-2-1-2 1 .4-2.2-1.6-1.6 2.2-.3z" fill="#f6d36b" opacity="0.85"/>';
    case 'earrings':
      return '<circle cx="-20.8" cy="10.8" r="2.4" fill="none" stroke="#e8c45e" stroke-width="1.2"/><circle cx="20.8" cy="10.8" r="2.4" fill="none" stroke="#e8c45e" stroke-width="1.2"/>';
    case 'freckles':
      return [[-14, 8], [-11.4, 9.6], [-12.8, 11.4], [-9.2, 7.6], [14, 8], [11.4, 9.6], [12.8, 11.4], [9.2, 7.6], [-1.6, 5.4], [1.6, 5.4], [0, 4.4]]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.6" fill="${c.skinLine}" opacity="0.55"/>`)
        .join('');
    case 'glasses':
      return `<g fill="none" stroke="#1d2a24" stroke-width="1.3"><circle cx="-8.4" cy="2.6" r="7"/><circle cx="8.4" cy="2.6" r="7"/>
        <path d="M-1.4 1.6Q0 0.6 1.4 1.6M-15.4 1.6L-20.4 0.6M15.4 1.6L20.4 0.6"/></g>
        <path d="M-12.4 -1.4L-9.6 -2.8M4.4 -1.4L7.2 -2.8" stroke="#fff" stroke-width="1" opacity="0.7" stroke-linecap="round"/>`;
    case 'shades':
      return `<rect x="-16" y="-2.8" width="13.6" height="10" rx="4.4" fill="#1f1f24"/><rect x="2.4" y="-2.8" width="13.6" height="10" rx="4.4" fill="#1f1f24"/>
        <path d="M-2.4 0.4Q0 -0.8 2.4 0.4M-16 0L-20.6 -1.2M16 0L20.6 -1.2" fill="none" stroke="#1f1f24" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M-13.4 -0.6L-8.6 -1.2M5 -0.6L9.8 -1.2" stroke="#fff" stroke-width="1.3" opacity="0.4" stroke-linecap="round"/>`;
    default:
      return '';
  }
}

const wornItems = (character: Character) =>
  (Array.isArray(character.wearing) ? character.wearing : []).filter((item) => item in accessories);

// Items that replace the front of the hair, so a hat is not drawn over a fringe.
const HATS = new Set<AccessoryId>(['beanie', 'cap']);
// Items worn on the clothes, drawn on the chest instead of the head.
const CHEST = new Set<AccessoryId>(['heart', 'badge', 'scarf', 'bowtie']);

/**
 * The head around (0, 0). `back` (hair behind the head) is drawn before the body,
 * `neck` under the clothes, and `face` (with everything on it) last.
 */
function head(character: Character, c: Palette, id: Ids): { defs: string; back: string; face: string; neck: string } {
  const style = pick(hairStyles, character.hair);
  const { back, front } = hair(style, c, id);
  const wearing = wornItems(character);
  const hat = wearing.some((item) => HATS.has(item));
  const facial = pick(facialHair, character.facial);

  const defs = `
    <radialGradient id="${id('skin')}" cx="0.38" cy="0.32" r="0.8">
      <stop offset="0" stop-color="${c.skinLight}"/><stop offset="0.6" stop-color="${c.skin}"/><stop offset="1" stop-color="${c.skinShadow}"/>
    </radialGradient>
    <linearGradient id="${id('neck')}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c.skinShadow}"/><stop offset="0.5" stop-color="${c.skin}"/>
    </linearGradient>
    <linearGradient id="${id('hair')}" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="${c.hairLight}"/><stop offset="0.42" stop-color="${c.hair}"/><stop offset="1" stop-color="${c.hairDark}"/>
    </linearGradient>
    <radialGradient id="${id('blush')}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${c.blush}" stop-opacity="0.55"/><stop offset="1" stop-color="${c.blush}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${id('iris')}" cx="0.5" cy="0.62" r="0.55">
      <stop offset="0" stop-color="${shade(c.eye, 0.45)}"/><stop offset="0.55" stop-color="${c.eye}"/><stop offset="1" stop-color="${shade(c.eye, -0.4)}"/>
    </radialGradient>`;

  const eyeWhite = (x: number) =>
    `M${x - 6} 3C${x - 6} -1.8 ${x - 3.2} -3.6 ${x} -3.6C${x + 3.4} -3.6 ${x + 6} -1.6 ${x + 6} 2.8C${x + 6} 6.4 ${x + 3.2} 8.4 ${x} 8.4C${x - 3.2} 8.4 ${x - 6} 6.6 ${x - 6} 3Z`;
  const eye = (side: 'l' | 'r') => {
    const x = side === 'l' ? -8.4 : 8.4;
    const out = side === 'l' ? -1 : 1;
    const clip = id(`eye-${side}`);
    const flick = character.lashes
      ? `<path d="M${x + out * 6.2} 1.2l${out * 1.7} -1.5M${x + out * 5.2} -1.2l${out * 1.4} -1.9M${x + out * 3.4} -2.8l${out * 0.8} -1.9" stroke="#22140f" stroke-width="0.8" stroke-linecap="round"/>`
      : `<path d="M${x + out * 6.2} 1.4l${out * 1.1} -1" stroke="#22140f" stroke-width="0.9" stroke-linecap="round"/>`;
    return `<clipPath id="${clip}"><path d="${eyeWhite(x)}"/></clipPath>
      <path d="${eyeWhite(x)}" fill="#fffdfa"/>
      <g clip-path="url(#${clip})">
        <g class="c-gaze">
          <circle cx="${x}" cy="2.4" r="4.7" fill="url(#${id('iris')})" stroke="${shade(c.eye, -0.55)}" stroke-width="0.6"/>
          <circle cx="${x}" cy="2.6" r="2.2" fill="#120c0a"/>
          <circle cx="${x + 1.7}" cy="0.6" r="1.45" fill="#fff"/>
          <circle cx="${x - 1.7}" cy="4.4" r="0.65" fill="#fff" opacity="0.85"/>
        </g>
        <path d="M${x - 6.4} -3.8H${x + 6.4}V0.8C${x + 3} -1.4 ${x - 3} -1.4 ${x - 6.4} 0.8Z" fill="#2a1410" opacity="0.2"/>
      </g>
      <path d="M${x - 6.4} 2.4C${x - 5.8} -2.8 ${x - 3.2} -4.2 ${x} -4.2C${x + 3.4} -4.2 ${x + 6.2} -2.6 ${x + 6.6} 1.8" fill="none" stroke="#22140f" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M${x - 4.4} 7.4Q${x} 8.8 ${x + 4.4} 7.4" fill="none" stroke="${c.skinLine}" stroke-width="0.5" opacity="0.4" stroke-linecap="round"/>
      ${flick}`;
  };
  // Happy, squinting eyes: shown instead of the eyes for a cheer or a dance.
  const joy = (x: number) => `<path d="M${x - 5} 4.2Q${x} -2.4 ${x + 5} 4.2" fill="none" stroke="#22140f" stroke-width="1.7" stroke-linecap="round"/>`;

  const browLeft = 'M-15.2 -8C-13.2 -12.4 -6.6 -13.2 -2.6 -10.4C-3 -9.4 -3.6 -9.2 -4.4 -9.4C-8 -10.6 -12.4 -9.8 -14.6 -6.8C-15.2 -7 -15.4 -7.4 -15.2 -8Z';

  const beard =
    facial === 'beard'
      ? `<path d="M-19.6 4C-19.4 16 -12 25.6 0 26.6C12 25.6 19.4 16 19.6 4C17.4 11 13 14.4 8.6 14.6C5 13 2.2 12.8 0 13.6C-2.2 12.8 -5 13 -8.6 14.6C-13 14.4 -17.4 11 -19.6 4Z" fill="url(#${id('hair')})"/>
         <path d="M-12 20C-7 23.6 7 23.6 12 20" fill="none" stroke="${c.hairLight}" stroke-width="0.9" opacity="0.35"/>`
      : facial === 'stubble'
        ? `<path d="M-19 8C-18 18 -10 23.6 0 23.6C10 23.6 18 18 19 8C16.6 14 10.6 16.4 0 16.6C-10.6 16.4 -16.6 14 -19 8Z" fill="${c.hair}" opacity="0.22"/>`
        : '';
  const moustache =
    facial === 'moustache' || facial === 'beard'
      ? `<path d="M-6.6 12.4C-3.8 9.8 -1.2 10.2 0 11.4C1.2 10.2 3.8 9.8 6.6 12.4C3.8 13.2 1.4 13 0 12.2C-1.4 13 -3.8 13.2 -6.6 12.4Z" fill="${c.hair}"/>`
      : '';
  const onFace = wearing.filter((item) => !CHEST.has(item)).map((item) => headItem(item, c)).join('');
  const face = FACES[character.face ?? 0] ?? FACES[0];

  const faceSvg = `
    <ellipse cx="-20.4" cy="3.4" rx="3.4" ry="5" fill="${c.skinShadow}"/><path d="M-21.2 1Q-19.2 3.4 -21 6.4" fill="none" stroke="${c.skinLine}" stroke-width="0.6" opacity="0.6"/>
    <ellipse cx="20.4" cy="3.4" rx="3.4" ry="5" fill="${c.skinShadow}"/><path d="M21.2 1Q19.2 3.4 21 6.4" fill="none" stroke="${c.skinLine}" stroke-width="0.6" opacity="0.6"/>
    <path d="${face}" fill="url(#${id('skin')})"/>
    <path d="M-18 8C-15 17 -8 21.6 0 22.4C8 21.6 15 17 18 8C17 18 9 23 0 23.2C-9 23 -17 18 -18 8Z" fill="${c.skinShadow}" opacity="0.45"/>
    ${hat || style === 'buzz' ? '' : `<path d="M-19 -6C-17 -15 -9 -20 0 -20C9 -20 17 -15 19 -6C14 -11 7 -13 0 -13C-7 -13 -14 -11 -19 -6Z" fill="${c.skinShadow}" opacity="0.3"/>`}
    <ellipse cx="-12.4" cy="10" rx="4.8" ry="3.2" fill="url(#${id('blush')})"/>
    <ellipse cx="12.4" cy="10" rx="4.8" ry="3.2" fill="url(#${id('blush')})"/>
    ${beard}
    <g class="c-brows"><path d="${browLeft}" fill="${c.brow}"/><path d="${mirrorX(browLeft)}" fill="${c.brow}"/></g>
    <g class="c-eyes">${eye('l')}${eye('r')}</g>
    <g class="c-joy">${joy(-8.4)}${joy(8.4)}</g>
    <path d="M2 6C3 8 3.2 9.4 2.2 10.4" fill="none" stroke="${c.skinShadow}" stroke-width="0.8" opacity="0.6" stroke-linecap="round"/>
    <path d="M-2.2 10.4C-1 11.6 1 11.6 2.2 10.4" fill="none" stroke="${c.skinLine}" stroke-width="0.9" opacity="0.7" stroke-linecap="round"/>
    <ellipse cx="0.4" cy="7.6" rx="1.1" ry="0.8" fill="#fff" opacity="0.45"/>
    <g class="c-mouth">
      <path d="M-5.6 14.2C-2.8 17.6 2.8 17.6 5.6 14.2" fill="none" stroke="${shade(c.lip, -0.35)}" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M-2.8 17.6Q0 18.8 2.8 17.6" fill="none" stroke="${c.lip}" stroke-width="1" opacity="0.55" stroke-linecap="round"/>
    </g>
    <g class="c-grin">
      <path d="M-6.6 13.6C-3.4 21.4 3.4 21.4 6.6 13.6C2.4 14.8 -2.4 14.8 -6.6 13.6Z" fill="#4a1e1a"/>
      <path d="M-5.2 14.2C-1.8 15 1.8 15 5.2 14.2L4.8 15.8C1.6 16.4 -1.6 16.4 -4.8 15.8Z" fill="#fff"/>
      <ellipse cx="0" cy="18.4" rx="2.8" ry="1.5" fill="#d46a64"/>
      <path d="M-6.6 13.6C-3.4 21.4 3.4 21.4 6.6 13.6" fill="none" stroke="${shade(c.lip, -0.2)}" stroke-width="0.9" stroke-linecap="round"/>
    </g>
    ${moustache}
    ${hat ? '' : `<g class="c-hair">${front}</g>`}
    ${onFace}`;

  const neck = `<path d="M-6.4 16V27C-6.4 30.4 -10.4 33 -15.4 34.2V38.6H15.4V34.2C10.4 33 6.4 30.4 6.4 27V16Z" fill="url(#${id('neck')})"/>
    <path d="M-6.4 24.6Q0 28 6.4 24.6" fill="none" stroke="${c.skinShadow}" stroke-width="0.8" opacity="0.3"/>`;

  return { defs, back, face: faceSvg, neck };
}

/** Items worn on the clothes, around the neckline at (x, y), scaled by `s`. */
function chestItems(character: Character, x: number, y: number, s: number): string {
  return wornItems(character)
    .filter((item) => CHEST.has(item))
    .map((item) => {
      const at = (body: string) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
      switch (item) {
        case 'heart':
          return at('<path d="M-11 22.6c-3.2-3.2-1-7.4 2.2-7.4 2 0 3.2 2 3.2 2s1.2-2 3.2-2c3.2 0 5.4 4.2 2.2 7.4l-5.4 4.2z" fill="#e8476e"/><path d="M-10.4 17.6c.8-.8 1.8-.8 2.4 0" stroke="#fff" stroke-width="0.8" opacity="0.6" fill="none"/>');
        case 'badge':
          return at('<circle cx="11" cy="19" r="5.8" fill="#9fe0d0" stroke="#1f4e5f" stroke-width="1.2"/><path d="M8.4 19.2l2 2 3.8-3.8" fill="none" stroke="#1f4e5f" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>');
        case 'scarf':
          return at('<path d="M-13 -1.6C-7 3.6 7 3.6 13 -1.6L14.4 4.6C7 9.6 -7 9.6 -14.4 4.6Z" fill="#e8a83c"/><path d="M6 6L9.4 21L3.4 21.8L2.4 7.2Z" fill="#cf9030"/><path d="M-11 2C-5.6 5.4 5.6 5.4 11 2" stroke="#f6c86e" stroke-width="0.8" fill="none" opacity="0.7"/>');
        case 'bowtie':
          return at('<path d="M0 3L-8 -1.4V7.4ZM0 3L8 -1.4V7.4Z" fill="#a8335a"/><circle cx="0" cy="3" r="2" fill="#7a2341"/>');
        default:
          return '';
      }
    })
    .join('');
}

/** The top of the clothes at the neck, centred on (0, 0). */
function neckline(outfit: Character['outfit'], c: Palette): string {
  switch (outfit) {
    case 'hoodie':
      return `<path d="M-11 -2C-7 5 7 5 11 -2C9.4 4.8 5 7.6 0 7.6C-5 7.6 -9.4 4.8 -11 -2Z" fill="${c.topDark}"/>
        <path d="M-3 6.4V16.6M3 6.4V16.6" stroke="#f4f4f4" stroke-width="1.2" stroke-linecap="round"/><circle cx="-3" cy="17.2" r="1.1" fill="#f4f4f4"/><circle cx="3" cy="17.2" r="1.1" fill="#f4f4f4"/>`;
    case 'shirt':
      return `<path d="M-9.4 -1L0 6.8L-4.6 9.6L-11 0.4Z" fill="#f6f5f1"/><path d="M9.4 -1L0 6.8L4.6 9.6L11 0.4Z" fill="#e9e7e0"/>
        <path d="M0 6.8V62" stroke="${c.topDark}" stroke-width="0.8"/><circle cx="0" cy="15" r="0.9" fill="${c.topDark}"/><circle cx="0" cy="26" r="0.9" fill="${c.topDark}"/><circle cx="0" cy="37" r="0.9" fill="${c.topDark}"/>`;
    default:
      return `<path d="M-10 -1.4C-6.4 4 6.4 4 10 -1.4" fill="none" stroke="${c.topDark}" stroke-width="1.4" stroke-linecap="round"/>`;
  }
}

// ---------------------------------------------------------------- the avatar

/** Head and shoulders in a circle. `size` is in CSS pixels; the drawing scales to fit. */
export function avatarSvg(character: Character, size = 96): string {
  const id = ids();
  if (hasArt(character.cast)) return castAvatarSvg(character.cast, backgroundColour(character), size, id('clip'));
  const c = palette(character);
  const h = head(character, c, id);
  const outfit = pick(outfits, character.outfit);
  const bg = backgroundColour(character);
  const place = (body: string) => `<g transform="translate(60 55) scale(1.1)">${body}</g>`;
  const hood = outfit === 'hoodie' ? `<path d="M28 100C28 82 42 76 60 76C78 76 92 82 92 100Z" fill="${c.topDark}"/>` : '';
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true" focusable="false" class="avatar-svg">
  <defs>
    <clipPath id="${id('clip')}"><circle cx="60" cy="60" r="60"/></clipPath>
    <radialGradient id="${id('bg')}" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="${shade(bg, 0.4)}"/><stop offset="1" stop-color="${shade(bg, -0.06)}"/></radialGradient>
    <linearGradient id="${id('top')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.topLight}"/><stop offset="0.6" stop-color="${c.top}"/><stop offset="1" stop-color="${c.topDark}"/></linearGradient>
    ${h.defs}
  </defs>
  <g clip-path="url(#${id('clip')})">
    <rect width="120" height="120" fill="url(#${id('bg')})"/>
    <circle cx="96" cy="22" r="14" fill="#fff" opacity="0.18"/><circle cx="20" cy="94" r="9" fill="#fff" opacity="0.14"/>
    <ellipse cx="62" cy="118" rx="50" ry="14" fill="#000" opacity="0.1"/>
    ${place(h.back)}
    ${hood}
    ${place(h.neck)}
    <path d="M8 124C8 104 24 94 49 89.6C52.6 95.6 67.4 95.6 71 89.6C96 94 112 104 112 124Z" fill="url(#${id('top')})"/>
    <path d="M24 112C26 106 30 102 35 99M96 112C94 106 90 102 85 99" fill="none" stroke="${c.topDark}" stroke-width="1.1" opacity="0.45" stroke-linecap="round"/>
    <g transform="translate(60 90) scale(1.1)">${neckline(outfit, c)}</g>
    ${chestItems(character, 60, 90, 1.1)}
    <g class="a-head">${place(h.face)}</g>
  </g>
</svg>`;
}

// ---------------------------------------------------------------- the full-length character

/** Mirrors path data drawn on the left of the 120-wide drawing onto the right (absolute commands only). */
function mirror(svg: string): string {
  return svg.replace(/(\sd=")([^"]*)(")/g, (_, a, d: string, z) => {
    const out = d.replace(/([MLCQSTH])([^MLCQSTHVZ]*)/gi, (_m, cmd: string, args: string) => {
      const nums = args.trim().split(/[\s,]+|(?=-)/).filter(Boolean).map(Number);
      if (cmd === 'H') return `H${nums.map((x) => +(120 - x).toFixed(2)).join(' ')}`;
      const pairs = nums.map((n, i) => (i % 2 === 0 ? +(120 - n).toFixed(2) : n));
      return `${cmd}${pairs.join(' ')}`;
    });
    return `${a}${out}${z}`;
  });
}

/**
 * The full-length character, 120 x 222, standing on the ground at y = 214.
 * Groups have classes for src/scripts/stage.ts and the CSS to animate:
 * c-body (everything that jumps and sways), c-head (the head, turning at the neck,
 * at 60, 82), c-hair (bounces), c-eyes (blinks), c-gaze (looks around), c-joy (happy,
 * squinting eyes), c-brows, c-mouth and c-grin, c-arm-l and c-arm-r (at the shoulders,
 * 42, 94 and 78, 94), c-leg-l and c-leg-r (at the hips, 52, 150 and 68, 150), c-heart
 * (a heart that pops up) and c-shadow. `head` draws the head larger, for children.
 */
export function characterSvg(character: Character, options: { head?: number; poses?: readonly Pose[] } = {}): string {
  // A member of the painted cast, if one is chosen and their art is here.
  if (hasArt(character.cast)) return castSvg(character.cast, options.poses);
  const id = ids();
  const c = palette(character);
  const h = head(character, c, id);
  const outfit = pick(outfits, character.outfit);
  const bottom = pick(bottoms, character.bottom);
  const longSleeves = outfit === 'hoodie' || outfit === 'shirt';
  const dress = outfit === 'dress';
  // A big, friendly head, and bigger still for children (`head` multiplies it).
  const headScale = 1.18 * (options.head ?? 1);
  const placeHead = (body: string) => `<g transform="translate(60 ${56 + (1 - headScale) * 20}) scale(${headScale})">${body}</g>`;
  const legFill = `url(#${id('legs')})`;
  const topFill = `url(#${id('top')})`;

  // Legs from the hips (y 150) to chunky trainers on the ground. Drawn on the left and
  // mirrored for the right, so the two always match.
  const leg = (side: 'l' | 'r') => {
    const skinLeg = `<path d="M46.6 152H58.6C58.8 164 58.4 176 57.8 186C58.4 194 58.2 198 57.8 203H48.2C47.8 198 47.6 194 48 188C47 176 46.4 164 46.6 152Z" fill="${c.skin}"/>
      <path d="M56.2 160C56.6 174 56 188 55.8 200" fill="none" stroke="${c.skinShadow}" stroke-width="1.4" opacity="0.45"/>`;
    let fill: string;
    if (dress || bottom === 'skirt') fill = skinLeg;
    else if (bottom === 'shorts') {
      fill = `${skinLeg}<path d="M45.2 148H60L60.4 174H44.4Z" fill="${legFill}"/><path d="M44.6 172.4H60.3" stroke="${shade(c.bottom, -0.25)}" stroke-width="1.4"/>`;
    } else {
      fill = `<path d="M45.6 150H59.6C59.8 162 59.2 178 58.6 190C58.4 196 58.4 200 58.4 203H47.4C47.2 200 47 196 46.8 190C46.2 178 45.4 162 45.6 150Z" fill="${legFill}"/>
        <path d="M52.6 156C52.6 176 52.8 192 52.8 202" fill="none" stroke="${shade(c.bottom, -0.24)}" stroke-width="0.7" opacity="0.6"/>`;
    }
    const shoe = `<path d="M44.2 205.6C44.2 201.6 46.4 199.6 49.8 199.6H55.6C58.2 199.6 59.6 201.6 59.6 204.4V211.4H44.2Z" fill="${c.shoe}"/>
      <path d="M43.6 210.6H60.2V213.6H43.6Z" fill="#f3f1eb"/>
      <path d="M51 200.6L54.6 203.2M53.4 200.4L56.6 202.6" stroke="#f3f1eb" stroke-width="0.8" opacity="0.7" stroke-linecap="round"/>
      <path d="M46.4 203.4Q47.6 201.6 50 201.4" fill="none" stroke="#fff" stroke-width="0.9" opacity="0.3" stroke-linecap="round"/>`;
    return `<g class="c-leg-${side}">${side === 'l' ? fill + shoe : mirror(fill + shoe)}</g>`;
  };

  const skirt =
    !dress && bottom === 'skirt'
      ? `<path d="M42.4 146H77.6L85 184C76.6 187.6 68 189 60 189C52 189 43.4 187.6 35 184Z" fill="${legFill}"/><path d="M52 150L48 186M68 150L72 186M60 150V189" stroke="${shade(c.bottom, -0.24)}" stroke-width="0.8" opacity="0.5"/>`
      : '';
  const dressSkirt = dress
    ? `<path d="M41 130H79L88 190C79 194.4 69.6 196 60 196C50.4 196 41 194.4 32 190Z" fill="${topFill}"/>
       <path d="M50 134L44 192M70 134L76 192M60 134V196" stroke="${c.topDark}" stroke-width="0.8" opacity="0.4"/>
       <path d="M41 131H79" stroke="${c.topDark}" stroke-width="1.8"/>`
    : '';

  // Arms from the shoulders (42, 94) and (78, 94) to round hands at the hips.
  const arm = (side: 'l' | 'r') => {
    const skinArm = `<path d="M38.4 98C36 110 35.2 120 35.4 128C35.6 136 36 142 36.4 146.4H43.2C43.2 140 43.8 132 44.2 124C44.8 114 45.6 104 45.8 98Z" fill="${c.skin}"/>
      <path d="M42.6 128C42.4 136 42.2 141 42.4 145" fill="none" stroke="${c.skinShadow}" stroke-width="1" opacity="0.4"/>`;
    const sleeve = longSleeves
      ? `<path d="M46 89.4Q41 86.4 37.6 93C35.8 106 35 118 35.2 128C35.4 135 35.8 140 36 144H43.4C43.4 138 43.8 132 44.2 124C44.8 112 45.6 100 46 89.4Z" fill="${topFill}"/>
        <path d="M36 142.2H43.5" stroke="${c.topDark}" stroke-width="2.2"/>`
      : `<path d="M46 89.4Q41 86.4 37.6 93C36.2 101 35.6 108 35.4 114.4H44.8C45 108 45.6 100 46 89.4Z" fill="${topFill}"/>
        <path d="M35.4 113H44.9" stroke="${c.topDark}" stroke-width="1.8"/>`;
    const hand = `<path d="M35.6 144.8C34.4 149 35.4 153.6 39.4 154.2C43.2 154.6 44.6 151 43.8 144.8Z" fill="${c.skin}"/>
      <path d="M36.6 150.6Q39.4 152.4 42.4 150.4" fill="none" stroke="${c.skinShadow}" stroke-width="0.7" opacity="0.7"/>`;
    const drawnArm = skinArm + sleeve + hand;
    return `<g class="c-arm-${side}">${side === 'l' ? drawnArm : mirror(drawnArm)}</g>`;
  };

  const torsoPath = dress
    ? 'M40.4 94C40.4 89.4 44.4 86.6 50 86.6C53 91 67 91 70 86.6C75.6 86.6 79.6 89.4 79.6 94C80.6 110 80 122 78.6 130V134H41.4V130C40 122 39.4 110 40.4 94Z'
    : 'M40.4 94C40.4 89.4 44.4 86.6 50 86.6C53 91 67 91 70 86.6C75.6 86.6 79.6 89.4 79.6 94C80.6 110 80 126 78.4 138C78 144 78.8 148 78.8 150.2C78.8 151.8 77.6 152.6 76 152.6H44C42.4 152.6 41.2 151.8 41.2 150.2C41.2 148 42 144 41.6 138C40 126 39.4 110 40.4 94Z';
  const torso = `<path d="${torsoPath}" fill="${topFill}"/>
    <path d="M47 116C51 122 52.6 132 51 144M73.6 110C70 118 69.4 130 70.4 142" fill="none" stroke="${c.topDark}" stroke-width="0.9" opacity="0.3" stroke-linecap="round"/>
    ${outfit === 'hoodie' ? `<path d="M46.6 128H73.4L71.6 142H48.4Z" fill="${c.topDark}" opacity="0.45"/><path d="M41.4 148H78.6" stroke="${c.topDark}" stroke-width="2.8"/>` : ''}
    ${outfit === 'tee' ? `<path d="M41.4 149.6H78.6" stroke="${c.topDark}" stroke-width="1.2" opacity="0.5"/>` : ''}
    ${!dress && bottom !== 'skirt' ? `<path d="M41.2 148.4H78.8V153.2H41.2Z" fill="${shade(c.bottom, -0.2)}"/><rect x="57.4" y="149" width="5.2" height="3.6" rx="0.9" fill="none" stroke="#d9c27e" stroke-width="0.8"/>` : ''}`;
  const hood = outfit === 'hoodie' ? `<path d="M44 88C44 78 51 74 60 74C69 74 76 78 76 88Z" fill="${c.topDark}"/>` : '';

  return `<svg viewBox="0 0 120 222" class="char" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="${id('top')}" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stop-color="${c.topLight}"/><stop offset="0.55" stop-color="${c.top}"/><stop offset="1" stop-color="${c.topDark}"/></linearGradient>
    <linearGradient id="${id('legs')}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${shade(c.bottom, 0.14)}"/><stop offset="0.6" stop-color="${c.bottom}"/><stop offset="1" stop-color="${shade(c.bottom, -0.22)}"/></linearGradient>
    ${h.defs}
  </defs>
  <ellipse class="c-shadow" cx="60" cy="214" rx="24" ry="4" fill="#000" opacity="0.2"/>
  <g class="c-body">
    ${leg('l')}${leg('r')}
    ${skirt}
    ${dressSkirt}
    <g class="c-head c-head-back">${placeHead(h.back)}</g>
    ${hood}
    ${placeHead(h.neck)}
    ${torso}
    <g transform="translate(60 88)">${neckline(outfit, c)}</g>
    ${chestItems(character, 60, 88, 1)}
    ${arm('l')}${arm('r')}
    <g class="c-head">${placeHead(h.face)}</g>
    <path class="c-heart" d="M60 4c-5-5-12-2-10 5 2 4 10 9 10 9s8-5 10-9c2-7-5-10-10-5z" fill="#e8476e" opacity="0"/>
  </g>
</svg>`;
}
