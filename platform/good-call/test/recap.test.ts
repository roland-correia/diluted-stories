// What comes back in a recap, and when (apps/good-call/src/lib/recap.ts).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import '../server/scripts/website-hooks.ts';

const lib = (file: string) => import(new URL(`../../../apps/good-call/src/lib/${file}.ts`, import.meta.url).href);
type Call = 'best' | 'okay' | 'risky';
interface Recaps {
  items: Record<string, { due: string; run: number; last?: Call }>;
  days: string[];
}
interface Due {
  id: string;
  module: string;
  last: Call;
}
const r = (await lib('recap')) as {
  emptyRecaps(): Recaps;
  cleanRecaps(saved: unknown): Recaps;
  answeredFirst(recaps: Recaps, id: string, call: Call, today: string): Recaps;
  answeredAgain(recaps: Recaps, id: string, before: Call, call: Call, today: string): Recaps;
  forgotten(recaps: Recaps, ids: string[]): Recaps;
  finishedRecap(recaps: Recaps, today: string): Recaps;
  recapOf(modules: { key: string; ids: string[] }[], progress: Record<string, { call: Call }>, recaps: Recaps, today: string): Due[];
  recapOrder(id: string, usual: number[], seed: string): number[];
  recapEnd(results: { last: Call; now: Call }[]): { title: string; text: string };
};
const { addDays } = (await lib('game')) as { addDays(day: string, n: number): string };
const { isPrivate, quiet } = (await lib('private')) as { isPrivate(key: string): boolean; quiet: Record<string, true | string[]> };

const today = '2027-03-10';
const modules = [
  { key: 'money/budget', ids: ['m/1', 'm/2', 'm/3'] },
  { key: 'work/rights', ids: ['w/1', 'w/2'] },
  { key: 'skills/ai', ids: ['s/1'] },
];
const said = (calls: Record<string, Call>) => Object.fromEntries(Object.entries(calls).map(([id, call]) => [id, { call }]));

test('a day some days later, over months, years and clock changes', () => {
  assert.equal(addDays('2027-03-10', 7), '2027-03-17');
  assert.equal(addDays('2027-12-30', 7), '2028-01-06');
  assert.equal(addDays('2028-02-28', 2), '2028-03-01');
  assert.equal(addDays('2027-03-27', 2), '2027-03-29');
  assert.equal(addDays('2027-10-30', 2), '2027-11-01');
});

test('a good call comes back after a week, and one that could be better after two days', () => {
  let recaps = r.answeredFirst(r.emptyRecaps(), 'm/1', 'best', today);
  recaps = r.answeredFirst(recaps, 'm/2', 'okay', today);
  recaps = r.answeredFirst(recaps, 'm/3', 'risky', today);
  assert.deepEqual(recaps.items, { 'm/1': { due: '2027-03-17', run: 1 }, 'm/2': { due: '2027-03-12', run: 0 }, 'm/3': { due: '2027-03-12', run: 0 } });
});

test('each good call waits longer, a miss starts again, and in the end it has stuck', () => {
  const progress = said({ 'm/1': 'best', 'w/1': 'best', 's/1': 'best' });
  const others = { 'w/1': { due: today, run: 0 }, 's/1': { due: today, run: 0 } };
  let recaps = { ...r.answeredFirst(r.emptyRecaps(), 'm/1', 'best', today) };
  const gaps: number[] = [];
  for (let i = 0; i < 2; i++) {
    const day = recaps.items['m/1'].due;
    recaps = r.answeredAgain(recaps, 'm/1', 'best', 'best', day);
    gaps.push((Date.parse(recaps.items['m/1'].due) - Date.parse(day)) / 86_400_000);
  }
  assert.deepEqual(gaps, [21, 60]);
  const missed = r.answeredAgain(recaps, 'm/1', 'best', 'okay', '2027-06-20');
  assert.deepEqual(missed.items['m/1'], { due: '2027-06-22', run: 0, last: 'okay' });
  // Still in the queue at two months, and out of it once that has gone well too.
  const last = recaps.items['m/1'].due;
  assert.ok(r.recapOf(modules, progress, { ...recaps, items: { ...recaps.items, ...others } }, last).some((d) => d.id === 'm/1'));
  recaps = r.answeredAgain(recaps, 'm/1', 'best', 'best', last);
  assert.deepEqual(r.recapOf(modules, progress, { ...recaps, items: { ...recaps.items, ...others } }, '2031-01-01'), []);
});

