// Every article: that it can be found, read and trusted. What it says is checked by hand
// against its sources; this checks everything around that, so a new one can't break a page.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { lib } from '../server/scripts/website-content.ts';

const { articles, draftArticles, articlesIn, minutesToRead } = await lib('articles.ts');
const { spaces, spaceOf } = await lib('spaces.ts');
const { categories, sets } = await lib('site.ts');
const { games } = await lib('games/index.ts');
const { iconOf } = await lib('module-icons.ts');
const { pieces } = await lib('phones.ts');
const { scams } = await lib('scam-library.ts');

const all: any[] = [...articles, ...draftArticles];
const each = (check: (article: any) => void) => all.forEach((article) => check(article));
/** Every line someone reads. */
const linesOf = (a: any): string[] => [a.title, a.summary, ...a.parts.flatMap((p: any) => [p.heading, ...(p.text ?? []), ...(p.list ?? []), ...(p.after ? [p.after] : []), ...(p.dos ?? []), ...(p.donts ?? [])])];
const today = new Date().toISOString().slice(0, 10);

test('every article has its own address and title', () => {
  for (const key of ['id', 'title']) assert.equal(new Set(all.map((a) => a[key])).size, all.length, key);
  each((a) => assert.match(a.id, /^[a-z0-9]+(-[a-z0-9]+)*$/));
});

test('every article is in a real space, with a picture, for ages that can open it', () => {
  each((a) => {
    assert.ok(a.spaces.length > 0 && a.spaces.every((id: string) => spaces.some((s: any) => s.id === id)), a.id);
    assert.ok(iconOf(a.icon), `${a.id}: ${a.icon}`);
    assert.ok([13, 16, 18].includes(a.minAge), a.id);
    assert.ok(a.minAge >= spaceOf(a.spaces[0]).minAge, `${a.id} is for ${a.minAge}, but its space is for older people`);
  });
});

test('the module and the game under an article exist', () => {
  each((a) => {
    if (a.module) {
      const [group, id] = a.module.split('/');
      assert.ok(sets[group] && categories[group][id], `${a.id}: ${a.module}`);
    }
    if (a.game) {
      const game = games.find((g: any) => g.id === a.game);
      assert.ok(game, `${a.id}: ${a.game}`);
      assert.ok(spaceOf(game.space).minAge <= a.minAge, `${a.id}: ${a.game} is for older people`);
    }
  });
});

test('every article names its sources, and when they were read', () => {
  each((a) => {
    assert.ok(a.sources.length > 0, a.id);
    assert.equal(new Set(a.sources.map((s: any) => s.url)).size, a.sources.length, a.id);
    for (const source of a.sources) {
      assert.ok(source.name.length > 3, a.id);
      assert.equal(new URL(source.url).protocol, 'https:', a.id);
    }
    assert.match(a.published, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(a.checked, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(a.checked >= a.published && a.published <= today, `${a.id}: ${a.published}, ${a.checked}`);
  });
});

test('every article is short, and its summary gives the point', () => {
  each((a) => {
    assert.ok(a.title.length <= 80, `${a.id}: a title of ${a.title.length}`);
    assert.ok(a.summary.length >= 60 && a.summary.length <= 190, `${a.id}: a summary of ${a.summary.length}`);
    assert.ok(minutesToRead(a) <= 4, `${a.id}: ${minutesToRead(a)} minutes`);
    assert.ok(a.parts.length >= 3 && a.parts.length <= 7, `${a.id}: ${a.parts.length} parts`);
    for (const part of a.parts) for (const text of part.text ?? []) assert.ok(text.split(/\s+/).length <= 75, `${a.id}: a long paragraph, "${text.slice(0, 40)}"`);
    assert.equal(new Set(a.parts.map((p: any) => p.heading)).size, a.parts.length, a.id);
  });
});

test('every article is written the way the rest of Good Call is', () => {
  each((a) => {
    for (const line of linesOf(a)) {
      assert.ok(!/[–—“”‘’]|\s{2}|!!| $|^ /.test(line), `${a.id}: "${line}"`);
      assert.ok(!/\bclick\b|\bcourse(s)?\b(?<!of course)/i.test(line), `${a.id}: "${line}"`);
    }
    for (const part of a.parts) for (const text of [...(part.text ?? []), ...(part.after ? [part.after] : [])]) assert.match(text, /[.:?!"]$/, `${a.id}: "${text}"`);
  });
});

test('every space has plenty to read, and nothing is listed twice', () => {
  for (const space of spaces) {
    const list = articlesIn(space.id);
    assert.ok(list.length >= 6, `${space.name}: ${list.length}`);
    assert.ok(list.filter((a: any) => a.minAge <= space.minAge).length >= 4, `${space.name}: too few for the youngest`);
    assert.equal(new Set(list.map((a: any) => a.id)).size, list.length);
    assert.equal(new Set(list.map((a: any) => a.icon)).size, list.length, `${space.name}: two articles with the same picture`);
  }
  assert.ok(draftArticles.every((a: any) => !articles.includes(a)));
});

test('every phone number can be tapped, and nothing else can', () => {
  const dial = (line: string) => pieces(line).filter((p: any) => p.phone).map((p: any) => p.phone);
  assert.deepEqual(dial('Ring 0300 123 1100, or 08 08 16 89 111 at night.'), ['03001231100', '08081689111']);
  assert.deepEqual(dial('From abroad, ring +44 20 7008 5000.'), ['+442070085000']);
  assert.deepEqual(dial('Childline is on 0800 1111. Samaritans: 116 123.'), ['08001111', '116123']);
  assert.deepEqual(dial('Call 999 or 159. Earn £12,570 in 2026 to 2027, or £270 a year.'), []);
  assert.equal(pieces('On 0300 123 1100.').map((p: any) => p.text).join(''), 'On 0300\u00a0123\u00a01100.');
  for (const line of [...all.flatMap(linesOf), ...scams.map((s: any) => s.act)]) {
    const rest = pieces(line).filter((p: any) => !p.phone).map((p: any) => p.text).join('|');
    assert.ok(!/\d{3,4} \d{3,4}\b/.test(rest), `a number that can't be tapped: "${line}"`);
  }
});

test('the weekly link check can load the articles, without the platform or a build', () => {
  const file = new URL('../../../apps/good-call/src/lib/articles.ts', import.meta.url).href;
  const out = execFileSync(process.execPath, ['--input-type=module', '-e', `const { articles } = await import(${JSON.stringify(file)}); console.log(articles.length)`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  assert.equal(Number(out), articles.length);
});
