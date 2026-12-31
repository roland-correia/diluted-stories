// "Charts": what a chart, a risk or an average really says. Most of them are drawn the way an
// advert or a headline would draw them, and the question is what the numbers say instead.

import { fromDraft, type Draft } from './numbers';
import type { Random } from './random';
import type { Chart, ChoiceQuestion, Level } from './types';

const comma = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');

/** A number from a chart, with what it counts: "24 hours", "60%", "£24,000". */
export function chartValue(chart: Chart, n: number): string {
  if (chart.unit === '%') return `${n}%`;
  if (chart.unit === '£000') return n ? `£${n},000` : '£0';
  return `${comma(n)} ${n === 1 ? chart.unit.replace(/s$/, '') : chart.unit}`;
}
/** A chart in words, a sentence each, for the listen button and for anyone who can't see it. */
export const chartInWords = (chart: Chart): string[] => [
  `Chart: ${chart.caption}.`,
  ...chart.bars.map((bar) => `${bar.label}: ${chartValue(chart, bar.value)}.`),
  `The scale goes from ${chart.from} to ${chartValue(chart, chart.to)}.`,
];

export const chartsSkills: Record<string, string> = {
  read: 'Reading the gap',
  start: 'Where the scale starts',
  share: 'Out of how many',
  average: 'Average and middle',
  risk: 'Twice as likely',
};

export const chartsLevels: Record<Level, string[]> = {
  1: ['read', 'start', 'risk'],
  2: ['start', 'share', 'average', 'risk'],
  3: ['start', 'share', 'average', 'risk'],
};

const times: Record<number, string> = { 2: 'twice', 3: 'three times', 4: 'four times' };

