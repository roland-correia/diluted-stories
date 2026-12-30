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

const SEEDS = 400;
const LEVELS = [1, 2, 3];
const today = '2026-12-30';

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
      } else {
        assert.equal(q.slots.length, q.items.length, q.id);
        assert.notDeepEqual(q.shown, q.items.map((_: any, i: number) => i), q.id);
        assert.deepEqual([...q.shown].sort(), q.items.map((_: any, i: number) => i), q.id);
      }
    }
  }
  // The best answer is not always in the same place, or always the longest.
  const choices = g.written.customers.flatMap((w: any) => ['a', 'b', 'c', 'd'].map((s) => w.build(s)));
  const at = [0, 1, 2].map((i) => choices.filter((q: any) => q.options[i].call === 'best').length);
  assert.ok(Math.min(...at) > 5, `best answers by place: ${at}`);
});

test('every game goes with a real module', () => {
  for (const game of g.games) {
    const [group, module] = game.module.split('/');
    assert.ok(categories[group]?.[module], `${game.id}: ${game.module}`);
    assert.equal(sets[group].space, 'work', `${game.id}: ${game.module}`);
  }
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
    assert.equal(ids.length, game.round + (['customers', 'rota'].includes(game.id) ? 0 : 1), game.id);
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
  assert.equal(kinds.size, g.games.length, 'every game turns up');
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
