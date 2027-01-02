// What to ask next, how hard, and what to bring back. Kept on this device only, as
// gc-games (src/data/storage.ts lists it), and never sent anywhere.
//
// The ideas come from research on learning, listed in the article "What practice can do
// for employers' tests":
// - Practice is spaced out: something missed comes back in the same round, then the next
//   day, then after longer and longer gaps once it goes well.
// - Kinds of question are mixed, so part of the practice is spotting which method to use.
// - Every answer is explained, not just marked.
// It gets harder after three in a row, and easier after two misses. Nobody is ranked, a
// missed day costs nothing, and the clock is off unless it is asked for.

import { challengeGame, weekKey } from '../week';
import { makeQuestion, mockOf, skillsAt, storyOf, writtenIn } from './banks';
import { hazardPoints, TOO_MANY } from './hazard-marks';
import { gameOf, mixed } from './list';
import { randomFrom } from './random';
import type { GamesRecord, SkillRecord } from './record';
import type { Going } from './stories';
import type { GameId, Level, Option, Question } from './types';

export * from './record';

/** Days until something that went well comes back, by how many times in a row it has. */
const GAPS = [1, 3, 7, 14, 30];
export const MIX_LENGTH = 5;

/** What can be played: a game, the day's mix, or the week's challenge. */
export type Play = GameId | 'mix' | 'challenge';

export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  // Midday, so a clock change never moves the date.
  const date = new Date(Date.UTC(y, m - 1, d + n, 12));
  return date.toISOString().slice(0, 10);
}

export const levelOf = (record: GamesRecord, game: GameId): Level => record.levels[game]?.level ?? 1;
export const setLevel = (record: GamesRecord, game: GameId, level: Level): GamesRecord => ({ ...record, levels: { ...record.levels, [game]: { level, run: 0 } } });

/** Skills that are due to come back, the longest overdue first. */
export const dueSkills = (record: GamesRecord, today: string, game?: GameId): string[] =>
  Object.entries(record.skills)
    .filter(([key, s]) => s.due <= today && gameOf(key.split('/')[0] as GameId).skills[key.split('/')[1]] && (!game || key.startsWith(`${game}/`)))
    .sort(([, a], [, b]) => (a.due < b.due ? -1 : a.due > b.due ? 1 : a.run - b.run))
    .map(([key]) => key);

export interface Marked {
  record: GamesRecord;
  /** The new level, if this answer changed it. */
  moved?: Level;
}

/** Saves how one answer went. The challenge has questions at every level, so it never moves anyone up or down. */
export function mark(record: GamesRecord, q: Question, right: boolean, today: string, keepLevel = false): Marked {
  const key = `${q.game}/${q.skill}`;
  const before = record.skills[key] ?? { seen: 0, right: 0, run: 0, due: today };
  const run = right ? before.run + 1 : 0;
  const skill: SkillRecord = { seen: before.seen + 1, right: before.right + (right ? 1 : 0), run, due: addDays(today, right ? GAPS[Math.min(run, GAPS.length) - 1] : 1) };
  const now = record.levels[q.game] ?? { level: 1 as Level, run: 0 };
  let level = now.level;
  let streak = right ? Math.max(0, now.run) + 1 : Math.min(0, now.run) - 1;
  // Only an answer at this level says anything about it.
  if (keepLevel || q.level !== level) streak = now.run;
  else if (streak >= 3 && level < 3) [level, streak] = [(level + 1) as Level, 0];
  else if (streak <= -2 && level > 1) [level, streak] = [(level - 1) as Level, 0];
  const isWritten = writtenIn(q.game)?.some((w) => w.id === q.id);
  return {
    record: {
      ...record,
      skills: { ...record.skills, [key]: skill },
      levels: keepLevel ? record.levels : { ...record.levels, [q.game]: { level, run: streak } },
      asked: isWritten ? [...record.asked.filter((id) => id !== q.id), q.id] : record.asked,
    },
    ...(level !== now.level ? { moved: level } : {}),
  };
}

