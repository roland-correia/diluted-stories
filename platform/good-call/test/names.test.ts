// Every name on the website and in the app is one word where it can be; the line under it says
// what is inside. This keeps new names short, different from their neighbours, and findable by
// the longer names they replaced.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lib } from '../server/scripts/website-content.ts';

const { sets, categories } = await lib('site.ts');
const { channels, spaces, SECTIONS } = await lib('spaces.ts');
const { games, gamesIn, LEVELS } = await lib('games/index.ts');
const { KINDS } = await lib('opportunities.ts');
const { SCAM_GROUPS, SCAM_READERS } = await lib('scam-library.ts');
const { achievements } = await lib('game.ts');

// One word would say something else here.
const TWO_WORDS = ['Adult sites', 'Public sector'];
const names = (list: Iterable<any>) => [...list].map((x) => x.name);
const groups = Object.entries<any>(sets);

const lists: Record<string, string[]> = {
  spaces: names(spaces),
  sections: names(Object.values(channels)),
  switches: names(SECTIONS),
  groups: names(Object.values(sets)),
  ...Object.fromEntries(spaces.map((space: any) => [`games of ${space.id}`, names(gamesIn(space.id))])),
  levels: Object.values(LEVELS),
  opportunities: Object.values(KINDS),
  'scam groups': Object.values(SCAM_GROUPS),
  'scam readers': Object.values(SCAM_READERS),
  achievements: names(achievements),
  ...Object.fromEntries(Object.entries<any>(categories).map(([id, modules]) => [`modules of ${id}`, names(Object.values(modules))])),
};

test('every name is one word, and different from the others beside it', () => {
  for (const [list, all] of Object.entries(lists)) {
    assert.ok(all.length > 0, list);
    for (const name of all) assert.ok(!/\s|&/.test(name) || TWO_WORDS.includes(name), `${list}: "${name}"`);
    assert.equal(new Set(all).size, all.length, `${list}: ${all.join(', ')}`);
  }
});

test('every space has groups, and every group is in a space', () => {
  const ids = spaces.map((s: any) => s.id);
  for (const [id, group] of groups) assert.ok(ids.includes(group.space), id);
  for (const id of ids) assert.ok(groups.some(([, group]) => group.space === id), id);
});

test('every space, group and module says what it covers in more words', () => {
  for (const space of spaces) assert.ok(space.blurb.length > 15, space.id);
  for (const [id, group] of groups) assert.ok(group.full && group.full !== group.name, id);
  for (const [id, modules] of Object.entries<any>(categories)) for (const [key, m] of Object.entries<any>(modules)) assert.ok(m.blurb.length > 15, `${id}/${key}`);
});

test('nothing is called a course: there are spaces, and modules in them', () => {
  const shown = [
    ...spaces.flatMap((s: any) => [s.name, s.blurb, s.note, s.community]),
    ...groups.flatMap(([, g]) => [g.name, g.full]),
    ...Object.values<any>(categories).flatMap((modules) => Object.values<any>(modules).flatMap((m) => [m.name, m.blurb])),
    ...achievements.flatMap((a: any) => [a.name, a.how, a.praise]),
    ...games.flatMap((x: any) => [x.name, x.blurb, x.why, ...x.tips]),
  ].filter(Boolean);
  for (const text of shown) assert.ok(!/\b(this|a|the|each|every|whole|next|first) course\b|\bepisodes?\b/i.test(text), text);
});

test('a list is ticked only if its items are things to do', async () => {
  const { lessons } = await lib('lessons.ts');
  // A tick beside "Vinegar" under "Never mix bleach with" says the opposite of what it means.
  const not = /^never\b|n't allowed|cross the line|be fake/i;
  const fact = /\bsigns\b|^see a (doctor|gp)|emergency if|call 999|^always 999|look out for/i;
  let marked = 0;
  for (const [key, lesson] of Object.entries(lessons) as [string, any][]) {
    for (const section of lesson.sections) {
      if (!section.items || section.ordered) continue;
      if (not.test(section.heading)) assert.equal(section.mark, 'no', `${key}: ${section.heading}`);
      else if (fact.test(section.heading)) assert.equal(section.mark, 'dot', `${key}: ${section.heading}`);
      if (section.mark) marked++;
    }
  }
  assert.ok(marked >= 24, `${marked} lists have a mark of their own`);
});
