// The coloured banners and the topics on Search, which the website and the app both draw:
// words that can be read on every colour, a drawing for each topic, and nothing missing. And
// that the character someone chose is never on anything else.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lib } from '../server/scripts/website-content.ts';

const { GREEN, luminance, ownBanner } = await lib('banners.ts');
const { shelves } = await lib('explore.ts');
const { groupArt, sectionArt } = await lib('group-art.ts');
const { art, spaceArt } = await lib('space-art.ts');
const { skies } = await lib('sky.ts');
const { characters } = await lib('characters.ts');
const { spaces, mainSpaces, channels, isSection } = await lib('spaces.ts');
const { sets } = await lib('site.ts');
const { backgrounds, bonusBackgrounds } = await lib('game.ts');

const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

test('words on every banner have a contrast of at least 4.5', () => {
  const chosen = [...backgrounds, ...Object.values<any>(bonusBackgrounds).map((bonus) => bonus.colour)];
  const all = [...spaces.map((space: any) => [space.name, space.banner]), ['Good Call', GREEN], ...chosen.map((colour) => [colour, ownBanner(colour)])];
  for (const [name, view] of Object.entries<any>(skies)) all.push([name, view]);
  for (const [name, { back, ink }] of all) assert.ok(contrast(back, ink) >= 4.5, `${name}: ${contrast(back, ink).toFixed(2)}`);
});

const website = new URL('../../../apps/good-call/', import.meta.url);
const drawings = (file: string): Record<string, string> => JSON.parse(readFileSync(new URL(`src/data/${file}`, website), 'utf8'));

test('every space has a drawing of its own, and no space or group shows a character', () => {
  const drawn = spaces.map((space: any) => spaceArt[space.id]);
  for (const [i, svg] of drawn.entries()) assert.ok(svg?.length > 100, spaces[i].name);
  assert.equal(new Set(drawn).size, spaces.length);
  for (const id of ['surprise', 'mix', 'journey']) assert.ok(art[id]?.length > 100, id);
});

test('every group and section has its own drawing, and nobody a learner could choose is in one', () => {
  const all = { ...groupArt, ...sectionArt } as Record<string, string>;
  for (const id of Object.keys(sets)) assert.ok(all[id], `${id} has a drawing`);
  assert.deepEqual(Object.keys(groupArt).filter((id) => !(id in sets)), [], 'no drawing is left over');
  assert.equal(new Set(Object.values(all)).size, Object.keys(all).length, 'no two are the same');
  const people = Object.values(drawings('character-art.json'));
  assert.equal(new Set(people).size, characters.length, 'every character is different');
  for (const [id, art] of Object.entries(all)) {
    assert.ok(!people.includes(art), id);
    assert.ok(!/undefined|NaN|<image|href=|<script/.test(art), id);
    // Every shape is closed, so one drawing can't break the next.
    assert.equal((art.match(/<(path|circle|g)\b/g) ?? []).length, (art.match(/\/>|<\/g>/g) ?? []).length, `${id} is well formed`);
  }
});

test('Search has a tile for every group and section, once, under its space', () => {
  const list = shelves(() => true);
  assert.deepEqual(list.map((shelf: any) => shelf.space), mainSpaces.map((space: any) => space.id), 'in the order Home has them');
  const tiles = list.flatMap((shelf: any) => shelf.tiles);
  assert.equal(new Set(tiles.map((tile: any) => tile.id)).size, tiles.length);
  // Parenting has its own door, and isn't among the topics.
  for (const [id, set] of Object.entries(sets) as [string, any][]) assert.equal(tiles.some((tile: any) => tile.group === id), mainSpaces.some((space: any) => space.id === set.space), id);
  for (const shelf of list) {
    assert.equal(new Set(shelf.tiles.map((tile: any) => tile.name)).size, shelf.tiles.length, `${shelf.space}: every name is different`);
    for (const tile of shelf.tiles) {
      assert.equal(tile.space, shelf.space);
      assert.ok(tile.name.length <= 14, `${tile.name} fits on a small tile`);
      assert.ok(tile.blurb.length >= 10 && tile.blurb.length <= 32, `${tile.name}: "${tile.blurb}" is a few words`);
      assert.ok(tile.art, tile.name);
      if (tile.channel) assert.ok(isSection(tile.channel) && channels[tile.channel] && spaces.find((s: any) => s.id === tile.space).channels.includes(tile.channel), `${tile.channel} is there, and can be switched off`);
    }
  }
});

test('Search leaves out what someone cannot open', () => {
  const young = shelves((tile: any) => tile.space !== 'parenting' && tile.id !== 'porn' && tile.channel !== 'games');
  const tiles = young.flatMap((shelf: any) => shelf.tiles);
  assert.ok(tiles.length > 5);
  assert.ok(!young.some((shelf: any) => shelf.space === 'parenting'), 'no heading with nothing under it');
  assert.ok(!tiles.some((tile: any) => tile.id === 'porn' || tile.channel === 'games'));
  assert.deepEqual(shelves(() => false), []);
});
