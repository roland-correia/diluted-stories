// "Watts": what things at home use, and what that costs. Every sum is made fresh, and the watts
// and the price are always in the question, so nothing here goes out of date. Units are
// worked out in watt-minutes and money in pence, and only sums that come out exactly are used.

import { comma, fromDraft, type Draft } from './numbers';
import type { Random } from './random';
import type { ChoiceQuestion, Level } from './types';

export const wattSkills: Record<string, string> = {
  units: 'Counting units',
  cost: 'What it costs to run',
  most: 'Which uses the most',
  habit: 'What every day adds up to',
  bill: 'Reading a bill',
  swap: 'Is a new one worth it?',
};

export const wattLevels: Record<Level, string[]> = {
  1: ['units', 'most', 'cost'],
  2: ['cost', 'most', 'habit', 'bill'],
  3: ['habit', 'bill', 'swap'],
};

const some = (thing: string) => `${/^[aeiou]/.test(thing) ? 'an' : 'a'} ${thing}`;
const used = (n: number) => `${number(n)} ${n === 1 ? 'unit' : 'units'}`;
/** 45p, or £1.20. */
const money = (pence: number) => (pence < 100 ? `${pence}p` : `£${comma(Math.floor(pence / 100))}${pence % 100 ? `.${String(pence % 100).padStart(2, '0')}` : ''}`);
/** 2, 1.5 or 0.25: units never need more places than that here. */
const number = (n: number) => comma(Math.floor(n)) + (Number.isInteger(n) ? '' : String(Math.round((n % 1) * 1000) / 1000).slice(1));
/** The number and its W stay on one line. */
const watts = (w: number) => `${comma(w)}\u00a0W`;
const units = (w: number, minutes: number) => (w * minutes) / 60_000;
const time = (minutes: number) => (minutes < 60 ? `${minutes} minutes` : minutes === 60 ? '1 hour' : `${minutes / 60} hours`);
const PRICES = [20, 25, 30, 35, 40];
const UNIT = 'One unit is 1,000 watts for one hour.';
const whole = (n: number) => Math.abs(n - Math.round(n)) < 1e-9;

/** What makes heat, and what doesn't. */
const LONG: [string, number[]][] = [['heater', [1000, 2000, 3000]], ['oven', [2000, 3000]], ['tumble dryer', [2000, 3000]], ['fan heater', [2000, 3000]]];
const SHORT: [string, number, number[]][] = [['An electric shower', 9000, [10, 20]], ['A kettle', 3000, [2, 4]], ['A hairdryer', 2000, [6, 12, 15]], ['A toaster', 1000, [3, 6]], ['A microwave', 1200, [5, 10]], ['An iron', 2400, [10, 25]]];

