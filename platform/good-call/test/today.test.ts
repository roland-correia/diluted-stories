// Home: the greeting and the sky by the time of day, and how long an opportunity has left. The
// website and the app both use these. What is picked for the week is in games.test.ts.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lib } from '../server/scripts/website-content.ts';

const { greeting, skies, skyArt, skyAt, sunArt } = await lib('sky.ts');
const { daysUntil, timeLeft } = await lib('today.ts');

const at = (hour: number, minute = 0) => new Date(2027, 0, 5, hour, minute);

test('the greeting and the sky change at 5am, noon and 5pm', () => {
  for (const [hour, minute, sky] of [[0, 0, 'evening'], [4, 59, 'evening'], [5, 0, 'morning'], [11, 59, 'morning'], [12, 0, 'afternoon'], [16, 59, 'afternoon'], [17, 0, 'evening'], [23, 59, 'evening']] as const) {
    assert.equal(skyAt(at(hour, minute)), sky, `${hour}:${minute}`);
    assert.equal(greeting(at(hour, minute)), `Good ${sky}`);
  }
  for (const sky of Object.keys(skies)) for (const drawing of [skyArt(sky), sunArt(sky)]) assert.ok(drawing.startsWith('<') && !/undefined|NaN/.test(drawing), sky);
});

test('days are counted by the calendar, not by hours', () => {
  assert.equal(daysUntil(new Date(2027, 0, 6, 0, 5).toISOString(), at(23, 55)), 1);
  assert.equal(timeLeft(new Date(2027, 0, 5, 23, 59).toISOString(), at(8)), 'Closes today');
  assert.equal(timeLeft(new Date(2027, 0, 6, 9).toISOString(), at(23)), 'Closes tomorrow');
  assert.equal(timeLeft(new Date(2027, 0, 14, 9).toISOString(), at(23)), '9 days left');
});