/** The next question for a game: what is due first, then what has been practised least. */
export function choose(record: GamesRecord, game: GameId, today: string, seed: string, o: { skill?: string; avoid?: string; used?: string[] } = {}): Question {
  const level = levelOf(record, game);
  const r = randomFrom(seed);
  const open = skillsAt(game, level);
  const due = new Set(dueSkills(record, today, game).map((key) => key.split('/')[1]));
  const seen = (skill: string) => record.skills[`${game}/${skill}`]?.seen ?? 0;
  const rank = (skill: string) => (due.has(skill) ? 0 : 1000) + seen(skill) + (skill === o.avoid ? 5000 : 0);
  const skill = o.skill && open.includes(o.skill) ? o.skill : r.shuffle(open).sort((a, b) => rank(a) - rank(b))[0];
  const pool = writtenIn(game);
  if (!pool) return makeQuestion(game, skill, level, seed);

  // Written questions: one not seen before if there is one, then the one seen longest ago.
  const used = new Set(o.used ?? []);
  const first = game === 'customers' ? pool.filter((q) => q.id.endsWith('-0')) : game === 'stories' ? pool.filter((q) => storyOf(game).starts.has(q.id)) : pool;
  const fits = first.filter((q) => q.level === level && !used.has(q.id));
  const list = fits.length ? fits : first.filter((q) => !used.has(q.id));
  const age = (id: string) => record.asked.indexOf(id); // -1 if never asked
  const pick = r
    .shuffle(list.length ? list : first)
    .sort((a, b) => Number(age(a.id) >= 0) - Number(age(b.id) >= 0) || Number(b.skill === skill) - Number(a.skill === skill) || age(a.id) - age(b.id))[0];
  return pick.build(seed);
}

/** The games in a day's mix: those with something due, then a different few each day. */
export function mixGames(record: GamesRecord, today: string): GameId[] {
  const due = new Set(dueSkills(record, today).map((key) => key.split('/')[0]));
  const order = randomFrom(`mix/${today}`).shuffle(mixed.map((g) => g.id));
  return order.sort((a, b) => Number(due.has(b)) - Number(due.has(a))).slice(0, MIX_LENGTH);
}

/** The games a round draws its questions from, a practice test's included: what has to be loaded before it starts. */
export function gamesFor(play: Play, record: GamesRecord, today: string, now = new Date()): GameId[] {
  const games = play === 'mix' ? mixGames(record, today) : play === 'challenge' ? [challengeGame(now)] : [play];
  return [...new Set(games.flatMap((game) => [game, ...(Object.keys(gameOf(game).mock?.from ?? {}) as GameId[])]))];
}

/**
 * The week's challenge: one game, and six questions from easy to hard, the same for everyone.
 * They depend only on the week, so the website and the app ask the same ones.
 */
export function challengeOf(now = new Date()): { week: string; game: GameId; questions: Question[] } {
  const week = weekKey(now);
  const game = challengeGame(now);
  const r = randomFrom(`challenge/${week}`);
  const pool = writtenIn(game);
  const questions = ([1, 2, 3] as Level[]).flatMap((level) => {
    if (pool) return r.shuffle(pool.filter((q) => q.level === level)).slice(0, 2).map((q) => q.build(`challenge/${week}`));
    const skills = r.shuffle(skillsAt(game, level));
    return [0, 1].map((i) => makeQuestion(game, skills[i % skills.length], level, `challenge/${week}/${i}`));
  });
  return { week, game, questions };
}

export interface Result {
  question: Question;
  right: boolean;
}

/** One sitting: a round of one game, the daily mix or the week's challenge. */
export class Round {
  readonly game: Play;
  /** A full practice test, with its own clock and a mark to reach. */
  readonly mock: boolean;
  readonly results: Result[] = [];
  /** Fills up as the round goes on; a question that comes back makes the round longer. */
  length: number;
  current: Question | null = null;
  #plan: { game: GameId; skill?: string; question?: Question }[];
  #week = '';
  #today: string;
  #seed: string;
  #again = 0;
  /** How a story is going, and what comes next in it. */
  #story?: { so: Going; next?: Question };

  constructor(game: Play, record: GamesRecord, today: string, seed: string, now = new Date(), mock = false) {
    this.game = game;
    this.mock = mock;
    this.#today = today;
    this.#seed = seed;
    if (game === 'challenge') {
      const { week, questions } = challengeOf(now);
      this.#week = week;
      this.#plan = questions.map((question) => ({ game: question.game, question }));
    } else if (mock) this.#plan = mockOf(gameOf(game as GameId), seed).map((question) => ({ game: question.game, question }));
    else this.#plan = game === 'mix' ? mixGames(record, today).map((id) => ({ game: id })) : Array.from({ length: gameOf(game).round }, () => ({ game }));
    this.length = this.#plan.length;
  }

