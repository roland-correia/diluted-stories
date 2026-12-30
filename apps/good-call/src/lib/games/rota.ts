// "The rota": who works which day, from a few clues. A logic puzzle of the kind that
// turns up when planning a real week. Every rota has exactly one answer, no clue is
// spare, and the working out is made from the clues themselves, one step at a time.

import type { Random } from './random';
import type { Level, RotaClue, RotaQuestion } from './types';

export const rotaSkills: Record<string, string> = {
  rule: 'Ruling days out',
  order: 'Before and after',
  gaps: 'Who is next to whom',
};
export const rotaLevels: Record<Level, string[]> = { 1: ['rule', 'order'], 2: ['rule', 'order', 'gaps'], 3: ['order', 'gaps', 'rule'] };

const PEOPLE = ['Ana', 'Ben', 'Dee', 'Eli', 'Fay', 'Gus', 'Ivy', 'Kai', 'Leo', 'Mia', 'Raj', 'Zoe'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const REASONS = ['has college on', 'is on leave on', 'has a training course on', 'looks after a parent on', 'has an appointment on'];

function orders(n: number): number[][] {
  if (n === 0) return [[]];
  return orders(n - 1).flatMap((rest) => Array.from({ length: n }, (_, i) => [...rest.slice(0, i), n - 1, ...rest.slice(i)]));
}

interface Clue extends RotaClue {
  kind: 'rule' | 'order' | 'gaps';
}

function cluesFor(people: string[], days: string[], solution: number[], level: Level, r: Random): Clue[] {
  const out: Clue[] = [];
  const n = people.length;
  for (let a = 0; a < n; a++) {
    for (let d = 0; d < n; d++) {
      if (d !== solution[a]) out.push({ kind: 'rule', text: `${people[a]} ${r.pick(REASONS)} ${days[d]}.`, test: (s) => s[a] !== d });
    }
    if (n > 3) {
      const other = r.pick(days.map((_, d) => d).filter((d) => d !== solution[a]));
      const two = [solution[a], other].sort((x, y) => x - y);
      out.push({ kind: 'rule', text: `${people[a]} can only do ${days[two[0]]} or ${days[two[1]]}.`, test: (s) => two.includes(s[a]) });
    }
    for (let b = 0; b < n; b++) {
      if (a === b) continue;
      if (solution[a] < solution[b]) out.push({ kind: 'order', text: `${people[a]} works before ${people[b]}.`, test: (s) => s[a] < s[b] });
      if (solution[a] === solution[b] + 1) out.push({ kind: level === 1 ? 'order' : 'gaps', text: `${people[a]} works the day after ${people[b]}.`, test: (s) => s[a] === s[b] + 1 });
      if (level > 1 && a < b && Math.abs(solution[a] - solution[b]) > 1) out.push({ kind: 'gaps', text: `${people[a]} and ${people[b]} do not work on days next to each other.`, test: (s) => Math.abs(s[a] - s[b]) > 1 });
      if (level > 1 && a < b && Math.abs(solution[a] - solution[b]) === 1) out.push({ kind: 'gaps', text: `${people[a]} and ${people[b]} work on days next to each other.`, test: (s) => Math.abs(s[a] - s[b]) === 1 });
    }
  }
  return r.shuffle(out);
}

export function makeRota(skill: string, level: Level, r: Random, id: string): RotaQuestion {
  const n = level + 2;
  const everyone = orders(n);
  const days = DAYS.slice(0, n);
  let people: string[] = [];
  let solution: number[] = [];
  let clues: Clue[] = [];
  // Try a few, and keep the first with a sensible number of clues.
  for (let tries = 0; tries < 60; tries++) {
    people = r.shuffle(PEOPLE).slice(0, n).sort();
    solution = r.shuffle(days.map((_, i) => i));
    const pool = cluesFor(people, days, solution, level, r);
    pool.sort((a, b) => Number(b.kind === skill) - Number(a.kind === skill));
    let left = everyone;
    clues = [];
    // One clue of the kind being practised, then a mix, each ruling something out.
    const mixed = [pool[0], ...r.shuffle(pool.slice(1))];
    for (const clue of mixed) {
      const next = left.filter(clue.test);
      if (next.length === left.length) continue;
      clues.push(clue);
      left = next;
      if (left.length === 1) break;
    }
    // Leave out any clue the others make spare.
    for (const clue of [...clues]) {
      const rest = clues.filter((c) => c !== clue);
      if (everyone.filter((s) => rest.every((c) => c.test(s))).length === 1) clues = rest;
    }
    const reasons = clues.filter((c) => c.kind === 'rule').length;
    if (clues.some((c) => c.kind === skill) && clues.length >= 2 && clues.length <= n && reasons < clues.length) break;
  }

  // The working out, one clue at a time, each time using the clue that settles the most.
  // After each, say who it places, or what it narrows down. What is left is always worked
  // out from the clues so far, so every step is true and nothing is skipped.
  const steps: RotaQuestion['steps'] = [];
  const waiting = [...clues];
  let left = everyone;
  const known = new Set<number>();
  const daysFor = (list: number[][], p: number) => [...new Set(list.map((s) => s[p]))].sort((x, y) => x - y);
  const either = (list: string[]) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} or ${list[list.length - 1]}`);
  while (waiting.length) {
    const scored = waiting.map((clue) => {
      const next = left.filter(clue.test);
      const fixed = people.filter((_, p) => !known.has(p) && daysFor(next, p).length === 1).length;
      const narrowed = people.reduce((sum, _, p) => sum + daysFor(left, p).length - daysFor(next, p).length, 0);
      return { clue, next, score: fixed * 1000 + narrowed * 100 - next.length };
    });
    const best = scored.reduce((x, y) => (y.score > x.score ? y : x));
    waiting.splice(waiting.indexOf(best.clue), 1);
    const before = left;
    left = best.next;
    // Whoever the clue names comes first, because that is where the reasoning starts.
    const named = (p: number) => best.clue.text.includes(people[p]);
    const open = people.map((_, p) => p).filter((p) => !known.has(p)).sort((x, y) => Number(named(y)) - Number(named(x)));
    const placed = open.filter((p) => daysFor(left, p).length === 1);
    if (!placed.length) {
      const closer = open.filter((p) => daysFor(left, p).length < daysFor(before, p).length);
      const two = closer.filter((p) => daysFor(left, p).length === 2);
      const lost = (p: number) => daysFor(before, p).filter((d) => !daysFor(left, p).includes(d));
      const says = two.length
        ? two.slice(0, 3).map((p) => `${people[p]} must be ${either(daysFor(left, p).map((d) => days[d]))}`)
        : closer.filter(named).map((p) => `${people[p]} can't be ${either(lost(p).map((d) => days[d]))}`);
      const text = says.length < 3 ? says.join(', and ') : `${says[0]}, ${says[1]}, and ${says[2]}`;
      steps.push({ person: -1, day: -1, why: `${best.clue.text} ${best.clue.text.includes('can only do') ? 'That is a good place to start.' : text ? `So ${text}.` : 'Keep this one in mind. It matters once more is known.'}` });
      continue;
    }
    placed.forEach((p, i) => {
      known.add(p);
      const day = days[left[0][p]];
      const why =
        i === 0
          ? `${best.clue.text} ${steps.length ? 'With what you know so far, that' : 'That'} leaves only ${day} for ${people[p]}.`
          : known.size === n
            ? `${day} is the only day left, so it goes to ${people[p]}.`
            : `That means ${people[p]} works on ${day}.`;
      steps.push({ person: p, day: left[0][p], why });
    });
  }

  return {
    kind: 'rota',
    id,
    game: 'rota',
    skill,
    level,
    scene: [`${['Three', 'Four', 'Five'][level - 1]} people each cover one day. Nobody shares a day.`],
    ask: 'Who works when?',
    people,
    days,
    clues: r.shuffle(clues).map(({ text, test }) => ({ text, test })),
    solution,
    steps,
    method: steps.map((s) => s.why),
  };
}
