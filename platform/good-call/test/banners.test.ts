// The coloured banners and the wall of tiles on Search, which the website and the app both
// draw: words that can be read on every colour, a different face for each, and nothing missing. And that the
// character someone chose is never on anything else.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { lib } from '../server/scripts/website-content.ts';

const { GREEN, luminance, ownBanner } = await lib('banners.ts');
const { groupIcon, pictureOf, wall } = await lib('explore.ts');
const { art, spaceArt } = await lib('space-art.ts');
const { skies } = await lib('sky.ts');
const { castFile, characters, isCharacter } = await lib('characters.ts');
const { spaces, channels, isSection } = await lib('spaces.ts');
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
  for (const space of spaces) assert.equal(space.face, undefined);
  for (const id of Object.keys(sets)) assert.ok(groupIcon(id), `${id} has an icon`);
});

test('the people on Search are each there once, and are nobody a learner can choose', () => {
  const cast = drawings('cast-art.json');
  const chosen = new Set(Object.values(drawings('character-art.json')));
  const faces = Object.keys(sets).map((id) => pictureOf(id).face).filter(Boolean);
  assert.equal(new Set(faces).size, faces.length, 'nobody appears twice');
  assert.equal(faces.length, Object.keys(cast).length, 'everyone drawn is used');
  for (const face of faces) {
    assert.ok(!isCharacter(face), `${face} can't be chosen`);
    assert.ok(cast[face] && !chosen.has(cast[face]), `${face} is drawn, and drawn differently`);
    assert.ok(existsSync(new URL(`public${castFile(face)}`, website)), `${face} has a file`);
  }
  assert.equal(characters.length, chosen.size, 'every character is different');
  for (const id of Object.keys(sets)) assert.ok(pictureOf(id).face || pictureOf(id).icon, `${id} has a face or an icon`);
});

test('the wall has a tile for every group and section, once, with colours mixed', () => {
  const all = wall(() => true);
  const ids = all.map((tile: any) => tile.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of Object.keys(sets)) assert.ok(ids.includes(id), id);
  assert.deepEqual(all.slice(0, spaces.length).map((tile: any) => tile.space), spaces.map((space: any) => space.id), 'one from each space first');
  for (const tile of all) {
    assert.ok(tile.name.length <= 14, `${tile.name} fits on a small tile`);
    if (tile.channel) assert.ok(isSection(tile.channel) && channels[tile.channel], `${tile.channel} can be switched off`);
  }
  // Side by side, two of the same colour only when nothing else is left.
  const pairs = all.slice(1).filter((tile: any, i: number) => tile.space === all[i].space).length;
  assert.ok(pairs <= 2, `${pairs} neighbours share a colour`);
});

test('the wall leaves out what someone cannot open', () => {
  const young = wall((tile: any) => tile.space !== 'parenting' && tile.id !== 'porn' && tile.channel !== 'games');
  assert.ok(young.length > 5);
  assert.ok(!young.some((tile: any) => tile.space === 'parenting' || tile.id === 'porn' || tile.channel === 'games'));
  assert.deepEqual(wall(() => false), []);
});
