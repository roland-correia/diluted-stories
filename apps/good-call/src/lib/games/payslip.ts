// "Payslip": is it right? Hours, deductions, the minimum wage, holiday and tax. The rules it
// uses are in the question, so nobody has to know them first. Worked out in pence.
//   Minimum wage   src/lib/wages.ts
//   Income Tax     https://www.gov.uk/income-tax-rates: nothing on the first £12,570, then 20%
//   Holiday        https://www.gov.uk/holiday-entitlement-rights: 5.6 weeks a year

import { wagesOn } from '../wages';
import { fromDraft, pounds, type Draft } from './numbers';
import type { Random } from './random';
import type { ChoiceQuestion, Level } from './types';

export const payslipSkills: Record<string, string> = {
  gross: 'What you earned',
  net: 'What reaches your account',
  hours: 'Hours that are missing',
  wage: 'The minimum wage',
  holiday: 'Paid holiday',
  tax: 'Income Tax',
  pension: 'Pensions',
};

export const payslipLevels: Record<Level, string[]> = {
  1: ['gross', 'net', 'hours'],
  2: ['hours', 'wage', 'holiday', 'net'],
  3: ['tax', 'wage', 'pension'],
};

const ALLOWANCE = 1257000;
const names = ['Amara', 'Ben', 'Chloe', 'Dev', 'Ellis', 'Farah', 'George', 'Hana'];

