// Brings painted views (docs/view-art.md) into the app.
//
//   node tools/views/process.mjs            every picture in tools/views/raw
//   node tools/views/process.mjs london     just this one
//
// Put each picture at tools/views/raw/<view>.png (or .jpg, .webp), with <view> one of
// london, new-york, shanghai, mumbai, cotswolds, seaside, lakes. This saves a sharp,
// compact copy at public/views/painted/<view>.jpg and lists it in src/data/view-art.json
// with where the character stands:
//
//   ground  where the feet go, as a share of the picture's height from the top
//   figure  how tall the character stands, head to toe, as a share of the picture's height
//   light   a CSS filter that lights the character like the scene (optional)
//
// New views start at the values the prompts aim for. To adjust one, edit its numbers in
// src/data/view-art.json and rebuild: running this again keeps them.

import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = dirname(fileURLToPath(import.meta.url));
const app = resolve(here, '../..');
const RAW = join(here, 'raw');
const OUT = join(app, 'public/views/painted');
const MANIFEST = join(app, 'src/data/view-art.json');
const VIEWS = ['london', 'new-york', 'shanghai', 'mumbai', 'cotswolds', 'seaside', 'lakes'];
// What the prompts aim for: feet a little above the bottom edge, the character about
// half the picture's height, so the landmarks show above and beside them.
const DEFAULTS = { ground: 0.9, figure: 0.52 };

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
const files = existsSync(RAW) ? readdirSync(RAW).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)) : [];
const asked = process.argv.slice(2);
let problems = 0;
mkdirSync(OUT, { recursive: true });

for (const file of files) {
  const view = file.replace(/\.[^.]+$/, '').toLowerCase();
  if (asked.length && !asked.includes(view)) continue;
  if (!VIEWS.includes(view)) {
    console.warn(`${file}: not a view (${VIEWS.join(', ')}); skipped`);
    problems++;
    continue;
  }
  const image = sharp(join(RAW, file)).rotate();
  const { width, height } = await image.metadata();
  if (width < 1600) console.warn(`${view}: the picture is small (${width} pixels wide); 2000 or more looks sharpest`);
  const out = join(OUT, `${view}.jpg`);
  await image.resize({ width: Math.min(width, 2000), withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  manifest[view] = { ...DEFAULTS, ...manifest[view], aspect: +(width / height).toFixed(4) };
  console.log(`${view.padEnd(10)} ${(statSync(out).size / 1024).toFixed(0)} KB, feet at ${manifest[view].ground}, figure ${manifest[view].figure}`);
}

const ordered = {};
for (const view of VIEWS) if (manifest[view] && existsSync(join(OUT, `${view}.jpg`))) ordered[view] = manifest[view];
writeFileSync(MANIFEST, `${JSON.stringify(ordered, null, 2)}\n`);
console.log(`\n${Object.keys(ordered).length} painted view${Object.keys(ordered).length === 1 ? '' : 's'}, listed in src/data/view-art.json`);
if (problems) process.exitCode = 1;
