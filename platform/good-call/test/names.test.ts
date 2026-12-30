// Every name on the website and in the app is one word where it can be; the line under it says
// what is inside. This keeps new names short, different from their neighbours, and findable by
// the longer names they replaced.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const lib = (file: string) => import(pathToFileURL(resolve(import.meta.dirname, '../../../apps/good-call/src/lib', file)).href);
const { sets, categories, groups } = await lib('site.ts');
const { courses, categories: topics } = await lib('courses.ts');
const { channels, spaces, SECTIONS } = await lib('spaces.ts');
const { games } = await lib('games/index.ts');
const { KINDS } = await lib('opportunities.ts');
const { SCAM_GROUPS, SCAM_READERS } = await lib('scam-library.ts');
const { achievements } = await lib('game.ts');
const { seasons } = await lib('seasons.ts');
const { titleWidth, coverLayout } = await lib('cover-svg.ts');

// One word would say something else here.
const TWO_WORDS = ['Adult sites', 'Public sector'];
const names = (list: Iterable<any>) => [...list].map((x) => x.name);

const lists: Record<string, string[]> = {
  shelves: names(Object.values(groups)),
  spaces: names(spaces),
  sections: names(Object.values(channels)),
  switches: names(SECTIONS),
  topics: names(Object.values(topics)),
  courses: names(Object.values(sets)),
  games: names(games),
  opportunities: Object.values(KINDS),
  'scam groups': Object.values(SCAM_GROUPS),
  'scam readers': Object.values(SCAM_READERS),
  achievements: names(achievements),
  seasons: names(seasons),
  ...Object.fromEntries(Object.entries<any>(categories).map(([id, modules]) => [`modules of ${id}`, names(Object.values(modules))])),
};

test('every name is one word, and different from the others beside it', () => {
  for (const [list, all] of Object.entries(lists)) {
    assert.ok(all.length > 0, list);
    // The age that some modules carry, "(16+)", is not part of the name.
    for (const name of all) {
      const plain = name.replace(/ \(\d+\+\)$/, '');
      assert.ok(!/\s|&/.test(plain) || TWO_WORDS.includes(plain), `${list}: "${name}"`);
    }
    assert.equal(new Set(all).size, all.length, `${list}: ${all.join(', ')}`);
  }
});

test('every course and module says what it covers in more words', () => {
  for (const [id, set] of Object.entries<any>(sets)) assert.ok(set.full && set.full !== set.name, id);
  for (const [id, modules] of Object.entries<any>(categories)) for (const [key, m] of Object.entries<any>(modules)) assert.ok(m.blurb.length > 15, `${id}/${key}`);
});

test("a cover's title is its course's name, and fits the cover", () => {
  for (const [id, { cover }] of Object.entries<any>(courses)) {
    assert.equal(cover.lines.join(' '), sets[id].name, id);
    const { size } = coverLayout(id);
    assert.ok(size >= 18 && titleWidth(cover.lines[0]) * size <= 156, `${id}: ${size}`);
  }
});
