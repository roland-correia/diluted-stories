// "Profit": the sums behind a small business, from what one sale leaves you with to how many
// you have to sell to cover a stall. Money is worked out in pence, so nothing is ever rounded.

import { fromDraft, pounds, type Draft } from './numbers';
import type { Random } from './random';
import type { ChoiceQuestion, Level } from './types';

export const profitSkills: Record<string, string> = {
  each: 'Profit on one sale',
  day: 'Profit for the day',
  cover: 'Covering your costs',
  fee: 'When a website takes a share',
  hour: 'What your time earns',
  lower: 'What a discount costs',
  target: 'Setting a price',
};

export const profitLevels: Record<Level, string[]> = {
  1: ['each', 'day', 'cover'],
  2: ['day', 'cover', 'fee', 'hour'],
  3: ['lower', 'target', 'fee', 'hour'],
};

const things = ['candles', 'mugs', 'tote bags', 'plant pots', 'badges', 'notebooks'];
const one: Record<string, string> = { candles: 'candle', mugs: 'mug', 'tote bags': 'tote bag', 'plant pots': 'plant pot', badges: 'badge', notebooks: 'notebook' };

const makers: Record<string, (level: Level, r: Random) => Draft> = {
  each(_level, r) {
    const thing = one[r.pick(things)];
    const plain = r.int(3, 9) * 50;
    const extra = r.int(1, 5) * 30;
    const profit = r.int(4, 13) * 50;
    const price = plain + extra + profit;
    return {
      scene: [`You buy plain ones for ${pounds(plain)}. Paint and a box come to ${pounds(extra)} for each. You sell each ${thing} for ${pounds(price)}.`],
      ask: `How much profit do you make on one ${thing}?`,
      right: { text: pounds(profit), why: `It costs you ${pounds(plain + extra)} to make one, and ${pounds(price)} take away ${pounds(plain + extra)} is ${pounds(profit)}.` },
      wrong: [
        { text: pounds(price - plain), why: `This leaves out the paint and the box: ${pounds(extra)} each time.` },
        { text: pounds(price), why: 'This is the price. Profit is what is left once your costs are paid.' },
        { text: pounds(plain + extra), why: 'This is what one costs you to make, not what you keep.' },
        { text: pounds(price - extra), why: `This leaves out the ${pounds(plain)} you paid for the plain one.` },
        { text: pounds(profit + 100), why: `Check the sum: ${pounds(price)} take away ${pounds(plain + extra)}.` },
      ],
      method: [`Add up what one costs: ${pounds(plain)} + ${pounds(extra)} = ${pounds(plain + extra)}.`, `Take that from the price: ${pounds(price)} − ${pounds(plain + extra)} = ${pounds(profit)}.`],
    };
  },

  day(level, r) {
    const thing = r.pick(things);
    const n = level === 1 ? r.pick([10, 20, 30]) : r.int(12, 38);
    const cost = r.int(2, 8) * 50;
    const profit = level === 1 ? r.int(2, 4) * 100 : r.int(3, 9) * 50;
    const price = cost + profit;
    const made = n * profit;
    // The stall takes some of it, and always leaves something.
    const stall = Math.max(1, Math.floor((made * r.pick([0.3, 0.4, 0.5])) / 100)) * 100;
    const right = made - stall;
    return {
      scene: [`You sell ${n} ${thing} at a market for ${pounds(price)} each. Each one costs you ${pounds(cost)} to make. The stall costs ${pounds(stall)} for the day.`],
      ask: 'What is your profit for the day?',
      right: { text: pounds(right), why: `You make ${pounds(profit)} on each, which is ${pounds(made)} in all. Take off ${pounds(stall)} for the stall, and ${pounds(right)} is yours.` },
      wrong: [
        { text: pounds(made), why: `Nearly. The stall still has to be paid for: ${pounds(stall)}.` },
        { text: pounds(n * price), why: 'This is everything you took. The costs have to come out of it.' },
        { text: pounds(n * price - stall), why: `This leaves out what it cost you to make them: ${pounds(n * cost)}.` },
        { text: pounds(right + 500), why: `Check the sum: ${n} lots of ${pounds(profit)}, take away ${pounds(stall)}.` },
      ],
      method: [`Profit on each: ${pounds(price)} − ${pounds(cost)} = ${pounds(profit)}.`, `For ${n}: ${pounds(made)}.`, `Take off the stall: ${pounds(made)} − ${pounds(stall)} = ${pounds(right)}.`],
    };
  },

  cover(level, r) {
    const thing = r.pick(things);
    const profit = level === 1 ? r.pick([200, 300, 400, 500]) : r.pick([150, 250, 350, 400, 450]);
    const n = r.int(4, 9) * 2;
    const stall = n * profit;
    const cost = r.int(2, 9) * 50;
    const price = cost + profit;
    const few = n / 2;
    const more = n + 4;
    return {
      scene: [
        level === 1
          ? `A stall costs ${pounds(stall)} for the day. You make ${pounds(profit)} profit on each of your ${thing}, before you pay for the stall.`
          : `A stall costs ${pounds(stall)} for the day. You sell ${thing} for ${pounds(price)}, and each one costs you ${pounds(cost)} to make.`,
      ],
      ask: 'How many do you have to sell to cover the stall?',
      right: { text: String(n), why: `Each one puts ${pounds(profit)} towards the stall, and ${n} lots of ${pounds(profit)} is ${pounds(stall)}. From the next one on, you are making money.` },
      wrong: [
        { text: String(few), why: `That only makes ${pounds(few * profit)}, so you would be ${pounds(stall - few * profit)} short.` },
        { text: String(more), why: `That covers it, with ${pounds(4 * profit)} left over. You got there four sooner.` },
        { text: String(n - 2), why: `That makes ${pounds((n - 2) * profit)}, so you would be ${pounds(2 * profit)} short.` },
        { text: String(n * 2), why: `That is twice what you need. By then you would be ${pounds(stall)} in front.` },
      ],
      method: [...(level === 1 ? [] : [`Profit on each: ${pounds(price)} − ${pounds(cost)} = ${pounds(profit)}.`]), `Divide the stall by that: ${pounds(stall)} ÷ ${pounds(profit)} = ${n}.`, 'This is called breaking even.'],
    };
  },

  fee(level, r) {
    const thing = one[r.pick(things)];
    const pct = level === 2 ? r.pick([10, 20]) : r.pick([5, 15]);
    const price = r.int(4, 12) * 200;
    const fee = (price * pct) / 100;
    const cost = r.int(2, 5) * 50;
    const right = price - fee - cost;
    return {
      scene: [`You sell a ${thing} on a website for ${pounds(price)}. The website keeps ${pct}% of the price. The ${thing} cost you ${pounds(cost)} to make.`],
      ask: 'How much profit do you make?',
      right: { text: pounds(right), why: `The website keeps ${pounds(fee)}, and making it cost ${pounds(cost)}. That leaves ${pounds(right)}.` },
      wrong: [
        { text: pounds(price - cost), why: `This leaves out the website's share: ${pct}% of ${pounds(price)} is ${pounds(fee)}.` },
        { text: pounds(price - fee), why: `This is what the website sends you. It still cost you ${pounds(cost)} to make.` },
        { text: pounds(fee), why: 'This is what the website keeps, not what you do.' },
        { text: pounds(right + 50), why: `Check the ${pct}%: it is ${pounds(fee)}.` },
        { text: pounds(right + 100), why: `Check the ${pct}%: it is ${pounds(fee)}.` },
      ],
      method: [
        `Find 10% by dividing by 10: ${pounds(price / 10)}.`,
        ...(pct === 20 ? [`Double it for 20%: ${pounds(fee)}.`] : pct === 5 ? [`Halve it for 5%: ${pounds(fee)}.`] : pct === 15 ? [`Add half as much again for 15%: ${pounds(fee)}.`] : []),
        `Take off the fee and the cost: ${pounds(price)} − ${pounds(fee)} − ${pounds(cost)} = ${pounds(right)}.`,
      ],
    };
  },

  hour(level, r) {
    const rate = r.int(6, 15) * 50;
    const making = r.int(3, 6);
    const other = r.int(1, 3);
    const hours = making + other;
    const profit = rate * hours;
    const costs = r.int(8, 30) * 100;
    const sales = profit + costs;
    return {
      scene: [
        level === 2
          ? `This week you sold ${pounds(sales)} of prints. Paper, ink and postage came to ${pounds(costs)}. It took you ${hours} hours in all.`
          : `This week you sold ${pounds(sales)} of prints. Paper, ink and postage came to ${pounds(costs)}. You spent ${making} hours making them, and ${other === 1 ? 'an hour' : `${other} hours`} packing and answering messages.`,
      ],
      ask: 'What did your time earn you an hour?',
      right: { text: pounds(rate), why: `You kept ${pounds(profit)}, and it took ${hours} hours. That is ${pounds(rate)} for each one.` },
      wrong: [
        ...(level === 3 && profit % making === 0 ? [{ text: pounds(profit / making), why: `This only counts the ${making} hours of making. Packing and messages are work too.` }] : []),
        ...(sales % hours === 0 ? [{ text: pounds(sales / hours), why: `This shares out everything you took. The ${pounds(costs)} of costs come off first.` }] : []),
        { text: pounds(profit), why: 'This is your profit for the whole week. Share it between the hours.' },
        { text: pounds(rate + 100), why: `Check the hours: there were ${hours} in all.` },
        { text: pounds(rate * 2), why: `That would make ${pounds(rate * 2 * hours)} in ${hours} hours, twice what you kept.` },
        { text: pounds(rate + 250), why: `Take the costs off before you share it out: ${pounds(sales)} − ${pounds(costs)}.` },
      ],
      method: [`Take off the costs: ${pounds(sales)} − ${pounds(costs)} = ${pounds(profit)}.`, ...(level === 3 ? [`Add up the hours: ${making} + ${other} = ${hours}.`] : []), `Divide: ${pounds(profit)} ÷ ${hours} = ${pounds(rate)} an hour.`],
    };
  },

  lower(_level, r) {
    const thing = r.pick(things);
    // Profit on each now, and what the discount takes off it.
    const [before, off] = r.pick([[400, 100], [400, 200], [500, 100], [600, 200], [600, 300], [300, 100], [600, 100]] as [number, number][]);
    const after = before - off;
    const step = after / 100;
    const sold = step * r.int(Math.ceil(10 / step), Math.floor(36 / step));
    const right = (sold * before) / after;
    const cost = r.int(3, 8) * 100;
    const price = cost + before;
    return {
      scene: [`You sell ${sold} ${thing} a week at ${pounds(price)}. Each one costs you ${pounds(cost)}. You are thinking of taking ${pounds(off)} off the price.`],
      ask: 'How many would you have to sell to make the same profit as now?',
      right: { text: String(right), why: `You make ${pounds(sold * before)} a week now. With ${pounds(after)} on each instead of ${pounds(before)}, it takes ${right} to get there: ${right - sold} more.` },
      wrong: [
        { text: String(sold), why: `Selling the same number at the lower price makes ${pounds(sold * after)}, which is ${pounds(sold * off)} less.` },
        { text: String(sold + off / 100), why: `One or two more doesn't make up for ${pounds(off)} off every single one.` },
        { text: String(sold + 1 + off / 50), why: `That makes ${pounds((sold + 1 + off / 50) * after)}, which is still not ${pounds(sold * before)}.` },
        { text: String(right + sold), why: `That is more than you need. It would make ${pounds((right + sold) * after)}.` },
        { text: String(right + 5), why: `That is more than you need. It would make ${pounds((right + 5) * after)}.` },
      ].filter((w) => Number(w.text) !== right && (Number(w.text) < right || w.why.startsWith('That is more'))),
      method: [`Profit now: ${sold} × ${pounds(before)} = ${pounds(sold * before)}.`, `Profit on each after the discount: ${pounds(before)} − ${pounds(off)} = ${pounds(after)}.`, `Divide: ${pounds(sold * before)} ÷ ${pounds(after)} = ${right}.`],
    };
  },

  target(_level, r) {
    const thing = r.pick(things);
    const n = r.pick([10, 20, 25, 40]);
    const cost = r.int(3, 11) * 50;
    const profit = r.int(3, 10) * 50;
    const goal = n * profit;
    const price = cost + profit;
    return {
      scene: [`Each of your ${thing} costs you ${pounds(cost)} to make. You think you can sell ${n}, and you want to come away with ${pounds(goal)} profit.`],
      ask: 'What price do you need to set?',
      right: { text: pounds(price), why: `You need ${pounds(profit)} profit from each of the ${n}, on top of the ${pounds(cost)} it costs.` },
      wrong: [
        { text: pounds(profit), why: `This is the profit you need on each. The ${pounds(cost)} it costs you has to be in the price as well.` },
        { text: pounds(price - 50), why: `You would make ${pounds(profit - 50)} on each, and finish ${pounds(n * 50)} short.` },
        { text: pounds(price + 100), why: `You would do it, with ${pounds(n * 100)} over. ${pounds(price)} is enough.` },
        { text: pounds(cost), why: 'At this price you only get your costs back.' },
      ],
      method: [`Share the profit between them: ${pounds(goal)} ÷ ${n} = ${pounds(profit)}.`, `Add what one costs: ${pounds(profit)} + ${pounds(cost)} = ${pounds(price)}.`],
    };
  },
};

export const makeProfit = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => fromDraft('profit', skill, level, r, id, makers[skill](level, r));