  /** The next question, or null at the end. */
  next(record: GamesRecord): Question | null {
    const last = this.current;
    const step = this.#plan.shift();
    if (!step) return (this.current = null);
    if (step.question) return (this.current = step.question);
    const seed = `${this.#seed}/${this.results.length}`;
    // A conversation carries on to its end.
    if (this.game === 'customers' && last) {
      const [, id, part] = last.id.match(/^(.*)-(\d+)$/)!;
      const follows = writtenIn('customers')!.find((q) => q.id === `${id}-${Number(part) + 1}`);
      if (follows) return (this.current = follows.build(seed));
    }
    // So does a story, by what was chosen.
    if (this.game === 'stories' && last) {
      const follows = this.#story!.next!;
      return (this.current = { ...follows, ...(follows.kind === 'choice' ? { options: randomFrom(`${follows.id}/${seed}`).shuffle(follows.options) } : {}) } as Question);
    }
    const used = this.results.map((r) => r.question.id);
    return (this.current = choose(record, step.game, this.#today, seed, { skill: step.skill, avoid: step.skill ? undefined : last?.skill, used }));
  }

  /** How many were right. */
  get right(): number {
    return this.results.filter((r) => r.right).length;
  }

  /** How a story came out. */
  get ending(): { title: string; text: string } | undefined {
    return this.#story && !this.#story.next ? storyOf('stories').endingOf(this.#story.so) : undefined;
  }

  /** Saves the answer to the current question. A miss comes back before the round ends. In a story, the call decides what happens. */
  answer(record: GamesRecord, right: boolean, call: Verdict['call'] = right ? 'best' : 'risky'): Marked & { back: boolean } {
    const q = this.current!;
    this.results.push({ question: q, right });
    if (this.game === 'stories') this.#story = storyOf('stories').onward(this.#story?.so ?? storyOf('stories').beginning(q.id), q.id, call);
    const marked = mark(record, q, right, this.#today, this.mock || this.game === 'challenge');
    // Up to two come back in a round. The mix, the challenge, a practice test, conversations and rotas keep their length.
    const back = !right && !this.mock && this.#again < 2 && !['mix', 'challenge', 'customers', 'rota', 'stories'].includes(this.game);
    if (back) {
      this.#again += 1;
      this.#plan.push({ game: q.game, skill: q.skill });
      this.length += 1;
    }
    const next = { ...marked.record };
    if (this.#plan.length === 0) {
      if (this.game === 'mix' && !next.mixes.includes(this.#today)) next.mixes = [...next.mixes, this.#today];
      // The first go is the one that is kept.
      if (this.game === 'challenge' && !next.challenges[this.#week]) next.challenges = { ...next.challenges, [this.#week]: { right: this.right, of: this.results.length } };
    }
    return { ...marked, record: next, back };
  }
}

// ---------------------------------------------------------------- marking

/** An answer: the option chosen; the rows marked; the items in order; each person's day; or when the button was pressed, in seconds. */
export type Answer = { choice: number } | { rows: number[] } | { order: number[] } | { days: number[] } | { presses: number[]; skipped?: boolean };

export interface Verdict {
  right: boolean;
  call: 'best' | 'okay' | 'risky';
  title: string;
  /** What this answer got right or wrong. */
  notes: string[];
}

const some = (n: number, one: string, many: string) => (n === 1 ? one : many);

export function judge(q: Question, answer: Answer): Verdict {
  if (q.kind === 'choice' && 'choice' in answer) {
    const picked = q.options[answer.choice];
    return { right: picked.call === 'best', call: picked.call, title: picked.call === 'best' ? "That's right" : picked.call === 'okay' ? 'Close, but there is a stronger one' : 'Not this one', notes: [picked.why] };
  }
  if (q.kind === 'check' && 'rows' in answer) {
    const marked = new Set(answer.rows);
    const missed = q.rows.filter((row, i) => row.why && !marked.has(i));
    const extra = q.rows.filter((row, i) => !row.why && marked.has(i));
    const right = !missed.length && !extra.length;
    const any = q.rows.some((row) => row.why);
    return {
      right,
      call: right ? 'best' : missed.length + extra.length === 1 && any ? 'okay' : 'risky',
      title: right ? (any ? 'You found every slip' : 'Right: it all matches') : missed.length ? `${missed.length === 1 ? 'One slip' : `${missed.length} slips`} got through` : `${extra.length === 1 ? 'One line you chose does' : `${extra.length} lines you chose do`} match`,
      notes: [...missed.map((row) => `${row.label}: ${row.why}`), ...extra.map((row) => `${row.label}: this one is the same in both.`)],
    };
  }
  if (q.kind === 'order' && 'order' in answer) {
    const placed = answer.order.filter((item, i) => item === i).length;
    const right = placed === q.items.length;
    return {
      right,
      call: right ? 'best' : placed > 0 ? 'okay' : 'risky',
      title: right ? "That's the order" : placed ? `${placed} of ${q.items.length} in the right place` : 'Not in this order',
      notes: right ? [] : ['Compare yours with the right order, and read the reason for each.'],
    };
  }
  if (q.kind === 'rota' && 'days' in answer) {
    const broken = q.clues.filter((c) => !c.test(answer.days));
    const right = broken.length === 0 && new Set(answer.days).size === q.people.length;
    return {
      right,
      call: right ? 'best' : broken.length === 1 ? 'okay' : 'risky',
      title: right ? 'The rota works' : `${broken.length || 'Some'} ${some(broken.length, "clue doesn't", "clues don't")} fit`,
      notes: broken.map((c) => c.text),
    };
  }
  if (q.kind === 'hazard' && 'presses' in answer) {
    const { presses, skipped } = answer;
    if (skipped) return { right: false, call: 'okay', title: 'Here is what happens', notes: [q.what] };
    const points = hazardPoints(q, presses);
    const right = points >= 3;
    const title = points >= 4 ? 'You saw it early' : right ? 'You saw it in time' : points ? 'You saw it late' : presses.length > TOO_MANY ? 'Too many presses' : !presses.length ? 'That one got past you' : presses.every((t) => t < q.from) ? 'Too early' : 'Too late';
    const score = `In the real test, that would score ${points} out of 5.`;
    const why = presses.length > TOO_MANY ? 'Press when you see something, and not all the way through.' : points === 0 && presses.length && presses.every((t) => t < q.from) ? 'You pressed before anything had started to go wrong.' : '';
    return { right, call: right ? 'best' : points ? 'okay' : 'risky', title, notes: [q.what, why, score].filter(Boolean) };
  }
  throw new Error('That answer does not go with that question.');
}

/** How to answer each kind, in a line. */
export const howTo = (q: Question): string =>
  q.kind === 'order'
    ? 'Choose them in order. Choose one again to take it out.'
    : q.kind === 'rota'
      ? "Tap a square once for a day someone can't do, and again for the day they work."
      : q.kind === 'hazard'
        ? 'It waits until you press Play. Then, you can press Danger more than once.'
        : '';

/** Everything to show after an answer, in the order to show it. */
export interface Feedback extends Verdict {
  /** The right answer, when another one was chosen. */
  answer?: { option: Option; why: string };
  /** The working, leaving out anything already said above it. */
  method: string[];
  /** Why each answer nobody has mentioned yet is not the one. */
  others: Option[];
  skill: string;
  /** What the method is called. */
  how: string;
  /** A picture that shows it. A road that moves shows its own. */
  reveal?: Question['reveal'];
}

export function explain(q: Question, given: Answer): Feedback {
  const verdict = judge(q, given);
  const best = q.kind === 'choice' ? q.options.find((o) => o.call === 'best')! : undefined;
  const picked = q.kind === 'choice' && 'choice' in given ? q.options[given.choice] : undefined;
  const answer = best && best !== picked ? { option: best, why: best.why } : undefined;
  const said = new Set([...verdict.notes, answer?.why]);
  // The rota's working is its steps.
  const method = (q.kind === 'rota' ? q.steps.map((s) => s.why) : q.method).filter((line) => !said.has(line));
  return { ...verdict, answer, method, others: q.kind === 'choice' ? q.options.filter((o) => o !== best && o !== picked) : [], skill: gameOf(q.game).skills[q.skill], how: q.game === 'hazards' ? 'How to see it coming' : 'How to get there', reveal: q.kind === 'hazard' ? undefined : q.reveal };
}

/** What to say at the end of a round. */
export function roundUp(results: Result[], game?: Play, mock = false, late = false): { title: string; text: string; strong: string[]; again: string[] } {
  const label = (r: Result) => (!mock && new Set(results.map((x) => x.question.game)).size > 1 ? gameOf(r.question.game).name : gameOf(r.question.game).skills[r.question.skill]);
  const missed = [...new Set(results.filter((r) => !r.right).map(label))];
  const strong = [...new Set(results.filter((r) => r.right).map(label))].filter((name) => !missed.includes(name));
  const right = results.filter((r) => r.right).length;
  if (game === 'challenge') {
    const text = right === results.length ? 'Every one right. There is a new challenge on Monday.' : 'What you missed will come back when you play this game. There is a new challenge on Monday.';
    return { title: `${right} of ${results.length} right`, text, strong, again: missed };
  }
  if (mock) {
    const { pass, seconds } = gameOf(game as GameId).mock!;
    const text = right >= pass && late ? `That is enough to pass, but it took more than ${seconds / 60} minutes. You know it, so work on your speed.` : right >= pass ? `That would be a pass. You need ${pass}. The real one has different questions, and film clips too.` : `You need ${pass} to pass. What you missed will come back when you play, so go over it and try again.`;
    return { title: `${right} of ${results.length} right`, text, strong, again: missed };
  }
  const title = right === results.length ? 'Every one right' : right >= results.length / 2 ? 'Good practice' : 'That was a tough one';
  const text =
    right === results.length
      ? 'Next time these will come back after a longer gap, so they stick.'
      : right >= results.length / 2
        ? 'What you missed will come back tomorrow. Finding the gaps is what practice is for.'
        : 'Hard questions are where the learning is. What you missed will come back tomorrow.';
  return { title, text, strong, again: missed };
}

/** A long email address, allowed to wrap after the @ and not in the middle of a word. */
export const wraps = (text: string) => text.replace('@', '@\u200b');
