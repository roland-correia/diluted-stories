// Turns the painted character images into the app's character art.
//
//   node tools/characters/process.mjs            every character in tools/characters/raw
//   node tools/characters/process.mjs amara kai  just these
//
// Put each image at tools/characters/raw/<id>/<pose>.png (or .jpg, .jpeg, .webp), with
// <id> from src/lib/cast.ts and <pose> one of idle, blink, wave, cheer, think, laugh.
// docs/character-art.md says how to paint them. For each image this:
//
// 1. Cuts the character out: keeps the transparency if the image has it, otherwise
//    uses the Mac's own subject cut-out (lift.swift), and failing that, keys out the
//    flat background colour from the edges in.
// 2. Frames it like every other pose: feet on the ground, the body centred, and scaled
//    so the head and body are the same size in every pose (measured against idle).
// 3. Saves public/characters/<id>/<pose>.webp (900 x 1110, transparent), and from the
//    idle pose a round-ready portrait, portrait.webp (320 x 320).
// 4. Lists what exists in src/data/cast-art.json, which the app reads at build time.
//
// tools/characters/adjust.json can nudge any pose that comes out a little off:
//   { "amara": { "wave": { "scale": 1.03, "dx": -6, "dy": 0 }, "portrait": { "zoom": 1.1, "dy": 10 } } }
// (dx and dy are in output pixels.)

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = dirname(fileURLToPath(import.meta.url));
const app = resolve(here, '../..');
const RAW = process.env.GC_CHAR_RAW ?? join(here, 'raw');
const OUT = process.env.GC_CHAR_OUT ?? join(app, 'public/characters');
const MANIFEST = process.env.GC_CHAR_MANIFEST ?? join(app, 'src/data/cast-art.json');
const CACHE = join(here, '.cache');

// The frame, in the app's units (src/scripts/cast-art.ts) at 5 pixels each.
const UNIT = 5;
const W = 180 * UNIT; // 900
const H = 222 * UNIT; // 1110
const FEET = 214 * UNIT; // the ground
const TOP = 8 * UNIT; // the top of the head in the idle pose
const CENTRE = 90 * UNIT; // x 60 in the app's units, with 30 units of room either side
const PORTRAIT = 320;

const POSES = ['idle', 'blink', 'wave', 'cheer', 'think', 'laugh'];

