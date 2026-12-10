// Runs the importer on the web app's real content. Skipped when the web app's
// packages are not installed (npm ci in apps/good-call provides the YAML parser).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadContent } from '../server/src/content.ts';

const root = resolve(import.meta.dirname, '..');
const web = resolve(root, '../../apps/good-call');
const ready = existsSync(resolve(web, 'node_modules/yaml'));

test('the importer brings in every live scenario and no drafts', { skip: !ready && 'apps/good-call packages not installed' }, () => {
  execFileSync(process.execPath, ['server/scripts/import-content.ts'], { cwd: root, stdio: 'pipe' });
  const content = loadContent(resolve(root, 'content/content.json'));

  const scenarioRoot = resolve(web, 'src/content/scenarios');
  for (const course of content.courses) {
    for (const module of course.modules) {
      assert.ok(module.scenarios.length > 0, `${course.id}/${module.id} has scenarios`);
      for (const id of module.scenarios) {
        const s = content.scenarios[id];
        assert.ok(s, `${id} exists`);
        const yaml = readFileSync(resolve(scenarioRoot, `${id}.yaml`), 'utf8');
        assert.match(yaml, /^draft: false$/m, `${id} is not a draft`);
        assert.deepEqual([...s.order].sort(), s.options.map((o) => o.index), `${id} order is a full shuffle`);
        assert.equal(s.options.filter((o) => o.call === 'best').length, 1, `${id} has one good call`);
      }
    }
  }
  // Every live, non-draft scenario on disk made it in.
  const ids = new Set(Object.keys(content.scenarios));
  for (const course of content.courses) {
    for (const file of readdirSync(resolve(scenarioRoot, course.id)).filter((f) => f.endsWith('.yaml'))) {
      const yaml = readFileSync(resolve(scenarioRoot, course.id, file), 'utf8');
      if (/^draft: false$/m.test(yaml)) assert.ok(ids.has(`${course.id}/${file.slice(0, -5)}`), `${course.id}/${file} imported`);
    }
  }
  // Under-16s never get a module written for older pupils.
  for (const course of content.courses) for (const m of course.modules) assert.ok(m.minAge >= course.minAge);
});
