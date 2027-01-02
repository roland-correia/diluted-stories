// "Upkeep": what a car costs to keep, as sums. Every number is an example for the sum, and
// not a price to expect: the article "What a car really costs in a year" has real ones.

import { fromDraft, type Draft } from './numbers';
import type { Random } from './random';
import type { ChoiceQuestion, Level } from './types';

export const upkeepSkills: Record<string, string> = {
  year: 'A whole year',
  fuel: 'Fuel for a trip',
  wait: 'Mend it now, or later',
  mile: 'What a mile costs',
  loan: 'What a loan adds',
  save: 'Saving up for it',
  swap: 'Petrol or electric',
  instead: 'Car or bus',
};

export const upkeepLevels: Record<Level, string[]> = {
  1: ['year', 'fuel', 'wait'],
  2: ['year', 'fuel', 'mile', 'loan', 'save'],
  3: ['mile', 'loan', 'save', 'swap', 'instead'],
};

const pounds = (n: number) => `£${n.toLocaleString('en-GB', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const cents = (n: number) => Math.round(n * 100) / 100;

const makers: Record<string, (level: Level, r: Random) => Draft> = {
  year(level, r) {
    const [tax, mot] = [200, 50];
    const service = r.pick([160, 180, 220, 240]);
    const fuel = r.pick([720, 840, 960, 1080]);
    const month = r.int(210, 290);
    const total = month * 12;
    const insurance = total - tax - mot - service - fuel;
    const rows: [string, number][] = [['Insurance', insurance], ['Fuel', fuel], ['Tax', tax], ['Service', service], ['MOT', mot]];
    const sum = rows.map(([, n]) => pounds(n)).join(' + ');
    const table = { caption: 'One car, for a year', head: ['For', 'Cost'], rows: rows.map(([name, n]) => [name, pounds(n)]) };
    return level === 1
      ? {
          scene: ['Here is what somebody pays for their car.'],
          table,
          ask: 'What does it cost in all?',
          right: { text: pounds(total), why: 'This is all five added together.' },
          wrong: [
            { text: pounds(total - insurance), why: 'This leaves out the insurance, which is often the biggest part.' },
            { text: pounds(total - fuel), why: 'This leaves out the fuel.' },
            { text: pounds(total + 100), why: 'Check the sum again. This is £100 too much.' },
          ],
          method: [`${sum} = ${pounds(total)}.`, `Only ${pounds(fuel)} of it is fuel. The rest comes even if the car never moves.`],
        }
      : {
          scene: ['Here is what somebody pays for their car.'],
          table,
          ask: 'How much is that a month?',
          right: { text: pounds(month), why: `${pounds(total)} ÷ 12 is ${pounds(month)}.` },
          wrong: [
            { text: pounds(cents(total / 10)), why: 'This is divided by 10. There are 12 months.' },
            { text: pounds(Math.round((total - insurance) / 12)), why: 'This leaves out the insurance.' },
            { text: pounds(total), why: 'This is for the whole year.' },
            { text: pounds(month + 20), why: 'Check the sum again. This is £20 too much.' },
          ],
          method: [`In all: ${pounds(total)}.`, `${pounds(total)} ÷ 12 = ${pounds(month)} a month.`, 'Could you pay that, and still do the things you like?'],
        };
  },

  fuel(level, r) {
    const miles = r.pick([20, 30, 40, 50, 60, 80]);
    const pence = r.pick([14, 15, 16, 18]);
    const back = cents((miles * 2 * pence) / 100);
    if (level === 1)
      return {
        scene: [`You drive ${miles} miles to see a friend, and ${miles} miles back. Fuel costs you ${pence}p a mile.`],
        ask: 'What does the fuel cost?',
        right: { text: pounds(back), why: `${miles * 2} miles at ${pence}p is ${miles * 2 * pence}p.` },
        wrong: [
          { text: pounds(back / 2), why: 'This is only one way. You have to get home too.' },
          { text: pounds(cents(back * 10)), why: 'The point is in the wrong place. Turn pence into pounds by dividing by 100.' },
          { text: pounds(cents(back + 1)), why: 'Check the sum again. This is £1 too much.' },
        ],
        method: [`There and back: ${miles} × 2 = ${miles * 2} miles.`, `${miles * 2} × ${pence}p = ${miles * 2 * pence}p.`, `In pounds: ${pounds(back)}.`],
      };
    const people = r.pick([2, 4, 5]);
    const each = cents(back / people);
    return {
      scene: [`You and ${people - 1 === 1 ? 'a friend' : `${people - 1} friends`} drive ${miles} miles to a gig, and ${miles} miles back. Fuel costs ${pence}p a mile. You all pay the same.`],
      ask: 'How much does each of you pay?',
      right: { text: pounds(each), why: `The fuel is ${pounds(back)}, and ${people} of you share it.` },
      wrong: [
        { text: pounds(back), why: 'This is all of the fuel. You are sharing it.' },
        ...(people > 2 ? [{ text: pounds(cents(back / (people - 1))), why: "This leaves you out. You're in the car as well." }] : []),
        { text: pounds(cents(each / 2)), why: 'This is only one way.' },
        { text: pounds(cents(each + 1.5)), why: 'Check the sum again. This is £1.50 too much.' },
      ],
      method: [`${miles * 2} miles × ${pence}p = ${pounds(back)}.`, `${pounds(back)} ÷ ${people} = ${pounds(each)} each.`, "Sharing fuel is fine. Making a profit from it isn't, as your insurance wouldn't cover that."],
    };
  },

  wait(_level, r) {
    const [what, next, now, more] = r.pick([
      ['New brake pads', 'the discs are worn out as well', 130, 200],
      ['Mending a small chip in the windscreen', 'it spreads, and you need new glass', 60, 290],
      ['Fixing a small leak of coolant', 'the engine gets too hot, and is damaged', 120, 980],
      ['Lining up the wheels', 'two tyres have worn out on one edge', 50, 140],
    ] as const);
    const now2 = now + r.pick([0, 10, 20]);
    const later = now2 + more + r.pick([0, 20, 40]);
    return {
      scene: [`${what} costs ${pounds(now2)} today. If you wait until ${next}, it costs ${pounds(later)} in all.`],
      ask: 'How much more does it cost to wait?',
      right: { text: pounds(later - now2), why: `${pounds(later)} take away ${pounds(now2)}.` },
      wrong: [
        { text: pounds(later + now2), why: "This adds them. You'd pay for one or the other." },
        { text: pounds(later), why: 'This is the whole of the later price, and not how much more it is.' },
        { text: pounds(now2), why: 'This is what it costs today.' },
      ],
      method: [`${pounds(later)} − ${pounds(now2)} = ${pounds(later - now2)}.`, 'A small fault in a car rarely stays small.'],
    };
  },

  mile(level, r) {
    const miles = r.pick([4000, 5000, 6000, 8000]);
    const pence = r.pick([35, 40, 45, 50, 60]);
    const total = (miles * pence) / 100;
    if (level === 2)
      return {
        scene: [`A car costs ${pounds(total)} a year to run, with everything in it. It does ${miles.toLocaleString('en-GB')} miles.`],
        ask: 'What does each mile cost?',
        right: { text: `${pence}p`, why: `${pounds(total)} shared between ${miles.toLocaleString('en-GB')} miles.` },
        wrong: [
          { text: `${pence * 10}p`, why: 'This is ten times too much. Check where the point goes.' },
          { text: `${pence / 5}p`, why: 'This is closer to the fuel on its own. The rest counts too.' },
          { text: `${pence + 10}p`, why: 'Check the sum again. This is 10p too much.' },
        ],
        method: [`${total} ÷ ${miles} = ${(pence / 100).toFixed(2)}, which is ${pence}p.`, 'It is far more than the fuel, as insurance and tax are in there too.'],
      };
    const trip = r.pick([5, 10, 15, 20]);
    const cost = cents((trip * 2 * pence) / 100);
    return {
      scene: [`A car costs ${pounds(total)} a year to run, and does ${miles.toLocaleString('en-GB')} miles. You drive ${trip} miles to the shops, and ${trip} miles back.`],
      ask: 'What does that trip really cost?',
      right: { text: pounds(cost), why: `Each mile is ${pence}p, and you drive ${trip * 2}.` },
      wrong: [
        { text: pounds(cents(cost / 2)), why: 'This is only one way.' },
        { text: pounds(cents(cost * 2)), why: 'This counts the way back twice.' },
        { text: pounds(cents(cost + 2.5)), why: 'Work out one mile first, then times it by all of the miles.' },
        { text: pounds(cents(cost + 1)), why: 'Check the sum again. This is £1 too much.' },
      ],
      method: [`One mile: ${total} ÷ ${miles} = ${pence}p.`, `${trip * 2} miles × ${pence}p = ${pounds(cost)}.`, 'So going once for everything is cheaper than going three times.'],
    };
  },

  loan(level, r) {
    const [down, months, each] = [r.pick([300, 500, 800]), r.pick([24, 36, 48]), r.pick([140, 150, 160, 180])];
    const last = level === 3 ? r.pick([2000, 2500, 3000]) : 0;
    const paid = down + months * each + last;
    const extra = r.pick([600, 800, 900, 1100]);
    const price = paid - extra;
    return {
      scene: [
        `A car costs ${pounds(price)} if you pay for it today.`,
        `Or you pay ${pounds(down)} now, and ${pounds(each)} a month for ${months} months.${last ? ` Then, you pay ${pounds(last)} more if you want to keep it.` : ''}`,
      ],
      ask: last ? 'How much more is it to pay monthly, and keep the car?' : 'How much more is it to pay monthly?',
      right: { text: pounds(extra), why: `You pay ${pounds(paid)} in all, and ${pounds(paid)} take away ${pounds(price)} is ${pounds(extra)}.` },
      wrong: [
        ...(extra - down > 0 ? [{ text: pounds(extra - down), why: `This leaves out the ${pounds(down)} at the start.` }] : []),
        { text: pounds(paid), why: 'This is all that you pay, and not how much more it is.' },
        ...(last ? [{ text: 'Nothing. It is cheaper', why: `It looks that way until you add the ${pounds(last)} at the end.` }] : []),
        { text: pounds(each), why: 'This is one month.' },
        { text: pounds(extra + 200), why: 'Check the sum again. This is £200 too much.' },
      ],
      method: [
        `Months: ${months} × ${pounds(each)} = ${pounds(months * each)}.`,
        `In all: ${pounds(down)} + ${pounds(months * each)}${last ? ` + ${pounds(last)}` : ''} = ${pounds(paid)}.`,
        `${pounds(paid)} − ${pounds(price)} = ${pounds(extra)}.`,
        'A small monthly price can hide a big one. Ask for the total.',
      ],
    };
  },

  save(level, r) {
    const months = r.pick([5, 8, 10]);
    const tyre = r.pick([60, 70, 80]);
    const tyres = tyre * 4;
    if (level === 2)
      return {
        scene: [`All four tyres will need changing in about ${months} months. They cost ${pounds(tyre)} each, fitted.`],
        ask: 'How much should you put away each month?',
        right: { text: pounds(tyres / months), why: `Four of them cost ${pounds(tyres)}, and you have ${months} months.` },
        wrong: [
          { text: pounds(tyre / months), why: 'This is for one tyre.' },
          { text: pounds(tyre), why: 'This is the price of one tyre, and not a month of saving.' },
          { text: pounds(tyres), why: 'This is all of it at once. You have time to spread it.' },
          { text: pounds(tyres / months + 10), why: 'Check the sum again. This is £10 too much.' },
        ],
        method: [`4 × ${pounds(tyre)} = ${pounds(tyres)}.`, `${pounds(tyres)} ÷ ${months} = ${pounds(tyres / months)} a month.`, 'A big bill that you saw coming is only a small one each month.'],
      };
    const have = r.pick([40, 50, 60]);
    const each = r.pick([35, 40, 45, 50]);
    const service = months * each + have - tyres;
    // A service costs something like one: never nothing, and never a fortune.
    if (service < 90 || service > 320) return makers.save(level, r);
    return {
      scene: [`In ${months} months, your car needs a service for ${pounds(service)}, and four tyres at ${pounds(tyre)} each. You have ${pounds(have)} put away already.`],
      ask: 'How much more should you save each month?',
      right: { text: pounds(each), why: `You need ${pounds(tyres + service)}, and you have ${pounds(have)} of it. Share the rest over ${months} months.` },
      wrong: [
        { text: pounds(cents((tyres + service) / months)), why: `This forgets the ${pounds(have)} that you have.` },
        { text: pounds(cents((tyre + service - have) / months)), why: 'This has only one tyre in it.' },
        { text: pounds(each + 15), why: 'Check the sum again. This is £15 too much.' },
        { text: pounds(tyres + service - have), why: 'This is all of it. Divide it by the months.' },
      ],
      method: [`In all: ${pounds(service)} + 4 × ${pounds(tyre)} = ${pounds(tyres + service)}.`, `Still to find: ${pounds(tyres + service)} − ${pounds(have)} = ${pounds(tyres + service - have)}.`, `${pounds(tyres + service - have)} ÷ ${months} = ${pounds(each)} a month.`],
    };
  },

  swap(_level, r) {
    const miles = r.pick([6000, 8000, 10000]);
    const [petrol, home, rapid] = [r.pick([14, 15, 16]), r.pick([3, 5, 7]), r.pick([18, 20])];
    const less = ((petrol - home) * miles) / 100;
    const dear = ((rapid - petrol) * miles) / 100;
    return {
      table: { caption: 'What one mile costs', head: ['Car', 'A mile'], rows: [['Petrol', `${petrol}p`], ['Electric, charged at home', `${home}p`], ['Electric, rapid chargers', `${rapid}p`]] },
      scene: [`You drive ${miles.toLocaleString('en-GB')} miles a year, and you can charge a car at home.`],
      ask: 'How much would you save in a year with an electric car?',
      right: { text: pounds(less), why: `You save ${petrol - home}p on each of ${miles.toLocaleString('en-GB')} miles.` },
      wrong: [
        { text: pounds((petrol * miles) / 100), why: 'This is all of the petrol. You still pay for electricity.' },
        { text: pounds((home * miles) / 100), why: 'This is what the electricity costs.' },
        { text: `Nothing. It costs ${pounds(dear)} more`, why: 'That is true only if you always use rapid chargers.' },
      ],
      method: [`${petrol}p − ${home}p = ${petrol - home}p a mile.`, `${miles.toLocaleString('en-GB')} × ${petrol - home}p = ${pounds(less)}.`, `With no charger at home, it would cost ${pounds(dear)} more. Where you charge matters most.`],
    };
  },

  instead(_level, r) {
    const pass = r.pick([60, 65, 70, 80]);
    const taxi = r.pick([10, 12, 15]);
    const rides = r.pick([2, 3, 4]);
    const other = pass + taxi * rides;
    const more = r.pick([90, 110, 130, 150]);
    const car = other + more;
    return {
      scene: [`A car would cost you ${pounds(car)} a month, with everything in it. A bus pass is ${pounds(pass)} a month, and you'd take ${rides} taxis at ${pounds(taxi)} each.`],
      ask: 'How much would you save in a year without the car?',
      right: { text: pounds(more * 12), why: `It is ${pounds(more)} less each month, for 12 months.` },
      wrong: [
        { text: pounds(more), why: 'This is for one month.' },
        { text: pounds((car - pass) * 12), why: 'This leaves out the taxis.' },
        { text: pounds(car * 12), why: "This is the whole car. You'd still pay for the bus." },
      ],
      method: [`Bus and taxis: ${pounds(pass)} + ${rides} × ${pounds(taxi)} = ${pounds(other)} a month.`, `${pounds(car)} − ${pounds(other)} = ${pounds(more)} a month.`, `${pounds(more)} × 12 = ${pounds(more * 12)} a year.`, 'The car may still be worth it, for work or for where you live. Now you know the price.'],
    };
  },
};

export const makeUpkeep = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => fromDraft('upkeep', skill, level, r, id, makers[skill](level, r));
