import { test } from 'node:test';
import assert from 'node:assert/strict';
import { columnsIn, grown, LEXEND_HEIGHT, longestWord, textScale, textSize, wholeWords } from '../client/src/text-scale.ts';

// The website's type scale (0.75 to 2.25 rem) at the app's three text sizes.
const sizes = [16, 18, 21].flatMap((rem) => [0.75, 0.875, 1, 1.125, 1.25, 1.5, 1.875, 2.25].map((s) => s * rem));
const scales = [0.85, 1, 1.15, 1.3, 1.5, 1.8, 2];

test('nothing changes at the phone\'s normal text size, except tight lines on Android', () => {
  for (const size of sizes) assert.ok(Math.abs(grown(size, 1) - size) < 0.06);
  assert.equal(textSize(30, 1.12, 1, false).lineHeight, 34);
  assert.equal(textSize(30, 1.12, 1, true).lineHeight, 38);
  assert.equal(textSize(18, 1.65, 1, true).lineHeight, 30);
});

test('on Android a line always holds the whole letter, at every size', () => {
  for (const size of sizes) for (const scale of scales) for (const lh of [1, 1.12, 1.2, 1.65, 2]) {
    const { fontSize, lineHeight } = textSize(size, lh, scale, true);
    assert.ok(lineHeight >= fontSize * LEXEND_HEIGHT, `${size} at ${scale}`);
  }
});

test('reading text doubles, headings grow less, and a bigger size never ends up smaller than a smaller one', () => {
  assert.equal(grown(16, 2), 32);
  assert.ok(grown(33.75, 2) < 42);
  for (const rem of [16, 18, 21]) for (const scale of scales) {
    const row = [0.75, 0.875, 1, 1.125, 1.25, 1.5, 1.875, 2.25].map((s) => grown(s * rem, scale));
    row.forEach((v, i) => assert.ok(i === 0 || v >= row[i - 1] - 0.5, `${rem} at ${scale}: ${row}`));
    if (scale > 1) row.forEach((v, i) => assert.ok(v > grown([0.75, 0.875, 1, 1.125, 1.25, 1.5, 1.875, 2.25][i] * rem, 1)));
  }
});

test('the phone\'s setting is kept within what the screens hold', () => {
  assert.equal(textScale(undefined), 1);
  assert.equal(textScale(0), 1);
  assert.equal(textScale(3.1), 2);
  assert.equal(textScale(0.5), 0.85);
});

test('a grid keeps two columns on any phone, and drops to one for much larger text', () => {
  assert.equal(columnsIn(278, 16, 122, 1).columns, 2);
  assert.equal(columnsIn(278, 16, 122, 1.3).columns, 2);
  assert.equal(columnsIn(370, 16, 122, 2).columns, 1);
  assert.equal(columnsIn(612, 16, 122, 1).columns, 4);
  for (const scale of scales) for (const inner of [278, 333, 370, 612]) {
    const { columns, width } = columnsIn(inner, 16, 122, scale);
    assert.ok(columns * width + 16 * (columns - 1) <= inner);
  }
});

test('a name shrinks only as far as its longest word needs, and never grows', () => {
  assert.equal(wholeWords(16, 'Money', 200), 16);
  for (const name of ['Relationships', 'Opportunities', 'Questionnaires', 'Adult sites']) for (const room of [80, 110, 160]) for (const spacing of [0.01, 0.05]) {
    const size = wholeWords(30, name, room, spacing);
    assert.ok(size * longestWord(name, spacing) <= room && size <= 30, `${name} in ${room}: ${size}`);
  }
  // Two words can wrap, so only the longer one counts.
  assert.equal(longestWord('Adult sites'), longestWord('Adult'));
});

test('words joined by a fixed space are fitted together, on one line', () => {
  const apart = longestWord('Surprise me');
  const together = longestWord('Surprise\u00a0me');
  assert.equal(apart, longestWord('Surprise'));
  assert.ok(together > apart + longestWord('me'));
  assert.ok(wholeWords(22.5, 'Surprise\u00a0me', 127) * together <= 127);
});
