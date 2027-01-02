// Runs the importer on the website's real content, and checks what each age ends up with.
// Skipped when the website's packages are not installed (npm ci in apps/good-call provides
// the YAML parser).

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { lib } from '../server/scripts/website-content.ts';
import { loadContent, suits, visibleCourses, type Content } from '../server/src/content.ts';

const root = resolve(import.meta.dirname, '..');
const web = resolve(root, '../../apps/good-call');
const ready = existsSync(resolve(web, 'node_modules/yaml'));
const options = { skip: !ready && 'apps/good-call packages not installed' };
const scenarioRoot = resolve(web, 'src/content/scenarios');

let made: Content | undefined;
function imported(): Content {
  if (!made) {
    execFileSync(process.execPath, ['server/scripts/import-content.ts'], { cwd: root, stdio: 'pipe' });
    made = loadContent(resolve(root, 'content/content.json'));
  }
  return made;
}
const modules = (content: Content) => content.courses.flatMap((course) => course.modules.map((module) => ({ key: `${course.id}/${module.id}`, module })));

test('the importer brings in every live question, once, and no drafts', options, () => {
  const content = imported();
  const listed = modules(content).flatMap(({ module }) => module.scenarios);
  assert.equal(new Set(listed).size, listed.length, 'each question is in one module');
  assert.deepEqual([...listed].sort(), Object.keys(content.scenarios).sort());
  for (const id of listed) {
    const s = content.scenarios[id];
    assert.deepEqual([...s.order].sort(), s.options.map((o) => o.index), `${id} order is a full shuffle`);
    assert.equal(s.options.filter((o) => o.call === 'best').length, 1, `${id} has one good call`);
  }
  // Every question on disk that is not a draft made it in, and nothing else.
  const onDisk = readdirSync(scenarioRoot, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.yaml') && /^draft: false$/m.test(readFileSync(resolve(scenarioRoot, file), 'utf8')))
    .map((file) => file.slice(0, -5));
  assert.deepEqual(onDisk.sort(), [...listed].sort());
});

test('within a module, every question has its own address', options, () => {
  for (const { key, module } of modules(imported())) {
    const slugs = module.scenarios.map((id) => id.split('/').pop());
    assert.equal(new Set(slugs).size, slugs.length, `${key}: ${slugs.join(', ')}`);
  }
});

test('every module says what it covers, and has questions and lines to remember for each age it is for', options, () => {
  const content = imported();
  for (const age of [13, 16, 18]) {
    const seen = visibleCourses(content, { hiddenCourses: [], orgAge: 18, userAge: age, withdrawnFromSexEducation: false });
    assert.ok(seen.length > 0);
    for (const course of seen) {
      for (const m of course.modules) {
        const where = `${course.id}/${m.id} at ${age}`;
        assert.ok(m.scenarios.length >= 2, `${where}: ${m.scenarios.length} question`);
        assert.ok(m.words.length >= 2, `${where}: key words`);
        assert.ok(m.learned.length >= Math.min(2, m.scenarios.length), `${where}: ${m.learned.length} lines`);
        for (const id of m.scenarios) assert.ok(suits(content.scenarios[id], age), `${id} at ${age}`);
      }
    }
  }
});

test('nobody is told they are an age they are not', options, () => {
  const bands = [[13, 15], [16, 17], [18, 130]];
  for (const s of Object.values(imported().scenarios)) {
    const [, stated] = /\b[Yy]ou(?:'re| are|’re) (\d\d)\b(?!%| (?:minutes|per cent|miles|weeks))/.exec(s.situation) ?? [];
    if (!stated) continue;
    const age = Number(stated);
    for (const [from, to] of bands) {
      if (suits(s, from)) assert.ok(age >= from && age <= to, `${s.id} says "you're ${age}" to someone of ${from} to ${to}`);
    }
  }
});

test('sex education stays out of what under-16s see', options, () => {
  const seen = visibleCourses(imported(), { hiddenCourses: [], orgAge: 18, userAge: 13, withdrawnFromSexEducation: false });
  for (const course of seen) for (const m of course.modules) assert.equal(m.sexEducation, false, `${course.id}/${m.id}`);
  assert.ok(!seen.some((course) => course.id === 'porn'));
  assert.ok(!seen.some((course) => course.space === 'parenting'));
});

test('the private modules all exist, and the server is told which they are', options, async () => {
  const marked = new Map(modules(imported()).map(({ key, module }) => [key, Boolean(module.private)]));
  for (const key of ['lgbt/you', 'lgbt/telling', 'consent/health', 'online/nudes', 'porn/habits', 'mind/mood', 'body/drugs', 'talking/asking', 'earning/betting']) assert.equal(marked.get(key), true, key);
  for (const key of ['consent/touch', 'body/sleep', 'applying/cvs', 'racism/online']) assert.equal(marked.get(key), false, key);
  // A name that is no longer a module would quietly protect nothing. Some are still drafts,
  // so they are looked up in the website's own list.
  const { categories } = await lib('site.ts');
  const { quiet, isPrivate } = await lib('private.ts');
  for (const [group, which] of Object.entries<true | string[]>(quiet)) {
    assert.ok(categories[group], group);
    for (const module of which === true ? Object.keys(categories[group]) : which) {
      assert.ok(categories[group][module], `${group}/${module}`);
      assert.ok(isPrivate(`${group}/${module}`), `${group}/${module}`);
    }
  }
});
