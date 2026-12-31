// The age group comes from a date of birth (apps/good-call/src/lib/ages.ts), on the website
// and in the app alike.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ageFrom, ageNow, bandFor, changeAge, mustWait, readBirth, waitUntil, yearsOld, type KeptAge } from '../../../apps/good-call/src/lib/ages.ts';

const day = (text: string) => {
  const [y, m, d] = text.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
};
const today = day('2026-12-30');
const born = (text: string) => {
  const [y, m, d] = text.split('-');
  return readBirth(d, m, y, today)!;
};

test('only real dates of birth are read', () => {
  assert.equal(readBirth('30', '12', '2010', today)?.getFullYear(), 2010);
  for (const month of ['3', '03', 'mar', 'Mar', 'March', ' march ']) assert.equal(readBirth('9', month, '2010', today)?.getMonth(), 2, month);
  assert.ok(readBirth('29', '2', '2012', today), 'a leap day');
  assert.ok(readBirth('30', '12', '2026', today), 'today');
  for (const [d, m, y, why] of [
    ['29', '2', '2011', 'not a leap year'],
    ['31', '4', '2010', 'April has 30 days'],
    ['0', '1', '2010', 'no day 0'],
    ['1', '13', '2010', 'no month 13'],
    ['1', '0', '2010', 'no month 0'],
    ['1', 'xyz', '2010', 'not a month'],
    ['1', '1', '10', 'two digits'],
    ['', '', '', 'empty'],
    ['1', '1', '1900', 'over 120'],
    ['31', '12', '2026', 'tomorrow'],
    ['1e1', '1', '2010', 'not a number as people write it'],
  ])
    assert.equal(readBirth(d, m, y, today), undefined, why);
});

test('ages turn on the birthday itself', () => {
  assert.equal(yearsOld(born('2010-12-30'), today), 16);
  assert.equal(yearsOld(born('2010-12-31'), today), 15);
  assert.equal(yearsOld(born('2010-01-01'), today), 16);
  assert.deepEqual([12, 13, 15, 16, 17, 18, 90].map(bandFor), [undefined, '13to15', '13to15', '16to17', '16to17', 'adult', 'adult']);
  // Born on 29 February: 18 on 1 March 2030, not the day before.
  const leap = readBirth('29', '2', '2012', today)!;
  assert.equal(yearsOld(leap, day('2030-02-28')), 17);
  assert.equal(yearsOld(leap, day('2030-03-01')), 18);
});

test('what is kept: the group, and the day they move up', () => {
  assert.deepEqual(ageFrom(born('2012-05-04'), today), { age: '13to15', until: '2028-05-04' });
  assert.deepEqual(ageFrom(born('2009-05-04'), today), { age: '16to17', until: '2027-05-04' });
  assert.deepEqual(ageFrom(born('1990-05-04'), today), { age: 'adult' });
  assert.equal(ageFrom(born('2014-05-04'), today), undefined);
});

test('they move up by themselves on their birthday', () => {
  const kept: KeptAge = { age: '13to15', until: '2028-05-04' };
  assert.deepEqual(ageNow(kept, day('2028-05-03')), kept);
  assert.deepEqual(ageNow(kept, day('2028-05-04')), { age: '16to17', until: '2030-05-04' });
  assert.deepEqual(ageNow(kept, day('2030-05-03')), { age: '16to17', until: '2030-05-04' });
  assert.deepEqual(ageNow(kept, day('2030-05-04')), { age: 'adult' });
  assert.deepEqual(ageNow({ age: '16to17' }, day('2040-01-01')), { age: '16to17' }, 'without a day, they stay');
  // Whatever else is kept with it stays.
  assert.deepEqual(ageNow({ ...kept, mode: 'trial' } as KeptAge, day('2030-05-04')), { age: 'adult', mode: 'trial' });
});

test('changing age: down at any time, up once in 30 days, and never below 13', () => {
  const teen: KeptAge = { age: '13to15', until: '2028-05-04' };
  assert.deepEqual(changeAge(teen, born('2012-01-01'), today), { result: 'same', kept: { age: '13to15', until: '2028-01-01' } });
  const up = changeAge(teen, born('1990-01-01'), today);
  assert.deepEqual(up, { result: 'changed', kept: { age: 'adult', raised: '2026-12-30' } });
  assert.ok(up.result === 'changed');
  const down = changeAge(up.kept, born('2012-01-01'), today);
  assert.deepEqual(down, { result: 'changed', kept: { age: '13to15', until: '2028-01-01', raised: '2026-12-30' } });
  assert.ok(down.result === 'changed');
  // Going down first does not open the way up again.
  assert.deepEqual(changeAge(down.kept, born('1990-01-01'), today), { result: 'locked', until: '2027-01-29' });
  assert.equal(changeAge(down.kept, born('1990-01-01'), day('2027-01-28')).result, 'locked');
  assert.equal(changeAge(down.kept, born('1990-01-01'), day('2027-01-29')).result, 'changed');
  assert.deepEqual(changeAge(up.kept, born('2020-01-01'), today), { result: 'young' });
});

test('someone too young has to wait before giving another date', () => {
  assert.equal(waitUntil(today), '2026-12-31');
  assert.equal(mustWait('2026-12-31', today), true);
  assert.equal(mustWait('2026-12-31', day('2026-12-31')), false);
  assert.equal(mustWait(null, today), false);
  assert.equal(mustWait('nonsense', today), false);
});
