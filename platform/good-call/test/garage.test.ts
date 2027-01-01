// The garage: every part has its drawing, a spot that can be tapped, and everything there is
// to say about it, and it leads to a module that exists. And that its pictures move as they
// should: whole rounds, for a few seconds, on the website and in the app alike.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lib } from '../server/scripts/website-content.ts';

const { bays, garageSources, parts, partById, PRICED_ON, SAID } = await lib('driving/garage.ts');
const { bayArt, partArt } = await lib('driving/garage-art.ts');
const { HIGH, placeAt, playsFor, track, WIDE } = await lib('driving/layers.ts');
const { lamps } = await lib('driving/pictures.ts');
const { categories } = await lib('site.ts');
const { find, findable } = await lib('find.ts');

test('every part has its own address, a one-word name and a drawing', () => {
  assert.equal(new Set(parts.map((p: any) => p.id)).size, parts.length);
  for (const one of [...bays, ...parts]) assert.match(one.name, /^[A-Z][a-z]+$/, one.id);
  for (const bay of bays) assert.equal(new Set(bay.parts.map((p: any) => p.name)).size, bay.parts.length, bay.id);
  assert.deepEqual(Object.keys(partArt).sort(), parts.map((p: any) => p.id).sort());
  assert.deepEqual(Object.keys(bayArt).sort(), bays.map((b: any) => b.id).sort());
  assert.equal(partById('brakes').name, 'Brakes');
});

test('every part can be tapped on the smallest phone without hitting the one beside it', () => {
  for (const bay of bays) {
    assert.deepEqual(Object.keys(bay.spots).sort(), bay.parts.map((p: any) => p.id).sort(), bay.id);
    const spots = Object.entries(bay.spots) as [string, [number, number]][];
    for (const [id, [x, y]] of spots) {
      assert.ok(x >= 18 && x <= WIDE - 18 && y >= 18 && y <= HIGH - 18, `${bay.id}/${id} is too close to the edge`);
      for (const [other, [ox, oy]] of spots) if (other !== id) assert.ok(Math.hypot(x - ox, y - oy) >= 36, `${id} and ${other} are ${Math.round(Math.hypot(x - ox, y - oy))} apart`);
    }
  }
});

test('every part says all there is to say, in short, whole sentences', () => {
  for (const part of parts) {
    assert.ok(part.looks.length > 15, `${part.id}: what it looks like`);
    const said = SAID.map(({ key }: any) => part[key]).filter(Boolean);
    assert.ok(part.does && part.check && part.watch, part.id);
    for (const text of [...said, ...(part.test ?? []).map((t: any) => t.say)]) {
      assert.match(text, /[.!?]$/, `${part.id}: ${text}`);
      assert.doesNotMatch(text, /[–—“”‘’]|  /, `${part.id}: ${text}`);
      assert.ok(text.split(/\s+/).length <= 45, `${part.id}: ${text}`);
      for (const sentence of text.split(/(?<=[.!?])\s/)) assert.ok(sentence.split(/\s+/).length <= 24, `${part.id}: ${sentence}`);
    }
    for (const { ask } of part.test ?? []) assert.match(ask, /\?$|^As you drive, .*\.$/, `${part.id}: ${ask}`);
  }
  // Every question an examiner can ask, before and while driving, is somewhere in here.
  assert.ok(parts.flatMap((p: any) => p.test ?? []).length >= 20);
});

test('every part leads somewhere real', () => {
  for (const part of parts) {
    if (part.lamp) assert.ok(lamps[part.lamp], `${part.id}: ${part.lamp}`);
    const [group, module] = (part.module ?? '').split('/');
    if (part.module) assert.ok(categories[group]?.[module], `${part.id}: ${part.module}`);
  }
  for (const { name, url } of garageSources) assert.ok(name && url.startsWith('https://'), url);
  assert.ok(PRICED_ON <= new Date().toISOString().slice(0, 10));
});

test('people find a part by the words they use', () => {
  const items = parts.map((p: any) => ({ ...findable(p.name, p.also, 'car part'), id: p.id }));
  const first = (words: string) => find(words, items).items[0]?.id;
  for (const [words, id] of [['brake pads', 'brakes'], ['flat battery', 'battery'], ['antifreeze', 'coolant'], ['dipstick', 'oil'], ['catalytic converter', 'converter'], ['cam belt', 'belt'], ['demister', 'heater']]) assert.equal(first(words), id, words);
});

test('a picture moves for a few seconds, in whole rounds, and ends as it began', () => {
  for (const part of parts) {
    const moving = partArt[part.id].filter((layer: any) => layer.move);
    const total = playsFor(partArt[part.id]);
    if (!moving.length) {
      assert.equal(total, 0);
      continue;
    }
    assert.ok(total >= 8 && total < 16, `${part.id}: ${total}`);
    for (const { move } of moving) {
      const rounds = total / move.seconds;
      assert.ok(Math.abs(rounds - Math.round(rounds)) < 0.01, `${part.id}: ${move.seconds} seconds doesn't go into ${total}`);
      const at = move.moments.map((moment: any) => moment.at);
      assert.deepEqual(at, [...at].sort((a, b) => a - b), part.id);
      assert.ok(at[0] >= 0 && at.at(-1) <= 1, part.id);
      const [from, to] = [placeAt(move.moments, 0), placeAt(move.moments, 1)];
      // Nothing jumps when it rests, unless it can't be seen at that moment. Something that turns may stop a few whole teeth on.
      if (from.show > 0 && to.show > 0) for (const what of ['x', 'y', 'size'] as const) assert.ok(Math.abs(from[what] - to[what]) < 0.01, `${part.id}: ${what} goes from ${from[what]} to ${to[what]}`);
    }
  }
});

test('the app and the website put a moving layer in the same place', () => {
  const moments = [{ at: 0.2, x: 10 }, { at: 0.6, x: 30, show: 0 }, { at: 1, show: 1 }];
  assert.deepEqual(track(moments, 'x'), { at: [0, 0.2, 0.6, 1], to: [10, 10, 30, 30] });
  assert.deepEqual(track(moments, 'turn'), { at: [], to: [] });
  assert.equal(placeAt(moments, 0).x, 10);
  assert.equal(placeAt(moments, 0.4).x, 20);
  assert.equal(placeAt(moments, 0.9).x, 30);
  assert.equal(placeAt(moments, 0.8).show.toFixed(3), '0.500');
  assert.equal(placeAt(moments, 0.4).size, 1);
});
