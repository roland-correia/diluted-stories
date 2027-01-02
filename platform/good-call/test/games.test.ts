// The games (apps/good-call/src/lib/games), which the website and the app both run.
// Thousands of made questions are checked by working them out again another way, so a
// question can never have two right answers, or none.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const lib = (file: string) => import(pathToFileURL(resolve(import.meta.dirname, '../../../apps/good-call/src/lib', file)).href);
const g = await lib('games/index.ts');
const p = await lib('games/practice.ts');
const { sameFigure } = await lib('games/patterns.ts');
const { sets, categories } = await lib('site.ts');
const { spaces } = await lib('spaces.ts');
const { takeaways } = await lib('takeaways.ts');
const w = await lib('week.ts');
const stopping = await lib('games/stopping.ts');
const signs = await lib('games/signs.ts');
const hazards = await lib('games/hazards.ts');
const marks = await lib('games/hazard-marks.ts');
const driving = await lib('driving/garage.ts');
const st = await lib('games/stories.ts');
const { wagesOn } = await lib('wages.ts');

// The word games are given their words before they start, as the pages and the app do.
for (const space of spaces) {
  const words = Object.entries(takeaways as Record<string, { words: { term: string; meaning: string }[] }>).flatMap(([key, { words }]) => {
    const group = key.split('/')[0];
    return sets[group].space === space.id ? words.map((word) => ({ ...word, group, ages: [13, 16, 18] })) : [];
  });
  g.setWords(`words-${space.id}`, words);
}

const SEEDS = 400;
const LEVELS = [1, 2, 3];
const today = '2026-12-30';
const perSpace = (id: string) => g.games.filter((game: any) => game.space === id);

function* made(game: string, seeds = SEEDS) {
  for (const level of LEVELS) for (const skill of g.skillsAt(game, level)) for (let i = 0; i < seeds; i++) yield g.makeQuestion(game, skill, level, `t${i}`);
}
const rightOf = (q: any) => q.options.filter((o: any) => o.call === 'best');

test('the same seed makes the same question, and words are never left unfilled', () => {
  for (const { id } of g.games) {
    for (const q of made(id, 25)) {
      const text = JSON.stringify([q, g.spoken(q)]);
      assert.ok(!/undefined|NaN|Infinity|null|\[object/.test(text), `${q.id}: ${text.slice(0, 300)}`);
      assert.ok(!/[—–]/.test(text), q.id);
      assert.ok(q.ask && q.method.length, q.id);
      assert.ok(Object.hasOwn(g.gameOf(q.game).skills, q.skill), `${q.id} ${q.skill}`);
    }
    const [a, b] = [0, 1].map(() => JSON.stringify(g.makeQuestion(id, g.skillsAt(id, 2)[0], 2, 'same')));
    assert.equal(a, b);
  }
});

test('patterns: one right answer, four different ones, and the row really follows its rule', () => {
  for (const q of made('patterns')) {
    assert.equal(q.options.length, 4, q.id);
    assert.equal(rightOf(q).length, 1, q.id);
    q.options.forEach((a: any, i: number) => q.options.forEach((b: any, j: number) => i < j && assert.ok(!sameFigure(a.figure, b.figure), `${q.id}: two options look the same`)));
    for (const f of [...q.figures.items, ...q.options.map((o: any) => o.figure)]) {
      assert.ok(f.count >= 1 && f.count <= 6 && f.turn % 45 === 0, q.id);
      assert.ok(!(f.count > 1 && f.dot !== undefined), `${q.id}: a dot with several shapes`);
      assert.ok(!(f.count > 1 && f.fill === 'half'), `${q.id}: half shading on small shapes`);
    }
    // Work the answer out from the figures alone.
    const items = q.figures.items;
    const answer = rightOf(q)[0].figure;
    if (q.figures.grid) {
      // The last cell shares what its row shares and what its column shares.
      for (const part of ['count', 'fill', 'shape', 'turn', 'dot']) {
        const across = items[0][part] === items[1][part];
        const down = items[0][part] === items[3][part];
        assert.ok(across || down, `${q.id}: ${part} changes both ways`);
        assert.equal(answer[part], across ? items[6][part] : items[2][part], q.id);
      }
    } else {
      for (const part of ['count', 'fill', 'shape', 'turn', 'dot']) {
        const v = items.map((f: any) => f[part]);
        const period = [1, 2, 3].find((n) => v.every((x: any, i: number) => i < n || x === v[i - n]));
        if (period) assert.equal(answer[part], v[5 - period], `${q.id} ${part}`);
        else {
          const size = part === 'turn' ? 360 : part === 'dot' ? 4 : Infinity;
          const mod = (n: number) => (size === Infinity ? n : ((n % size) + size) % size);
          const step = mod(v[1] - v[0]);
          assert.ok(v.every((x: number, i: number) => i === 0 || mod(x - v[i - 1]) === step), `${q.id} ${part}: ${v}`);
          assert.equal(answer[part], mod(v[4] + step), `${q.id} ${part}`);
        }
      }
    }
  }
});

test('numbers: the answer is right when worked out again from the words on screen', () => {
  const num = (s: string) => Number(s.replace(/[£,%]/g, ''));
  for (const q of made('numbers')) {
    const texts = q.options.map((o: any) => o.text);
    assert.equal(new Set(texts).size, texts.length, q.id);
    assert.equal(texts.length, 4, `${q.id}: ${texts}`);
    assert.equal(rightOf(q).length, 1, q.id);
    assert.ok(texts.every((t: string) => !t.includes('-') && !/\.\d{3}/.test(t)), `${q.id}: ${texts}`);
    const said = q.scene.join(' ');
    const right = rightOf(q)[0].text;
    const all = (said.match(/£?[\d,]+(\.\d+)?%?/g) ?? []).map((t: string) => [t, num(t)] as const);
    const pct = all.find(([t]: any) => t.endsWith('%'))?.[1] as number;
    const money = all.find(([t]: any) => t.startsWith('£'))?.[1] as number;
    const rows = q.table?.rows.map((r: string[]) => r.map((c) => num(c))) ?? [];
    const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, `${q.id}: ${a} is not ${b}. ${said}`);
    if (q.skill === 'percent') near(num(right), money * (1 + (/% off/.test(said) ? -pct : pct) / 100));
    if (q.skill === 'reverse') near(num(right) * (1 + (/% off/.test(said) ? -pct : pct) / 100), money);
    if (q.skill === 'mean') near(num(right) * 5, rows.reduce((t: number, r: number[]) => t + r[1], 0));
    if (q.skill === 'target') near(num(right) + rows.reduce((t: number, r: number[]) => t + r[1], 0), 5 * Number(said.match(/mean of (\d+)/)![1]));
    if (q.skill === 'change') near(num(right), (Math.abs(rows[1][1] - rows[0][1]) / rows[0][1]) * 100);
    if (q.skill === 'ratio') {
      const [, total, a, b] = said.match(/share (\d+) .* ratio (\d+):(\d+)/)!.map(Number);
      near(num(right), (total * Math.max(a, b)) / (a + b));
    }
    if (q.skill === 'pay') {
      const [from, to] = [...said.matchAll(/(\d\d):(\d\d)/g)].map((m) => Number(m[1]) + Number(m[2]) / 60);
      const off = /one hour/.test(said) ? 1 : /30 minutes/.test(said) ? 0.5 : 0;
      near(num(right), (to - from - off) * money);
      assert.ok(money >= 14 && to <= 20, q.id);
    }
    if (q.skill === 'unit') {
      const each = q.table.rows.map((r: string[]) => num(r[1]) / Number(r[0].match(/\d+/)![0]));
      assert.equal(right, q.table.rows[each.indexOf(Math.min(...each))][0], q.id);
      assert.equal(each.filter((e: number) => Math.abs(e - Math.min(...each)) < 1e-9).length, 1, q.id);
    }
    if (q.skill === 'each') {
      const each = rows.map((r: number[]) => r[2] / r[1]);
      assert.equal(right, q.table.rows[each.indexOf(Math.max(...each))][0], q.id);
      assert.notEqual(rows.map((r: number[]) => r[2]).indexOf(Math.max(...rows.map((r: number[]) => r[2]))), each.indexOf(Math.max(...each)), `${q.id}: most sales gives it away`);
    }
  }
});

