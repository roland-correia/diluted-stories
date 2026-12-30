// "What comes next?": figures that change by a rule, as in abstract reasoning tests.
// Each question follows one rule (warm-up), two at once (steady), or one across and one
// down a grid (stretch). A wrong option always breaks a rule, and its reason says which.

import type { Random } from './random';
import type { ChoiceQuestion, Figure, Fill, Level, Option, Shape } from './types';

export const patternSkills: Record<string, string> = {
  turning: 'Turning',
  counting: 'Counting',
  shading: 'Shading',
  shapes: 'Repeating shapes',
  moving: 'Moving round',
  grid: 'Grids',
};

type Part = 'turn' | 'count' | 'fill' | 'shape' | 'dot';

interface Rule {
  skill: string;
  part: Part;
  /** The figure's value at a place in the sequence. */
  at: (i: number) => Partial<Figure>;
  text: string;
}

const FILLS: Fill[] = ['empty', 'half', 'full'];
const fillName: Record<Fill, string> = { empty: 'empty', half: 'half shaded', full: 'solid' };
const corners = ['top left', 'top right', 'bottom right', 'bottom left'];
const directions: Record<number, string> = { 0: 'up', 45: 'up and right', 90: 'right', 135: 'down and right', 180: 'down', 225: 'down and left', 270: 'left', 315: 'up and left' };
const mod = (n: number, m: number) => ((n % m) + m) % m;
const plural = (n: number, word: string) => (n === 1 ? word : `${word}s`);
const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);

/** A figure in words, for screen readers and for reading aloud. */
export function describe(f: Figure): string {
  const words = [f.count > 1 ? String(f.count) : f.fill === 'empty' ? 'an' : 'a', fillName[f.fill], plural(f.count, f.shape)];
  const where = f.shape === 'arrow' ? ` pointing ${directions[f.turn]}` : '';
  return `${words.join(' ')}${where}${f.dot === undefined ? '' : `, with a dot at the ${corners[f.dot]}`}`;
}

export const sameFigure = (a: Figure, b: Figure) =>
  a.shape === b.shape && a.count === b.count && a.fill === b.fill && a.dot === b.dot && (a.shape !== 'arrow' || a.turn === b.turn);

function makeRule(part: Part, r: Random, busy: Part[]): Rule {
  if (part === 'turn') {
    const step = r.pick(busy.length ? [90, 45] : [90, 45, 135]);
    const way = r.pick([1, -1]);
    const start = r.int(0, 7) * 45;
    const size = step === 90 ? 'a quarter turn' : step === 45 ? 'half of a quarter turn' : 'a quarter turn and a half';
    return { skill: 'turning', part, at: (i) => ({ turn: mod(start + way * step * i, 360) }), text: `The arrow makes ${size} ${way > 0 ? 'clockwise' : 'anticlockwise'} each time.` };
  }
  if (part === 'count') {
    if (r.chance(0.6)) {
      const up = r.chance(0.5);
      return { skill: 'counting', part, at: (i) => ({ count: up ? i + 1 : 6 - i }), text: up ? 'There is one more each time.' : 'There is one fewer each time.' };
    }
    const [a, b] = r.shuffle([1, 2, 3, 4]).slice(0, 2);
    return { skill: 'counting', part, at: (i) => ({ count: i % 2 ? b : a }), text: `The number swaps between ${a} and ${b}.` };
  }
  if (part === 'fill') {
    // Half shading is hard to see on small shapes, so where the number changes too it is only empty or solid.
    if (busy.includes('count') || r.chance(0.35)) {
      const [a, b] = r.shuffle<Fill>(busy.includes('count') ? ['empty', 'full'] : FILLS).slice(0, 2);
      return { skill: 'shading', part, at: (i) => ({ fill: i % 2 ? b : a }), text: `The shading swaps between ${fillName[a]} and ${fillName[b]}.` };
    }
    const order = r.shuffle(FILLS);
    return { skill: 'shading', part, at: (i) => ({ fill: order[i % 3] }), text: `The shading repeats in threes: ${list(order.map((f) => fillName[f]))}.` };
  }
  if (part === 'shape') {
    const order = r.shuffle<Shape>(['circle', 'square', 'triangle']).slice(0, r.pick([2, 3]));
    return { skill: 'shapes', part, at: (i) => ({ shape: order[i % order.length] }), text: `The shapes repeat: ${list(order)}.` };
  }
  const start = r.int(0, 3);
  const way = r.pick([1, -1]);
  return { skill: 'moving', part, at: (i) => ({ dot: mod(start + way * i, 4) }), text: `The dot moves one corner ${way > 0 ? 'clockwise' : 'anticlockwise'} each time.` };
}