// Motion clips (tools/characters/raw/<id>/motion/<clip>.mp4): each starts and ends on
// the idle picture, so the app can join them seamlessly. They are framed like the stills,
// on a wider canvas (240 x 222 units, 2.5 pixels each) so a step to the side has room.
const CLIPS = ['idle', 'wave', 'cheer', 'laugh', 'think', 'turn', 'walk'];
const FPS = 24;
const MU = 2.5;
const MW = 240 * MU; // 600
const MH = 222 * MU; // 555
const M_FEET = 214 * MU;
const M_CENTRE = 120 * MU; // x 60 in the app's units, with 60 units of room either side
const MOTION_MANIFEST = process.env.GC_MOTION_MANIFEST ?? join(app, 'src/data/cast-motion.json');
const castIds = [...readFileSync(join(app, 'src/lib/cast.ts'), 'utf8').matchAll(/^  ([a-z]+): \{$/gm)].map((m) => m[1]);
const adjust = existsSync(join(here, 'adjust.json')) ? JSON.parse(readFileSync(join(here, 'adjust.json'), 'utf8')) : {};

// ---------------------------------------------------------------- cutting out

/** Builds one of the Swift helpers (lift, frames, encode) on first use. Returns its path, or null. */
function helper(name) {
  if (process.platform !== 'darwin') return null;
  mkdirSync(CACHE, { recursive: true });
  const binary = join(CACHE, name);
  const source = join(here, `${name}.swift`);
  if (!existsSync(binary) || statSync(binary).mtimeMs < statSync(source).mtimeMs) {
    try {
      execFileSync('swiftc', ['-O', source, '-o', binary], { stdio: 'pipe' });
    } catch (error) {
      console.warn(`  could not build the ${name} helper (${String(error.stderr ?? error.message).trim().split('\n')[0]})`);
      return null;
    }
  }
  return binary;
}

let liftBinary;
function lift(file) {
  if (liftBinary === undefined) liftBinary = helper('lift');
  if (!liftBinary) return null;
  const out = join(CACHE, `${file.replace(/[^a-z0-9]+/gi, '_')}.png`);
  if (existsSync(out) && statSync(out).mtimeMs > statSync(file).mtimeMs) return out;
  try {
    execFileSync(liftBinary, [file, out], { stdio: 'pipe' });
    return out;
  } catch (error) {
    console.warn(`  the cut-out found nothing (${String(error.stderr ?? error.message).trim()}); keying instead`);
    return null;
  }
}

/** Keys out a flat background: floods in from the edges through anything close to the corner colour. */
function key({ data, width, height }) {
  const at = (x, y) => (y * width + x) * 4;
  const corners = [at(0, 0), at(width - 1, 0), at(0, height - 1), at(width - 1, height - 1)];
  const bg = [0, 1, 2].map((c) => corners.reduce((sum, i) => sum + data[i + c], 0) / 4);
  const distance = (i) => Math.hypot(data[i] - bg[0], data[i + 1] - bg[1], data[i + 2] - bg[2]);
  const seen = new Uint8Array(width * height);
  const stack = [];
  for (let x = 0; x < width; x++) stack.push(x, (height - 1) * width + x);
  for (let y = 0; y < height; y++) stack.push(y * width, y * width + width - 1);
  while (stack.length) {
    const p = stack.pop();
    if (seen[p]) continue;
    seen[p] = 1;
    const d = distance(p * 4);
    if (d > 42) continue;
    // Soft edge: nearly background is fully clear, a little different is partly clear.
    data[p * 4 + 3] = d < 22 ? 0 : Math.round(((d - 22) / 20) * 255);
    const x = p % width;
    if (x > 0) stack.push(p - 1);
    if (x < width - 1) stack.push(p + 1);
    if (p >= width) stack.push(p - width);
    if (p < width * (height - 1)) stack.push(p + width);
  }
}

async function cutOut(file) {
  const raw = await sharp(file).rotate().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = raw.info;
  let clear = 0;
  for (let i = 3; i < raw.data.length; i += 4 * 7) if (raw.data[i] < 250) clear++;
  if (clear / (raw.data.length / (4 * 7)) > 0.05) return { data: raw.data, width, height, how: 'its own transparency' };
  const lifted = lift(file);
  if (lifted) {
    const out = await sharp(lifted).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    return { data: out.data, width: out.info.width, height: out.info.height, how: 'the Mac cut-out' };
  }
  key({ data: raw.data, width, height });
  return { data: raw.data, width, height, how: 'keying the background colour' };
}

// ---------------------------------------------------------------- measuring

/** Where the figure is: its box, its feet, the top of its head, and the middle of its body. */
function measure({ data, width, height }) {
  const solid = (x, y) => data[(y * width + x) * 4 + 3] > 128;
  let top = -1;
  let feet = -1;
  let left = width;
  let right = -1;
  const runs = new Array(height).fill(0);
  for (let y = 0; y < height; y++) {
    let run = 0;
    let best = 0;
    let any = 0;
    for (let x = 0; x < width; x++) {
      if (solid(x, y)) {
        run++;
        any++;
        if (x < left) left = x;
        if (x > right) right = x;
      } else run = 0;
      if (run > best) best = run;
    }
    runs[y] = best;
    // Ignore a stray speck: a row counts once a few pixels are solid.
    if (any > Math.max(2, width * 0.004)) {
      if (top < 0) top = y;
      feet = y;
    }
  }
  if (top < 0) throw new Error('nothing left after cutting out: is the character in the picture?');
  // The head: the first row whose widest solid stretch is a good part of the body's
  // widest, so raised hands above it are not mistaken for the top of the head.
  const widest = Math.max(...runs);
  let head = top;
  while (head < feet && runs[head] < widest * 0.22) head++;
  // The middle of the body: the balance point of the lower half (torso and legs), so a
  // waving arm does not pull it sideways.
  const from = Math.round(feet - (feet - head) * 0.55);
  let mass = 0;
  let sum = 0;
  for (let y = from; y <= feet; y++) {
    for (let x = 0; x < width; x++) {
      const a = data[(y * width + x) * 4 + 3];
      mass += a;
      sum += a * x;
    }
  }
  return { top, feet, head, left, right, middle: mass ? sum / mass : (left + right) / 2 };
}

// ---------------------------------------------------------------- framing

async function frame(cut, m, scale, nudge = {}) {
  const s = scale * (nudge.scale ?? 1);
  const pixels = sharp(cut.data, { raw: { width: cut.width, height: cut.height, channels: 4 } });
  const width = Math.max(1, Math.round(cut.width * s));
  const height = Math.max(1, Math.round(cut.height * s));
  const resized = await pixels.resize(width, height, { kernel: 'lanczos3' }).raw().toBuffer();
  // Where the resized image's top-left lands on the frame.
  let left = Math.round(CENTRE - m.middle * s + (nudge.dx ?? 0));
  let top = Math.round(FEET - m.feet * s + (nudge.dy ?? 0));
  // Keep only the part inside the frame.
  const x0 = Math.max(0, -left);
  const y0 = Math.max(0, -top);
  const x1 = Math.min(width, W - left);
  const y1 = Math.min(height, H - top);
  // Warn if the figure itself (not just empty margin) is cut off.
  const box = { left: m.left * s + left, right: m.right * s + left, top: m.top * s + top };
  if (box.left < -2 || box.right > W + 2 || box.top < -2) console.warn('  part of the figure falls outside the frame; check it, or nudge it in adjust.json');
  const visible = await sharp(resized, { raw: { width, height, channels: 4 } })
    .extract({ left: x0, top: y0, width: Math.max(1, x1 - x0), height: Math.max(1, y1 - y0) })
    .png()
    .toBuffer();
  return sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([
    { input: visible, left: left + x0, top: top + y0 },
  ]);
}

// ---------------------------------------------------------------- the run

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
const motionManifest = existsSync(MOTION_MANIFEST) ? JSON.parse(readFileSync(MOTION_MANIFEST, 'utf8')) : {};
const asked = process.argv.slice(2);
const folders = existsSync(RAW) ? readdirSync(RAW).filter((name) => statSync(join(RAW, name)).isDirectory()) : [];
const todo = asked.length ? asked : folders;
let problems = 0;

for (const id of todo) {
  if (!castIds.includes(id)) {
    console.error(`${id}: not in the cast (src/lib/cast.ts); skipped`);
    problems++;
    continue;
  }
  const dir = join(RAW, id);
  const files = existsSync(dir) ? readdirSync(dir) : [];
  const fileFor = (pose) => files.find((f) => new RegExp(`^${pose}\\.(png|jpe?g|webp)$`, 'i').test(f));
  for (const f of files) {
    const pose = f.replace(/\.[^.]+$/, '').toLowerCase();
    if (!POSES.includes(pose) && !f.startsWith('.') && f !== 'motion') console.warn(`${id}: ${f} is not a pose (${POSES.join(', ')}); skipped`);
  }
  if (!fileFor('idle')) {
    console.error(`${id}: no idle pose; every character needs one first`);
    problems++;
    continue;
  }
  console.log(`${id}`);
  mkdirSync(join(OUT, id), { recursive: true });

  // The idle pose sets the size: head to toe from y 8 to the ground at y 214.
  const idleCut = await cutOut(join(dir, fileFor('idle')));
  const idle = measure(idleCut);
  const idleScale = (FEET - TOP) / (idle.feet - idle.top);
  // The head-to-feet height (measured from the head, not raised hands) every pose should have.
  const bodyHeight = (idle.feet - idle.head) * idleScale;
  if (idleCut.height < 700) console.warn(`  the idle image is small (${idleCut.height} pixels tall); 1500 or more looks sharpest`);

  const made = [];
  for (const pose of POSES) {
    const file = fileFor(pose);
    if (!file) continue;
    const cut = pose === 'idle' ? idleCut : await cutOut(join(dir, file));
    // A blink painted as an edit of the idle picture keeps the idle outline exactly, so
    // nothing but the eyes changes when it blinks.
    // (Only if it really lines up with idle: a blink painted afresh would make the figure jump.)
    if (pose === 'blink') {
      let both = 0;
      let either = 0;
      const same = cut.width === idleCut.width && cut.height === idleCut.height;
      if (same) {
        for (let i = 3; i < cut.data.length; i += 4) {
          const a = cut.data[i] > 128;
          const b = idleCut.data[i] > 128;
          if (a && b) both++;
          if (a || b) either++;
        }
      }
      const overlap = either ? both / either : 0;
      if (overlap < 0.97) {
        console.warn(`  the blink does not line up with idle (${Math.round(overlap * 100)}% overlap), so it would make the figure jump: skipped. Paint it as an edit of the idle picture.`);
        continue;
      }
      for (let i = 3; i < cut.data.length; i += 4) cut.data[i] = idleCut.data[i];
    }
    const m = pose === 'idle' ? idle : measure(cut);
    // A blink is the idle picture with closed eyes, so it takes exactly the idle framing.
    const scale = pose === 'idle' || pose === 'blink' ? idleScale * (pose === 'blink' ? idleCut.height / cut.height : 1) : bodyHeight / (m.feet - m.head);
    const place = pose === 'blink' ? { ...idle, middle: (idle.middle * cut.width) / idleCut.width, feet: (idle.feet * cut.height) / idleCut.height } : m;
    const framed = await frame(cut, place, scale, adjust[id]?.[pose]);
    const out = join(OUT, id, `${pose}.webp`);
    await framed.webp({ quality: 84, alphaQuality: 92, effort: 6, smartSubsample: true }).toFile(out);
    console.log(`  ${pose.padEnd(6)} ${(statSync(out).size / 1024).toFixed(0)} KB, cut out with ${cut.how}`);
    made.push(pose);

    if (pose === 'idle') {
      // The portrait: the head and shoulders from the framed idle pose.
      const p = adjust[id]?.portrait ?? {};
      const framedPixels = await (await frame(cut, m, scale, adjust[id]?.idle)).png().toBuffer();
      const figure = FEET - TOP;
      const size = Math.round((figure * 0.3) / (p.zoom ?? 1));
      const headMiddle = await headCentre(framedPixels);
      const left = Math.round(Math.min(W - size, Math.max(0, headMiddle - size / 2 + (p.dx ?? 0))));
      const top = Math.round(Math.max(0, TOP - figure * 0.02 + (p.dy ?? 0)));
      const portrait = join(OUT, id, 'portrait.webp');
      await sharp(framedPixels)
        .extract({ left, top, width: size, height: Math.min(size, H - top) })
        .resize(PORTRAIT, PORTRAIT, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .webp({ quality: 86, alphaQuality: 92, effort: 6 })
        .toFile(portrait);
      console.log(`  portrait ${(statSync(portrait).size / 1024).toFixed(0)} KB`);
    }
  }
  manifest[id] = made;

  // Motion clips, framed to match the idle picture.
  const motionDir = join(dir, 'motion');
  if (existsSync(motionDir)) {
    const done = new Set(motionManifest[id] ?? []);
    for (const f of readdirSync(motionDir).filter((name) => /\.(mp4|mov|m4v)$/i.test(name))) {
      const clip = f.replace(/\.[^.]+$/, '').toLowerCase();
      if (!CLIPS.includes(clip)) {
        console.warn(`  motion/${f} is not a clip (${CLIPS.join(', ')}); skipped`);
        continue;
      }
      if (await processClip(id, join(motionDir, f), clip, bodyHeight)) done.add(clip);
      else problems++;
    }
    motionManifest[id] = [...done];
  }
}

/**
 * One motion clip: every frame cut out, placed with the framing of its first frame (which
 * is the idle picture), and saved as an MP4 whose top half is the picture and whose
 * bottom half is its transparency, for src/scripts/motion.ts to put back together.
 */
async function processClip(id, file, clip, bodyHeight) {
  const framesTool = helper('frames');
  const encodeTool = helper('encode');
  if (!framesTool || !encodeTool) {
    console.warn(`  ${clip}: motion clips need a Mac with Xcode's command line tools; skipped`);
    return false;
  }
  const work = join(CACHE, 'motion', `${id}-${clip}`);
  const cut = join(work, 'cut');
  const stacked = join(work, 'stacked');
  rmSync(work, { recursive: true, force: true });
  mkdirSync(stacked, { recursive: true });
  try {
    execFileSync(framesTool, [file, cut, String(FPS)], { stdio: 'pipe' });
  } catch (error) {
    console.warn(`  ${clip}: could not read the video (${String(error.stderr ?? error.message).trim()})`);
    return false;
  }
  const names = readdirSync(cut).filter((name) => name.endsWith('.png')).sort();
  const read = async (name) => {
    const { data, info } = await sharp(join(cut, name)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    return { data, width: info.width, height: info.height };
  };

  // The first frame sets the framing for the whole clip, so the moves themselves (a hop,
  // a step) still move.
  const first = await read(names[0]);
  let m;
  try {
    m = measure(first);
  } catch {
    console.warn(`  ${clip}: no character found in the first frame; skipped`);
    return false;
  }
  const nudge = adjust[id]?.motion?.[clip] ?? {};
  const s = ((bodyHeight * MU) / UNIT / (m.feet - m.head)) * (nudge.scale ?? 1);
  const left = Math.round(M_CENTRE - m.middle * s + (nudge.dx ?? 0));
  const top = Math.round(M_FEET - m.feet * s + (nudge.dy ?? 0));
  const width = Math.round(first.width * s);
  const height = Math.round(first.height * s);
  const x0 = Math.max(0, -left);
  const y0 = Math.max(0, -top);
  const x1 = Math.min(width, MW - left);
  const y1 = Math.min(height, MH - top);

  let firstAlpha;
  let lastAlpha;
  for (const [index, name] of names.entries()) {
    const frame = index === 0 ? first : await read(name);
    const resized = await sharp(frame.data, { raw: { width: frame.width, height: frame.height, channels: 4 } })
      .resize(width, height, { kernel: 'lanczos3' })
      .extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 })
      .png()
      .toBuffer();
    const placed = await sharp({ create: { width: MW, height: MH, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: resized, left: left + x0, top: top + y0 }])
      .raw()
      .toBuffer();
    // Top half: the colours, already multiplied by their transparency (so edges blend
    // cleanly). Bottom half: the transparency itself, as grey.
    const out = Buffer.alloc(MW * MH * 2 * 3);
    for (let i = 0, p = 0; i < placed.length; i += 4, p += 3) {
      const a = placed[i + 3];
      out[p] = (placed[i] * a) / 255;
      out[p + 1] = (placed[i + 1] * a) / 255;
      out[p + 2] = (placed[i + 2] * a) / 255;
      const q = MW * MH * 3 + p;
      out[q] = out[q + 1] = out[q + 2] = a;
    }
    if (index === 0) firstAlpha = placed;
    lastAlpha = placed;
    await sharp(out, { raw: { width: MW, height: MH * 2, channels: 3 } }).png({ compressionLevel: 1 }).toFile(join(stacked, name));
  }

  // Every clip should end where it starts, or joining it back to idle would jump.
  let both = 0;
  let either = 0;
  for (let i = 3; i < firstAlpha.length; i += 4) {
    const a = firstAlpha[i] > 128;
    const b = lastAlpha[i] > 128;
    if (a && b) both++;
    if (a || b) either++;
  }
  const overlap = either ? both / either : 0;
  if (overlap < 0.9) console.warn(`  ${clip}: the last frame is not back in the starting pose (${Math.round(overlap * 100)}% overlap), so it will jump at the end. Set the last frame to the idle picture.`);

  const out = join(OUT, id, `${clip}.mp4`);
  try {
    execFileSync(encodeTool, [stacked, out, String(FPS), '1400000'], { stdio: 'pipe' });
  } catch (error) {
    console.warn(`  ${clip}: could not encode (${String(error.stderr ?? error.message).trim()})`);
    return false;
  }
  console.log(`  ${clip.padEnd(6)} clip, ${names.length} frames (${(names.length / FPS).toFixed(1)} s), ${(statSync(out).size / 1024).toFixed(0)} KB`);
  return true;
}

/** The middle of the head, across: the balance point of the top fifth of the figure. */
async function headCentre(png) {
  const { data, info } = await sharp(png).raw().toBuffer({ resolveWithObject: true });
  const until = TOP + (FEET - TOP) * 0.2;
  let mass = 0;
  let sum = 0;
  for (let y = TOP; y < until; y++) {
    for (let x = 0; x < info.width; x++) {
      const a = data[(y * info.width + x) * 4 + 3];
      mass += a;
      sum += a * x;
    }
  }
  return mass ? sum / mass : CENTRE;
}

// Keep the list in cast order, and only for characters whose idle art exists.
const ordered = {};
for (const id of castIds) {
  const list = (manifest[id] ?? []).filter((pose) => existsSync(join(OUT, id, `${pose}.webp`)));
  if (list.includes('idle')) ordered[id] = POSES.filter((pose) => list.includes(pose));
}
writeFileSync(MANIFEST, `${JSON.stringify(ordered, null, 2)}\n`);
// The motion clips, for characters with art, in the order above.
const motion = {};
for (const id of Object.keys(ordered)) {
  const list = (motionManifest[id] ?? []).filter((clip) => existsSync(join(OUT, id, `${clip}.mp4`)));
  if (list.length) motion[id] = CLIPS.filter((clip) => list.includes(clip));
}
writeFileSync(MOTION_MANIFEST, `${JSON.stringify(motion, null, 2)}\n`);
const count = Object.keys(ordered).length;
console.log(`\n${count} character${count === 1 ? '' : 's'} with art, listed in ${MANIFEST.replace(`${app}/`, '')}`);
if (problems) process.exitCode = 1;