// Reads the money and numbers back out of the words on screen, and works each one out again.
const num = (s: string) => Number(s.replace(/[£,%]/g, ''));
const moneyIn = (s: string) => (s.match(/£[\d,]+(\.\d\d)?/g) ?? []).map(num);
const total = (list: number[]) => list.reduce((a, b) => a + b, 0);
function checkSum(q: any, expected: number | string) {
  const texts = q.options.map((o: any) => o.text);
  assert.equal(new Set(texts).size, 4, `${q.id}: ${texts}`);
  assert.equal(rightOf(q).length, 1, q.id);
  assert.ok(texts.every((t: string) => !/-\d|\.\d{3}/.test(t)), `${q.id}: ${texts}`);
  const right = rightOf(q)[0].text;
  if (typeof expected === 'string') assert.equal(right, expected, q.id);
  else assert.ok(Math.abs(num(right) - expected) < 1e-6, `${q.id}: ${right} is not ${expected}. ${q.scene.join(' ')}`);
}
/** Where the best answer comes in the list: it must not always be in one place. */
function spread(game: string, skill: string) {
  const at = [0, 0, 0, 0];
  for (const q of made(game)) if (q.skill === skill) at[q.options.findIndex((o: any) => o.call === 'best')]++;
  const all = total(at);
  assert.ok(Math.max(...at) < all * 0.6, `${game}/${skill}: the answer is too often in one place: ${at}`);
}

test('budget: right when worked out again from the words on screen', () => {
  for (const q of made('budget')) {
    const said = q.scene.join(' ');
    const [a, b] = moneyIn(said);
    const rows = q.table?.rows.map((r: string[]) => moneyIn(r[1])[0]) ?? [];
    const weeks = Number(said.match(/in (\d+) weeks/)?.[1]);
    if (q.skill === 'left') checkSum(q, a - total(rows));
    if (q.skill === 'weeks' || q.skill === 'goal') checkSum(q, (a - (b ?? 0)) / weeks);
    if (q.skill === 'yearly') checkSum(q, total(rows) / 12);
    if (q.skill === 'fair') checkSum(q, (moneyIn(said)[2] * a) / (a + b));
    if (q.skill === 'gap') {
      const month = q.table.rows.map(([name, saves]: string[]) => num(saves.match(/£[\d.]+/)![0]) * (saves.endsWith('a day') ? Number(name.match(/(\d) days/)![1]) * 4 : saves.endsWith('a week') ? 4 : 1));
      assert.equal(month.filter((m: number) => m >= a).length, 1, `${q.id}: ${month} for ${a}`);
      checkSum(q, q.table.rows[month.findIndex((m: number) => m >= a)][0]);
    }
  }
  spread('budget', 'gap');
});

test('deals: right when worked out again from the words on screen', () => {
  for (const q of made('deals')) {
    const said = q.scene.join(' ');
    const m = moneyIn(said);
    const cheapest = (costs: number[]) => {
      const low = Math.min(...costs);
      assert.equal(costs.filter((c) => Math.abs(c - low) < 1e-9).length, 1, `${q.id}: ${costs}`);
      checkSum(q, q.table.rows[costs.indexOf(low)][0]);
    };
    if (q.skill === 'offer') {
      const n = /You need two/.test(said) ? 2 : 3;
      cheapest(q.table.rows.map(([, offer]: string[]) =>
        offer.endsWith('% off') ? n * m[0] * (1 - parseInt(offer, 10) / 100) : offer.startsWith('Buy one') ? (n === 2 ? 1.5 : 2.5) * m[0] : offer.startsWith('Three') ? 2 * m[0] : n * (m[0] - moneyIn(offer)[0])));
    }
    if (q.skill === 'contract') checkSum(q, m[0] * Number(said.match(/for (\d+) months/)![1]) + m[1]);
    if (q.skill === 'trial') checkSum(q, m[0] * (Number(said.match(/end of month (\d+)/)![1]) - (/the first month/.test(said) ? 1 : Number(said.match(/free for (\d+) months/)![1]))));
    if (q.skill === 'borrow') {
      const back = q.table.rows.map((r: string[]) => num(r[1]) * Number(r[2]) + (r[3] && r[3] !== 'None' ? num(r[3]) : 0));
      assert.ok(back.every((b: number) => b > m[0]), `${q.id}: a loan that costs nothing`);
      cheapest(back);
    }
    if (q.skill === 'parts') checkSum(q, m[0] + m[2] * (/one of yours/.test(said) ? 1 : 2));
    if (q.skill === 'phone') cheapest(q.table.rows.map((r: string[]) => (r[1] === 'Nothing' ? 0 : num(r[1])) + 24 * num(r[2])));
  }
  for (const skill of ['offer', 'borrow', 'phone']) spread('deals', skill);
});