const makers: Record<string, (level: Level, r: Random) => Draft> = {
  gross(_level, r) {
    const rate = r.int(27, 33) * 50;
    const hours = r.int(12, 38) * 2;
    const extra = r.pick([4, 6, 8]);
    const right = (hours + extra) * rate;
    return {
      scene: [`You worked ${hours} hours this month, and ${extra} more as extra shifts at the same rate. The rate is ${pounds(rate)} an hour.`],
      ask: 'What should your pay be, before anything is taken off?',
      right: { text: pounds(right), why: `${hours + extra} hours at ${pounds(rate)} is ${pounds(right)}.` },
      wrong: [
        { text: pounds(hours * rate), why: `This leaves out the ${extra} extra hours.` },
        { text: pounds(extra * rate), why: 'This is only the extra shifts.' },
        { text: pounds(right + rate), why: `This is an hour too many. There are ${hours + extra}.` },
        { text: pounds(right - rate), why: `This is an hour short. There are ${hours + extra}.` },
      ],
      method: [`Add the hours: ${hours} + ${extra} = ${hours + extra}.`, `Multiply by the rate: ${hours + extra} × ${pounds(rate)} = ${pounds(right)}.`],
    };
  },

  net(level, r) {
    const gross = r.int(150, 210) * 1000;
    const tax = r.int(80, 160) * 100;
    const ni = r.int(35, 70) * 100;
    const pension = r.int(30, 60) * 100;
    const lines: [string, number][] = level === 1 ? [['Income Tax', tax], ['National Insurance', ni]] : [['Income Tax', tax], ['National Insurance', ni], ['Pension', pension]];
    const off = lines.reduce((t, [, p]) => t + p, 0);
    const net = gross - off;
    const last = lines[lines.length - 1];
    return {
      scene: [`Your payslip says you earned ${pounds(gross)} this month. These come off.`],
      ask: 'How much should reach your account?',
      table: { caption: 'Deductions', head: ['For', 'Amount'], rows: lines.map(([name, p]) => [name, pounds(p)]) },
      right: { text: pounds(net), why: `${pounds(off)} comes off, and ${pounds(gross)} take away ${pounds(off)} is ${pounds(net)}.` },
      wrong: [
        { text: pounds(gross), why: 'This is your pay before anything is taken off, called gross pay.' },
        { text: pounds(net + last[1]), why: `This leaves out ${last[0]}.` },
        { text: pounds(gross - tax), why: 'This only takes off Income Tax.' },
        { text: pounds(off), why: 'This is what comes off, not what is left.' },
      ],
      method: [`Add up what comes off: ${lines.map(([, p]) => pounds(p)).join(' + ')} = ${pounds(off)}.`, `Take it away: ${pounds(gross)} − ${pounds(off)} = ${pounds(net)}. This is called net pay.`],
    };
  },

  hours(level, r) {
    const rate = r.int(27, 33) * 50;
    const weeks = Array.from({ length: level === 1 ? 2 : 4 }, () => r.int(12, 30));
    const worked = weeks.reduce((a, b) => a + b, 0);
    const short = r.int(2, 7);
    const paid = worked - short;
    return {
      scene: [`Your notes say what you worked. Your payslip says ${paid} hours at ${pounds(rate)}.`],
      ask: 'How much pay is missing, before tax?',
      table: { caption: 'Your own notes', head: ['Week', 'Hours'], rows: weeks.map((h, i) => [`Week ${i + 1}`, String(h)]) },
      right: { text: pounds(short * rate), why: `You worked ${worked} hours and were paid for ${paid}. ${short} hours at ${pounds(rate)} is ${pounds(short * rate)}.` },
      wrong: [
        { text: pounds((short + 1) * rate), why: `This is one hour too many. ${worked} take away ${paid} is ${short}.` },
        { text: pounds((short - 1) * rate), why: `This is one hour short. ${worked} take away ${paid} is ${short}.` },
        { text: '£0', why: `Add up your notes: they come to ${worked} hours, not ${paid}.` },
        { text: pounds(rate), why: 'This is one hour.' },
      ],
      method: [`Add up your notes: ${weeks.join(' + ')} = ${worked} hours.`, `Compare them: ${worked} − ${paid} = ${short} hours missing.`, `Multiply by the rate: ${short} × ${pounds(rate)} = ${pounds(short * rate)}.`, 'Send your manager the dates and hours, and keep a copy.'],
    };
  },

  wage(level, r) {
    const { adult, young, under18 } = wagesOn();
    const who = r.pick(names);
    const [age, least] = r.pick([[r.int(21, 45), adult], [r.int(18, 20), young], [17, under18]] as [number, number][]);
    const under = r.pick([20, 25, 40, 50, 60]);
    const hours = r.pick([20, 40, 60, 80]);
    const rate = least - under;
    const owed = under * hours;
    const table = { caption: 'The least an hour', head: ['Age', 'Rate'], rows: [['21 or over', pounds(adult)], ['18 to 20', pounds(young)], ['Under 18', pounds(under18)]] };
    const about = `${who} is ${age}, and is not an apprentice.`;
    if (level === 2)
      return {
        scene: [`${about} The pay is ${pounds(rate)} an hour.`],
        ask: 'Is that enough by law?',
        table,
        right: { text: `No, it is ${under}p an hour too low`, why: `At ${age} the least is ${pounds(least)}, and ${pounds(least)} − ${pounds(rate)} is ${under}p.` },
        wrong: [
          { text: 'Yes, if it was agreed', why: 'Nobody can agree to less than the minimum wage.' },
          { text: 'Yes, it is over the rate', why: `Check the line for age ${age}: it is ${pounds(least)}.` },
          { text: `No, it is ${under + 30}p an hour too low`, why: `${pounds(least)} − ${pounds(rate)} is ${under}p.` },
        ],
        method: [`Find the right line for age ${age}: ${pounds(least)}.`, `Compare it with the pay: ${pounds(rate)} is ${under}p less.`, 'The rates change every April.'],
      };
    return {
      scene: [`${about} The pay was ${pounds(rate)} an hour, for ${hours} hours.`],
      ask: 'How much more is owed, by law?',
      table,
      right: { text: pounds(owed), why: `The least at ${age} is ${pounds(least)}, which is ${under}p more. ${under}p × ${hours} is ${pounds(owed)}.` },
      wrong: [
        { text: '£0', why: `At ${age} the least is ${pounds(least)}, so ${pounds(rate)} is too low, whatever was agreed.` },
        { text: pounds(owed * 2), why: `Check the difference: ${pounds(least)} − ${pounds(rate)} is ${under}p.` },
        { text: pounds(least * hours), why: 'This is the whole pay at the right rate, not the part that is missing.' },
        { text: pounds(under), why: 'This is what is missing for one hour.' },
      ],
      method: [`Find the right line for age ${age}: ${pounds(least)}.`, `Find the difference: ${pounds(least)} − ${pounds(rate)} = ${under}p an hour.`, `Multiply by the hours: ${under}p × ${hours} = ${pounds(owed)}.`],
    };
  },

  holiday(_level, r) {
    const days = r.pick([2, 3, 4]);
    const right = (days * 56) / 10;
    return {
      scene: [`You work ${days} days a week, all year. The least paid holiday by law is 5.6 weeks a year.`],
      ask: 'How many days is that for you?',
      right: { text: `${right} days`, why: `5.6 weeks of ${days} days is ${right} days.` },
      wrong: [
        { text: '28 days', why: 'This is for a five-day week.' },
        { text: '5.6 days', why: 'This is the number of weeks. Each of your weeks is more than one day.' },
        { text: 'None', why: 'People who work part time get paid holiday too.' },
      ],
      method: [`Multiply the weeks by the days you work: 5.6 × ${days} = ${right}.`, 'Bank holidays can be counted as part of it.'],
    };
  },

  tax(_level, r) {
    const over = r.int(8, 40) * 50000;
    const pay = ALLOWANCE + over;
    const right = over / 5;
    return {
      scene: [`You earn ${pounds(pay)} a year. The first ${pounds(ALLOWANCE)} is free of Income Tax, and you pay 20% on the rest. (Scotland has its own rates.)`],
      ask: 'How much Income Tax is that for the year?',
      right: { text: pounds(right), why: `${pounds(pay)} − ${pounds(ALLOWANCE)} is ${pounds(over)}, and 20% of that is ${pounds(right)}.` },
      wrong: [
        { text: pounds(pay / 5), why: `This taxes all of it. The first ${pounds(ALLOWANCE)} is free of tax.` },
        { text: pounds(over), why: 'This is the part that is taxed, not the tax on it.' },
        { text: pounds(over / 10), why: 'This is 10%. The rate here is 20%.' },
        { text: pounds(right + 50000), why: `20% of ${pounds(over)} is ${pounds(right)}.` },
      ],
      method: [`Take off the tax-free part: ${pounds(pay)} − ${pounds(ALLOWANCE)} = ${pounds(over)}.`, `Find 10% and double it: ${pounds(over / 10)} × 2 = ${pounds(right)}.`],
    };
  },

  pension(_level, r) {
    const pay = r.int(15, 28) * 10000;
    const yours = 5;
    const theirs = r.pick([3, 4, 6]);
    const right = (pay * (yours + theirs)) / 100;
    return {
      scene: [`You earn ${pounds(pay)} a month. ${yours}% of it goes into your pension, and your employer puts in ${theirs}% as well.`],
      ask: 'How much goes into your pension each month?',
      right: { text: pounds(right), why: `${yours}% and ${theirs}% make ${yours + theirs}%, and ${yours + theirs}% of ${pounds(pay)} is ${pounds(right)}.` },
      wrong: [
        { text: pounds((pay * yours) / 100), why: 'This is only your part. Your employer adds to it.' },
        { text: pounds((pay * theirs) / 100), why: "This is only your employer's part." },
        { text: pounds((pay * (yours + theirs + 2)) / 100), why: `This is ${yours + theirs + 2}%. ${yours}% and ${theirs}% make ${yours + theirs}%.` },
      ],
      method: [`Add the percentages: ${yours}% + ${theirs}% = ${yours + theirs}%.`, `Find 1%: ${pounds(pay / 100)}.`, `Multiply by ${yours + theirs}: ${pounds(right)}.`, 'If you leave the pension, you lose what your employer puts in too.'],
    };
  },
};

export const makePayslip = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => fromDraft('payslip', skill, level, r, id, makers[skill](level, r));
