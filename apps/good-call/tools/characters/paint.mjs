// Paints the cast automatically with Google's Gemini image model, then runs
// process.mjs to bring the pictures into the app.
//
// Set your own API key in your terminal first (from Google AI Studio, "Get API key"):
//   export GEMINI_API_KEY=...
// The key is read from the environment, sent only to Google, and never printed or saved.
//
//   node tools/characters/paint.mjs --dry          what it would paint, and how many pictures
//   node tools/characters/paint.mjs --start        the 8 characters open from the start
//   node tools/characters/paint.mjs                everyone, every pose
//   node tools/characters/paint.mjs --only amara,kai --poses idle
//   node tools/characters/paint.mjs --redo amara:wave   paint one pose again (or --redo amara for all of them)
//   node tools/characters/paint.mjs --models       list the image models your key can use
//
// Other options: --scenes (only the scene-only characters), --unlocks (only those
// unlocked by courses), --yes (do not ask before starting), --no-process.
// GC_IMAGE_MODEL picks a model by name; otherwise the best one your key can use is chosen.
//
// For each character, idle is painted first from the words alone. The blink is an edit of
// the idle picture, and the other poses are painted with it attached, so they match.
// Pictures already in tools/characters/raw are kept, so a run can stop and carry on.
// Google charges per picture beyond any free allowance: check your AI Studio plan.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { cast, posesFor, promptFor } from './prompt-text.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const RAW = process.env.GC_CHAR_RAW ?? join(here, 'raw');
const API = process.env.GC_IMAGE_API ?? 'https://generativelanguage.googleapis.com/v1beta';
const KEY = process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY;
// Best first: the premium model for character work, then the newer everyday ones.
const PREFERRED = ['gemini-3-pro-image', 'gemini-nano-banana-2.1', 'gemini-3.1-flash-image', 'gemini-2.5-flash-image'];
const AT_ONCE = Number(process.env.GC_IMAGE_AT_ONCE ?? 3);

// ---------------------------------------------------------------- options

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const value = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? (args[i + 1] ?? '') : undefined;
};
const list = (name) => value(name)?.split(',').map((s) => s.trim()).filter(Boolean);

const unknown = args.filter((a, i) => a.startsWith('--') && !['dry', 'start', 'scenes', 'unlocks', 'yes', 'no-process', 'models', 'only', 'poses', 'redo'].includes(a.slice(2)));
if (unknown.length) fail(`Unknown option ${unknown.join(', ')}. See the top of tools/characters/paint.mjs.`);

let members = cast;
if (flag('start')) members = members.filter((m) => !m.extra && !m.unlock);
if (flag('scenes')) members = members.filter((m) => m.extra);
if (flag('unlocks')) members = members.filter((m) => m.unlock);
const only = list('only');
const redo = list('redo') ?? [];
const redoIds = redo.map((r) => r.split(':')[0]);
if (only || redo.length) members = members.filter((m) => (only ?? []).includes(m.id) || redoIds.includes(m.id));
for (const id of [...(only ?? []), ...redoIds]) if (!cast.some((m) => m.id === id)) fail(`"${id}" is not in the cast (src/lib/cast.ts).`);
const posesWanted = list('poses');

function fail(message) {
  console.error(message);
  process.exit(1);
}

// ---------------------------------------------------------------- what to paint

const existing = (id, pose) => {
  const dir = join(RAW, id);
  return existsSync(dir) ? readdirSync(dir).find((f) => new RegExp(`^${pose}\\.(png|jpe?g|webp)$`, 'i').test(f)) : undefined;
};

const plan = members
  .map((member) => ({
    member,
    poses: posesFor(member).filter((pose) => {
      if (posesWanted && !posesWanted.includes(pose)) return false;
      const redone = redo.some((r) => r === member.id || r === `${member.id}:${pose}`);
      return redone || !existing(member.id, pose);
    }),
  }))
  .filter((job) => job.poses.length);
const total = plan.reduce((sum, job) => sum + job.poses.length, 0);

// ---------------------------------------------------------------- the API