test('payslip: right when worked out again, and the pay is lawful except where that is the question', () => {
  const least = wagesOn().adult / 100;
  for (const q of made('payslip')) {
    const said = q.scene.join(' ');
    const m = moneyIn(said);
    const n = (said.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
    if (q.skill === 'gross') checkSum(q, (n[0] + n[1]) * m[0]);
    if (q.skill === 'net') checkSum(q, m[0] - total(q.table.rows.map((r: string[]) => num(r[1]))));
    if (q.skill === 'hours') checkSum(q, (total(q.table.rows.map((r: string[]) => Number(r[1]))) - n[0]) * m[0]);
    if (['gross', 'hours'].includes(q.skill)) assert.ok(m[0] >= least, `${q.id}: ${m[0]} an hour is below the minimum wage`);
    if (q.skill === 'wage') {
      const age = n[0];
      const line = num(q.table.rows[age >= 21 ? 0 : age >= 18 ? 1 : 2][1]);
      const under = Math.round((line - m[0]) * 100);
      assert.ok(under > 0, q.id);
      checkSum(q, q.level === 2 ? `No, it is ${under}p an hour too low` : (under * Number(said.match(/for (\d+) hours/)![1])) / 100);
    }
    if (q.skill === 'holiday') checkSum(q, `${Math.round(n[0] * 56) / 10} days`);
    if (q.skill === 'tax') {
      assert.ok(m[0] < 50270, q.id);
      checkSum(q, (m[0] - 12570) * 0.2);
    }
    if (q.skill === 'pension') checkSum(q, (m[0] * (Number(said.match(/(\d+)% of it/)![1]) + Number(said.match(/in (\d+)% as well/)![1]))) / 100);
  }
});

test('profit: right when worked out again from the words on screen', () => {
  for (const q of made('profit')) {
    const said = q.scene.join(' ');
    const m = moneyIn(said);
    const n = Number(said.match(/sell (\d+)\b/)?.[1]);
    if (q.skill === 'each') checkSum(q, m[2] - m[0] - m[1]);
    if (q.skill === 'day') checkSum(q, n * (m[0] - m[1]) - m[2]);
    if (q.skill === 'cover') checkSum(q, m[0] / (q.level === 1 ? m[1] : m[1] - m[2]));
    if (q.skill === 'fee') checkSum(q, m[0] * (1 - Number(said.match(/(\d+)%/)![1]) / 100) - m[1]);
    if (q.skill === 'hour') {
      const hours = q.level === 2 ? Number(said.match(/took you (\d+) hours/)![1]) : Number(said.match(/spent (\d+) hours/)![1]) + (/and an hour/.test(said) ? 1 : Number(said.match(/and (\d+) hours/)![1]));
      checkSum(q, (m[0] - m[1]) / hours);
    }
    if (q.skill === 'lower') {
      const [price, cost, off] = m;
      checkSum(q, (n * (price - cost)) / (price - cost - off));
      // Every other answer really does make a different profit, and says which way.
      const now = n * (price - cost);
      for (const o of q.options.filter((x: any) => x.call !== 'best')) assert.equal(num(o.text) * (price - cost - off) > now, o.why.startsWith('That is more'), `${q.id}: ${o.text}`);
    }
    if (q.skill === 'target') checkSum(q, m[0] + m[1] / n);
  }
});

test('odds: right when worked out again, and nobody comes out ahead for long', () => {
  for (const q of made('odds')) {
    const said = q.scene.join(' ');
    const m = moneyIn(said);
    const n = (said.match(/\d+/g) ?? []).map(Number);
    if (q.skill === 'gems') checkSum(q, (m[0] / (n[0] / Number(said.match(/costs (\d+) /)![1]))) * Number(q.ask.match(/do (\d+) boxes/)?.[1] ?? 1));
    if (q.skill === 'again') checkSum(q, /coin/.test(said) ? '1 in 2' : /six/.test(said) ? '1 in 6' : `1 in ${said.match(/1 time in (\d+)/)![1]}`);
    if (q.skill === 'total') {
      const [paid, back] = [1, 2].map((i) => total(q.table.rows.map((r: string[]) => num(r[i]))));
      assert.ok(paid > back, q.id);
      checkSum(q, `Lost ${q.options.find((o: any) => o.call === 'best').text.slice(5)}`);
      assert.equal(num(rightOf(q)[0].text.slice(5)), paid - back, q.id);
      assert.ok(q.table.rows.some((r: string[]) => num(r[2]) === m[0]), `${q.id}: the win isn't in the table`);
    }
    if (q.skill === 'year') checkSum(q, (m[0] - m[1]) * 52);
    if (q.skill === 'kept') checkSum(q, (m[0] * (100 - Number(said.match(/(\d+)%/)![1]))) / 100);
    if (q.skill === 'average') checkSum(q, m[0] * Number(said.match(/1 box in (\d+)/)![1]));
  }
});

test('charts: right when worked out again from the bars and the words, and every scale is honest about itself', () => {
  for (const q of made('charts')) {
    const said = q.scene.join(' ');
    const c = q.chart;
    const texts = q.options.map((o: any) => o.text);
    assert.equal(new Set(texts).size, texts.length, `${q.id}: ${texts}`);
    assert.ok(texts.length >= 3, `${q.id}: ${texts}`);
    assert.equal(rightOf(q).length, 1, q.id);
    assert.ok(texts.every((t: string) => !/-\d|\.\d/.test(t)), `${q.id}: ${texts}`);
    const right = rightOf(q)[0].text;
    if (c) {
      assert.ok(Number.isInteger(c.from) && c.from >= 0 && c.to > c.from, `${q.id}: ${c.from} to ${c.to}`);
      for (const bar of c.bars) assert.ok(Number.isInteger(bar.value) && bar.value > c.from && bar.value <= c.to, `${q.id}: ${bar.value} is off the chart`);
      assert.equal(new Set(c.bars.map((b: any) => b.label)).size, c.bars.length, q.id);
      if (c.unit === '%') assert.ok(c.to <= 100, `${q.id}: more than all of them`);
    }
    const [low, high] = c?.bars.map((b: any) => b.value) ?? [];
    if (q.skill === 'read') {
      const [a, b] = c.bars.filter((bar: any) => q.ask.includes(bar.label)).sort((x: any, y: any) => q.ask.indexOf(x.label) - q.ask.indexOf(y.label));
      assert.equal(c.from, 0, q.id);
      assert.equal(num(right), a.value - b.value, q.id);
    }
    if (q.skill === 'start') {
      const looks = (high - c.from) / (low - c.from);
      assert.ok([2, 3, 4].includes(looks), `${q.id}: one bar is ${looks} times the other`);
      const said = { 2: 'twice', 3: 'three times', 4: 'four times' }[looks as 2 | 3 | 4];
      assert.ok(c.from > 0 && JSON.stringify([q.ask, q.options]).toLowerCase().includes(said), `${q.id}: ${said}`);
      assert.equal(Number(right.match(/\d+/)![0]), q.level === 3 ? ((high - low) / low) * 100 : high - low, q.id);
    }
    if (q.skill === 'share') {
      const sizes = (said.match(/[\d,]+/g) ?? []).map(num);
      const rates = c.bars.map((b: any, i: number) => b.value / sizes[i]);
      const more = rates.indexOf(Math.max(...rates));
      assert.notEqual(rates[0], rates[1], q.id);
      assert.equal(right, c.bars[more].label, q.id);
      assert.notEqual(c.bars.map((b: any) => b.value).indexOf(Math.max(low, high)), more, `${q.id}: the longer bar gives it away`);
    }
    if (q.skill === 'average') {
      const paid = c.bars.map((b: any) => b.value).sort((a: number, b: number) => a - b);
      assert.equal(moneyIn(said)[0], (total(paid) / paid.length) * 1000, q.id);
      assert.ok(!paid.includes(total(paid) / paid.length), `${q.id}: somebody is paid the average`);
      assert.equal(num(right), paid[(paid.length - 1) / 2] * 1000, q.id);
    }
    if (q.skill === 'risk') {
      const [was, of, now, ofToo] = said.match(/from (\d+) in ([\d,]+) people to (\d+) in ([\d,]+)/)!.slice(1).map(num);
      assert.equal(of, ofToo, q.id);
      assert.equal(now / was, /doubles/.test(said) ? 2 : 3, q.id);
      assert.equal(num(right), ((now - was) * num(q.ask.match(/If ([\d,]+) people/)![1])) / of, q.id);
    }
  }
  spread('charts', 'share');
});

test('stopping: the Highway Code\'s distances, and every sum right when worked out again', () => {
  const all: Record<number, number> = { 20: 12, 30: 23, 40: 36, 50: 53, 60: 73, 70: 96 };
  for (const [mph, [think, brake]] of Object.entries(stopping.DISTANCES) as [string, [number, number]][]) {
    assert.equal(think + brake, all[Number(mph)], mph);
    assert.equal(think, (Number(mph) / 10) * 3, mph);
  }
  for (const q of made('stopping')) {
    const said = `${q.scene.join(' ')} ${q.ask}`;
    const speeds = [...said.matchAll(/(\d+) mph/g)].map((m: any) => Number(m[1]));
    const right = Number(rightOf(q)[0].text.match(/\d+/)![0]);
    const unique = new Set(q.options.map((o: any) => o.text));
    assert.ok(unique.size === q.options.length && unique.size >= 3, `${q.id}: ${[...unique]}`);
    if (q.skill === 'think') assert.equal(right, (Number(q.ask.match(/at (\d+) mph/)![1]) / 10) * 3, q.id);
    if (q.skill === 'total') assert.equal(right, all[speeds[0]], q.id);
    if (q.skill === 'faster') assert.equal(right, all[speeds[1]] - all[speeds[0]], q.id);
    if (q.skill === 'rain') assert.equal(right, all[speeds[0]] * (/\bice\b/.test(said) ? 10 : 2), q.id);
    if (q.skill === 'see') {
      const see = Number(said.match(/see (\d+) metres/)![1]);
      assert.equal(right, Math.max(...Object.keys(all).map(Number).filter((s) => all[s] <= see)), q.id);
    }
    if (q.skill === 'trip') {
      const miles = Number(said.match(/(\d+) miles/)![1]);
      assert.equal(right, Math.round((miles / speeds[0] - miles / speeds[1]) * 6000) / 100, q.id);
    }
  }
});

test('upkeep: right when worked out again from the words on screen', () => {
  const money = (text: string) => [...text.matchAll(/£([\d,]+(?:\.\d+)?)/g)].map((m: any) => Number(m[1].replaceAll(',', '')));
  const close = (a: number, b: number, id: string) => assert.ok(Math.abs(a - b) < 0.006, `${id}: ${a}, not ${b}`);
  const seen = new Set<string>();
  for (const q of made('upkeep')) {
    seen.add(`${q.skill}${q.level}`);
    const said = q.scene.join(' ');
    const [text] = rightOf(q).map((o: any) => o.text);
    assert.equal(rightOf(q).length, 1, q.id);
    assert.ok(q.options.length >= 3 && new Set(q.options.map((o: any) => o.text)).size === q.options.length, q.id);
    const right = text.endsWith('p') ? Number(text.slice(0, -1)) / 100 : money(text)[0];
    const m = money(said);
    const n = (pattern: RegExp) => Number(said.match(pattern)![1].replaceAll(',', ''));
    if (q.skill === 'year') {
      const total = q.table.rows.reduce((sum: number, row: string[]) => sum + money(row[1])[0], 0);
      assert.ok(q.table.rows.every((row: string[]) => money(row[1])[0] >= 50), q.id);
      close(right, /a month/.test(q.ask) ? total / 12 : total, q.id);
    }
    if (q.skill === 'fuel') close(right, (2 * n(/(\d+) miles/) * n(/(\d+)p a mile/)) / 100 / (/a friend drive/.test(said) ? 2 : /\d+ friends/.test(said) ? n(/(\d+) friends/) + 1 : 1), q.id);
    if (q.skill === 'wait') close(right, m[1] - m[0], q.id);
    if (q.skill === 'mile') {
      const each = m[0] / n(/(?:does )([\d,]+) miles/);
      close(right, /trip/.test(q.ask) ? 2 * n(/drive (\d+) miles/) * each : each, q.id);
    }
    if (q.skill === 'loan') close(right, m[1] + m[2] * n(/for (\d+) months/) + (m[3] ?? 0) - m[0], q.id);
    if (q.skill === 'save') {
      const months = n(/(\d+) months/);
      close(right, q.level === 2 ? (4 * m[0]) / months : (m[0] + 4 * m[1] - m[2]) / months, q.id);
    }
    if (q.skill === 'swap') {
      const [petrol, home] = q.table.rows.map((row: string[]) => parseInt(row[1]));
      close(right, ((petrol - home) * n(/([\d,]+) miles/)) / 100, q.id);
    }
    if (q.skill === 'instead') close(right, 12 * (m[0] - m[1] - n(/take (\d+) taxis/) * m[2]), q.id);
  }
  assert.equal(seen.size, 13);
});

test('priority and repairs: every picture is ours and said in words, and the longest answer is no clue', () => {
  const { partById } = driving;
  for (const game of ['priority', 'repairs']) {
    const all = g.written[game].map((w: any) => w.build('x'));
    assert.ok(all.length >= 30, game);
    let longest = 0;
    for (const q of all) {
      const shown = game === 'priority' ? q.picture : q.reveal;
      assert.ok(/^<svg /.test(shown.svg) && !/<image|href|<script|undefined|NaN/.test(shown.svg) && shown.says.length > 20 && shown.wide, q.id);
      const long = (o: any) => o.text.length;
      const best = long(rightOf(q)[0]);
      if (q.options.every((o: any) => o.call === 'best' || long(o) < best)) longest++;
    }
    assert.ok(longest <= all.length * 0.4, `${game}: ${longest} of ${all.length}`);
  }
  // The name over the picture is the part's own, so it can be found in the garage.
  const names = new Set(driving.parts.map((part: any) => part.name));
  for (const w of g.written.repairs) assert.ok(names.has(w.build('x').reveal.name), w.id);
  assert.ok(partById('battery'));
});

test('hazards: the first sign comes inside the time that counts, and it is all on screen', () => {
  const all = hazards.hazardsBank.map((w: any) => w.build());
  const films = all.filter((q: any) => q.kind === 'hazard');
  assert.ok(films.length >= 12);
  assert.ok(all.length - films.length >= 8);
  for (const q of films) {
    assert.ok(q.from >= 1.5 && q.to - q.from >= 2 && q.to - q.from <= 3.5 && q.to < q.seconds, q.id);
    assert.ok(q.seconds >= 8 && q.seconds <= 10, q.id);
    const [, x, y] = q.reveal.svg.match(/<circle cx="([\d.]+)" cy="([\d.]+)" r="[\d.]+" fill="none" stroke="#ffd400"/)!.map(Number);
    assert.ok(x > 5 && x < 315 && y > 5 && y < 235, `${q.id}: the ring is at ${x}, ${y}`);
    for (const { art, box, move } of q.film) {
      assert.ok(!/<image|href|<script|undefined|NaN/.test(art), q.id);
      if (!move) continue;
      assert.equal(move.seconds, q.seconds, q.id);
      assert.ok(move.moments.every((m: any, i: number) => m.at >= 0 && m.at <= 1 && (i === 0 || m.at >= move.moments[i - 1].at)), q.id);
      assert.ok(!box || box.every(Number.isFinite), q.id);
    }
  }
});

test('hazards: marked as the real test does, from 5 down to 0, and never for guessing', () => {
  const q = hazards.hazardsBank[0].build();
  const fifth = (q.to - q.from) / 5;
  const points = (...presses: number[]) => marks.hazardPoints(q, presses);
  [5, 4, 3, 2, 1].forEach((score, i) => assert.equal(points(q.from + fifth * (i + 0.5)), score));
  assert.equal(points(q.from), 5);
  assert.equal(points(q.from - 0.01), 0);
  assert.equal(points(q.to), 0);
  assert.equal(points(), 0);
  // A press too soon does no harm, and the first one that counts is the one that is marked.
  assert.equal(points(q.from - 1, q.from + fifth * 1.5, q.to - 0.01), 4);
  assert.equal(points(...Array.from({ length: 30 }, (_, i) => i * 0.3)), 0);
  const marked = (presses: number[], skipped = false) => p.explain(q, { presses, skipped });
  assert.ok(marked([q.from]).right && marked([q.from + fifth * 2.5]).right);
  assert.ok(!marked([q.to - 0.01]).right && marked([q.to - 0.01]).call === 'okay');
  assert.equal(marked([]).title, 'That one got past you');
  assert.equal(marked([0.5]).title, 'Too early');
  assert.equal(marked([q.to + 0.5]).title, 'Too late');
  assert.equal(marked([0.5, q.to + 0.5]).title, 'Too late');
  assert.equal(marked([], true).title, 'Here is what happens');
  assert.ok(!marked([], true).right);
});

test('trades: right when worked out again, and nobody who trades comes out ahead by magic', () => {
  for (const q of made('trades')) {
    const said = `${q.scene.join(' ')} ${q.ask}`;
    const m = moneyIn(said);
    const texts = q.options.map((o: any) => o.text);
    assert.ok(new Set(texts).size === texts.length && texts.length >= 3, `${q.id}: ${texts}`);
    const right = rightOf(q)[0].text;
    const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.005, `${q.id}: ${a}, not ${b}`);
    if (q.skill === 'fees') near(num(right), m[0] * Number(said.match(/(\d+) times a day/)![1]) * Number(said.match(/over (\d+) days/)![1]));
    if (q.skill === 'shown') {
      const [won, lost] = [1, 2].map((i) => total(q.table.rows.map((row: string[]) => num(row[i]))));
      assert.ok(lost > won, q.id);
      near(m[0], won);
      assert.match(right, /^Lost £/, q.id);
      near(num(right.slice(5)), lost - won);
    }
    if (q.skill === 'back') near(m[1] * (1 + parseFloat(right) / 100), m[0]);
    if (q.skill === 'seller') near(num(right), m[0] * Number(said.match(/([\d,]+) people/)![1].replace(',', '')));
    if (q.skill === 'borrow') {
      const fall = Number(said.match(/falls by (\d+)%/)![1]);
      near(m[1], m[0] * Number(said.match(/(\d+) times as much/)![1]));
      near(num(right), m[0] - (m[1] * fall) / 100);
      assert.ok(num(right) > 0, q.id);
    }
    if (q.skill === 'hundred') near(num(right), num(said.match(/If ([\d,]+) people/)![1]) * 0.03);
  }
});

