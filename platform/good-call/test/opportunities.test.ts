import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanOpportunities, newestCheck, openTo, timeLeft } from '../client/src/opportunities.ts';
import { lib } from '../server/scripts/website-content.ts';

const { opportunities } = await lib('opportunities.ts');

const one = { ...opportunities[0], id: 'one', opens: undefined, minAge: 16, closes: '2027-01-07T23:59:00Z' };
const at = (text: string) => new Date(text).getTime();

test('every opportunity on the website passes the check the app makes when it reads the list', () => {
  assert.equal(cleanOpportunities(JSON.parse(JSON.stringify(opportunities))).length, opportunities.length);
});

test('a broken or unsafe entry is left out, and the rest stay', () => {
  const bad = [null, 7, 'text', {}, { ...one, url: 'http://example.org' }, { ...one, url: 'javascript:alert(1)' }, { ...one, kind: 'other' }, { ...one, closes: 'soon' }, { ...one, title: undefined }, { ...one, minAge: '16' }, { ...one, opens: 'later' }, { ...one, title: 'x'.repeat(600) }];
  assert.deepEqual(cleanOpportunities([...bad, one]).map((o) => o.id), ['one']);
  for (const list of [undefined, null, {}, 'x', 5]) assert.deepEqual(cleanOpportunities(list), []);
});

test('only what is open to this age shows, the nearest deadline first', () => {
  const list = [{ ...one, id: 'late', closes: '2027-02-01T23:59:00Z' }, one, { ...one, id: 'gone', closes: '2026-12-01T23:59:00Z' }, { ...one, id: 'adults', minAge: 18 }];
  const now = at('2026-12-30T12:00:00');
  assert.deepEqual(openTo(list, 16, now).map((o) => o.id), ['one', 'late']);
  assert.equal(openTo(list, 18, now).length, 3);
  assert.equal(openTo(list, 13, now).length, 0);
});

test('the time left is counted in calendar days', () => {
  const closes = '2027-01-07T17:00:00';
  const left = (now: string) => timeLeft({ closes }, at(now));
  assert.deepEqual(left('2026-12-30T23:00:00'), { text: '8 days left', soon: false });
  assert.deepEqual(left('2026-12-31T00:30:00'), { text: '7 days left', soon: true });
  assert.equal(left('2027-01-06T23:59:00').text, 'Closes tomorrow');
  assert.equal(left('2027-01-07T08:00:00').text, 'Closes today');
  assert.equal(timeLeft({ closes, opens: '2027-01-02T09:00:00' }, at('2026-12-30T12:00:00')).text, 'Not open yet');
});

test('a list is as new as its newest check', () => {
  assert.equal(newestCheck([{ ...one, checked: '2026-12-29' }, { ...one, checked: '2026-12-30' }]), '2026-12-30');
  assert.equal(newestCheck([]), '');
});
