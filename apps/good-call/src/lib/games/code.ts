// "Code": follow a small program and say what it does, or where it goes wrong. It is written in
// plain words, as the thinking is the same in any language, and it is what you need to check
// what an AI has made for you.

import { fromDraft, type Draft } from './numbers';
import type { Random } from './random';
import type { ChoiceQuestion, Level, Table } from './types';

export const codeSkills: Record<string, string> = {
  order: 'One line at a time',
  repeat: 'Doing it again',
  choose: 'If and if not',
  bug: 'Finding the bug',
};

export const codeLevels: Record<Level, string[]> = {
  1: ['order', 'repeat', 'choose'],
  2: ['repeat', 'choose', 'bug', 'order'],
  3: ['repeat', 'bug', 'choose'],
};

const program = (...lines: string[]): Table => ({ caption: 'The program', head: ['Line', 'What it says'], rows: lines.map((line, i) => [String(i + 1), line]) });
const START = 'X is a number that the program remembers.';

const makers: Record<string, (level: Level, r: Random) => Draft> = {
  order(level, r) {
    const [a, b, c] = [r.int(2, 9), r.int(2, 9), r.int(2, 4)];
    const addFirst = r.chance(0.5);
    const d = level === 1 ? 0 : r.int(2, 6);
    const middle = addFirst ? (a + b) * c : a * c + b;
    const swapped = addFirst ? a * c + b : (a + b) * c;
    const right = middle - d;
    return {
      scene: [START],
      table: program(`Start with X = ${a}`, ...(addFirst ? [`Add ${b} to X`, `Multiply X by ${c}`] : [`Multiply X by ${c}`, `Add ${b} to X`]), ...(d ? [`Take ${d} away from X`] : [])),
      ask: 'What is X at the end?',
      right: { text: String(right), why: addFirst ? `${a} + ${b} is ${a + b}, and ${a + b} × ${c} is ${middle}${d ? `. Take away ${d}, and it is ${right}` : ''}.` : `${a} × ${c} is ${a * c}, and ${a * c} + ${b} is ${middle}${d ? `. Take away ${d}, and it is ${right}` : ''}.` },
      wrong: [
        { text: String(swapped - d), why: 'This does lines 2 and 3 the other way round. A program goes from top to bottom.' },
        { text: String(addFirst ? a + b : a * c), why: 'This stops after line 2.' },
        ...(d ? [{ text: String(middle), why: 'This stops before the last line.' }] : []),
        { text: String(right + c), why: 'Check your sums, one line at a time.' },
        { text: String(right + 1), why: 'Check your sums, one line at a time.' },
      ],
      method: [`Line 1: X is ${a}.`, `Line 2: X is ${addFirst ? a + b : a * c}.`, `Line 3: X is ${middle}.`, ...(d ? [`Line 4: X is ${right}.`] : [])],
    };
  },

  repeat(level, r) {
    const times = r.int(3, level === 1 ? 4 : 5);
    if (level === 3) {
      const a = r.int(1, 3);
      const b = r.int(1, 3);
      const seen = [a];
      for (let i = 0; i < 3; i++) seen.push(seen[i] * 2 + b);
      const right = seen[3];
      return {
        scene: [START],
        table: program(`Start with X = ${a}`, `Do this 3 times: double X, then add ${b}`),
        ask: 'What is X at the end?',
        right: { text: String(right), why: `It goes ${seen.join(', ')}.` },
        wrong: [
          { text: String(seen[2]), why: 'This is after two times. It does it three times.' },
          { text: String(a * 8 + b), why: `This doubles three times, and adds ${b} only once. Both happen each time.` },
          { text: String(right * 2 + b), why: 'This is after four times.' },
          { text: String((a * 2 + b) * 3), why: 'This works out one go, and multiplies it by 3. Each go starts from the new X.' },
        ],
        method: seen.slice(1).map((x, i) => `After ${i + 1}: ${seen[i]} × 2 + ${b} = ${x}.`),
      };
    }
    const a = r.int(1, 9);
    const add = r.int(2, level === 1 ? 5 : 9);
    const right = a + add * times;
    return {
      scene: [START],
      table: program(`Start with X = ${a}`, `Do this ${times} times: add ${add} to X`),
      ask: 'What is X at the end?',
      right: { text: String(right), why: `${times} lots of ${add} is ${add * times}, and it started at ${a}.` },
      wrong: [
        { text: String(a + add), why: `This adds ${add} once. It does it ${times} times.` },
        { text: String(add * times), why: `This forgets that X started at ${a}.` },
        { text: String(right - add), why: `This does it ${times - 1} times.` },
        { text: String(right + add), why: `This does it ${times + 1} times.` },
      ],
      method: [`Start: ${a}.`, `Add ${add}, ${times} times: ${Array.from({ length: times }, (_, i) => a + add * (i + 1)).join(', ')}.`],
    };
  },

  choose(level, r) {
    const limit = r.int(5, 12);
    const big = r.chance(0.5);
    // At the hardest level, X is exactly the limit, where people go wrong.
    const a = level === 3 ? limit : big ? limit + r.int(1, 6) : limit - r.int(1, 4);
    const [less, more] = [r.int(2, 4), r.int(5, 9)];
    const yes = a > limit;
    const first = yes ? a - less : a + more;
    const twice = level !== 1;
    const step = (x: number) => (x > limit ? x - less : x + more);
    const right = twice ? step(first) : first;
    return {
      scene: [START],
      table: program(`Start with X = ${a}`, `${twice ? 'Do this twice: if' : 'If'} X is more than ${limit}, take ${less} away. If not, add ${more}`),
      ask: 'What is X at the end?',
      right: { text: String(right), why: twice ? `It goes from ${a} to ${first}, and then to ${right}.` : `${a} is ${yes ? '' : 'not '}more than ${limit}, so it ${yes ? `takes ${less} away` : `adds ${more}`}.` },
      wrong: [
        { text: String(yes ? a + more : a - less), why: level === 3 ? `${a} isn't more than ${limit}. It is the same, so it adds.` : `This takes the other path. Is ${a} more than ${limit}?` },
        ...(twice ? [{ text: String(first), why: 'This is after one go. It does it twice.' }] : []),
        { text: String(a + more - less), why: 'This does both. It only ever does one of them.' },
        { text: String(right + 1), why: 'Check your sums again.' },
        { text: String(right + 2), why: 'Check your sums again.' },
      ],
      method: [
        `Is ${a} more than ${limit}? ${yes ? 'Yes' : 'No'}, so X is ${first}.`,
        ...(twice ? [`Is ${first} more than ${limit}? ${first > limit ? 'Yes' : 'No'}, so X is ${right}.`] : []),
        `"More than ${limit}" doesn't include ${limit} itself.`,
      ],
    };
  },

  bug(level, r) {
    const n = level === 2 ? r.int(2, 6) * 10 : r.int(13, 45);
    const [want, has, unit, over] = r.pick([
      [`A door should say "Full" when there are ${n} people or more.`, `If there are more than ${n} people, say "Full"`, 'people', true],
      [`A shop should send things for free when you spend £${n} or more.`, `If the total is more than £${n}, make delivery free`, '£', true],
      [`A ticket should be half price if you are under ${n}.`, `If the age is ${n} or less, charge half price`, 'age', false],
      [`A heater should come on when it is colder than ${n} degrees.`, `If it is ${n} degrees or less, turn the heater on`, 'degrees', false],
    ] as [string, string, string, boolean][]);
    const say = (x: number) => (unit === '£' ? `£${x}` : unit === 'age' ? `Someone who is ${x}` : `${x} ${unit}`);
    const gap = level === 2 ? 10 : 1;
    const at = unit === '£' ? `£${n}` : String(n);
    return {
      scene: [want],
      table: program(has),
      ask: 'Which one does it get wrong?',
      right: { text: say(n), why: over ? `It should happen at ${at}, and "more than ${at}" leaves that out.` : `It shouldn't happen at ${at}, and "${at} or less" lets it in.` },
      wrong: [
        { text: say(n - gap), why: over ? `It is below ${at}, so nothing should happen, and nothing does.` : `It is below ${at}, so it should happen, and it does.` },
        { text: say(n + gap), why: over ? `It is above ${at}, so it should happen, and it does.` : `It is above ${at}, so nothing should happen, and nothing does.` },
        { text: say(n + gap * 2), why: over ? 'It works for this one. Try it and see.' : 'Nothing happens for this one, which is right.' },
      ],
      method: [`Try one below, one at ${at}, and one above.`, `Only ${at} itself goes wrong.`, 'Bugs like to hide at the edge. Always test the number in the rule.'],
    };
  },
};

export const makeCode = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => fromDraft('code', skill, level, r, id, makers[skill](level, r));