test('code: run line by line, every program gives the answer that is marked right', () => {
  const run = (q: any) => {
    let x = 0;
    const act = (line: string): void => {
      let found;
      if ((found = line.match(/^Start with X = (\d+)$/))) x = Number(found[1]);
      else if ((found = line.match(/^Add (\d+) to X$/i))) x += Number(found[1]);
      else if ((found = line.match(/^Multiply X by (\d+)$/))) x *= Number(found[1]);
      else if ((found = line.match(/^Take (\d+) away from X$/))) x -= Number(found[1]);
      else if ((found = line.match(/^Do this (\d+) times: double X, then add (\d+)$/))) for (let i = 0; i < Number(found[1]); i++) x = x * 2 + Number(found[2]);
      else if ((found = line.match(/^Do this (\d+) times: (.*)$/))) for (let i = 0; i < Number(found[1]); i++) act(found[2]);
      else if ((found = line.match(/^(Do this twice: if|If) X is more than (\d+), take (\d+) away\. If not, add (\d+)$/))) for (let i = 0; i < (found[1] === 'If' ? 1 : 2); i++) x = x > Number(found[2]) ? x - Number(found[3]) : x + Number(found[4]);
      else assert.fail(`${q.id}: what is "${line}"?`);
    };
    assert.ok(g.spoken(q).includes(`Line 1: ${q.program.lines[0]}.`), 'read aloud too');
    q.program.lines.forEach((line: string) => act(line.replace(/\u00a0/g, ' ')));
    return x;
  };
  for (const q of made('code')) {
    const texts = q.options.map((o: any) => o.text);
    assert.ok(new Set(texts).size === texts.length && texts.length >= 3, `${q.id}: ${texts}`);
    if (q.skill !== 'bug') {
      assert.equal(Number(rightOf(q)[0].text), run(q), q.id);
      continue;
    }
    // Only one of the values should come out differently from what was asked for.
    const [want, has] = [q.scene[0], q.program.lines[0]];
    const n = Number(want.match(/\d+/)![0]);
    const should = (x: number) => (/or more/.test(want) ? x >= n : x < n);
    const does = (x: number) => (/more than/.test(has) ? x > n : x <= n);
    for (const o of q.options) {
      const x = Number(o.text.match(/\d+/)![0]);
      assert.equal(should(x) !== does(x), o.call === 'best', `${q.id}: ${o.text}`);
    }
  }
});

