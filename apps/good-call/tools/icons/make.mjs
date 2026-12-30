// Draws every icon from the two paths of the Good Call mark (src/lib/logo.ts): the website's
// favicon and touch icon, and the app's icons and opening image.
//   node tools/icons/make.mjs   (from apps/good-call)
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { BUBBLE, MARK_BOX, MARK_STROKE, TICK } from '../../src/lib/logo.ts';

const GREEN = '#0a7a57';
const MINT = '#7ff0c6';
const app = join(import.meta.dirname, '../../../../platform/good-call/app/assets');
const web = join(import.meta.dirname, '../../public');

/** The mark, `share` of the icon wide, in the middle of a 64 box. */
const mark = (share, bubble, tick) => {
  // The drawn shape reaches from 5 to 59 across and 7 to 59 down, stroke included.
  const scale = share * (MARK_BOX / 54);
  return `<g transform="translate(32 32) scale(${scale.toFixed(4)}) translate(-32 -33)" fill="none" stroke-width="${MARK_STROKE}" stroke-linecap="round" stroke-linejoin="round"><path d="${BUBBLE}" stroke="${bubble}"/><path d="${TICK}" stroke="${tick}"/></g>`;
};
const svg = (inside) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${inside}</svg>\n`;
const square = `<rect width="64" height="64" fill="${GREEN}"/>`;

const favicon = svg(`<rect width="64" height="64" rx="15" fill="${GREEN}"/>${mark(0.66, '#fff', MINT)}`);
writeFileSync(join(web, 'favicon.svg'), favicon);

const png = (source, size, file) => sharp(Buffer.from(source), { density: (72 * size) / 64 }).resize(size, size).png().toFile(file);
await Promise.all([
  png(svg(square + mark(0.6, '#fff', MINT)), 180, join(web, 'apple-touch-icon.png')),
  png(svg(square + mark(0.6, '#fff', MINT)), 1024, join(app, 'icon.png')),
  png(favicon, 48, join(app, 'favicon.png')),
  // Android crops its icons to a circle or a squircle, so the mark keeps to the safe middle.
  png(svg(mark(0.42, '#fff', MINT)), 1024, join(app, 'android-icon-foreground.png')),
  png(svg(mark(0.42, '#fff', '#fff')), 1024, join(app, 'android-icon-monochrome.png')),
  // The app's opening image sits on a light or a dark ground, so it carries its own tile.
  png(favicon, 1024, join(app, 'splash-icon.png')),
]);
console.log('Icons drawn.');
