// "Trades": the sums behind day trading that the videos leave out. It never says what to buy
// or sell. Worked out in pence. The 97% is from a study of everyone who began day trading
// Brazilian futures from 2013 to 2015, and kept going for at least 300 days.

import { fromDraft, pounds, type Draft } from './numbers';
import type { Random } from './random';
import type { ChoiceQuestion, Level } from './types';

export const tradesSkills: Record<string, string> = {
  fees: 'What it costs to trade',
  shown: "What they don't post",
  back: 'Getting back to where you were',
  seller: 'Who is really earning',
  borrow: 'Trading with borrowed money',
  hundred: 'How many make it',
};

export const tradesLevels: Record<Level, string[]> = {
  1: ['fees', 'shown', 'seller'],
  2: ['back', 'fees', 'borrow', 'shown'],
  3: ['borrow', 'hundred', 'back'],
};

const names = ['Kai', 'Amara', 'Leo', 'Priya', 'Sam', 'Zofia'];
const comma = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');

const makers: Record<string, (level: Level, r: Random) => Draft> = {
  fees(level, r) {
    const fee = r.pick(level === 1 ? [100, 200, 300] : [150, 250, 350, 400]);
    const daily = r.int(2, level === 1 ? 5 : 8);
    const days = level === 1 ? 5 : 20;
    const right = fee * daily * days;
    const when = level === 1 ? 'a week, over 5 days' : 'a month, over 20 days';
    return {
      scene: [`Each time you buy or sell, it costs ${pounds(fee)}. You do it ${daily} times a day.`],
      ask: `What does it cost you in ${when}?`,
      right: { text: pounds(right), why: `${pounds(fee)} × ${daily} × ${days} is ${pounds(right)}. You pay it whether you win or lose.` },
      wrong: [
        { text: pounds(fee * daily), why: 'This is one day.' },
        { text: pounds(fee * days), why: `This is for one a day. You do it ${daily} times.` },
        { text: pounds(right + fee * daily), why: `This is ${days + 1} days.` },
        { text: pounds(right * 2), why: 'This counts everything twice.' },
      ],
      method: [`One day: ${pounds(fee)} × ${daily} = ${pounds(fee * daily)}.`, `${days} days: ${pounds(fee * daily)} × ${days} = ${pounds(right)}.`, `So you have to make ${pounds(right)} before you have made anything.`],
    };
  },

  shown(level, r) {
    const who = r.pick(names);
    const count = level === 1 ? 4 : 5;
    const wins = level === 1 ? 1 : 2;
    const won = Array.from({ length: wins }, () => r.int(4, 12) * 1000);
    const up = won.reduce((a, b) => a + b, 0);
    // The losses come to more than the wins.
    const lost = Array.from({ length: count - wins }, () => r.int(2, 5) * 1000);
    while (lost.reduce((a, b) => a + b, 0) <= up) lost[r.int(0, lost.length - 1)] += 1000;
    const down = lost.reduce((a, b) => a + b, 0);
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].slice(0, count);
    const results = r.shuffle([...won, ...lost.map((n) => -n)]);
    return {
      scene: [`${who} posts ${wins === 1 ? 'one win' : 'two wins'} this week: "${pounds(up)} up!" Here is the whole week.`],
      table: { caption: `${who}'s week`, head: ['Day', 'Won', 'Lost'], rows: days.map((day, i) => [day, results[i] > 0 ? pounds(results[i]) : '£0', results[i] < 0 ? pounds(-results[i]) : '£0']) },
      ask: `How did ${who} really do?`,
      right: { text: `Lost ${pounds(down - up)}`, why: `${pounds(up)} came in, and ${pounds(down)} went out.` },
      wrong: [
        { text: `Won ${pounds(up)}`, why: 'This is what was posted. It leaves out the days that lost.' },
        { text: `Lost ${pounds(down)}`, why: 'This counts the losses, and forgets what was won.' },
        { text: `Won ${pounds(down - up)}`, why: 'The right number, the wrong way round. More went out than came in.' },
      ],
      method: [`Won: ${pounds(up)}.`, `Lost: ${pounds(down)}.`, `${pounds(down)} − ${pounds(up)} = ${pounds(down - up)}, lost.`, 'Nobody has to post the other days. Ask for them.'],
    };
  },

  back(level, r) {
    // After a fall, what is left has to grow by more than it fell.
    const [fall, rise] = r.pick<[number, number]>(level === 2 ? [[50, 100], [20, 25]] : [[75, 300], [60, 150], [80, 400], [90, 900]]);
    const start = r.pick([200, 400, 500, 1000]) * 100;
    const left = (start * (100 - fall)) / 100;
    return {
      scene: [`You put in ${pounds(start)}. It falls by ${fall}%, so you have ${pounds(left)} left.`],
      ask: `How much does it have to go up, to get back to ${pounds(start)}?`,
      right: { text: `${rise}%`, why: `You need ${pounds(start - left)} more, and that is ${rise}% of the ${pounds(left)} you have now.` },
      wrong: [
        { text: `${fall}%`, why: `${fall}% of ${pounds(left)} is only ${pounds((left * fall) / 100)}. You have less money now, so the same per cent gets you less.` },
        { text: `${rise * 2}%`, why: 'This is twice as much as you need.' },
        { text: `${100 - fall}%`, why: 'This is how much of your money is left.' },
        { text: `${fall + 15}%`, why: `Work it out from the ${pounds(left)} you have now.` },
      ],
      method: [`You lost ${pounds(start - left)}.`, `${pounds(start - left)} ÷ ${pounds(left)} = ${rise / 100}, which is ${rise}%.`, 'This is why losing a lot is so hard to come back from.'],
    };
  },

  seller(_level, r) {
    const price = r.pick([100, 200, 300, 500]) * 100;
    const people = r.int(2, 9) * 100;
    const trading = r.int(2, 9) * 100000;
    const right = price * people;
    return {
      scene: [`Somebody sells lessons on trading for ${pounds(price)}. They say that ${people} people have joined. Last year, they made ${pounds(trading)} from trading.`],
      ask: 'How much did the lessons bring in?',
      right: { text: pounds(right), why: `${people} people paid ${pounds(price)} each. It's far more than the trading made, so which one is their job?` },
      wrong: [
        { text: pounds(right / 10), why: 'This has one zero too few.' },
        { text: pounds(trading), why: 'This is what the trading made.' },
        { text: pounds(right + trading), why: 'This adds the trading on. You were asked about the lessons.' },
        { text: pounds(right * 10), why: 'This has one zero too many.' },
      ],
      method: [`${people} × ${pounds(price)} = ${pounds(right)}.`, `From trading: ${pounds(trading)}.`, 'If somebody earns more from teaching it than from doing it, ask why.'],
    };
  },

  borrow(level, r) {
    const mine = r.pick([100, 200, 500]) * 100;
    const times = r.pick(level === 2 ? [5, 10] : [10, 20, 30]);
    const fall = level === 2 ? r.pick([2, 4, 5]) : times === 30 ? 2 : times === 20 ? r.pick([2, 3, 4]) : r.pick([3, 6, 7]);
    const big = mine * times;
    const loss = (big * fall) / 100;
    const right = mine - loss;
    return {
      scene: [`You put in ${pounds(mine)}. The app lets you trade with ${times} times as much, so you buy ${pounds(big)} worth. The price falls by ${fall}%.`],
      ask: `How much of your ${pounds(mine)} is left?`,
      right: { text: pounds(right), why: `${fall}% of ${pounds(big)} is ${pounds(loss)}, and it all comes out of your ${pounds(mine)}.` },
      wrong: [
        { text: pounds(mine - (mine * fall) / 100), why: `This takes ${fall}% off your own money. The loss is on all ${pounds(big)}.` },
        { text: pounds(loss), why: 'This is what you lost.' },
        { text: pounds(big - loss), why: `This is what the ${pounds(big)} is worth now. Most of it was never yours.` },
        { text: pounds(mine), why: 'Nothing was lost in this one. The price did fall.' },
      ],
      method: [`What you lose: ${fall}% of ${pounds(big)} = ${pounds(loss)}.`, `What is left: ${pounds(mine)} − ${pounds(loss)} = ${pounds(right)}.`, `The price fell by ${fall}%. You lost ${(loss * 100) / mine}%.`],
    };
  },

  hundred(_level, r) {
    const people = r.pick([100, 200, 300, 400, 500, 1000]);
    const right = (people * 3) / 100;
    return {
      scene: ['In one big study, 97% of the people who kept on day trading lost money.'],
      ask: `If ${comma(people)} people did the same, how many would not lose money?`,
      right: { text: comma(right), why: `97% lose, so 3% don't. 3% of ${comma(people)} is ${right}.` },
      wrong: [
        { text: comma((people * 97) / 100), why: 'This is how many would lose.' },
        { text: comma(right * 10), why: 'This is 30%. It is ten times too many.' },
        { text: comma(people / 2), why: 'It sounds fair, like a coin. It is nothing like that.' },
        { text: comma(right + people / 20), why: 'This is 8%. Take 97 from 100 first.' },
      ],
      method: ['100% − 97% = 3%.', `1% of ${comma(people)} is ${people / 100}, so 3% is ${right}.`, 'In that study, fewer than 1 in 100 earned more than a bank clerk.'],
    };
  },
};

export const makeTrade = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => fromDraft('trades', skill, level, r, id, makers[skill](level, r));