test('watts: every sum is right when it is worked out again from the words', () => {
  const pence = (text: string) => (text.startsWith('£') ? Math.round(Number(text.slice(1).replace(/,/g, '')) * 100) : Number(text.replace('p', '')));
  const number = (text: string) => Number(text.replace(/,/g, ''));
  const minutes = (text: string) => (/minute/.test(text) ? parseFloat(text) : parseFloat(text) * 60);
  for (const q of made('watts', 300)) {
    const said = q.scene.join(' ');
    const [right, ...more] = rightOf(q);
    assert.ok(right && more.length === 0 && q.options.length === 4, `${q.id}: ${q.options.map((o: any) => o.text)}`);
    assert.doesNotMatch([said, q.ask, ...q.method, ...q.options.flatMap((o: any) => [o.text, o.why])].join(' '), /(?<![\d.])1 units|\ba oven|\d\.\d{4,}|NaN|undefined/, q.id);
    const all = [...said.matchAll(/([\d,]+)\sW\b/g)].map((m) => number(m[1]));
    const price = Number(said.match(/(\d+)p a unit|at (\d+)p each|A unit is (\d+)p/)?.slice(1).find(Boolean));
    const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, `${q.id}: ${a}, not ${b}. ${said}`);
    if (q.skill === 'units') near(number(right.text), (all[0] * Number(said.match(/for (\d+) hours/)![1])) / 1000);
    if (q.skill === 'cost') near(pence(right.text), ((all[0] * minutes(said.match(/is on for ([\d.]+ \w+)/)![1])) / 60_000) * price);
    if (q.skill === 'most') {
      const used = q.table.rows.map(([name, w, time]: string[]) => [name, (number(w) * minutes(time)) / 60]);
      used.sort((a: any, b: any) => b[1] - a[1]);
      assert.equal(right.text, used[0][0], q.id);
      assert.ok(used[1][1] <= used[0][1] * 0.8 + 1e-9, `${q.id}: too close to call`);
    }
    if (q.skill === 'habit') {
      const days = Number(q.ask.match(/in (\d+) days/)![1]);
      const cut = said.match(/for (\d+) minutes a day\. You cut it to (\d+)/);
      near(pence(right.text), ((all[0] * (cut ? Number(cut[1]) - Number(cut[2]) : minutes(said.match(/on for ([\d.]+ \w+) a day/)![1]))) / 60_000) * price * days);
    }
    if (q.skill === 'bill') {
      const [standing, days] = said.match(/(\d+)p a day, for (\d+) days/)!.slice(1).map(Number);
      const read = said.match(/said ([\d,]+)\. Today, it says ([\d,]+)/);
      const n = read ? number(read[2]) - number(read[1]) : Number(said.match(/used (\d+) units/)![1]);
      near(pence(right.text), n * price + standing * days);
    }
    if (q.skill === 'swap') {
      const month = ((all[0] - all[1]) * Number(said.match(/for (\d+) hours/)![1]) * 30 * price) / 1000;
      near(Number(right.text), pence(said.match(/costs (£[\d.,]*\d)/)![1]) / month);
    }
  }
});

test('fridge: right when worked out again from the dates on screen', () => {
  const DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const since = (from: string, to: string) => (DAY.indexOf(to) - DAY.indexOf(from) + 7) % 7;
  const WIDE = ['one', 'two', 'three', 'four', 'five'];
  const seen: Record<string, Set<string>> = {};
  for (const q of made('fridge', 250)) {
    const said = q.scene.join(' ');
    const right = rightOf(q);
    assert.equal(right.length, 1, q.id);
    assert.ok(q.options.every((o: any) => o.why.length >= 15), `${q.id}: ${JSON.stringify(q.options)}`);
    const answer = right[0].text;
    const n = (pattern: RegExp) => Number(said.match(pattern)?.[1]);
    const expect = (text: string) => assert.equal(answer, text, `${q.id}: ${said}`);
    (seen[q.skill] ??= new Set()).add(answer);
    if (q.skill === 'dates') {
      const today = n(/It is (?:the evening of )?(\d+)/);
      if (/best before/.test(said)) expect('Eat it');
      else {
        const by = n(/use by(?: date of)? (\d+)/);
        if (by < today) expect('Bin it');
        else if (/out tomorrow/.test(said)) expect('Freeze it today');
        else assert.ok(['Eat it', 'Cook it'].includes(answer) && by > today, q.id);
      }
    }
    if (q.skill === 'leftovers') {
      const [today, cooked] = [said.match(/It is (\w+) evening/)?.[1], said.match(/on (\w+) evening/)?.[1]];
      const days = today && cooked ? since(cooked, today) : 0;
      if (/all night|heated it all up/.test(said)) expect('Bin it');
      else if (/away until/.test(said)) expect('Freeze it today');
      else expect(days > (/rice/.test(said) ? 1 : 2) ? 'Bin it' : 'Eat it');
    }
    if (q.skill === 'opened') {
      const useBy = n(/Use by (\d+)/);
      const open = n(/open(?:ed)? it on (\d+)/);
      const last = Math.min(useBy, open + WIDE.indexOf(said.match(/within (\w+) days/)![1]) + 1);
      if (q.level === 3) assert.equal(Number(answer.split(' ')[0]), last, q.id);
      else expect(n(/Today is (\d+)/) <= last ? 'Eat it' : 'Bin it');
      if (q.level === 3) assert.equal(q.options.length, 4, q.id);
    }
    if (q.skill === 'first') {
      const today = n(/It is (\d+)/);
      const last = q.table.rows.map(([, label]: string[]) => {
        const d = Number(label.match(/\d+/)![0]);
        return /Use by/.test(label) ? d : /made/.test(label) ? d + 2 : /Opened/.test(label) ? d + WIDE.indexOf(label.match(/within (\w+) days/)![1]) + 1 : 99;
      });
      assert.ok(last.every((d: number) => d >= today), `${q.id}: something is already past its day`);
      assert.equal(last.filter((d: number) => d === Math.min(...last)).length, 1, q.id);
      expect(q.table.rows[last.indexOf(Math.min(...last))][0]);
    }
  }
  // No answer is always right.
  for (const [skill, answers] of Object.entries(seen)) assert.ok(answers.size >= 2, `${skill}: ${[...answers]}`);
});

test('stories: every way through is five turns long, makes sense with what is left, and has an end', () => {
  assert.ok([1, 2, 3].every((level) => st.stories.filter((s: any) => s.level === level).length >= 2));
  for (const story of st.stories) {
    const visited = new Set<string>();
    const endings = new Set<string>();
    let ways = 0;
    const walk = (so: any, q: any, turns: number, used: string[]) => {
      visited.add(q.id);
      assert.ok(!used.includes(q.id), `${q.id} comes round twice`);
      assert.equal(q.scene.length, 1);
      for (const call of ['best', 'okay', 'risky']) {
        const next = st.onward(so, q.id, call);
        assert.ok(next.so.left >= 0 && Number.isInteger(next.so.left), `${q.id} ${call}: ${next.so.left}`);
        if (next.next) walk(next.so, next.next, turns + 1, [...used, q.id]);
        else {
          ways += 1;
          assert.equal(turns, 5, `${story.id}: ${[...used, q.id].join(' > ')}`);
          endings.add(st.endingOf(next.so).title);
        }
      }
    };
    const start = st.storiesBank.find((q: any) => q.starts && q.id.startsWith(`stories-${story.id}-`));
    walk(st.beginning(start.id), start, 1, []);
    assert.equal(ways, 3 ** 5, story.id);
    assert.equal(visited.size, story.turns.length, `${story.id}: a turn that nobody reaches`);
    assert.equal(endings.size, new Set(story.ends.map((e: any) => e.title)).size, `${story.id}: an end that nobody reaches: ${[...endings]}`);
  }
});

