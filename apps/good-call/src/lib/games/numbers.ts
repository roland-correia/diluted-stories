// "Numbers": the sums that come up at work and in numerical reasoning tests. Each
// wrong option is what a common mistake gives, and its reason names the mistake.
// Money is worked out in pence, so nothing is ever rounded.

import type { Random } from './random';
import type { ChoiceQuestion, GameId, Level, Option, Table } from './types';

export const numberSkills: Record<string, string> = {
  percent: 'Percentages of an amount',
  mean: 'Averages',
  pay: 'Hours and pay',
  ratio: 'Ratios',
  change: 'Percentage change',
  unit: 'Best value',
  target: 'Hitting an average',
  reverse: 'Working backwards',
  each: 'Fair comparisons',
};

export const numberLevels: Record<Level, string[]> = {
  1: ['percent', 'mean', 'pay', 'ratio'],
  2: ['change', 'unit', 'pay', 'ratio', 'percent'],
  3: ['reverse', 'each', 'target', 'change'],
};

export const comma = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/** Pence as pounds: £12 or £12.50. */
export const pounds = (pence: number) => `£${comma(Math.floor(pence / 100))}${pence % 100 ? `.${String(pence % 100).padStart(2, '0')}` : ''}`;
const tidy = (n: number) => String(Math.round(n * 10) / 10);

/** An easy way to find each percentage by hand. */
function percentSteps(price: number, pct: number): string[] {
  const part = pounds((price * pct) / 100);
  if (pct === 50) return [`50% is half, so divide by 2: ${part}.`];
  if (pct === 25) return [`25% is a quarter, so divide by 4: ${part}.`];
  const ten = pounds(price / 10);
  const five = pounds(price / 20);
  const start = `Find 10% by dividing by 10: ${ten}.`;
  if (pct === 10) return [start];
  if (pct === 5) return [start, `5% is half of that: ${part}.`];
  if (pct === 12) return [start, `Find 1% by dividing by 100, then double it for 2%: ${pounds(price / 50)}.`, `Add them for 12%: ${part}.`];
  if (pct === 15) return [start, `5% is half of that: ${five}.`, `Add them for 15%: ${part}.`];
  if (pct === 35) return [start, `Three of those make 30%: ${pounds((price * 3) / 10)}.`, `5% is half of 10%: ${five}.`, `Add them for 35%: ${part}.`];
  return [start, `Multiply by ${pct / 10} for ${pct}%: ${part}.`];
}