const makers: Record<string, (level: Level, r: Random) => Draft> = {
  units(_level, r) {
    const [thing, sizes] = r.pick(LONG);
    const w = r.pick(sizes);
    const hours = r.int(2, 5);
    const right = (w * hours) / 1000;
    return {
      scene: [`The label on ${some(thing)} says ${watts(w)}. It is on for ${hours} hours.`, UNIT],
      ask: 'How many units does it use?',
      right: { text: number(right), why: `${watts(w)} is ${w / 1000} kW, and ${w / 1000} × ${hours} is ${number(right)}.` },
      wrong: [
        { text: number(w * hours), why: 'This is watts times hours. Divide it by 1,000 to get units.' },
        { text: number(right + w / 1000), why: 'This is one hour too many.' },
        { text: number(w / 1000 + hours), why: 'This adds the two. Multiply them.' },
        { text: number(right * 10), why: 'This divides by 100, and not by 1,000.' },
        { text: number(hours), why: `This would be right for ${watts(1000)}.` },
      ],
      method: [`Divide the watts by 1,000: ${comma(w)} ÷ 1,000 = ${w / 1000}.`, `Multiply by the hours: ${w / 1000} × ${hours} = ${number(right)}.`],
    };
  },

  cost(level, r) {
    let thing: string, w: number, minutes: number, price: number;
    do {
      price = r.pick(PRICES);
      if (level === 1) {
        const [name, sizes] = r.pick(LONG);
        [thing, w, minutes] = [some(name).replace(/^a/, 'A'), r.pick(sizes), r.int(2, 4) * 60];
      } else {
        const [name, size, times] = r.pick(SHORT);
        [thing, w, minutes] = [name, size, r.pick(times)];
      }
    } while (!whole(units(w, minutes) * price));
    const n = units(w, minutes);
    const right = Math.round(n * price);
    const kw = w / 1000;
    const hour = Math.round(kw * price);
    return {
      scene: [`${thing} says ${watts(w)} on its label. It is on for ${time(minutes)}.`, `${UNIT} Electricity is ${price}p a unit.`],
      ask: 'What does it cost?',
      right: { text: money(right), why: `It uses ${used(n)}, and ${number(n)} × ${price}p is ${money(right)}.` },
      wrong: [
        ...(minutes === 60 ? [] : [{ text: money(hour), why: `This is for a whole hour. It is on for ${time(minutes)}.` }]),
        ...(minutes > 60 ? [{ text: money((minutes / 60) * price), why: 'This leaves out the watts. It uses more than one unit an hour.' }] : []),
        { text: money(right * 10), why: 'This is ten times too much. Check where you divided by 1,000.' },
        { text: money(right + price), why: 'This is one unit too many.' },
        { text: money(right * 2), why: 'This is twice too much. Check the time again.' },
      ],
      method: [`Find the units: ${number(kw)} kW for ${time(minutes)} is ${used(n)}.`, `Multiply by the price: ${number(n)} × ${price}p = ${money(right)}.`],
    };
  },

  most(level, r) {
    const easy: [string, number, number][] = [['Heater', 2000, 120], ['Laptop', 50, 240], ['TV', 100, 180], ['Lamp', 10, 300], ['Oven', 2000, 60], ['Fan', 50, 300], ['Games console', 200, 120], ['Tumble dryer', 3000, 60]];
    const hard: [string, number, number][] = [['Kettle', 3000, 6], ['Toaster', 1000, 6], ['Electric shower', 9000, 10], ['Hairdryer', 2000, 12], ['Games console', 200, 240], ['TV', 100, 300], ['Washing machine', 1000, 60], ['Oven', 2000, 90], ['Fridge', 50, 1440], ['Lamp', 10, 600], ['Microwave', 1200, 10]];
    let list: { name: string; w: number; minutes: number; n: number }[];
    let top: number;
    do {
      list = r
        .shuffle(level === 1 ? easy : hard)
        .slice(0, 4)
        .map(([name, w, minutes]) => ({ name, w, minutes, n: units(w, minutes) }));
      top = Math.max(...list.map((o) => o.n));
      // One clear answer. On the harder ones, it isn't the one with the most watts.
    } while (list.some((o) => o.n !== top && o.n > top * 0.8) || list.filter((o) => o.n === top).length > 1 || (level > 1 && list.reduce((a, b) => (b.w > a.w ? b : a)).n === top));
    const best = list.find((o) => o.n === top)!;
    const strongest = list.reduce((a, b) => (b.w > a.w ? b : a));
    return {
      scene: ['Four things at home, and how long each was on today.', UNIT],
      ask: 'Which one used the most?',
      table: { caption: 'Today', head: ['What', 'Watts', 'On for'], rows: list.map((o) => [o.name, comma(o.w), time(o.minutes)]) },
      right: { text: best.name, why: `It used ${used(best.n)}, the most of the four.` },
      wrong: list.filter((o) => o !== best).map((o) => ({ text: o.name, why: `It used ${used(o.n)}.${o === strongest && level > 1 ? ' It has the most watts, but it was only on for a short time.' : ''}` })),
      method: ['Multiply the watts by the hours, and divide by 1,000.', ...list.map((o) => `${o.name}: ${number(o.n)}.`), 'It takes both: a lot of watts, and a lot of time.'],
    };
  },

  habit(level, r) {
    let thing: string, w: number, minutes: number, price: number;
    const days = level === 2 ? r.pick([7, 30]) : r.pick([30, 90]);
    const less = level === 3 ? r.pick([5, 10]) : 0;
    do {
      price = r.pick(PRICES);
      [thing, w, minutes] = level === 2 ? r.pick<[string, number, number]>([['a heater', 2000, 60], ['a tumble dryer', 2000, 60], ['a heater', 1000, 120], ['a games console', 200, 300]]) : ['an electric shower', 9000, r.pick([10, 15, 20])];
      if (less) minutes = Math.max(minutes, less + 5);
    } while (!whole(units(w, less || minutes) * price * days) || !whole(units(w, minutes) * price * days));
    if (level === 3) {
      const saved = Math.round(units(w, less) * price * days);
      const all = Math.round(units(w, minutes) * price * days);
      return {
        scene: [`You use ${thing} of ${watts(w)} for ${minutes} minutes a day. You cut it to ${minutes - less}.`, `${UNIT} Electricity is ${price}p a unit.`],
        ask: `How much do you save in ${days} days?`,
        right: { text: money(saved), why: `${less} minutes is ${used(units(w, less))}. Over ${days} days, that is ${used(units(w, less) * days)}, or ${money(saved)}.` },
        wrong: [
          { text: money(all), why: `This is what ${minutes} minutes a day costs. You only save ${less} of them.` },
          { text: money(all - saved), why: 'This is what you still pay.' },
          { text: money(saved * 2), why: 'This is twice too much. Check the minutes.' },
          { text: money(saved * 10), why: 'This is ten times too much. Check where you divided by 1,000.' },
          { text: money(saved + days * price), why: 'This is one unit a day too many.' },
        ],
        method: [`You save ${less} minutes a day.`, `${w / 1000} kW for ${less} minutes is ${used(units(w, less))}.`, `${number(units(w, less))} × ${days} days × ${price}p = ${money(saved)}.`],
      };
    }
    const once = Math.round(units(w, minutes) * price);
    const right = once * days;
    return {
      scene: [`You leave ${thing} on for ${time(minutes)} a day longer than you need to. It is ${watts(w)}.`, `${UNIT} Electricity is ${price}p a unit.`],
      ask: `What does that cost in ${days} days?`,
      right: { text: money(right), why: `It is ${money(once)} a day, and ${days} × ${money(once)} is ${money(right)}.` },
      wrong: [
        { text: money(once), why: 'This is for one day.' },
        { text: money(right + once), why: 'This is one day too many.' },
        { text: money(days * price * (w === 1000 ? 1 : w / 1000) * (minutes === 60 ? 2 : 1)), why: 'Check the watts and the hours again.' },
        { text: money(right * 2), why: 'This is twice too much. Check the watts and the hours again.' },
        { text: money(Math.round(right / 2)), why: 'This is half of it. Check the watts and the hours again.' },
      ],
      method: [`Each day: ${used(units(w, minutes))}, or ${money(once)}.`, `${days} days: ${money(right)}.`],
    };
  },

  bill(level, r) {
    const price = r.pick(PRICES);
    const standing = r.pick([40, 50, 60]);
    const days = r.pick([30, 31]);
    const n = r.int(8, 24) * 10;
    const before = r.int(1200, 8800) * 10 + r.int(0, 9);
    const fixed = standing * days;
    const energy = n * price;
    const right = fixed + energy;
    const scene = level === 3 ? [`Last month, the meter said ${comma(before)}. Today, it says ${comma(before + n)}.`, `A unit is ${price}p. The standing charge is ${standing}p a day, for ${days} days.`] : [`You used ${n} units this month, at ${price}p each.`, `The standing charge is ${standing}p a day, for ${days} days.`];
    return {
      scene,
      ask: 'What should the bill say?',
      right: { text: money(right), why: `${money(energy)} for the units, and ${money(fixed)} for the days, is ${money(right)}.` },
      wrong: [
        { text: money(energy), why: 'This leaves out the standing charge. You pay it every day.' },
        { text: money(energy + standing), why: `This only counts one day of the standing charge. There were ${days}.` },
        { text: money(right + price * 10), why: `This is ten units too many. ${level === 3 ? 'Take the small reading from the big one.' : 'Check your sum.'}` },
        { text: money(fixed), why: 'This is only the standing charge.' },
      ],
      method: [...(level === 3 ? [`Units: ${comma(before + n)} - ${comma(before)} = ${n}.`] : []), `Units: ${n} × ${price}p = ${money(energy)}.`, `Standing charge: ${days} × ${standing}p = ${money(fixed)}.`, `Add them: ${money(right)}.`],
    };
  },

  swap(_level, r) {
    let old: number, fresh: number, hours: number, price: number, month: number, months: number;
    const [thing, sizes] = r.pick<[string, [number, number][]]>([['fridge', [[60, 20], [70, 20], [50, 10]]], ['TV', [[250, 50], [300, 100]]], ['set of lights', [[500, 50], [400, 40], [300, 50]]]]);
    do {
      [old, fresh] = r.pick(sizes);
      hours = thing === 'fridge' ? 24 : r.int(4, 6);
      price = r.pick(PRICES);
      month = ((old - fresh) * hours * 30 * price) / 1000;
      months = r.int(4, 30);
    } while (!whole(month) || (month * months) % 100 !== 0 || month < 100);
    const cost = month * months;
    const all = (old * hours * 30 * price) / 1000;
    return {
      scene: [`Your old ${thing} uses ${watts(old)}, for ${hours} hours a day. A new one uses ${watts(fresh)}, and costs ${money(cost)}.`, `${UNIT} Electricity is ${price}p a unit. Call a month 30 days.`],
      ask: 'How many months until the new one has paid for itself?',
      right: { text: String(months), why: `It saves ${money(month)} a month, and ${money(cost)} ÷ ${money(month)} is ${months}.` },
      wrong: [
        { text: String(Math.max(1, Math.floor(cost / all))), why: 'This counts all that the old one uses. The new one uses some as well.' },
        { text: String(months * 2), why: 'This is twice too long. Check the hours.' },
        { text: String(months + 3), why: `By then, you are ${money(month * 3)} ahead.` },
        { text: String(Math.max(2, months - 2)), why: `By then, you are still ${money(month * 2)} short.` },
      ],
      method: [`It saves ${watts(old - fresh)}: ${used(((old - fresh) * hours) / 1000)} a day.`, `In a month, that is ${used(((old - fresh) * hours * 30) / 1000)}, or ${money(month)}.`, `${money(cost)} ÷ ${money(month)} = ${months} months.`, 'If it lasts longer than that, it is worth it. Throwing away one that works has a cost too.'],
    };
  },
};

export const makeWatts = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => fromDraft('watts', skill, level, r, id, makers[skill](level, r));