test('an answer from before there was a recap can come back straight away, and counts for its first call', () => {
  const progress = said({ 'm/1': 'best', 'w/1': 'okay', 's/1': 'best' });
  const due = r.recapOf(modules, progress, r.emptyRecaps(), today);
  assert.equal(due.length, 3);
  assert.equal(due[0].id, 'w/1', 'what could have been better comes first');
  assert.deepEqual(due.map((d) => d.last).sort(), ['best', 'best', 'okay']);
  assert.equal(r.answeredAgain(r.emptyRecaps(), 'm/1', 'best', 'best', today).items['m/1'].run, 2);
  assert.equal(r.answeredAgain(r.emptyRecaps(), 'w/1', 'okay', 'best', today).items['w/1'].run, 1);
});

test('there is no recap until three are ready, and never one that is not due or not answered', () => {
  assert.deepEqual(r.recapOf(modules, {}, r.emptyRecaps(), today), []);
  assert.deepEqual(r.recapOf(modules, said({ 'm/1': 'best', 'w/1': 'best' }), r.emptyRecaps(), today), []);
  const progress = said({ 'm/1': 'best', 'm/2': 'best', 'w/1': 'best', 's/1': 'best' });
  const later = { items: { 's/1': { due: addDays(today, 1), run: 1 }, 'm/2': { due: addDays(today, 1), run: 1 } }, days: [] };
  assert.deepEqual(r.recapOf(modules, progress, later, today), []);
  assert.equal(r.recapOf(modules, progress, later, addDays(today, 1)).length, 3);
});

test('the three come from different modules where they can, and the longest wait goes first', () => {
  const progress = said({ 'm/1': 'okay', 'm/2': 'okay', 'm/3': 'okay', 'w/1': 'best', 's/1': 'best' });
  assert.deepEqual(new Set(r.recapOf(modules, progress, r.emptyRecaps(), today).map((d) => d.module)).size, 3);
  // Only two modules have anything: the third question comes from one of them.
  const two = said({ 'm/1': 'best', 'm/2': 'best', 'w/1': 'best' });
  assert.equal(r.recapOf(modules, two, r.emptyRecaps(), today).length, 3);
  const waited = { items: { 'm/1': { due: '2027-03-09', run: 1 }, 'm/2': { due: '2027-02-01', run: 1 }, 'w/1': { due: '2027-03-01', run: 1 }, 's/1': { due: '2027-03-05', run: 1 } }, days: [] };
  assert.deepEqual(r.recapOf(modules, said({ 'm/1': 'best', 'm/2': 'best', 'w/1': 'best', 's/1': 'best' }), waited, today).map((d) => d.id), ['m/2', 'w/1', 's/1']);
});

test('the same three all day, so leaving and coming back changes nothing', () => {
  const progress = said({ 'm/1': 'best', 'm/2': 'best', 'm/3': 'best', 'w/1': 'best', 'w/2': 'best', 's/1': 'best' });
  const ask = (day: string) => r.recapOf(modules, progress, r.emptyRecaps(), day).map((d) => d.id).join();
  assert.equal(ask(today), ask(today));
  const days = new Set(Array.from({ length: 30 }, (_, i) => ask(addDays(today, i))));
  assert.ok(days.size > 3, 'and not the same three every day');
});