const PARTS: Record<string, Part> = { turning: 'turn', counting: 'count', shading: 'fill', shapes: 'shape', moving: 'dot' };
/** Rules that can be read together: only arrows turn, and a dot needs a single shape in the middle. */
const clash = (a: Part, b: Part) => (a === 'turn' && b === 'shape') || (a === 'shape' && b === 'turn') || (a === 'count' && b === 'dot') || (a === 'dot' && b === 'count');

/** Why a wrong figure is wrong: what it gets right, then the first thing it gets wrong. */
function compare(wrong: Figure, right: Figure, parts: Part[]): string {
  const say: Record<Part, (f: Figure) => string> = {
    turn: (f) => `the arrow should point ${directions[f.turn]}`,
    count: (f) => `there should be ${f.count}`,
    fill: (f) => `it should be ${fillName[f.fill]}`,
    shape: (f) => `it should be a ${f.shape}`,
    dot: (f) => `the dot should be at the ${corners[f.dot!]}`,
  };
  const name: Record<Part, string> = { turn: 'direction', count: 'number', fill: 'shading', shape: 'shape', dot: 'dot' };
  const off = parts.filter((p) => wrong[p] !== right[p]);
  const fine = parts.filter((p) => wrong[p] === right[p]);
  const should = list(off.map((p) => say[p](right)));
  return fine.length ? `The ${list(fine.map((p) => name[p]))} ${fine.length > 1 ? 'are' : 'is'} right, but ${should}.` : `${should[0].toUpperCase()}${should.slice(1)}.`;
}

/** Other values a part could take, nearest mistakes first. */
function slips(part: Part, right: Figure, seen: Figure[], r: Random): Partial<Figure>[] {
  if (part === 'turn') return r.shuffle([45, -45, 90, 180, 135, -90]).map((by) => ({ turn: mod(right.turn + by, 360) }));
  if (part === 'count') return r.shuffle([1, -1, 2, -2].map((by) => right.count + by).filter((n) => n >= 1 && n <= 6)).map((count) => ({ count }));
  if (part === 'fill') return r.shuffle((seen.some((f) => f.fill === 'half') ? FILLS : (['empty', 'full'] as Fill[])).filter((fill) => fill !== right.fill)).map((fill) => ({ fill }));
  if (part === 'shape') return r.shuffle((['circle', 'square', 'triangle'] as Shape[]).filter((shape) => shape !== right.shape)).map((shape) => ({ shape }));
  return r.shuffle([0, 1, 2, 3].filter((dot) => dot !== right.dot)).map((dot) => ({ dot }));
}

function optionsFor(right: Figure, parts: Part[], seen: Figure[], r: Random): Option[] {
  const wrong: Figure[] = [];
  const add = (change: Partial<Figure>) => {
    const f = { ...right, ...change };
    if (wrong.length < 3 && !sameFigure(f, right) && !wrong.some((w) => sameFigure(w, f))) wrong.push(f);
  };
  const each = parts.map((p) => slips(p, right, seen, r));
  // One slip in each part first, then both together, then whatever is left.
  for (const s of each) if (s[0]) add(s[0]);
  if (each.length > 1 && each[0][0] && each[1][0]) add({ ...each[0][0], ...each[1][0] });
  for (let i = 1; i < 6; i++) for (const s of each) if (s[i]) add(s[i]);
  // A part with only one other value (empty or solid, say): change something that should have stayed the same.
  const still: Part[] = (['fill', 'shape', 'count'] as Part[]).filter((p) => !parts.includes(p) && !(p === 'shape' && right.shape === 'arrow') && !(p === 'count' && right.dot !== undefined));
  for (const p of still) for (const s of slips(p, right, seen, r)) add(s);
  return r.shuffle<Option>([
    { figure: right, call: 'best', why: 'This one follows every rule.' },
    ...wrong.map((figure): Option => ({ figure, call: 'risky', why: compare(figure, right, [...new Set([...parts, ...still.filter((p) => figure[p] !== right[p])])]) })),
  ]);
}

