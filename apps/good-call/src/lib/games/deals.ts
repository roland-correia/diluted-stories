// "Deals": what an offer really costs, from two-for-one to paying in parts. Every shop and
// lender here is made up. Money is worked out in pence, so nothing is ever rounded.

import { fromDraft, pounds, type Draft } from './numbers';
import type { Random } from './random';
import type { ChoiceQuestion, Level } from './types';

export const dealSkills: Record<string, string> = {
  offer: 'Comparing offers',
  contract: 'What a contract costs in all',
  trial: 'Free trials',
  borrow: 'What borrowing costs',
  parts: 'Paying in parts',
  phone: 'Phone deals',
};

export const dealLevels: Record<Level, string[]> = {
  1: ['offer', 'contract', 'trial'],
  2: ['borrow', 'trial', 'offer', 'parts'],
  3: ['phone', 'borrow', 'parts'],
};

const makers: Record<string, (level: Level, r: Random) => Draft> = {
  offer(level, r) {
    const thing = r.pick(['T-shirt', 'candle', 'notebook', 'water bottle']);
    const price = r.int(4, 12) * 200;
    const n = level === 1 ? 2 : 3;
    // The same thing in four shops, each with its own offer, for the number you want.
    let list: { shop: string; say: string; cost: number }[];
    do {
      const pct = r.pick([10, 20, 30, 40]);
      const off = r.int(1, Math.floor(price / 200)) * 100;
      const offers = [
        { say: 'Buy one, get one half price', cost: n === 2 ? price * 1.5 : price * 2.5 },
        { say: `${pct}% off`, cost: (n * price * (100 - pct)) / 100 },
        { say: 'Three for the price of two', cost: 2 * price },
        { say: `${pounds(off)} off each one`, cost: n * (price - off) },
      ];
      list = r.shuffle(offers).map((o, i) => ({ ...o, shop: `Shop ${'ABCD'[i]}` }));
    } while (new Set(list.map((o) => o.cost)).size < 4);
    const low = Math.min(...list.map((o) => o.cost));
    const best = list.find((o) => o.cost === low)!;
    return {
      scene: [`You need ${n === 2 ? 'two' : 'three'} of the same ${thing}. Four shops sell it for ${pounds(price)}, each with an offer.`],
      ask: `Where do ${n === 2 ? 'two' : 'three'} cost the least?`,
      table: { caption: 'Four offers', head: ['Shop', 'Offer'], rows: list.map((o) => [o.shop, o.say]) },
      right: { text: best.shop, why: `${n === 2 ? 'Two' : 'Three'} come to ${pounds(best.cost)}, the lowest.` },
      wrong: list.filter((o) => o !== best).map((o) => ({ text: o.shop, why: `${n === 2 ? 'Two' : 'Three'} come to ${pounds(o.cost)}, which is ${pounds(o.cost - low)} more.${o.say.startsWith('Three') && n === 2 ? ' The offer only helps if you want three.' : ''}` })),
      method: [`Work out what ${n === 2 ? 'two' : 'three'} cost in each shop.`, ...list.map((o) => `${o.shop}: ${pounds(o.cost)}.`), 'A big offer on more than you need is not a saving.'],
    };
  },

  contract(_level, r) {
    const months = r.pick([12, 18, 24]);
    const month = r.int(12, 45) * 100;
    const fee = r.pick([1000, 1500, 2000, 2500]);
    const what = r.pick(['gym membership', 'broadband deal', 'phone plan']);
    const total = months * month + fee;
    return {
      scene: [`A ${what} is ${pounds(month)} a month for ${months} months, with ${pounds(fee)} to join.`],
      ask: 'What will you have paid by the end?',
      right: { text: pounds(total), why: `${months} × ${pounds(month)} is ${pounds(months * month)}, and ${pounds(fee)} to join makes ${pounds(total)}.` },
      wrong: [
        { text: pounds(months * month), why: `This leaves out the ${pounds(fee)} to join.` },
        ...(months === 12 ? [] : [{ text: pounds(12 * month + fee), why: `This is one year. The contract is for ${months} months.` }]),
        { text: pounds(month + fee), why: 'This is only the first month. A contract means paying to the end, even if you stop using it.' },
        { text: pounds(total + month), why: `This is a month too many. There are ${months}.` },
        { text: pounds(total - month), why: `This is a month short. There are ${months}.` },
      ],
      method: [`Multiply the monthly price by the months: ${pounds(month)} × ${months} = ${pounds(months * month)}.`, `Add what you pay to join: ${pounds(months * month)} + ${pounds(fee)} = ${pounds(total)}.`],
    };
  },

  trial(level, r) {
    const month = r.int(6, 19) * 100 + 99;
    const free = level === 1 ? 1 : r.pick([1, 2, 3]);
    const kept = r.int(free + 4, 12);
    const paid = kept - free;
    const what = r.pick(['fitness app', 'film service', 'photo editor', 'music app']);
    const total = paid * month;
    return {
      scene: [`A ${what} is free for ${free === 1 ? 'the first month' : `${free} months`}, then ${pounds(month)} a month. You forget about it, and cancel at the end of month ${kept}.`],
      ask: 'How much has it cost you?',
      right: { text: pounds(total), why: `You paid for ${paid} months: ${paid} × ${pounds(month)} is ${pounds(total)}.` },
      wrong: [
        { text: pounds(kept * month), why: `This charges for the free ${free === 1 ? 'month' : 'months'} too.` },
        { text: pounds(month), why: 'This is one month. It carries on until you cancel.' },
        { text: '£0', why: 'Only the start was free. Most trials turn into payments unless you cancel.' },
        { text: pounds((paid - 1) * month), why: `This is a month short. ${kept} take away ${free} is ${paid}.` },
      ],
      method: [`Take off the free ${free === 1 ? 'month' : 'months'}: ${kept} − ${free} = ${paid} months to pay for.`, `Multiply: ${paid} × ${pounds(month)} = ${pounds(total)}.`, 'When you start a trial, set a reminder for two days before it ends.'],
    };
  },

  borrow(level, r) {
    const sum = r.pick([300, 400, 500, 600, 800]) * 100;
    let plans: { months: number; pay: number; fee: number }[];
    const cost = (p: { months: number; pay: number; fee: number }) => p.months * p.pay + p.fee;
    do {
      // Longer usually means smaller payments and a bigger total, but one of them may be a bargain.
      const over = [r.pick([5, 6, 7]), r.pick([14, 16, 18]), r.pick([24, 27, 30]), r.pick([36, 40, 45])];
      over[r.int(0, 2)] = r.pick([2, 3, 4]);
      plans = [6, 12, 18, 24].map((months, i) => ({ months, pay: Math.ceil((sum * (100 + over[i])) / 100 / months / 50) * 50, fee: 0 }));
      // At the hardest level the shortest has a fee, so the payments alone aren't the answer.
      if (level === 3) plans[0].fee = r.pick([6000, 7500, 9000]);
    } while (new Set(plans.map(cost)).size < 4);
    const totals = plans.map(cost);
    const best = totals.indexOf(Math.min(...totals));
    const name = (i: number) => `Loan ${'ABCD'[i]}`;
    return {
      scene: [`You need to borrow ${pounds(sum)}. Any of these would be a payment you could manage.`],
      ask: 'Which one costs the least in all?',
      table: {
        caption: 'Four loans',
        head: level === 3 ? ['Loan', 'Each month', 'Months', 'Fee'] : ['Loan', 'Each month', 'Months'],
        rows: plans.map((p, i) => [name(i), pounds(p.pay), String(p.months), ...(level === 3 ? [p.fee ? pounds(p.fee) : 'None'] : [])]),
      },
      right: { text: name(best), why: `You pay back ${pounds(totals[best])}, so it costs ${pounds(totals[best] - sum)} to borrow ${pounds(sum)}.` },
      wrong: plans.map((p, i) => ({ text: name(i), why: `You pay back ${pounds(totals[i])}, which is ${pounds(totals[i] - totals[best])} more.${i === 3 ? ' It has the smallest payment, for the longest time.' : p.fee ? ' The fee makes the difference.' : ''}` })).filter((_, i) => i !== best),
      method: [`Multiply each payment by its months${level === 3 ? ', then add the fee' : ''}.`, ...plans.map((p, i) => `${name(i)}: ${pounds(p.pay)} × ${p.months}${p.fee ? ` + ${pounds(p.fee)}` : ''} = ${pounds(totals[i])}.`), 'A small payment can hide a big total.'],
    };
  },

  parts(level, r) {
    const each = r.int(10, 40) * 100;
    const n = level === 2 ? 3 : 4;
    const price = each * n;
    const fee = r.pick([400, 500, 600]);
    const missed = level === 2 ? 1 : 2;
    const total = price + fee * missed;
    return {
      scene: [`You buy something for ${pounds(price)} in ${n} payments of ${pounds(each)}, with no interest. There is a ${pounds(fee)} fee each time a payment is late, and ${missed === 1 ? 'one of yours is' : 'two of yours are'}.`],
      ask: 'What did it cost in the end?',
      right: { text: pounds(total), why: `${n} × ${pounds(each)} is ${pounds(price)}, and ${missed === 1 ? 'one late fee' : 'two late fees'} of ${pounds(fee)} makes ${pounds(total)}.` },
      wrong: [
        { text: pounds(price), why: 'No interest is not the same as no cost. The late fees go on top.' },
        ...(missed === 2 ? [{ text: pounds(price + fee), why: 'This counts one late fee. Two payments were late.' }] : [{ text: pounds(price + fee * n), why: `This adds a fee to every payment. Only one was late.` }]),
        { text: pounds(price + each), why: 'This adds a whole extra payment, not a fee.' },
        { text: pounds(fee * missed), why: 'This is only the fees.' },
      ],
      method: [`Find the price: ${n} × ${pounds(each)} = ${pounds(price)}.`, `Add the fees: ${pounds(price)} + ${missed === 1 ? '' : `${missed} × `}${pounds(fee)} = ${pounds(total)}.`],
    };
  },

  phone(_level, r) {
    const months = 24;
    const handset = r.int(20, 45) * 1000;
    const sim = r.int(8, 14) * 100;
    const alone = handset + months * sim;
    // Three contracts for the same phone, all dearer or all but one.
    const cheaper = r.chance(0.5);
    const contract = (upfront: number, over: number) => {
      const month = Math.round((alone + over - upfront) / months / 100) * 100;
      return { upfront, month, total: upfront + months * month };
    };
    const a = contract(0, r.int(9, 14) * 1000);
    const b = contract(5000, cheaper ? -r.int(4, 6) * 1000 : r.int(5, 8) * 1000);
    const c = contract(10000, r.int(16, 22) * 1000);
    const rows = [
      { name: 'Contract A', upfront: a.upfront, month: a.month, total: a.total },
      { name: 'Contract B', upfront: b.upfront, month: b.month, total: b.total },
      { name: 'Contract C', upfront: c.upfront, month: c.month, total: c.total },
      { name: 'Buy the phone, and a SIM', upfront: handset, month: sim, total: alone },
    ];
    const low = Math.min(...rows.map((x) => x.total));
    const best = rows.find((x) => x.total === low)!;
    return {
      scene: ['The same phone, four ways, over 24 months.'],
      ask: 'Which one costs the least over the two years?',
      table: { caption: 'Four ways to pay', head: ['Deal', 'Today', 'Each month'], rows: rows.map((x) => [x.name, x.upfront ? pounds(x.upfront) : 'Nothing', pounds(x.month)]) },
      right: { text: best.name, why: `${pounds(best.upfront)} today and 24 × ${pounds(best.month)} is ${pounds(low)}, the lowest.` },
      wrong: rows.filter((x) => x !== best).map((x) => ({ text: x.name, why: `It comes to ${pounds(x.total)}, which is ${pounds(x.total - low)} more.${x.upfront === 0 ? ' Nothing to pay today is not the same as cheap.' : ''}` })),
      method: ['Multiply each monthly price by 24, then add what you pay today.', ...rows.map((x) => `${x.name}: 24 × ${pounds(x.month)} + ${pounds(x.upfront)} = ${pounds(x.total)}.`)],
    };
  },
};

export const makeDeal = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => fromDraft('deals', skill, level, r, id, makers[skill](level, r));