async function call(path, body) {
  let response;
  try {
    response = await fetch(`${API}/${path}`, {
      method: body ? 'POST' : 'GET',
      headers: { 'x-goog-api-key': KEY, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(180_000),
    });
  } catch (error) {
    // No connection, or no answer in three minutes: worth another try.
    return { status: 0, json: { error: { message: `could not reach Google (${error.cause?.code ?? error.name})` } }, retryAfter: 0 };
  }
  const text = await response.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = { error: { message: text.slice(0, 300) } };
  }
  return { status: response.status, json, retryAfter: Number(response.headers.get('retry-after')) || 0 };
}

async function imageModels() {
  const { status, json } = await call('models?pageSize=1000');
  if (status === 0) fail(`${json.error.message}. Check your internet connection.`);
  if (status === 400 || status === 401 || status === 403) fail(`Google refused the key (${json.error?.message ?? status}). Check GEMINI_API_KEY.`);
  return (json.models ?? [])
    .filter((m) => /image|banana/i.test(m.name) && (m.supportedGenerationMethods ?? []).includes('generateContent'))
    .map((m) => m.name.replace(/^models\//, ''));
}

async function chooseModel() {
  if (process.env.GC_IMAGE_MODEL) return process.env.GC_IMAGE_MODEL;
  const available = await imageModels();
  for (const want of PREFERRED) {
    const found = available.find((name) => name === want) ?? available.find((name) => name.startsWith(want));
    if (found) return found;
  }
  if (available.length) return available[0];
  return PREFERRED[0];
}

let sendSize = true;

/** Paints one picture. Returns { data, mime } or throws with a readable reason. */
async function paint(model, prompt, reference) {
  const parts = [{ text: prompt }];
  if (reference) parts.push({ inlineData: { mimeType: reference.mime, data: reference.data } });
  for (let attempt = 1; attempt <= 4; attempt++) {
    const body = {
      contents: [{ role: 'user', parts }],
      generationConfig: {
        responseModalities: ['IMAGE'],
        imageConfig: sendSize ? { aspectRatio: '3:4', imageSize: '2K' } : { aspectRatio: '3:4' },
      },
    };
    const { status, json, retryAfter } = await call(`models/${model}:generateContent`, body);
    if (status === 200) {
      const candidate = json.candidates?.[0];
      const image = candidate?.content?.parts?.find((p) => p.inlineData ?? p.inline_data);
      const inline = image?.inlineData ?? image?.inline_data;
      if (inline?.data) return { data: inline.data, mime: inline.mimeType ?? inline.mime_type ?? 'image/png' };
      const reason = candidate?.finishReason ?? json.promptFeedback?.blockReason ?? 'no picture came back';
      if (attempt < 3 && !/SAFETY|PROHIBITED/i.test(reason)) continue;
      throw new Error(`no picture (${reason})`);
    }
    const message = json.error?.message ?? `HTTP ${status}`;
    // Some models do not take a size: ask again without it.
    if (status === 400 && sendSize && /image_?size/i.test(message)) {
      sendSize = false;
      continue;
    }
    if (status === 401 || status === 403) fail(`Google refused the key (${message}). Check GEMINI_API_KEY.`);
    if ((status === 0 || status === 429 || status >= 500) && attempt < 4) {
      const wait = Math.max(retryAfter, 2 ** attempt * 5);
      console.log(`    ${status ? `busy (${status})` : message}; trying again in ${wait} s`);
      await new Promise((r) => setTimeout(r, wait * 1000));
      continue;
    }
    throw new Error(message);
  }
  throw new Error('gave up after several tries');
}

const extension = (mime) => (/jpe?g/.test(mime) ? 'jpg' : /webp/.test(mime) ? 'webp' : 'png');

// ---------------------------------------------------------------- the run

if (flag('models')) {
  if (!KEY) fail('Set GEMINI_API_KEY first (see the top of this file).');
  console.log((await imageModels()).join('\n') || 'No image models found for this key.');
  process.exit(0);
}

if (!total) {
  console.log('Nothing to paint: every picture asked for is already in tools/characters/raw.');
  console.log('Use --redo <id> or --redo <id>:<pose> to paint one again.');
} else {
  console.log(`${total} picture${total === 1 ? '' : 's'} to paint for ${plan.length} character${plan.length === 1 ? '' : 's'}:`);
  for (const job of plan) console.log(`  ${job.member.name.padEnd(8)} ${job.poses.join(', ')}`);
}
if (flag('dry') || !total) process.exit(0);

if (!KEY) fail('\nSet your API key first, in this terminal:\n  export GEMINI_API_KEY=your-key\n(Get one from Google AI Studio. It is never printed or saved.)');

const model = await chooseModel();
console.log(`\nModel: ${model}. Google charges per picture beyond any free allowance.`);
if (!flag('yes')) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question(`Paint ${total} picture${total === 1 ? '' : 's'}? (y/N) `);
  rl.close();
  if (!/^y(es)?$/i.test(answer.trim())) process.exit(0);
}

let done = 0;
const failed = [];

async function paintCharacter({ member, poses }) {
  const dir = join(RAW, member.id);
  mkdirSync(dir, { recursive: true });
  const save = (pose, picture) => {
    // Replace the old picture of this pose, whatever its format.
    for (let old = existing(member.id, pose); old; old = existing(member.id, pose)) rmSync(join(dir, old));
    writeFileSync(join(dir, `${pose}.${extension(picture.mime)}`), Buffer.from(picture.data, 'base64'));
    done++;
    console.log(`  [${done}/${total}] ${member.name} ${pose}`);
  };
  // Idle first: every other pose is painted from it.
  if (poses.includes('idle')) {
    try {
      save('idle', await paint(model, promptFor(member, 'idle')));
    } catch (error) {
      failed.push(`${member.id}:idle (${error.message})`);
      console.log(`  ${member.name} idle failed: ${error.message}. Skipping their other poses.`);
      return;
    }
  }
  const idleFile = existing(member.id, 'idle');
  if (!idleFile) return;
  const reference = {
    data: readFileSync(join(dir, idleFile)).toString('base64'),
    mime: /\.jpe?g$/i.test(idleFile) ? 'image/jpeg' : /\.webp$/i.test(idleFile) ? 'image/webp' : 'image/png',
  };
  for (const pose of poses.filter((p) => p !== 'idle')) {
    try {
      save(pose, await paint(model, promptFor(member, pose), reference));
    } catch (error) {
      failed.push(`${member.id}:${pose} (${error.message})`);
      console.log(`  ${member.name} ${pose} failed: ${error.message}`);
    }
  }
}

// A few characters at a time.
const queue = [...plan];
await Promise.all(
  Array.from({ length: Math.min(AT_ONCE, queue.length) }, async () => {
    while (queue.length) await paintCharacter(queue.shift());
  }),
);

writeReview();
console.log(`\nPainted ${done} of ${total}. Look them over: open tools/characters/raw/review.html`);
if (failed.length) {
  console.log(`\nNot painted (run the same command again to retry):\n  ${failed.join('\n  ')}`);
  process.exitCode = 1;
}

if (done && !flag('no-process')) {
  console.log('\nBringing them into the app...\n');
  const ids = [...new Set(plan.map((job) => job.member.id))].filter((id) => existing(id, 'idle'));
  execFileSync(process.execPath, [join(here, 'process.mjs'), ...ids], { stdio: 'inherit' });
}

/** A page showing every picture in tools/characters/raw, to check them before using them. */
function writeReview() {
  const rows = cast
    .filter((m) => existsSync(join(RAW, m.id)))
    .map((m) => {
      const tiles = posesFor(m)
        .map((pose) => {
          const file = existing(m.id, pose);
          return `<figure>${file ? `<img src="${m.id}/${file}" loading="lazy">` : '<div class="none">not painted</div>'}<figcaption>${pose}</figcaption></figure>`;
        })
        .join('');
      return `<section><h2>${m.name} <code>${m.id}</code></h2><div class="row">${tiles}</div></section>`;
    })
    .join('');
  writeFileSync(
    join(RAW, 'review.html'),
    `<!doctype html><meta charset="utf-8"><title>Cast review</title>
<style>body{font:16px system-ui;margin:24px;background:#f4efe6;color:#222}.row{display:flex;gap:12px;overflow-x:auto}figure{margin:0;text-align:center}img,.none{width:180px;height:240px;object-fit:contain;background:#e5e5e5;border-radius:10px}.none{display:grid;place-items:center;color:#888}code{font-size:13px;color:#666}p{max-width:60ch}</style>
<h1>Cast review</h1>
<p>Check each picture: the whole body, the same person in every pose, hands right, no text, nobody famous. To paint one again: <code>node tools/characters/paint.mjs --redo amara:wave</code></p>${rows}`,
  );
}