test('stories: what you choose decides what comes next, in a round', () => {
  for (const call of ['best', 'okay', 'risky']) {
    let record = p.emptyGames();
    const round = new p.Round('stories', record, today, 's');
    const ids: string[] = [];
    for (let q = round.next(record); q; q = round.next(record)) {
      ids.push(q.id);
      assert.equal(round.ending, undefined, 'no ending before the end');
      const choice = q.options.findIndex((o: any) => o.call === call);
      const f = p.explain(q, { choice });
      record = round.answer(record, f.right, f.call).record;
    }
    assert.equal(ids.length, 5);
    assert.equal(new Set(ids.map((id) => id.split('-')[1])).size, 1, 'one story');
    assert.ok(round.ending!.title && round.ending!.text);
    // The next round tells the other story at the same level, or a harder one.
    const again = new p.Round('stories', record, today, 't');
    assert.notEqual(again.next(record).id.split('-')[1], ids[0].split('-')[1]);
  }
});

test('signs: every picture is ours, said in words, and mixed up with signs that mean something else', () => {
  const byId = new Map(signs.signs.map((s: any) => [s.id, s]));
  assert.equal(byId.size, signs.signs.length);
  assert.equal(new Set(signs.signs.map((s: any) => s.means)).size, signs.signs.length, 'two signs mean the same');
  assert.equal(new Set(signs.signs.map((s: any) => s.looks)).size, signs.signs.length, 'two signs look the same');
  for (const s of signs.signs) {
    assert.match(s.svg, /^<svg viewBox="0 0 120 120" xmlns="http:\/\/www.w3.org\/2000\/svg">.*<\/svg>$/, s.id);
    assert.ok(!/undefined|NaN|href|url\(|<script/.test(s.svg), s.id);
    for (const near of s.near ?? []) assert.ok(byId.has(near) && near !== s.id, `${s.id}: ${near}`);
    assert.ok((s.near ?? s.wrong).length >= 2, s.id);
    for (let i = 0; i < 20; i++) {
      const q = signs.signQuestion(s, String(i));
      assert.equal(q.options.length, 3, q.id);
      assert.equal(rightOf(q).length, 1, q.id);
      assert.equal(new Set(q.options.map((o: any) => o.text)).size, 3, q.id);
      assert.ok(q.picture.says.length > 15 && g.spoken(q).includes(q.picture.says), q.id);
      // What it means isn't given away by the words that describe it.
      assert.ok(!q.picture.says.toLowerCase().includes(s.means.toLowerCase()), q.id);
    }
  }
});

test('theory: every question says where it is in the Highway Code, and there are enough for a mock test', () => {
  for (const w of g.written.theory) assert.match(w.build('x').method[0], /^Read more in the Highway Code: (rules?|annex) /, w.id);
  const game = g.gameOf('theory');
  assert.equal(total(Object.values(game.mock.from)), 50);
  for (const [from, n] of Object.entries(game.mock.from)) assert.ok(g.written[from].length >= (n as number), from);
  assert.equal(g.mockText(game), '50 questions in 57 minutes. You need 43.');
  const ids = (seed: string) => g.mockOf(game, seed).map((q: any) => q.id);
  assert.equal(new Set(ids('a')).size, 50, 'a question comes up twice');
  assert.notDeepEqual(ids('a'), ids('b'));
  assert.deepEqual(ids('a'), ids('a'));
});

test('a mock test is 50 long whatever is missed, moves nobody\'s level, and says what would pass', () => {
  const play = (rightUpTo: number) => {
    let record = p.emptyGames();
    const round = new p.Round('theory', record, today, 'm', new Date(), true);
    for (let i = 0; ; i++) {
      const q = round.next(record);
      if (!q) break;
      const marked = round.answer(record, i < rightUpTo);
      assert.ok(!marked.moved && !marked.back);
      record = marked.record;
    }
    return { round, record, up: p.roundUp(round.results, 'theory', true) };
  };
  const pass = play(43);
  assert.equal(pass.round.results.length, 50);
  assert.deepEqual(pass.record.levels, {});
  assert.equal(pass.up.title, '43 of 50 right');
  assert.match(pass.up.text, /^That would be a pass\./);
  assert.match(p.roundUp(pass.round.results, 'theory', true, true).text, /^That is enough to pass, but it took more than 57 minutes\./);
  const fail = play(42);
  assert.match(fail.up.text, /^You need 43 to pass\./);
  // What to go over is named by subject, and not only by game.
  assert.ok(fail.up.again.every((name: string) => [...Object.values(g.gameOf('theory').skills), ...Object.values(g.gameOf('signs').skills)].includes(name)), fail.up.again.join());
});

test('words: four different words, one of them right, and close ones at the hardest level', () => {
  for (const { id, skills } of g.games.filter((game: any) => g.isWords(game.id))) {
    assert.deepEqual(g.skillsAt(id, 1).sort(), Object.keys(skills).sort(), `${id}: a group with no words`);
    for (const q of made(id, 60)) {
      assert.equal(q.options.length, 4, q.id);
      assert.equal(rightOf(q).length, 1, q.id);
      assert.equal(new Set(q.options.map((o: any) => o.text.toLowerCase())).size, 4, q.id);
      // The word itself must not be sitting in its own meaning.
      const right = rightOf(q)[0].text;
      const shown = q.level === 2 ? q.ask : q.scene[0];
      if (q.level !== 2) assert.ok(!shown.toLowerCase().includes(right.toLowerCase()), `${q.id}: "${right}" is in "${shown}"`);
    }
  }
});

test('checking: a line is marked different only when it is, and no copy could reach a real person', () => {
  let none = 0;
  for (const q of made('checking')) {
    const wrong = q.rows.filter((r: any) => r.why);
    for (const r of q.rows) {
      assert.equal(Boolean(r.why), r.original !== r.copy, `${q.id}: ${r.original} / ${r.copy}`);
      for (const v of [r.original, r.copy]) {
        if (/^0\d{4} /.test(v)) assert.match(v, /^(01632 960|07700 900)\d{3}$/, q.id);
        if (v.includes('@')) assert.match(v, /@example\.com$/, q.id);
      }
    }
    assert.equal(new Set(q.rows.map((r: any) => r.label)).size, q.rows.length, `${q.id}: two lines with one name`);
    if (!wrong.length) none++;
    assert.ok(q.level === 3 || wrong.length > 0, `${q.id}: nothing to find`);
    assert.ok(!wrong.length || wrong.length <= 3, q.id);
  }
  assert.ok(none > 0, 'sometimes there is nothing wrong');
});

test('the rota: exactly one answer, no spare clue, and every step of the working is true', () => {
  const orders = (n: number): number[][] => (n === 0 ? [[]] : orders(n - 1).flatMap((rest) => Array.from({ length: n }, (_, i) => [...rest.slice(0, i), n - 1, ...rest.slice(i)])));
  for (const q of made('rota', 150)) {
    const all = orders(q.people.length);
    const fits = all.filter((s) => q.clues.every((c: any) => c.test(s)));
    assert.deepEqual(fits, [q.solution], q.id);
    for (const c of q.clues) assert.ok(all.filter((s) => q.clues.every((d: any) => d === c || d.test(s))).length > 1, `${q.id}: spare clue`);
    assert.equal(new Set(q.clues.map((c: any) => c.text)).size, q.clues.length, q.id);
    const placed = q.steps.filter((s: any) => s.person >= 0);
    assert.deepEqual(placed.map((s: any) => s.person).sort(), q.people.map((_: any, i: number) => i), q.id);
    for (const s of placed) assert.equal(s.day, q.solution[s.person], q.id);
    // Everything a narrowing step says must include the true day.
    for (const s of q.steps) for (const m of s.why.matchAll(/(\w+) must be ([^.]*?)(?:, |\.)/g)) assert.ok(m[2].includes(q.days[q.solution[q.people.indexOf(m[1])]]), `${q.id}: ${s.why}`);
    assert.ok(p.judge(q, { days: q.solution }).right);
  }
});

test('written questions: ids are unique, one best answer, and every option has a reason', () => {
  const ids = Object.values(g.written).flat().map((q: any) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.length >= 70);
  for (const [game, list] of Object.entries(g.written) as [string, any[]][]) {
    for (const level of LEVELS) assert.ok(list.some((q) => q.level === level), `${game} has nothing at level ${level}`);
    for (const w of list) {
      const q = w.build('x');
      if (q.kind === 'choice') {
        assert.equal(rightOf(q).length, 1, q.id);
        assert.ok(q.options.every((o: any) => o.text && o.why.length > 15), q.id);
        assert.equal(new Set(q.options.map((o: any) => o.text)).size, q.options.length, q.id);
      } else if (q.kind === 'hazard') {
        assert.ok(q.reveal.svg && q.what, q.id);
      } else {
        assert.equal(q.slots.length, q.items.length, q.id);
        assert.notDeepEqual(q.shown, q.items.map((_: any, i: number) => i), q.id);
        assert.deepEqual([...q.shown].sort(), q.items.map((_: any, i: number) => i), q.id);
      }
    }
  }
  // The best answer is not always in the same place.
  for (const game of ['customers', 'emails', 'signals', 'safety', 'fairness', 'flaws', 'reframe', 'founder', 'labels', 'headlines', 'theory', 'signs', 'pitch', 'priority', 'repairs', 'hazards', 'stories', 'steps']) {
    const choices = g.written[game].flatMap((w: any) => ['a', 'b', 'c', 'd', 'e', 'f'].map((s) => w.build(s))).filter((q: any) => q.kind === 'choice');
    const at = [0, 1, 2].map((i) => choices.filter((q: any) => q.options[i].call === 'best').length);
    assert.ok(Math.min(...at) > choices.length / 6, `${game}: best answers by place: ${at}`);
  }
  // Detective keeps its three answers in one order, and each of them is right often enough to be worth thinking about.
  const verdicts = g.written.detective.map((w: any) => w.build('x').options.findIndex((o: any) => o.call === 'best'));
  assert.ok([0, 1, 2].every((i) => verdicts.filter((v: number) => v === i).length >= 3), `${verdicts}`);
  const handed = g.written.handover.map((w: any) => w.build('x').options.findIndex((o: any) => o.call === 'best'));
  assert.ok([0, 1, 2].every((i) => handed.filter((v: number) => v === i).length >= handed.length / 5), `${handed}`);
  const flagged = g.written.flags.map((w: any) => w.build('x').options.findIndex((o: any) => o.call === 'best'));
  assert.ok([0, 1, 2].every((i) => flagged.filter((v: number) => v === i).length >= flagged.length / 5), `${flagged}`);
  const places = g.written.clinic.map((w: any) => w.build('x').options.findIndex((o: any) => o.call === 'best'));
  assert.ok([0, 1, 2, 3].every((i) => places.filter((v: number) => v === i).length >= places.length / 6), `${places}`);
});

test('every game is in a real space, with a module from it, and every space has a tab for its games', () => {
  for (const game of g.games) {
    assert.ok(/^\d{4}-\d\d-\d\d$/.test(game.added), game.id);
    if (g.isWords(game.id)) continue;
    const [group, module] = game.module.split('/');
    assert.ok(categories[group]?.[module], `${game.id}: ${game.module}`);
    // Pay is taught in Career, and the game that goes with it is with the rest of the money games.
    if (game.id !== 'payslip') assert.equal(sets[group].space, game.space, `${game.id}: ${game.module}`);
  }
  for (const space of spaces) {
    assert.ok(perSpace(space.id).length >= 2, `${space.id} has too few games`);
    assert.ok(space.channels.includes('games'), space.id);
  }
  assert.deepEqual(g.games.map((game: any) => game.id).sort(), [...p.GAME_IDS].sort());
});

test("the week's challenge: the same six for everyone, easy to hard, and the first go is kept", () => {
  const monday = new Date(2026, 11, 28, 9);
  const sunday = new Date(2027, 0, 3, 23, 59);
  assert.equal(w.weekKey(monday), '2026-12-28');
  assert.equal(w.weekKey(sunday), '2026-12-28');
  assert.equal(w.weekKey(new Date(2027, 0, 4, 0, 0)), '2027-01-04');
  assert.deepEqual(JSON.stringify(p.challengeOf(monday)), JSON.stringify(p.challengeOf(sunday)));
  const seen: string[] = [];
  for (let i = 0; i < 60; i++) {
    // Past both clock changes, and into another year.
    const now = new Date(2026, 11, 28 + i * 7, i % 24);
    const { game, questions } = p.challengeOf(now);
    seen.push(game);
    assert.deepEqual(questions.map((q: any) => q.level), [1, 1, 2, 2, 3, 3], `${game}, week ${i}`);
    assert.equal(new Set(questions.map((q: any) => q.id)).size, 6, `${game}, week ${i}`);
    assert.ok(questions.every((q: any) => q.game === game));
    if (i) assert.notEqual(game, seen[i - 1]);
  }
  assert.deepEqual([...new Set(seen)].sort(), [...w.CHALLENGES].sort());
  assert.ok(w.CHALLENGES.every((id: string) => g.gameOf(id).space !== 'parenting' && !g.isWords(id)), 'fine from 13, and the same for every age');

  let record = p.setLevel(p.emptyGames(), 'budget', 3);
  for (const misses of [2, 0]) {
    const round = new p.Round('challenge', record, today, `s${misses}`, monday);
    let n = 0;
    for (let q = round.next(record); q; q = round.next(record)) record = round.answer(record, n++ >= misses).record;
    assert.equal(round.results.length, 6);
    assert.equal(round.right, 6 - misses);
    assert.deepEqual(record.challenges, { '2026-12-28': { right: 4, of: 6 } }, 'the first go is kept');
    assert.equal(p.levelOf(record, 'budget'), 3, "the challenge doesn't change a level");
    assert.match(p.roundUp(round.results, 'challenge').title, misses ? /^4 of 6/ : /^6 of 6/);
  }
  assert.ok(p.dueSkills(record, '2027-01-02').length > 0, 'what was missed comes back in the game');
  assert.deepEqual(p.cleanGames({ challenges: { '2026-12-28': { right: 7, of: 6 }, soon: { right: 1, of: 6 }, '2027-01-04': { right: 5, of: 6 }, '2027-01-11': null } }).challenges, { '2027-01-04': { right: 5, of: 6 } });
});

test("the week's picks: new things first, each in turn, and the same all week", () => {
  const list = ['2026-12-31', '2026-12-30', '2026-10-01', '2027-02-01'].map((day, i) => ({ id: `i${i}`, day }));
  const pick = (now: Date) => w.pickOfWeek(list, (x: any) => x.day, now)?.id;
  const first = pick(new Date(2027, 0, 4));
  assert.ok(['i0', 'i1'].includes(first));
  assert.equal(pick(new Date(2027, 0, 10, 23)), first);
  assert.notEqual(pick(new Date(2027, 0, 11)), first);
  assert.notEqual(pick(new Date(2027, 0, 25)), 'i3', 'not before it is out');
  assert.equal(pick(new Date(2027, 1, 8)), 'i3', 'new again');
  assert.equal(new Set([0, 1, 2, 3].map((i) => pick(new Date(2027, 5, 7 + i * 7)))).size, 4, 'with nothing new, every one has a turn');
  assert.equal(w.pickOfWeek([], () => '', new Date()), undefined);

  const at = (days: number) => new Date(2027, 0, 4 + days, 23, 59).toISOString();
  const openings = Array.from({ length: 40 }, (_, i) => ({ id: `o${i}`, closes: at(i) }));
  const now = new Date(2027, 0, 6);
  const picked = w.openingsOfWeek(openings, now);
  assert.ok(picked.length > 0 && picked.every((o: any) => new Date(o.closes) >= new Date(2027, 0, 11)), 'none closes this week');
  assert.deepEqual(w.openingsOfWeek(openings, new Date(2027, 0, 10, 20)).map((o: any) => o.id), picked.map((o: any) => o.id));
  // One that goes leaves the rest where they were.
  assert.deepEqual(w.openingsOfWeek(openings.filter((o) => o.id !== picked[0].id), now).map((o: any) => o.id), picked.slice(1).map((o: any) => o.id));
  assert.equal(w.openingsOfWeek(openings.slice(3, 5), now)[0].id.length > 0, true, 'better one closing soon than none');
});

test('it gets harder after three in a row, and easier after two misses', () => {
  let record = p.emptyGames();
  const play = (right: boolean) => {
    const q = p.choose(record, 'numbers', today, `s${Math.random()}`);
    const m = p.mark(record, q, right, today);
    record = m.record;
    return m.moved;
  };
  assert.deepEqual([play(true), play(true), play(true)], [undefined, undefined, 2]);
  assert.deepEqual([play(true), play(false), play(true), play(true), play(true)], [undefined, undefined, undefined, undefined, 3]);
  assert.deepEqual([play(false), play(true), play(false), play(false)], [undefined, undefined, undefined, 2]);
  assert.deepEqual([play(false), play(false)], [undefined, 1]);
  assert.deepEqual([play(false), play(false), play(false)], [undefined, undefined, undefined]);
});

test('something missed comes back tomorrow, and something known after longer gaps', () => {
  let record = p.emptyGames();
  const q = g.makeQuestion('numbers', 'ratio', 1, 'a');
  const due = () => record.skills['numbers/ratio'].due;
  const steps: string[] = [];
  let day = today;
  for (const right of [true, true, true, true, true, true]) {
    record = p.mark(record, q, right, day).record;
    steps.push(due());
    day = due();
  }
  assert.deepEqual(steps, ['2026-12-31', '2027-01-03', '2027-01-10', '2027-01-24', '2027-02-23', '2027-03-25']);
  record = p.mark(record, q, false, day).record;
  assert.equal(due(), p.addDays(day, 1));
  record = p.setLevel(record, 'numbers', 1);
  // The due one is chosen over the rest.
  assert.deepEqual(p.dueSkills(record, due()), ['numbers/ratio']);
  for (let i = 0; i < 20; i++) assert.equal(p.choose(record, 'numbers', due(), `x${i}`).skill, 'ratio');
});

test('a round: misses come back, written questions do not repeat until all are seen', () => {
  for (const game of g.games) {
    let record = p.emptyGames();
    const round = new p.Round(game.id, record, today, 'r');
    const ids: string[] = [];
    for (let q = round.next(record); q; q = round.next(record)) {
      ids.push(q.id);
      record = round.answer(record, ids.length !== 1).record;
      assert.ok(ids.length < 12);
    }
    assert.equal(ids.length, round.length, game.id);
    assert.equal(ids.length, game.round + (['customers', 'rota', 'stories'].includes(game.id) ? 0 : 1), game.id);
    assert.equal(new Set(ids).size, ids.length, `${game.id} repeated a question: ${ids}`);
  }
  // Reading has 36 questions: seven rounds of five are all different.
  let record = p.emptyGames();
  const seen: string[] = [];
  for (let i = 0; i < 7; i++) {
    const round = new p.Round('reading', record, today, `n${i}`);
    for (let q = round.next(record); q; q = round.next(record)) {
      seen.push(q.id);
      record = round.answer(record, true).record;
    }
  }
  const level3 = seen.filter((id) => g.written.reading.find((w: any) => w.id === id).level === 3);
  assert.ok(new Set(seen).size >= 12 && level3.length > 0);
});

test('a conversation carries on from its start to its end', () => {
  const round = new p.Round('customers', p.emptyGames(), today, 'c');
  let record = p.emptyGames();
  const ids: string[] = [];
  for (let q = round.next(record); q; q = round.next(record)) {
    ids.push(q.id);
    record = round.answer(record, true).record;
  }
  assert.deepEqual(ids.map((id) => id.slice(-1)), ['0', '1', '2', '0', '1', '2']);
  assert.notEqual(ids[0].slice(0, -2), ids[3].slice(0, -2));
});

test('the daily mix: five different games, what is due first, and one finish a day', () => {
  let record = p.emptyGames();
  const kinds = new Set<string>();
  for (let i = 0; i < 40; i++) {
    const day = p.addDays(today, i);
    const mix = p.mixGames(record, day);
    assert.equal(new Set(mix).size, 5);
    mix.forEach((id: string) => kinds.add(id));
  }
  assert.deepEqual([...kinds].sort(), g.mixed.map((game: any) => game.id).sort(), 'every one of them turns up');
  assert.ok(g.mixed.every((game: any) => ['work', 'money', 'business'].includes(game.space)), 'the mix is work, money and business, as it says');
  record = p.mark(record, g.makeQuestion('rota', 'rule', 1, 'a'), false, today).record;
  assert.equal(p.mixGames(record, p.addDays(today, 1))[0], 'rota');
  for (let i = 0; i < 2; i++) {
    const round = new p.Round('mix', record, today, `m${i}`);
    for (let q = round.next(record); q; q = round.next(record)) record = round.answer(record, false).record;
    assert.equal(round.results.length, 5);
    assert.deepEqual(record.mixes, [today]);
  }
});

test('marking: each kind of answer, right, nearly and wrong', () => {
  const check = g.makeQuestion('checking', 'swapped', 1, 'a');
  const slips = check.rows.flatMap((r: any, i: number) => (r.why ? [i] : []));
  assert.ok(p.judge(check, { rows: slips }).right);
  assert.ok(!p.judge(check, { rows: [] }).right);
  assert.ok(!p.judge(check, { rows: check.rows.map((_: any, i: number) => i) }).right);
  const order = g.makeQuestion('inbox', 'safety', 1, 'a');
  assert.ok(p.judge(order, { order: [0, 1, 2] }).right);
  assert.equal(p.judge(order, { order: [0, 2, 1] }).title, '1 of 3 in the right place');
  const rota = g.makeQuestion('rota', 'order', 1, 'a');
  assert.ok(p.judge(rota, { days: rota.solution }).right);
  const off = p.judge(rota, { days: [...rota.solution].reverse() });
  assert.ok(!off.right && off.notes.length > 0);
  assert.throws(() => p.judge(rota, { choice: 0 }));
});

test('a damaged or old record still opens', () => {
  for (const bad of [null, 3, 'x', [], { levels: { numbers: { level: 9 }, nope: { level: 1 } }, skills: { 'numbers/ratio': { due: 'soon' }, 'numbers/Not one': { due: today } }, asked: [1, 'a'], mixes: ['x', today, today], clock: 'yes' }]) {
    const c = p.cleanGames(bad);
    assert.deepEqual(c.levels, {});
    assert.deepEqual(c.skills, {});
    assert.equal(c.clock, false);
    assert.ok(p.choose(c, 'numbers', today, 'z'));
  }
  assert.deepEqual(p.cleanGames({ asked: [1, 'a'], mixes: ['x', today, today] }).mixes, [today]);
  const record = p.mark(p.emptyGames(), g.makeQuestion('numbers', 'ratio', 1, 'a'), true, today).record;
  assert.deepEqual(p.cleanGames(JSON.parse(JSON.stringify(record))), record);
});

test("a page can load one game's questions at a time, and they are the same ones", async () => {
  const { files } = await lib('games/load.ts');
  const { shapes } = await lib('games/shapes.ts');
  const filed = g.games.filter((game: any) => !g.isWords(game.id)).map((game: any) => game.id);
  assert.deepEqual(Object.keys(files).sort(), [...filed].sort());
  assert.deepEqual(Object.keys(shapes).sort(), [...filed].sort());
  for (const id of filed) {
    const bank = shapes[id](await files[id]());
    for (const level of g.levels) {
      const skills = [...new Set(bank.made?.at[level] ?? bank.written.filter((q: any) => q.level === level).map((q: any) => q.skill))];
      assert.deepEqual(skills, g.skillsAt(id, level), id);
    }
    if (bank.written) assert.deepEqual(bank.written.map((q: any) => q.id), g.written[id].map((q: any) => q.id), id);
  }
});

test('what a round needs is loaded before it starts', () => {
  const record = p.emptyGames();
  assert.deepEqual(p.gamesFor('patterns', record, '2027-01-02'), ['patterns']);
  // The practice test draws on everything it is made from.
  const mock = g.gameOf('theory').mock.from;
  for (const from of Object.keys(mock)) assert.ok(p.gamesFor('theory', record, '2027-01-02').includes(from), from);
  for (let week = 0; week < 60; week++) {
    const now = new Date(Date.UTC(2027, 0, 4 + 7 * week, 12));
    const day = now.toISOString().slice(0, 10);
    const games = p.gamesFor('challenge', record, day, now);
    for (const q of p.challengeOf(now).questions) assert.ok(games.includes(q.game), q.game);
    assert.deepEqual(p.gamesFor('mix', record, day, now), p.mixGames(record, day));
  }
});

test('a list of games does not bring the questions with it', async () => {
  const { readFileSync } = await import('node:fs');
  const at = (file: string) => resolve(import.meta.dirname, '../../../apps/good-call/src/lib/games', file);
  const filed = new Set(Object.keys((await lib('games/load.ts')).files));
  // Follows what each file really imports, leaving out types.
  const reached = new Set<string>();
  const follow = (file: string) => {
    if (reached.has(file)) return;
    reached.add(file);
    for (const [, from] of readFileSync(at(`${file}.ts`), 'utf8').matchAll(/^(?:import|export) (?!type )[^;]*? from '\.\/([\w-]+)';/gm)) follow(from);
  };
  for (const file of ['list', 'practice', 'say', 'load']) follow(file);
  assert.deepEqual([...reached].filter((file) => filed.has(file)), []);
});