const makers: Record<string, (level: Level, r: Random) => Draft & { chart?: Chart }> = {
  read(_level, r) {
    const [caption, unit, labels, one] = r.pick([
      ['Books borrowed from the library', 'books', ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], 'on'],
      ['Tickets sold for the show', 'tickets', ['Thursday', 'Friday', 'Saturday', 'Sunday'], 'on'],
      ['Goals this season', 'goals', ['Amara', 'Leo', 'Priya', 'Sam'], 'by'],
    ] as [string, string, string[], string][]);
    const values = r.shuffle([r.int(2, 4) * 5, r.int(5, 7) * 5, r.int(8, 10) * 5, r.int(11, 14) * 5]);
    const [a, b] = r.shuffle([0, 1, 2, 3]).slice(0, 2).sort((x, y) => values[y] - values[x]);
    const right = values[a] - values[b];
    return {
      scene: [],
      chart: { caption, unit, from: 0, to: 80, bars: labels.map((label, i) => ({ label, value: values[i] })) },
      ask: `How many more ${unit} ${one} ${labels[a]} than ${one} ${labels[b]}?`,
      right: { text: String(right), why: `${values[a]} take away ${values[b]} is ${right}.` },
      wrong: [
        { text: String(values[a]), why: `That is all of ${labels[a]}'s. You were asked how many more.` },
        { text: String(values[a] + values[b]), why: 'That is both of them added together.' },
        { text: String(right + 10), why: `Check the two numbers again: ${values[a]} and ${values[b]}.` },
        { text: String(right + 5), why: `Check the two numbers again: ${values[a]} and ${values[b]}.` },
      ],
      method: [`${labels[a]}: ${values[a]}.`, `${labels[b]}: ${values[b]}.`, `The gap: ${values[a]} take away ${values[b]} is ${right}.`, 'This scale starts at 0, so the length of the bars is fair.'],
    };
  },

  start(level, r) {
    const [caption, unit, things, more] = r.pick([
      ['How long the battery lasts', 'hours', ['Zeno phone', 'Our phone'], 'longer'],
      ['How far it goes on one charge', 'miles', ['Other scooters', 'Our scooter'], 'further'],
      ['Our students who pass first time', '%', ['Other schools', 'Our school'], 'more'],
    ] as [string, string, string[], string][]);
    const say = (n: number) => (unit === '%' ? `${n} in every 100` : `${n} ${n === 1 ? unit.replace(/s$/, '') : unit}`);
    if (level === 3) {
      const [low, pct] = r.pick([[20, 5], [25, 4], [40, 5], [50, 4], [50, 6], [60, 5], [80, 5]] as [number, number][]);
      const gap = (low * pct) / 100;
      const k = r.pick([2, 3, 4]);
      const from = low - gap / (k - 1);
      // The scale has to start on a whole number.
      const start = Number.isInteger(from) ? from : low - gap;
      const looks = (low + gap - start) / (low - start);
      const thing = r.pick([['How long the battery lasts', 'hours', 'Zeno phone', 'Our phone', 'longer'], ['How far it goes on one charge', 'miles', 'Other scooters', 'Our scooter', 'further']]);
      return {
        scene: [],
        chart: { caption: thing[0], unit: thing[1], from: start, to: low + gap, bars: [{ label: thing[2], value: low }, { label: thing[3], value: low + gap }] },
        ask: `The bar for "${thing[3]}" is ${times[looks]} as long. How much ${thing[4]} is it really?`,
        right: { text: `${pct}% ${thing[4]}`, why: `${low} to ${low + gap} is ${gap} more, and ${gap} out of ${low} is ${pct}%.` },
        wrong: [
          { text: `${(looks - 1) * 100}% ${thing[4]}`, why: `That is how the bars look. The scale starts at ${start}, so they leave out most of both.` },
          { text: `${pct * 5}% ${thing[4]}`, why: `${pct * 5}% of ${low} would be ${(low * pct * 5) / 100} more. It is only ${gap} more.` },
          { text: `${pct * 10}% ${thing[4]}`, why: `${pct * 10}% of ${low} would be ${(low * pct * 10) / 100} more. It is only ${gap} more.` },
        ],
        method: [`The numbers: ${low}, and ${low + gap}.`, `The gap: ${gap}.`, `As a share of ${low}: ${gap} ÷ ${low} = ${pct}%.`, 'Before you look at the bars, look at where the scale starts.'],
      };
    }
    const k = level === 1 ? 2 : r.pick([2, 3, 4]);
    const part = level === 1 ? r.int(1, 2) : r.int(1, 3);
    const low = r.int(18, 24) * (unit === '%' ? 3 : 1);
    const start = low - part;
    const high = start + part * k;
    const gap = high - low;
    const does = unit === 'hours' ? 'lasts' : 'goes';
    return {
      scene: [],
      chart: { caption, unit, from: start, to: high, bars: [{ label: things[0], value: low }, { label: things[1], value: high }] },
      ask: 'What does it really show?',
      right: {
        text: unit === '%' ? `${gap} more in every 100 pass` : `It ${does} ${say(gap)} ${more}`,
        why: `${low} against ${high}. The scale starts at ${start}, which makes a small gap look big.`,
      },
      wrong: [
        { text: unit === '%' ? `${times[k][0].toUpperCase()}${times[k].slice(1)} as many pass` : `It ${does} ${times[k]} as ${does === 'lasts' ? 'long' : 'far'}`, why: `The bar is ${times[k]} as long. ${high} isn't ${times[k]} as much as ${low}.` },
        { text: 'There is no difference at all', why: `There is one: ${say(gap)}. It is just much smaller than it looks.` },
        { text: unit === '%' ? `${high} more in every 100 pass` : `It ${does} ${say(high)} ${more}`, why: `${high} is the whole of the longer bar. The gap between them is ${gap}.` },
      ],
      method: [`The numbers: ${low}, and ${high}.`, `The gap: ${high} take away ${low} is ${gap}.`, `The scale starts at ${start}, not at 0. That is why one bar looks ${times[k]} as long.`],
    };
  },

  share(level, r) {
    const [caption, what, places, ask] = r.pick([
      ['Pupils who were late today', 'pupils', ['Hill School', 'Park School'], 'Where are you more likely to find someone who was late?'],
      ['Trains that ran late this week', 'trains', ['North line', 'South line'], 'On which line is a train more likely to be late?'],
      ['Orders sent back this month', 'orders', ['Bluebird', 'Marigold'], 'Which shop has more of its orders sent back, for its size?'],
    ] as [string, string, string[], string][]);
    const sizes = level === 2 ? [100, 200, 400, 500] : [150, 250, 300, 450, 600, 750];
    const [small, big] = r.shuffle(sizes).slice(0, 2).sort((a, b) => a - b);
    // The bigger one has more of them, and still a smaller share.
    const pairs: [number, number][] = [];
    for (let s = 4; s <= 20; s += 2) for (let b = 2; b < s; b += 2) if ((big * b) / 100 > (small * s) / 100 && Number.isInteger((big * b) / 100) && Number.isInteger((small * s) / 100)) pairs.push([s, b]);
    const [ps, pb] = pairs.length ? r.pick(pairs) : [10, 8];
    const count = (n: number, p: number) => (n * p) / 100;
    const flip = r.chance(0.5);
    const row = [{ label: places[0], size: flip ? big : small, pct: flip ? pb : ps }, { label: places[1], size: flip ? small : big, pct: flip ? ps : pb }];
    const [right, other] = flip ? [row[1], row[0]] : [row[0], row[1]];
    const bars = row.map((x) => ({ label: x.label, value: count(x.size, x.pct) }));
    return {
      scene: [`${row[0].label} has ${comma(row[0].size)} ${what} in all. ${row[1].label} has ${comma(row[1].size)}.`],
      chart: { caption, unit: what, from: 0, to: Math.ceil(Math.max(...bars.map((b) => b.value)) / 10) * 10, bars },
      ask,
      right: { text: right.label, why: `${count(right.size, right.pct)} out of ${comma(right.size)} is ${right.pct}%. At ${other.label} it is ${count(other.size, other.pct)} out of ${comma(other.size)}, which is ${other.pct}%.` },
      wrong: [
        { text: other.label, why: `Its bar is longer because it has more ${what}. Out of ${comma(other.size)}, that is only ${other.pct}%.` },
        { text: 'It is the same for both', why: `${right.pct}% and ${other.pct}% aren't the same. Divide each number by how many there are in all.` },
      ],
      method: [`${row[0].label}: ${bars[0].value} ÷ ${row[0].size} = ${row[0].pct}%.`, `${row[1].label}: ${bars[1].value} ÷ ${row[1].size} = ${row[1].pct}%.`, 'Sometimes a longer bar only means that there is more of everything.'],
    };
  },

  average(level, r) {
    const names = r.shuffle(['Kai', 'Amara', 'Leo', 'Priya', 'Sam', 'Zofia', 'Noor']).slice(0, level === 2 ? 5 : 7);
    const n = names.length;
    // Everyone but one is close together, and the total divides evenly.
    const base = r.int(27, 31);
    const near = Array.from({ length: n - 1 }, (_, i) => base + i);
    const sum = near.reduce((a, b) => a + b, 0);
    let top = r.int(100, 130);
    while ((sum + top) % n) top += 1;
    const sorted = [...near, top];
    const mean = (sum + top) / n;
    const middle = sorted[(n - 1) / 2];
    const shown = r.shuffle(sorted);
    const who = names[shown.indexOf(top)];
    const k = (x: number) => `£${x},000`;
    return {
      scene: [`A company says: "Our average pay is ${k(mean)}!"`],
      chart: { caption: 'What each person is paid in a year, in thousands of pounds', unit: '£000', from: 0, to: Math.ceil(top / 10) * 10, bars: names.map((label, i) => ({ label, value: shown[i] })) },
      ask: 'What does the person in the middle get?',
      right: { text: k(middle), why: `Put them in order, and the middle one of ${n} is ${k(middle)}. That is much closer to what most people there get.` },
      wrong: [
        { text: k(mean), why: `That is the average. ${who}'s ${k(top)} pulls it up, and nobody there is paid it.` },
        { text: k(top), why: `That is only ${who}.` },
        { text: k(sorted[0]), why: 'That is the lowest one, not the middle one.' },
      ],
      method: [`In order: ${sorted.join(', ')}.`, `The middle one of ${n}: ${middle}.`, 'One very big number pulls an average up. The middle one, called the median, stays where most people are.'],
    };
  },

  risk(level, r) {
    const cause = r.pick(['a snack', 'a drink', 'a shampoo', 'a kind of pan']);
    const of = level === 1 ? 10_000 : r.pick([1_000, 10_000]);
    const k = level === 1 ? 2 : r.pick([2, 3]);
    const was = level === 1 ? r.int(1, 5) : r.int(2, 6) * 2;
    const now = was * k;
    const extra = now - was;
    const crowd = level === 3 ? of * r.pick([3, 5, 8]) : of;
    const right = (extra * crowd) / of;
    const how = k === 2 ? 'doubles' : 'triples';
    return {
      scene: [`A headline says that ${cause} "${how} your risk" of an illness.`, `The study found that it goes from ${was} in ${comma(of)} people to ${now} in ${comma(of)}.`],
      ask: `If ${comma(crowd)} people used it, about how many more would get ill?`,
      right: { text: comma(right), why: level === 3 ? `${extra} more in every ${comma(of)}, and ${comma(crowd)} is ${crowd / of} times that: ${comma(right)}.` : `${now} take away ${was} is ${extra}. The other ${comma(crowd - now)} wouldn't.` },
      wrong: [
        { text: comma((now * crowd) / of), why: `That is everyone who would get ill. ${comma((was * crowd) / of)} of them would have anyway.` },
        { text: comma(crowd / 2), why: `"${how[0].toUpperCase()}${how.slice(1)}" sounds like that. It is ${k === 2 ? 'twice' : 'three times'} a small number.` },
        ...(level === 3 ? [{ text: comma(extra), why: `That is for ${comma(of)} people. You were asked about ${comma(crowd)}.` }] : [{ text: comma(right * 100), why: `Look at the numbers again: from ${was} to ${now}, out of ${comma(of)}.` }]),
      ],
      method: [`Before: ${was} in ${comma(of)}. After: ${now} in ${comma(of)}.`, `The difference: ${extra} in ${comma(of)}.`, ...(level === 3 ? [`${comma(crowd)} is ${crowd / of} times ${comma(of)}, so ${extra} × ${crowd / of} = ${right}.`] : []), `When a risk ${how}, ask: from what, to what?`],
    };
  },
};

export function makeChart(skill: string, level: Level, r: Random, id: string): ChoiceQuestion {
  const { chart, ...draft } = makers[skill](level, r);
  return { ...fromDraft('charts', skill, level, r, id, draft), ...(chart ? { chart } : {}) };
}
