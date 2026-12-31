// "Odds": what a bet or a mystery box really costs. It never asks anyone to pick a winner:
// every question is about what the numbers do to your money. Worked out in pence.

import { fromDraft, pounds, type Draft } from './numbers';
import type { Random } from './random';
import type { ChoiceQuestion, Level } from './types';

export const oddsSkills: Record<string, string> = {
  gems: 'Game money in real money',
  again: 'The next one',
  total: 'In, against out',
  year: 'What it comes to in a year',
  kept: 'What the company keeps',
  average: 'What one really costs',
};

export const oddsLevels: Record<Level, string[]> = {
  1: ['gems', 'again', 'total'],
  2: ['again', 'gems', 'year', 'kept'],
  3: ['average', 'kept', 'total'],
};

const names = ['Kai', 'Amara', 'Leo', 'Priya', 'Sam', 'Zofia'];

const makers: Record<string, (level: Level, r: Random) => Draft> = {
  gems(level, r) {
    const coin = r.pick(['gems', 'coins', 'crystals']);
    const boxes = level === 1 ? r.pick([4, 5]) : r.pick([4, 5, 8, 10]);
    const each = r.int(level === 1 ? 3 : 5, 12) * 25;
    const pack = each * boxes;
    const cost = boxes * r.int(level === 1 ? 2 : 3, 9) * 50;
    const box = cost / boxes;
    const bought = level === 1 ? 1 : r.int(2, 4);
    const right = box * bought;
    return {
      scene: [`In a game, ${pack} ${coin} cost ${pounds(cost)}. A mystery box costs ${each} ${coin}.`],
      ask: bought === 1 ? 'What does one box cost in real money?' : `What do ${bought} boxes cost in real money?`,
      right: { text: pounds(right), why: `${pack} ${coin} buy ${boxes} boxes, so each one costs ${pounds(box)}${bought > 1 ? `, and ${bought} cost ${pounds(right)}` : ''}.` },
      wrong: [
        ...(bought > 1 ? [{ text: pounds(box), why: `This is one box. You were asked about ${bought}.` }] : []),
        { text: pounds(cost), why: `This is the price of all ${pack} ${coin}.` },
        { text: pounds(right / 2), why: `Check how many boxes the ${coin} buy: ${pack} ÷ ${each} = ${boxes}.` },
        { text: pounds(right + 100), why: `Check how many boxes the ${coin} buy: ${pack} ÷ ${each} = ${boxes}.` },
        { text: pounds(right * 2), why: `That would be right if the ${coin} only bought ${boxes / 2} boxes. They buy ${boxes}.` },
      ],
      method: [`Boxes in a pack: ${pack} ÷ ${each} = ${boxes}.`, `Real price of one: ${pounds(cost)} ÷ ${boxes} = ${pounds(box)}.`, ...(bought > 1 ? [`For ${bought}: ${pounds(right)}.`] : []), 'Games use their own money because it is easier to spend.'],
    };
  },

  again(level, r) {
    const [n, thing, tried, ask, it] = level === 1
      ? r.pick([
          [2, 'A coin has landed on heads', r.int(4, 7), 'What is the chance of tails next?', 'The coin'],
          [6, 'You need a six. You have rolled a dice without getting one', r.int(8, 14), 'What is the chance of a six next?', 'The dice'],
        ] as [number, string, number, string, string][])
      : ([r.pick([20, 40, 50, 100]), 'A mystery box has the rare item 1 time in', r.int(12, 18), 'What is the chance that it is in the next box?', 'The game'] as [number, string, number, string, string]);
    const scene = level === 1 ? `${thing} ${tried} times in a row.` : `${thing} ${n}. You have opened ${tried} boxes, and none of them had it. The chance is the same for every box.`;
    const more = level === 1 ? n * 5 : n * 2;
    return {
      scene: [scene],
      ask,
      right: { text: `1 in ${n}`, why: `It is the same as it was the first time. ${it} doesn't remember what came before.` },
      wrong: [
        { text: level === 1 ? 'Nearly certain' : `1 in ${n - tried}`, why: "It feels as if it has to be due. What came before doesn't change what comes next." },
        { text: `1 in ${more}`, why: 'A bad run doesn\'t make the next one less likely. It is exactly the same.' },
        { text: level === 1 ? `${tried} in ${tried + 1}` : `${tried} in ${n}`, why: `The ${tried} that have gone can't be saved up. Each one starts again from nothing.` },
      ],
      method: [`The chance each time is 1 in ${n}.`, `After ${tried} tries, it is still 1 in ${n}.`, 'Believing that something is due has a name: the gambler\'s fallacy.'],
    };
  },

  total(level, r) {
    const name = r.pick(names);
    const days = ['Monday', 'Wednesday', 'Friday', 'Saturday', 'Sunday'].slice(0, level === 1 ? 3 : 5);
    const paid = days.map(() => r.int(4, 18) * 500);
    const sum = paid.reduce((a, b) => a + b, 0);
    // One win, always smaller than what went in.
    const win = Math.max(1000, Math.floor((sum * r.pick([0.4, 0.5, 0.6])) / 500) * 500);
    const small = level === 1 ? 0 : 500;
    const right = sum - win - small;
    const won = days.map((_, i) => (i === days.length - 1 ? win : i === 1 ? small : 0));
    return {
      scene: [`${name} says, "I won ${pounds(win)} this week!" This is everything that went in, and everything that came out.`],
      ask: `How did ${name} really do?`,
      table: { caption: 'Bets this week', head: ['Day', 'Paid in', 'Won back'], rows: days.map((day, i) => [day, pounds(paid[i]), won[i] ? pounds(won[i]) : '£0']) },
      right: { text: `Lost ${pounds(right)}`, why: `${pounds(sum)} went in, and ${pounds(win + small)} came back. The win was real, and so was everything before it.` },
      wrong: [
        { text: `Won ${pounds(win)}`, why: `That is one good day. ${pounds(sum)} went in to get it.` },
        { text: `Lost ${pounds(sum)}`, why: `That is everything that went in. ${pounds(win + small)} of it came back.` },
        { text: 'Broke even', why: `That would mean ${pounds(sum)} came back. Only ${pounds(win + small)} did.` },
      ],
      method: [`Add up what went in: ${pounds(sum)}.`, `Add up what came back: ${pounds(win + small)}.`, `The difference is ${pounds(right)}.`],
    };
  },

  year(_level, r) {
    const name = r.pick(names);
    const week = r.int(6, 20) * 100;
    const back = Math.round((week * r.pick([0.25, 0.5])) / 100) * 100;
    const lost = week - back;
    const right = lost * 52;
    return {
      scene: [`${name} spends ${pounds(week)} a week on bets, and on average gets ${pounds(back)} back.`],
      ask: 'What does it cost in a year?',
      right: { text: pounds(right), why: `It costs ${pounds(lost)} a week once the winnings are counted, and there are 52 weeks.` },
      wrong: [
        { text: pounds(week * 52), why: `This leaves out what comes back: ${pounds(back)} a week.` },
        { text: pounds(lost * 12), why: 'This counts 12 weeks. There are 12 months in a year, and 52 weeks.' },
        { text: pounds(back * 52), why: 'This is what comes back in a year, not what it costs.' },
        { text: pounds(lost * 40), why: 'A year has 52 weeks.' },
      ],
      method: [`Each week: ${pounds(week)} − ${pounds(back)} = ${pounds(lost)}.`, `Times 52: ${pounds(right)}.`, 'A small amount every week is a big amount a year. It works the same way for savings.'],
    };
  },

  kept(level, r) {
    const back = level === 2 ? r.pick([80, 90]) : r.pick([85, 88, 92, 95]);
    const put = level === 2 ? r.int(2, 9) * 1000 : r.int(2, 12) * 2500;
    const right = (put * (100 - back)) / 100;
    return {
      scene: [`A slot game says that it pays back ${back}% on average. Over an evening, you put ${pounds(put)} through it.`],
      ask: 'On average, how much of that would you lose?',
      right: { text: pounds(right), why: `If ${back}% comes back, the company keeps ${100 - back}%. Of ${pounds(put)}, that is ${pounds(right)}.` },
      wrong: [
        { text: pounds((put * back) / 100), why: 'This is what comes back on average. The rest is what you lose.' },
        { text: pounds(put), why: 'You might, on a bad night. On average, some of it comes back.' },
        { text: '£0', why: `${back}% sounds like nearly all of it. The part that is missing is how the company makes its money.` },
      ],
      method: [`What is kept: 100% − ${back}% = ${100 - back}%.`, `${100 - back}% of ${pounds(put)} is ${pounds(right)}.`, 'Play it again with what came back, and they keep a share of that too.'],
    };
  },

  average(_level, r) {
    const n = r.pick([20, 25, 40, 50, 100, 200]);
    const cost = r.pick([50, 100, 150, 200, 250]);
    const right = n * cost;
    return {
      scene: [`A mystery box costs ${pounds(cost)}. The rare item is in 1 box in ${n}.`],
      ask: 'On average, how much would someone spend to get it?',
      right: { text: pounds(right), why: `On average it takes ${n} boxes, and ${n} at ${pounds(cost)} each is ${pounds(right)}. Some people pay less. Some pay far more.` },
      wrong: [
        { text: pounds(cost), why: 'That is one box. You would have to be very lucky.' },
        { text: pounds(right / 2), why: `That is ${n / 2 === Math.floor(n / 2) ? `${n / 2} boxes` : 'half as many boxes'}. The average is ${n}.` },
        { text: pounds(right / 10), why: `That is a tenth of what it takes. The average is ${n} boxes.` },
        { text: pounds(right * 2), why: `Some people do spend this. The average is ${n} boxes, not ${n * 2}.` },
      ],
      method: [`On average, it takes ${n} boxes to find something that is in 1 in ${n}.`, `${n} × ${pounds(cost)} = ${pounds(right)}.`, 'Ask yourself if you would buy the item at that price.'],
    };
  },
};

export const makeOdds = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => fromDraft('odds', skill, level, r, id, makers[skill](level, r));