export interface Draft {
  scene: string[];
  ask: string;
  table?: Table;
  program?: ChoiceQuestion['program'];
  right: { text: string; why: string };
  wrong: { text: string; why: string }[];
  method: string[];
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const makers: Record<string, (level: Level, r: Random) => Draft> = {
  percent(level, r) {
    const off = r.chance(0.5);
    const pct = level === 1 ? r.pick([10, 20, 25, 50]) : r.pick([5, 15, 30, 35, 12]);
    // A multiple of £20, over £100: at £100 exactly, 25% and £25 would be the same.
    const price = r.int(6, 24) * 2000;
    const part = (price * pct) / 100;
    const right = off ? price - part : price + part;
    const item = r.pick(['desk', 'printer', 'phone system', 'set of chairs', 'coffee machine']);
    return {
      scene: [off ? `A supplier offers ${pct}% off a ${item} that costs ${pounds(price)}.` : `A ${item} costs ${pounds(price)}. The supplier is putting the price up by ${pct}%.`],
      ask: 'What is the new price?',
      right: { text: pounds(right), why: `${pct}% of ${pounds(price)} is ${pounds(part)}, and ${pounds(price)} ${off ? 'take away' : 'add'} ${pounds(part)} is ${pounds(right)}.` },
      wrong: [
        { text: pounds(part), why: `This is the ${off ? 'discount' : 'increase'} on its own, not the new price.` },
        { text: pounds(off ? price + part : price - part), why: `This ${off ? 'adds the discount' : 'takes the increase away'}. The price is going ${off ? 'down' : 'up'}.` },
        { text: pounds(off ? price - pct * 100 : price + pct * 100), why: `This ${off ? 'takes off' : 'adds'} £${pct}. It should be ${pct} per cent of the price.` },
        { text: pounds(off ? right - price / 20 : right + price / 20), why: `This uses ${pct + 5}% instead of ${pct}%.` },
      ],
      method: [
        ...percentSteps(price, pct),
        off ? `It is money off, so take it away: ${pounds(price)} − ${pounds(part)} = ${pounds(right)}.` : `The price is going up, so add it: ${pounds(price)} + ${pounds(part)} = ${pounds(right)}.`,
      ],
    };
  },

  mean(_level, r) {
    let values: number[];
    let total: number;
    do {
      values = DAYS.map(() => r.int(12, 48));
      total = values.reduce((a, b) => a + b, 0);
      values[4] += (5 - (total % 5)) % 5;
      total = values.reduce((a, b) => a + b, 0);
    } while (new Set(values).size < 5);
    const mean = total / 5;
    const sorted = [...values].sort((a, b) => a - b);
    return {
      scene: ['A help desk counts its calls each day.'],
      ask: 'What is the mean number of calls a day?',
      table: { caption: 'Calls answered', head: ['Day', 'Calls'], rows: DAYS.map((d, i) => [d, String(values[i])]) },
      right: { text: String(mean), why: `The calls add up to ${total}, and ${total} ÷ 5 days is ${mean}.` },
      wrong: [
        { text: String(sorted[2]), why: 'This is the middle value, called the median. The mean shares the total out equally.' },
        { text: tidy(total / 4), why: `This divides by 4. There are 5 days.` },
        { text: tidy((sorted[0] + sorted[4]) / 2), why: 'This is halfway between the lowest and the highest. The mean uses every day.' },
        { text: String(mean + 5), why: `Check the total: the five days add up to ${total}, not ${(mean + 5) * 5}.` },
        { text: String(mean - 3), why: `Check the total: the five days add up to ${total}, not ${(mean - 3) * 5}.` },
      ],
      method: [`Add up every day: ${values.join(' + ')} = ${total}.`, `Divide by how many days there are: ${total} ÷ 5 = ${mean}.`, `Check it makes sense: ${mean} is between the lowest (${sorted[0]}) and the highest (${sorted[4]}).`],
    };
  },

  pay(level, r) {
    const rate = r.int(14, 18) * 100 + (level === 1 ? 0 : r.pick([0, 20, 40, 60]));
    const start = r.int(7, 10);
    const length = r.int(6, 9);
    // Minutes, so half hours stay exact.
    const extra = level === 1 ? 0 : 30;
    const breakTime = level === 1 ? r.pick([0, 60]) : 30;
    const minutes = length * 60 + extra;
    const paid = minutes - breakTime;
    const pay = (m: number) => (rate * m) / 60;
    const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    const hours = (m: number) => `${m / 60} hours`;
    const from = start * 60;
    const right = pay(paid);
    return {
      scene: [`A shift runs from ${clock(from)} to ${clock(from + minutes)}. ${breakTime ? `It includes an unpaid break of ${breakTime === 60 ? 'one hour' : '30 minutes'}.` : 'Breaks are paid.'} The rate is ${pounds(rate)} an hour.`],
      ask: 'How much does the shift pay, before tax?',
      right: { text: pounds(right), why: `${hours(paid)} are paid, and ${hours(paid).replace(' hours', '')} × ${pounds(rate)} is ${pounds(right)}.` },
      wrong: [
        ...(breakTime
          ? [
              { text: pounds(pay(minutes)), why: 'This pays for the break. The break is unpaid, so take it off first.' },
              { text: pounds(pay(minutes + breakTime)), why: 'This adds the break on. It should come off.' },
            ]
          : [{ text: pounds(pay(minutes - 60)), why: 'This takes an hour off for a break, but here breaks are paid.' }]),
        { text: pounds(pay(paid - 60)), why: `This is an hour short. Count the hours from ${clock(from)} to ${clock(from + minutes)} again.` },
        { text: pounds(pay(paid + 60)), why: `This is an hour too many. Count the hours from ${clock(from)} to ${clock(from + minutes)} again.` },
        { text: pounds(pay(paid + 120)), why: `This is two hours too many. Count the hours from ${clock(from)} to ${clock(from + minutes)} again.` },
      ],
      method: [
        `Count the hours: ${clock(from)} to ${clock(from + minutes)} is ${hours(minutes)}.`,
        breakTime ? `Take off the unpaid break: ${hours(paid)}.` : 'Breaks are paid, so nothing comes off.',
        `Multiply by the rate: ${paid / 60} × ${pounds(rate)} = ${pounds(right)}.`,
      ],
    };
  },

  ratio(level, r) {
    const pairs = level === 1 ? [[2, 1], [3, 1], [3, 2]] : [[5, 3], [5, 2], [7, 3], [4, 3], [7, 5]];
    const [a, b] = r.pick(pairs);
    const share = r.int(level === 1 ? 4 : 6, level === 1 ? 15 : 24) * 2;
    const total = (a + b) * share;
    const big = a * share;
    const thing = r.pick(['leaflets', 'parcels', 'name badges', 'letters']);
    return {
      scene: [`Two teams share ${total} ${thing} in the ratio ${a}:${b}.`],
      ask: 'How many does the team with the bigger share get?',
      right: { text: String(big), why: `There are ${a + b} equal parts of ${share}, and ${a} × ${share} is ${big}.` },
      wrong: [
        { text: String(b * share), why: 'This is the smaller share.' },
        { text: String(total / 2), why: `This splits them equally. The ratio ${a}:${b} is not equal.` },
        { text: String(share), why: `This is one part. The bigger share is ${a} parts.` },
        { text: tidy(total / a), why: `This divides by ${a}. Divide by all the parts together: ${a} + ${b} = ${a + b}.` },
        { text: String(big + share), why: `This is ${a + 1} parts. The bigger share is ${a}.` },
      ],
      method: [`Add the parts: ${a} + ${b} = ${a + b}.`, `Find one part: ${total} ÷ ${a + b} = ${share}.`, `Take ${a} of them: ${a} × ${share} = ${big}.`, `Check: ${big} + ${b * share} = ${total}.`],
    };
  },

  change(level, r) {
    const down = level === 3 ? r.chance(0.7) : r.chance(0.3);
    const pct = level === 3 ? r.pick([12, 15, 35, 45, 8]) : r.pick([10, 20, 25, 40, 50]);
    const old = r.int(3, 18) * 100;
    const diff = (old * pct) / 100;
    const now = down ? old - diff : old + diff;
    const months = r.pick([['March', 'April'], ['June', 'July'], ['September', 'October']]);
    const what = r.pick(['orders', 'visitors', 'bookings', 'calls']);
    const wrongWay = tidy((diff / now) * 100);
    return {
      scene: [`A team compares its ${what} for two months.`],
      ask: `By what percentage did ${what} ${down ? 'fall' : 'rise'}?`,
      table: { caption: `Number of ${what}`, head: ['Month', `${what[0].toUpperCase()}${what.slice(1)}`], rows: [[months[0], comma(old)], [months[1], comma(now)]] },
      right: { text: `${pct}%`, why: `The change is ${comma(diff)}, and ${comma(diff)} ÷ ${comma(old)} is ${pct}%.` },
      wrong: [
        { text: `${wrongWay}%`, why: `This divides by ${months[1]}. A change is always measured from where it started, in ${months[0]}.` },
        { text: `${tidy((now / old) * 100)}%`, why: `This is ${months[1]} as a percentage of ${months[0]}, not the change between them.` },
        { text: `${pct + 5}%`, why: `${pct + 5}% of ${comma(old)} would be ${comma((old * (pct + 5)) / 100)}, but the change is ${comma(diff)}.` },
        { text: `${pct / 2}%`, why: `${pct / 2}% of ${comma(old)} would be ${comma((old * pct) / 200)}, but the change is ${comma(diff)}.` },
      ],
      method: [`Find the change: ${down ? `${comma(old)} − ${comma(now)}` : `${comma(now)} − ${comma(old)}`} = ${comma(diff)}.`, `Divide by the starting number: ${comma(diff)} ÷ ${comma(old)} = ${pct / 100}.`, `Multiply by 100 to make it a percentage: ${pct}%.`],
    };
  },

  unit(_level, r) {
    const sizes = r.shuffle([4, 5, 6, 8, 10, 12, 20]).slice(0, 4).sort((a, b) => a - b);
    const each = r.shuffle([55, 60, 65, 70, 75, 80, 85, 90]).slice(0, 4);
    const low = Math.min(...each);
    const best = each.indexOf(low);
    const what = r.pick(['pens', 'notebooks', 'markers', 'folders']);
    const name = (i: number) => `Pack of ${sizes[i]}`;
    return {
      scene: [`You are ordering ${what} for the office. The packs cost different amounts.`],
      ask: `Which pack costs the least for each ${what.slice(0, -1)}?`,
      table: { caption: `Packs of ${what}`, head: ['Pack', 'Price'], rows: sizes.map((s, i) => [name(i), pounds(s * each[i])]) },
      right: { text: name(best), why: `${pounds(sizes[best] * low)} ÷ ${sizes[best]} is ${low}p each, the lowest.` },
      wrong: sizes.map((s, i) => ({ text: name(i), why: `${pounds(s * each[i])} ÷ ${s} is ${each[i]}p each. ${i === 0 ? 'The smallest price is not always the best value.' : i === 3 ? 'The biggest pack is not always the best value.' : `The ${name(best).toLowerCase()} is ${low}p each.`}` })).filter((_, i) => i !== best),
      method: ['Divide each price by how many are in the pack.', ...sizes.map((s, i) => `${name(i)}: ${pounds(s * each[i])} ÷ ${s} = ${each[i]}p each.`), `The lowest is the ${name(best).toLowerCase()}.`],
    };
  },

  target(_level, r) {
    let goal: number;
    let values: number[];
    let need: number;
    do {
      goal = r.int(30, 60);
      values = [0, 1, 2, 3].map(() => goal + r.int(-9, 7));
      need = goal * 5 - values.reduce((a, b) => a + b, 0);
    } while (need <= 0 || new Set(values).size < 4 || need === goal || Math.abs(need - goal) > 25);
    const total = values.reduce((a, b) => a + b, 0);
    return {
      scene: [`A team wants a mean of ${goal} parcels a day over five days. Friday is still to come.`],
      ask: `How many parcels does the team need on Friday?`,
      table: { caption: 'Parcels packed', head: ['Day', 'Parcels'], rows: [0, 1, 2, 3].map((i) => [DAYS[i], String(values[i])]) },
      right: { text: String(need), why: `Five days at ${goal} is ${goal * 5}. They have ${total}, so they need ${need} more.` },
      wrong: [
        { text: String(goal), why: `This is the average they want. It only works if the first four days already average ${goal}.` },
        { text: tidy(total / 4), why: 'This is the average so far, not what Friday needs.' },
        { text: String(need + 10), why: `This makes ${total + need + 10}, which is more than ${goal * 5}.` },
        { text: String(need > 10 ? need - 10 : need + 5), why: `This makes ${total + (need > 10 ? need - 10 : need + 5)}, but the week needs ${goal * 5}.` },
      ],
      method: [`Find the total the week needs: ${goal} × 5 = ${goal * 5}.`, `Add up what they have: ${values.join(' + ')} = ${total}.`, `The difference is Friday: ${goal * 5} − ${total} = ${need}.`],
    };
  },

  reverse(_level, r) {
    const up = r.chance(0.5);
    const pct = r.pick(up ? [10, 20, 25, 5] : [10, 20, 25, 40]);
    const old = r.int(4, 30) * 2000;
    const now = up ? old + (old * pct) / 100 : old - (old * pct) / 100;
    const sum = up ? 100 + pct : 100 - pct;
    const item = r.pick(['training course', 'laptop', 'van hire', 'room booking']);
    const naive = up ? now - (now * pct) / 100 : now + (now * pct) / 100;
    return {
      scene: [up ? `After a ${pct}% rise, a ${item} costs ${pounds(now)}.` : `With ${pct}% off, a ${item} costs ${pounds(now)}.`],
      ask: `What did it cost before the ${up ? 'rise' : 'discount'}?`,
      right: { text: pounds(old), why: `${pounds(now)} is ${sum}% of the old price, so the old price is ${pounds(old)}.` },
      wrong: [
        { text: pounds(naive), why: `This ${up ? 'takes' : 'adds'} ${pct}% of the new price${up ? ' away' : ''}. The ${pct}% was worked out on the old price, so it is a different amount.` },
        { text: pounds(up ? now + (now * pct) / 100 : now - (now * pct) / 100), why: `This goes the wrong way. The old price was ${up ? 'lower' : 'higher'}.` },
        { text: pounds(up ? now - pct * 100 : now + pct * 100), why: `This uses £${pct}, not ${pct} per cent.` },
        { text: pounds(old + 2000), why: `Check it: ${pounds(old + 2000)} ${up ? 'plus' : 'less'} ${pct}% is ${pounds(up ? ((old + 2000) * (100 + pct)) / 100 : ((old + 2000) * (100 - pct)) / 100)}, not ${pounds(now)}.` },
      ],
      method: [`The old price is 100%. After the ${up ? 'rise' : 'discount'}, ${pounds(now)} is ${sum}%.`, `Find 1%: ${pounds(now)} ÷ ${sum} = ${pounds(now / sum)}.`, `Multiply by 100: ${pounds(old)}.`, `Check it forwards: ${pounds(old)} ${up ? 'plus' : 'less'} ${pct}% is ${pounds(now)}.`],
    };
  },

  each(_level, r) {
    const towns = r.shuffle(['North', 'South', 'East', 'West']);
    const staff = r.shuffle([4, 5, 6, 8, 9, 12]).slice(0, 4);
    const per = r.shuffle([42, 45, 48, 52, 55, 58, 61]).slice(0, 4);
    const sales = staff.map((s, i) => s * per[i]);
    const top = Math.max(...per);
    const best = per.indexOf(top);
    if (sales.indexOf(Math.max(...sales)) === best) {
      // The branch with the most sales must not also be the answer, or there is nothing to work out.
      const least = staff.indexOf(Math.min(...staff));
      [per[least], per[best]] = [per[best], per[least]];
      staff.forEach((s, i) => (sales[i] = s * per[i]));
    }
    const win = per.indexOf(top);
    const most = sales.indexOf(Math.max(...sales));
    return {
      scene: ['Four branches of a shop have different numbers of staff.'],
      ask: 'Which branch made the most sales for each member of staff?',
      table: { caption: 'Sales last week', head: ['Branch', 'Staff', 'Sales'], rows: towns.map((t, i) => [t, String(staff[i]), comma(sales[i])]) },
      right: { text: towns[win], why: `${comma(sales[win])} ÷ ${staff[win]} is ${top} each, the highest.` },
      wrong: towns
        .map((t, i) => ({ text: t, why: `${comma(sales[i])} ÷ ${staff[i]} is ${per[i]} each.${i === most ? ' It made the most sales in total, but it has more staff to share them.' : ''}` }))
        .filter((_, i) => i !== win),
      method: ["Divide each branch's sales by its staff.", ...towns.map((t, i) => `${t}: ${comma(sales[i])} ÷ ${staff[i]} = ${per[i]}.`), `${towns[win]} is the highest.`],
    };
  },
};

/** Turns a sum into a question: the answer, and three different mistakes to choose between. */
export function fromDraft(game: GameId, skill: string, level: Level, r: Random, id: string, d: Draft): ChoiceQuestion {
  const used = new Set([d.right.text]);
  const wrong: Option[] = [];
  for (const w of d.wrong) {
    if (wrong.length === 3 || used.has(w.text) || w.text.includes('-')) continue;
    used.add(w.text);
    wrong.push({ ...w, call: 'risky' });
  }
  const options: Option[] = [{ ...d.right, call: 'best' }, ...wrong];
  // Packs and branches stay in the table's order; numbers are mixed up.
  const place = new Map((d.table?.rows ?? []).map((row, i) => [row[0], i]));
  const ordered = options.every((o) => place.has(o.text!)) ? options.sort((a, b) => place.get(a.text!)! - place.get(b.text!)!) : r.shuffle(options);
  return { kind: 'choice', id, game, skill, level, scene: d.scene, table: d.table, program: d.program, ask: d.ask, options: ordered, method: d.method };
}

export const makeNumber = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => fromDraft('numbers', skill, level, r, id, makers[skill](level, r));
