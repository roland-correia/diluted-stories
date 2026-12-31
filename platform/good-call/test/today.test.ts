// Home: the greeting and the sky by the time of day, and what is picked for today. The website
// and the app both use these.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lib } from '../server/scripts/website-content.ts';

const { greeting, skies, skyArt, skyAt, sunArt } = await lib('sky.ts');
const { closingSoon, daysUntil, pickOfDay, timeLeft } = await lib('today.ts');

const at = (hour: number, minute = 0) => new Date(2027, 0, 5, hour, minute);

test('the greeting and the sky change at 5am, noon and 5pm', () => {
  for (const [hour, minute, sky] of [[0, 0, 'evening'], [4, 59, 'evening'], [5, 0, 'morning'], [11, 59, 'morning'], [12, 0, 'afternoon'], [16, 59, 'afternoon'], [17, 0, 'evening'], [23, 59, 'evening']] as const) {
    assert.equal(skyAt(at(hour, minute)), sky, `${hour}:${minute}`);
    assert.equal(greeting(at(hour, minute)), `Good ${sky}`);
  }
  for (const sky of Object.keys(skies)) for (const drawing of [skyArt(sky), sunArt(sky)]) assert.ok(drawing.startsWith('<') && !/undefined|NaN/.test(drawing), sky);
});

test("the day's pick is the same all day, and goes through the whole list before any comes again", () => {
  const list = ['a', 'b', 'c', 'd'];
  assert.equal(pickOfDay(list, at(0, 1)), pickOfDay(list, at(23, 59)));
  const days = list.map((_, i) => pickOfDay(list, new Date(2027, 0, 5 + i, 9)));
  assert.deepEqual([...days].sort(), list);
  // Over the change to summer time, no day is missed or repeated.
  const spring = [27, 28, 29, 30].map((day) => pickOfDay(list, new Date(2027, 2, day, 0, 30)));
  assert.deepEqual([...spring].sort(), list);
  assert.equal(pickOfDay([], at(9)), undefined);
});

test('days are counted by the calendar, not by hours', () => {
  assert.equal(daysUntil(new Date(2027, 0, 6, 0, 5).toISOString(), at(23, 55)), 1);
  assert.equal(timeLeft(new Date(2027, 0, 5, 23, 59).toISOString(), at(8)), 'Closes today');
  assert.equal(timeLeft(new Date(2027, 0, 6, 9).toISOString(), at(23)), 'Closes tomorrow');
  assert.equal(timeLeft(new Date(2027, 0, 14, 9).toISOString(), at(23)), '9 days left');
});

test('the opportunity for today is open, with time to apply where there is one', () => {
  const now = at(10);
  const closes = (day: number, more = {}) => ({ closes: new Date(2027, 0, day, 17).toISOString(), ...more });
  const [gone, tomorrow, week, later] = [closes(4), closes(6), closes(12), closes(30)];
  assert.equal(closingSoon([gone, later, week, tomorrow], now), week);
  assert.equal(closingSoon([gone, later], now), later, 'the next to close when none is within two weeks');
  assert.equal(closingSoon([gone], now), undefined);
  assert.equal(closingSoon([closes(12, { opens: new Date(2027, 0, 8).toISOString() })], now), undefined, 'not open yet');
});