test('a private module never comes back, however it went', () => {
  const hidden = Object.entries(quiet).flatMap(([set, which]) => (which === true ? [`${set}/any`] : which.map((module) => `${set}/${module}`)));
  assert.ok(hidden.length > 10 && hidden.every((key) => isPrivate(key)));
  const list = [...hidden.map((key, i) => ({ key, ids: [`p/${i}/1`, `p/${i}/2`, `p/${i}/3`] })), ...modules];
  const progress = Object.fromEntries(list.flatMap((m) => m.ids.map((id) => [id, { call: 'risky' as Call }])));
  for (let i = 0; i < 60; i++) for (const due of r.recapOf(list, progress, r.emptyRecaps(), addDays(today, i))) assert.ok(!isPrivate(due.module), due.module);
});

test('the answers come back in a new order, every time, and none goes missing', () => {
  for (let n = 2; n <= 4; n++) {
    const usual = Array.from({ length: n }, (_, i) => i);
    for (let i = 0; i < 200; i++) {
      const order = r.recapOrder(`q/${i}`, usual, addDays(today, i));
      assert.notDeepEqual(order, usual);
      assert.deepEqual([...order].sort(), usual);
    }
  }
});

test('a module started again is new: its questions wait their turn', () => {
  const recaps = r.forgotten({ items: { 'm/1': { due: today, run: 2 }, 'w/1': { due: today, run: 1 } }, days: [today] }, ['m/1', 'm/2']);
  assert.deepEqual(recaps, { items: { 'w/1': { due: today, run: 1 } }, days: [today] });
});

test('one a day at most, however many are ready', () => {
  const progress = said({ 'm/1': 'okay', 'm/2': 'okay', 'm/3': 'okay', 'w/1': 'okay', 'w/2': 'okay', 's/1': 'okay' });
  const done = r.finishedRecap(r.emptyRecaps(), today);
  assert.deepEqual(r.recapOf(modules, progress, done, today), []);
  assert.equal(r.recapOf(modules, progress, done, addDays(today, 1)).length, 3);
});

test('a finished day is kept once', () => {
  const once = r.finishedRecap(r.emptyRecaps(), today);
  assert.deepEqual(r.finishedRecap(once, today).days, [today]);
  assert.deepEqual(r.finishedRecap(once, addDays(today, 1)).days, [today, addDays(today, 1)]);
});

test('anything damaged in what was saved is left out', () => {
  for (const bad of [null, undefined, 'x', 3, [], { items: [], days: {} }, { items: null, days: null }]) assert.deepEqual(r.cleanRecaps(bad), r.emptyRecaps());
  const mixed = { items: { a: { due: today, run: 2, last: 'best' }, b: { due: 'soon', run: 1 }, c: null, d: { due: today, run: -4, last: 'great' } }, days: [today, today, 'x', 5] };
  assert.deepEqual(r.cleanRecaps(mixed), { items: { a: { due: today, run: 2, last: 'best' }, d: { due: today, run: 0 } }, days: [today] });
});

test('the end says what happened beside last time, and is true in every case', () => {
  const calls: Call[] = ['best', 'okay', 'risky'];
  const all = calls.flatMap((a) => calls.map((b) => ({ last: a, now: b })));
  for (const one of all) for (const two of all) for (const three of all) {
    const results = [one, two, three];
    const now = results.filter((x) => x.now === 'best').length;
    const before = results.filter((x) => x.last === 'best').length;
    const { title, text } = r.recapEnd(results);
    if (now === 3) assert.equal(title, 'All good calls');
    else if (now) assert.equal(title, `${now} of 3 good calls`);
    assert.equal(text.includes('better than last time'), now > before);
    assert.equal(text.includes('The same as last time'), now === before && now < 3);
    assert.equal(text.includes('in two days'), now < 3);
    assert.equal(text.includes('The one that'), now === 2);
    assert.ok(!/[–—]|!/.test(title + text));
  }
});
