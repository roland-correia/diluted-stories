// The coloured banners and the wall of tiles on Search, which the website and the app both
// draw: words that can be read on every colour, a different face for each, and nothing missing.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lib } from '../server/scripts/website-content.ts';

const { GREEN, luminance, ownBanner } = await lib('banners.ts');
const { pictureOf, wall } = await lib('explore.ts');
const { characters, isCharacter } = await lib('characters.ts');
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
  for (const [name, { back, ink }] of all) assert.ok(contrast(back, ink) >= 4.5, `${name}: ${contrast(back, ink).toFixed(2)}`);
});

test('every space and every group has its own picture', () => {
  const faces = [...spaces.map((space: any) => space.face), ...Object.values<any>(sets).map((set) => set.face).filter(Boolean)];
  for (const face of faces) assert.ok(isCharacter(face), `${face} is a character`);
  assert.equal(new Set(faces).size, faces.length, 'nobody appears twice');
  assert.ok(faces.length <= characters.length);
  for (const id of Object.keys(sets)) {
    const { face, icon } = pictureOf(id);
    assert.ok(face || icon, `${id} has a face or an icon`);
  }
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
