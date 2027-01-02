// The reading settings are saved the same way by the website and the app, so a choice means
// the same on both. Each keeps its own list of allowed values; these tests keep them equal.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path: string) => readFileSync(new URL(`../../../${path}`, import.meta.url), 'utf8');

/** The `allowed = { ... }` list in a file, as setting -> values. */
function allowedIn(path: string): Record<string, string[]> {
  const text = read(path);
  const start = text.search(/allowed\b[^\n]*= \{/);
  assert.ok(start >= 0, `${path} has a list of allowed settings`);
  const block = text.slice(start, text.indexOf('}', text.indexOf('= {', start)));
  return Object.fromEntries([...block.matchAll(/(\w+): \[([^\]]*)\]/g)].map((m) => [m[1], [...m[2].matchAll(/'([^']*)'/g)].map((v) => v[1])]));
}

const website = allowedIn('apps/good-call/src/scripts/settings.ts');

test('the website, its first paint and the app allow the same settings', () => {
  assert.deepEqual(Object.keys(website).sort(), ['align', 'bg', 'breaks', 'motion', 'rewards', 'size', 'space', 'voice']);
  assert.deepEqual(allowedIn('apps/good-call/src/layouts/Base.astro'), website, 'Base.astro');
  assert.deepEqual(allowedIn('platform/good-call/app/src/theme.tsx'), website, 'theme.tsx');
});

test('both offer every choice', () => {
  const dialog = read('apps/good-call/src/components/SettingsDialog.astro');
  const sheet = read('platform/good-call/app/src/components/shell.tsx');
  for (const [name, values] of Object.entries(website)) {
    for (const value of values) {
      assert.ok(dialog.includes(`name="${name}" value="${value}"`), `the website offers ${name}: ${value}`);
      assert.ok(sheet.includes(`['${value}', '`), `the app offers ${name}: ${value}`);
    }
  }
});

test('nothing on the website moves for ever, except while a voice gets ready', () => {
  const css = readdirSync(new URL('../../../apps/good-call/src/styles', import.meta.url)).map((name) => read(`apps/good-call/src/styles/${name}`)).join('\n');
  const endless = css.split('\n').filter((line) => /animation[^;]*\binfinite\b/.test(line));
  assert.equal(endless.length, 1, endless.join('\n'));
  assert.match(endless[0], /\.listen\.preparing/);
  const scripts = readdirSync(new URL('../../../apps/good-call/src/scripts', import.meta.url)).filter((name) => read(`apps/good-call/src/scripts/${name}`).match(/iterations:\s*Infinity/));
  assert.deepEqual(scripts, []);
});

test('nothing in the app moves for ever either', () => {
  const folder = 'platform/good-call/app/src';
  const files = readdirSync(new URL(`../../../${folder}`, import.meta.url), { recursive: true, encoding: 'utf8' }).filter((name) => name.endsWith('.tsx'));
  const endless: string[] = [];
  for (const file of files) {
    for (const loop of read(`${folder}/${file}`).split('Animated.loop(').slice(1)) {
      if (!loop.slice(0, loop.indexOf('.start()')).includes('iterations')) endless.push(file);
    }
  }
  // The Listen button's glow, while a voice gets ready.
  assert.deepEqual(endless, ['components/shell.tsx']);
});

test('only motion.ts and theme.tsx ask the device about movement, so Still always counts', () => {
  const folder = 'apps/good-call/src/scripts';
  const asking = readdirSync(new URL(`../../../${folder}`, import.meta.url)).filter((name) => read(`${folder}/${name}`).includes('prefers-reduced-motion'));
  assert.deepEqual(asking, ['motion.ts']);
});
