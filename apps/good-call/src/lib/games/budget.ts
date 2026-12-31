// "Budget": the sums behind a plan for your money, from what is left after the bills to
// sharing rent fairly. Money is worked out in pence, so nothing is ever rounded.

import { fromDraft, pounds, type Draft } from './numbers';
import type { Random } from './random';
import type { ChoiceQuestion, Level } from './types';

export const budgetSkills: Record<string, string> = {
  left: 'What is left after bills',
  weeks: 'Making it last until payday',
  goal: 'Saving for something',
  yearly: 'Bills that come once a year',
  gap: 'Closing a gap',
  fair: 'Sharing costs fairly',
};

export const budgetLevels: Record<Level, string[]> = {
  1: ['left', 'weeks', 'goal'],
  2: ['goal', 'yearly', 'left', 'weeks'],
  3: ['gap', 'fair', 'yearly'],
};

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

const makers: Record<string, (level: Level, r: Random) => Draft> = {
  left(level, r) {
    const all: [string, number][] = [
      ['Rent', r.int(38, 60) * 1000],
      ['Food', r.int(12, 22) * 1000],
      ['Travel', r.int(4, 9) * 1000],
      ['Phone', r.int(8, 25) * 100],
      ['Energy', r.int(5, 11) * 1000],
    ];
    const bills = level === 1 ? all.slice(0, 3) : all;
    const out = sum(bills.map(([, p]) => p));
    const left = r.int(6, 28) * 1000;
    const income = out + left;
    const last = bills[bills.length - 1];
    return {
      scene: [`${pounds(income)} comes in each month, and these bills go out.`],
      ask: 'How much is left for everything else?',
      table: { caption: 'Bills each month', head: ['Bill', 'Cost'], rows: bills.map(([name, p]) => [name, pounds(p)]) },
      right: { text: pounds(left), why: `The bills come to ${pounds(out)}, and ${pounds(income)} take away ${pounds(out)} is ${pounds(left)}.` },
      wrong: [
        { text: pounds(out), why: 'This is what the bills come to, not what is left.' },
        { text: pounds(left + last[1]), why: `This leaves out one of the bills: ${last[0].toLowerCase()}, ${pounds(last[1])}.` },
        { text: pounds(left + 10000), why: `Check the total of the bills: it is ${pounds(out)}, not ${pounds(out - 10000)}.` },
        { text: pounds(left + 5000), why: `Check the total of the bills: it is ${pounds(out)}, not ${pounds(out - 5000)}.` },
      ],
      method: [`Add up the bills: ${bills.map(([, p]) => pounds(p)).join(' + ')} = ${pounds(out)}.`, `Take that away from what comes in: ${pounds(income)} − ${pounds(out)} = ${pounds(left)}.`],
    };
  },

  weeks(level, r) {
    const weeks = level === 1 ? r.pick([2, 4]) : r.pick([3, 5]);
    const week = r.int(5, 14) * 500;
    // A bill still to come, at the harder level.
    const bill = level === 1 ? 0 : r.int(2, 6) * 500;
    const total = weeks * week + bill;
    return {
      scene: [`There is ${pounds(total)} in the account, and payday is in ${weeks} weeks.${bill ? ` A phone bill of ${pounds(bill)} still has to come out.` : ''}`],
      ask: 'How much is there to spend each week?',
      right: { text: pounds(week), why: `${bill ? `${pounds(total)} less the ${pounds(bill)} bill is ${pounds(total - bill)}, and ` : ''}${pounds(total - bill)} ÷ ${weeks} weeks is ${pounds(week)}.` },
      wrong: [
        ...(bill ? [{ text: pounds(Math.floor(total / weeks / 10) * 10), why: `This shares out everything, so there would be nothing left for the ${pounds(bill)} bill.` }] : []),
        { text: pounds(week * 2), why: 'At this rate the money would be gone in half the time.' },
        { text: pounds(week + 500), why: `${weeks} weeks at ${pounds(week + 500)} is ${pounds((week + 500) * weeks)}, which is more than there is.` },
        { text: pounds(week - 500), why: `${weeks} weeks at ${pounds(week - 500)} is ${pounds((week - 500) * weeks)}. It would last, but there is ${pounds(500)} a week more than that.` },
      ],
      method: [...(bill ? [`Keep back what is already spoken for: ${pounds(total)} − ${pounds(bill)} = ${pounds(total - bill)}.`] : []), `Divide by the weeks until payday: ${pounds(total - bill)} ÷ ${weeks} = ${pounds(week)}.`],
    };
  },

  goal(level, r) {
    const [what, unit] = r.pick([['a second-hand laptop', 5000], ['a festival ticket', 2000], ['driving lessons', 4000], ['a train ticket', 1000], ['a course', 3000]] as const);
    const weeks = r.pick([8, 10, 12]);
    const each = r.int(3, 9) * (unit / 10) * (level === 1 ? 1 : 1.5);
    const saved = level === 1 ? 0 : r.int(2, 7) * 1000;
    const price = each * weeks + saved;
    const need = price - saved;
    return {
      scene: [`You want ${what}. It costs ${pounds(price)}, and you need the money in ${weeks} weeks.${saved ? ` You have ${pounds(saved)} already.` : ''}`],
      ask: 'How much do you need to put away each week?',
      right: { text: pounds(each), why: `${saved ? `${pounds(price)} less ${pounds(saved)} is ${pounds(need)}, and ` : ''}${pounds(need)} ÷ ${weeks} is ${pounds(each)}.` },
      wrong: [
        ...(saved ? [{ text: pounds(Math.ceil(price / weeks / 10) * 10), why: `This forgets the ${pounds(saved)} you have already.` }] : []),
        { text: pounds(each * 2), why: `This gets there in half the time. You have ${weeks} weeks.` },
        { text: pounds(each + 200), why: `${weeks} weeks at ${pounds(each + 200)} is ${pounds((each + 200) * weeks)}, more than you need.` },
        { text: pounds(Math.max(100, each - 200)), why: `${weeks} weeks at ${pounds(Math.max(100, each - 200))} is ${pounds(Math.max(100, each - 200) * weeks)}, which is not enough.` },
      ],
      method: [...(saved ? [`Take off what you have: ${pounds(price)} − ${pounds(saved)} = ${pounds(need)}.`] : []), `Divide by the weeks: ${pounds(need)} ÷ ${weeks} = ${pounds(each)} a week.`],
    };
  },

  yearly(level, r) {
    const list = r.shuffle([['Car insurance', r.int(40, 80)], ['Subscriptions', r.int(12, 20)], ['Birthdays', r.int(10, 25)], ['Dentist', r.int(5, 12)], ['Bike repairs', r.int(4, 8)], ['Winter clothes', r.int(8, 15)]] as [string, number][]).slice(0, level === 2 ? 2 : 3);
    // Each is a whole number of pounds a month.
    const bills = list.map(([name, month]) => [name, month * 1200] as const);
    const total = sum(bills.map(([, p]) => p));
    const month = total / 12;
    return {
      scene: ['These come up once a year. Putting a little aside each month means they are never a shock.'],
      ask: 'How much should go into the pot each month?',
      table: { caption: 'Once a year', head: ['Cost', 'A year'], rows: bills.map(([name, p]) => [name, pounds(p)]) },
      right: { text: pounds(month), why: `Together they are ${pounds(total)}, and ${pounds(total)} ÷ 12 months is ${pounds(month)}.` },
      wrong: [
        { text: pounds(total / 10), why: 'This divides by 10. There are 12 months in a year.' },
        { text: pounds(bills[0][1] / 12), why: `This only covers ${bills[0][0].toLowerCase()}.` },
        { text: pounds(Math.round(total / 5200) * 100), why: 'This is about what it comes to each week, not each month.' },
        { text: pounds(month + 1000), why: `This would come to ${pounds((month + 1000) * 12)} over the year, more than you need.` },
        { text: pounds(month - 500), why: `This would come to ${pounds((month - 500) * 12)} over the year, which is not enough.` },
      ],
      method: [`Add them up: ${bills.map(([, p]) => pounds(p)).join(' + ')} = ${pounds(total)}.`, `Divide by 12: ${pounds(month)} a month.`],
    };
  },

  gap(_level, r) {
    const gap = r.int(8, 14) * 500;
    // What each costs, and how often. Any of them may be the one that covers it.
    interface Cut { text: string; each: number; per: 'a day' | 'a week' | 'a month'; days: number }
    const month = (c: Cut) => c.each * (c.per === 'a day' ? c.days * 4 : c.per === 'a week' ? 4 : 1);
    let cuts: Cut[];
    do {
      const days = r.pick([2, 3, 5]);
      cuts = r.shuffle([
        { text: `Lunch from home, ${days} days a week`, each: r.int(8, 20) * 25, per: 'a day', days },
        { text: r.pick(['One fewer takeaway a week', 'One less night out a week', 'Walking instead of a taxi']), each: r.int(10, 30) * 50, per: 'a week', days: 0 },
        { text: r.pick(['A cheaper phone plan', 'Cancelling two subscriptions']), each: r.int(12, 60) * 100, per: 'a month', days: 0 },
        { text: r.pick(['Leaving a gym you don\'t use', 'A cheaper broadband deal']), each: r.int(12, 60) * 100, per: 'a month', days: 0 },
      ] as Cut[]);
    } while (cuts.filter((c) => month(c) >= gap).length !== 1 || new Set(cuts.map(month)).size < 4);
    const top = cuts.find((c) => month(c) >= gap)!;
    const working = (c: Cut) => (c.per === 'a day' ? `${pounds(c.each)} × ${c.days} days × 4 weeks = ${pounds(month(c))}` : c.per === 'a week' ? `${pounds(c.each)} × 4 weeks = ${pounds(month(c))}` : `${pounds(c.each)} a month already`);
    return {
      scene: [`More goes out than comes in: the gap is ${pounds(gap)} a month. Count a month as 4 weeks.`],
      ask: 'Which one change closes the gap by itself?',
      table: { caption: 'What each would save', head: ['Change', 'Saves'], rows: cuts.map((c) => [c.text, `${pounds(c.each)} ${c.per}`]) },
      right: { text: top.text, why: `It saves ${pounds(month(top))} a month, which covers the ${pounds(gap)}.` },
      wrong: cuts.filter((c) => c !== top).map((c) => ({ text: c.text, why: `It saves ${pounds(month(c))} a month, which leaves ${pounds(gap - month(c))} still to find.` })),
      method: ['Turn each one into a month, so that you can compare them.', ...cuts.map((c) => `${c.text}: ${working(c)}.`)],
    };
  },

  fair(_level, r) {
    const [a, b] = r.pick([[3, 2], [2, 1], [3, 1], [5, 3], [4, 3]]);
    // The one who earns less takes home about £900 to £1,300.
    const unit = Math.round(r.int(90, 130) / b / 5) * 5000;
    const [first, second] = r.pick([['Ade', 'Beth'], ['Mina', 'Tom'], ['Kai', 'Rosa'], ['Zoe', 'Sam']]);
    const part = r.int(8, 14) * 1000;
    const rent = part * (a + b);
    return {
      scene: [`${first} takes home ${pounds(a * unit)} a month and ${second} takes home ${pounds(b * unit)}. The rent is ${pounds(rent)}, and they agree to share it in proportion to what they earn.`],
      ask: `How much does ${first} pay?`,
      right: { text: pounds(part * a), why: `They earn ${a}:${b}, so ${first} pays ${a} parts out of ${a + b}: ${pounds(part * a)}.` },
      wrong: [
        { text: pounds(rent / 2), why: 'This is half each. It is one way to share, but not the one they agreed.' },
        { text: pounds(part * b), why: `This is ${second}'s share.` },
        { text: pounds(part), why: `This is one part. ${first} pays ${a} of them.` },
        { text: pounds(part * a + 2000), why: `Check it: with ${second}'s ${pounds(part * b)}, that comes to more than the rent.` },
      ],
      method: [`Compare what they earn: ${pounds(a * unit)} to ${pounds(b * unit)} is ${a}:${b}.`, `Add the parts: ${a} + ${b} = ${a + b}. One part of the rent is ${pounds(rent)} ÷ ${a + b} = ${pounds(part)}.`, `${first} pays ${a} parts: ${pounds(part * a)}. ${second} pays ${pounds(part * b)}.`],
    };
  },
};

export const makeBudget = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => fromDraft('budget', skill, level, r, id, makers[skill](level, r));