export function makePattern(skill: string, level: Level, r: Random, id: string): ChoiceQuestion {
  const grid = skill === 'grid';
  const first: Part = grid ? r.pick<Part>(['count', 'fill', 'shape', 'turn', 'dot']) : PARTS[skill];
  const others = r.shuffle<Part>(['turn', 'count', 'fill', 'shape', 'dot']).filter((p) => p !== first && !clash(p, first));
  const parts: Part[] = grid || level > 1 ? [first, others[0]] : [first];
  const base: Figure = {
    shape: parts.includes('turn') ? 'arrow' : r.pick<Shape>(['circle', 'square', 'triangle']),
    count: 1,
    fill: r.pick<Fill>(['empty', 'full']),
    turn: 0,
    ...(parts.includes('dot') ? { dot: 0 } : {}),
  };

  if (grid) {
    // One rule across, the other down. Three of each, so every row and column can be checked.
    const values: Record<Part, () => { at: Partial<Figure>[]; text: string }> = {
      count: () => {
        const [from, step] = r.pick([[1, 1], [2, 1], [1, 2]]);
        return { at: [0, 1, 2].map((i) => ({ count: from + step * i })), text: `there ${step === 1 ? 'is one' : 'are two'} more each time` };
      },
      fill: () => {
        const order = parts.includes('count') ? null : r.shuffle(FILLS);
        return order ? { at: order.map((fill) => ({ fill })), text: `the shading goes ${list(order.map((f) => fillName[f]))}` } : { at: [], text: '' };
      },
      shape: () => {
        const order = r.shuffle<Shape>(['circle', 'square', 'triangle']);
        return { at: order.map((shape) => ({ shape })), text: `the shapes go ${list(order)}` };
      },
      turn: () => {
        const start = r.int(0, 7) * 45;
        const way = r.pick([1, -1]);
        const step = r.pick([45, 90]);
        return { at: [0, 1, 2].map((i) => ({ turn: mod(start + way * step * i, 360) })), text: `the arrow makes ${step === 90 ? 'a quarter turn' : 'half of a quarter turn'} ${way > 0 ? 'clockwise' : 'anticlockwise'} each time` };
      },
      dot: () => {
        const start = r.int(0, 3);
        const way = r.pick([1, -1]);
        return { at: [0, 1, 2].map((i) => ({ dot: mod(start + way * i, 4) })), text: `the dot moves one corner ${way > 0 ? 'clockwise' : 'anticlockwise'} each time` };
      },
    };
    // Shading has three values only when the shapes are large enough to see it.
    if (parts.includes('fill') && parts.includes('count')) parts[parts.indexOf('fill')] = 'shape';
    if (parts.includes('shape')) base.shape = 'circle';
    const [a, b] = parts.map((p) => values[p]());
    const cells = [0, 1, 2].flatMap((row) => [0, 1, 2].map((col): Figure => ({ ...base, ...a.at[col], ...b.at[row] })));
    const right = cells[8];
    return {
      kind: 'choice',
      id,
      game: 'patterns',
      skill,
      level,
      ask: 'Which one completes the grid?',
      figures: { items: cells.slice(0, 8), grid: true },
      options: optionsFor(right, parts, cells, r),
      method: [`Look along a row first: ${a.text}.`, `Then look down a column: ${b.text}.`, `So the last one is ${describe(right)}.`],
    };
  }

  const rules = parts.map((p, i) => makeRule(p, r, parts.filter((_, j) => j !== i)));
  const at = (i: number): Figure => rules.reduce<Figure>((f, rule) => ({ ...f, ...rule.at(i) }), base);
  const items = [0, 1, 2, 3, 4].map(at);
  const right = at(5);
  return {
    kind: 'choice',
    id,
    game: 'patterns',
    skill,
    level,
    ask: 'Which one comes next?',
    figures: { items, grid: false },
    options: optionsFor(right, parts, items, r),
    method: [rules.length > 1 ? 'Two things change here, so follow one at a time.' : 'Find the one thing that changes.', ...rules.map((rule) => rule.text), `So the next one is ${describe(right)}.`],
  };
}

/** The skills open at each level. */
export const patternLevels: Record<Level, string[]> = {
  1: ['turning', 'counting', 'shading', 'shapes', 'moving'],
  2: ['turning', 'counting', 'shading', 'shapes', 'moving'],
  3: ['grid', 'grid', 'turning', 'moving', 'counting'],
};
