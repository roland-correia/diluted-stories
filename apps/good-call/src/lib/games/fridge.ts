// "Fridge": eat it, freeze it or bin it. Everything is made fresh, and worked out from the
// Food Standards Agency's rules:
//   use by: safe until midnight that day, if it is kept as the label says; freeze it up to then
//   best before: about quality, so look at it, smell it and decide
//   leftovers: into the fridge within two hours, eaten within two days, heated up once
//   rice: into the fridge within an hour, eaten within a day
//   defrosted in the fridge: cooked within a day
//   opened: as the label says, and never after the use by date

import type { ChoiceQuestion, Level, Option } from './types';
import type { Random } from './random';
import { fromDraft } from './numbers';

export const fridgeSkills: Record<string, string> = {
  dates: 'Use by and best before',
  opened: 'Once it is open',
  leftovers: 'Leftovers',
  frozen: 'Freezing and defrosting',
  first: 'What to eat first',
};
export const fridgeLevels: Record<Level, string[]> = { 1: ['dates', 'leftovers'], 2: ['dates', 'opened', 'leftovers', 'frozen'], 3: ['opened', 'frozen', 'first'] };

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const day = (n: number) => DAYS[((n % 7) + 7) % 7];
/** A date in the same month, so that it is a sum and not a memory test. */
const MONTHS = ['January', 'March', 'May', 'July', 'August', 'October', 'December'];

const WIDE = ['one', 'two', 'three', 'four', 'five', 'six'];
/** A number in words, as the rest of the platform writes small ones. */
const wide = (n: number) => WIDE[n - 1];

type Verdict = 'eat' | 'freeze' | 'bin';
const SAY: Record<Verdict, string> = { eat: 'Eat it', freeze: 'Freeze it today', bin: 'Bin it' };

/** One thing, and what to do with it: always the same three answers, in the same order. */
function verdict(skill: string, level: Level, id: string, scene: string[], ask: string, best: Verdict, why: Record<Verdict, string>, method: string[], close?: Verdict, shown: Verdict[] = ['eat', 'freeze', 'bin'], eat = SAY.eat): ChoiceQuestion {
  const options: Option[] = shown.map((v) => ({ text: v === 'eat' ? eat : SAY[v], why: why[v], call: v === best ? 'best' : v === close ? 'okay' : 'risky' }));
  return { kind: 'choice', id, game: 'fridge', skill, level, scene, ask, options, method };
}

const COOK = 'Cook it';
const USE_BY = [['a pack of chicken', 'the chicken', COOK], ['some fresh fish', 'the fish', COOK], ['a pack of ham', 'the ham'], ['a pack of mince', 'the mince', COOK], ['a ready meal', 'the meal'], ['a pack of sausages', 'the sausages', COOK]];
const BEST = [['a tin of beans', 'the beans', 'The tin has no dents, and it isn\'t bulging.'], ['a bag of crisps', 'the crisps', 'The bag is still closed.'], ['a bar of chocolate', 'the chocolate', 'It has gone a bit white on top.'], ['a bag of pasta', 'the pasta', 'It is dry, and it looks fine.'], ['a bag of carrots', 'the carrots', 'They are a bit bendy, with no mould.'], ['a box of cereal', 'the cereal', 'It smells fine.']];
const MEALS = ['chilli', 'curry', 'lasagne', 'stew', 'bolognese'];

function dates(level: Level, r: Random, id: string): ChoiceQuestion {
  const month = r.pick(MONTHS);
  const today = r.int(8, 24);
  const kind = r.pick(level === 1 ? ['past', 'best', 'fine'] : ['past', 'best', 'tonight', 'sniff']);
  if (kind === 'best') {
    const [a, the, looks] = r.pick(BEST);
    const ago = level === 1 ? r.int(2, 6) : r.int(5, 7);
    return verdict('dates', level, id, [`It is ${today} ${month}. You find ${a}, best before ${today - ago} ${month}. ${looks}`], `What do you do with ${the}?`, 'eat',
      { eat: 'Best before is about how good it is, and not about safety. It looks fine, so it is fine.', freeze: 'There is no hurry. Nothing about a best before date makes it unsafe.', bin: 'That is good food, and money, in the bin. Only a use by date means stop.' },
      ['Find the words first: "use by" is about safety, and "best before" is about quality.'], undefined, ['eat', 'bin']);
  }
  const [a, the, eat] = r.pick(USE_BY);
  if (kind === 'fine') {
    const more = r.int(2, 4);
    return verdict('dates', level, id, [`It is ${today} ${month}. There is ${a} in the fridge, not opened, with a use by date of ${today + more} ${month}. You want it for dinner tonight.`], `What do you do with ${the}?`, 'eat',
      { eat: `It is good until the end of ${today + more} ${month}, so tonight is fine.`, freeze: 'You could, and there is no need to if you are eating it tonight.', bin: 'It isn\'t old yet. Use by means up to the end of that day.' },
      ['Use by means up to midnight on that day.'], 'freeze', undefined, eat);
  }
  if (kind === 'tonight') {
    return verdict('dates', level, id, [`It is the evening of ${today} ${month}. You have just eaten. There is ${a} in the fridge, not opened, with a use by date of ${today} ${month}. You are out tomorrow.`], `What do you do with ${the}?`, 'freeze',
      { eat: 'It is safe tonight. You have eaten, though, and by tomorrow it is too late.', freeze: 'You can freeze it until midnight on the use by date. Then it will keep, and nothing is wasted.', bin: 'It is still good until midnight. The freezer can save it.' },
      ['You can freeze food right up to the use by date, and not after it.'], 'eat', undefined, eat);
  }
  const ago = r.int(1, 2);
  const nose = kind === 'sniff';
  return verdict('dates', level, id, [`It is ${today} ${month}. There is ${a} in the fridge, use by ${today - ago} ${month}. ${nose ? 'You smell it, and it smells fine.' : 'It has not been opened.'}`], `What do you do with ${the}?`, 'bin',
    { eat: nose ? 'You can\'t smell the germs that make you ill. After a use by date, a good smell means nothing.' : 'After the use by date it can make you ill, even if it looks fine and you cook it well.', freeze: 'Too late. Freezing only stops the clock, and this one has already run out.', bin: nose ? 'A use by date has passed, and you can\'t smell the germs that make you ill.' : 'Use by is the one to obey. It has passed, so it goes.' },
    ['Use by has passed: bin it, however it looks or smells.'], undefined, undefined, eat);
}

function leftovers(level: Level, r: Random, id: string): ChoiceQuestion {
  const today = r.int(0, 6);
  const meal = r.pick(MEALS);
  const kind = r.pick(level === 1 ? ['old', 'fresh', 'rice'] : ['out', 'twice', 'rice', 'fresh', 'tomorrow']);
  const on = (n: number) => day(today - n);
  const method = ['Most leftovers: in the fridge within two hours, and eaten within two days.', 'Rice: in the fridge within an hour, and eaten within one day.'];
  if (kind === 'rice') {
    const ago = r.int(2, 3);
    return verdict('leftovers', level, id, [`It is ${day(today)} evening. You cooked rice on ${on(ago)} evening, and it has been in the fridge since then.`], 'What do you do with the rice?', 'bin',
      { eat: 'Rice can hold a germ that cooking doesn\'t kill. It needs to be eaten within a day.', freeze: 'That works on the night you cook it. It has been in the fridge for too long now.', bin: `Rice keeps for one day in the fridge, and this has had ${wide(ago)}.` }, method);
  }
  if (kind === 'fresh')
    return verdict('leftovers', level, id, [`It is ${day(today)} evening. You cooked a ${meal} on ${on(1)} evening, and put it in the fridge an hour later.`], `What do you do with the ${meal}?`, 'eat',
      { eat: 'One day old, and it went in the fridge in good time. Heat it until it is steaming all the way through.', freeze: 'You could, if you don\'t want it in the next day. It is fine to eat now.', bin: 'It is only a day old, and it was kept well. That is a free dinner.' }, method, 'freeze');
  if (kind === 'tomorrow')
    return verdict('leftovers', level, id, [`It is ${day(today)} evening, and you have just cooked too much ${meal}. It has cooled down. You are away until ${day(today + 4)}.`], `What do you do with what is left?`, 'freeze',
      { eat: 'You are full, and it won\'t keep in the fridge until you are back.', freeze: 'It will be four days old when you are back, which is too long in a fridge. In the freezer, it is a dinner for next week.', bin: 'There is no need. Food that you have just cooked can go in the freezer.' }, method);
  if (kind === 'out') {
    return verdict('leftovers', level, id, [`You made a ${meal} at ${r.pick(['six', 'seven', 'eight'])} last night, and fell asleep. It was on the cooker all night.`], `What do you do with the ${meal}?`, 'bin',
      { eat: 'Heating it up kills most germs. It doesn\'t get rid of the poison that some of them leave behind.', freeze: 'Freezing stops germs from growing. It doesn\'t undo a night of it.', bin: 'Cooked food has to be in the fridge within two hours. This has had all night.' }, method);
  }
  if (kind === 'twice')
    return verdict('leftovers', level, id, [`It is ${day(today)} evening. You cooked a ${meal} on ${on(1)} evening. You heated it all up at lunch today, ate half, and put the rest back.`], `What do you do with the rest of the ${meal}?`, 'bin',
      { eat: 'It would have to be heated again. Leftovers should only be heated up once.', freeze: 'It would still need heating up a second time when it comes out.', bin: 'It has been heated up once already. Next time, only heat what you will eat.' }, ['Heat leftovers up once. Take out what you need, and leave the rest cold.']);
  const ago = r.int(3, 5);
  return verdict('leftovers', level, id, [`It is ${day(today)} evening. You cooked a ${meal} on ${on(ago)} evening, and it has been in the fridge since then.`], `What do you do with the ${meal}?`, 'bin',
    { eat: 'Two days is the limit for leftovers, and you can\'t see or smell what makes you ill.', freeze: 'It is too late to freeze it. That works in the first two days.', bin: `Leftovers keep for two days, and this is ${wide(ago)} days old.` }, method);
}

const OPENED = [['ham', 'the ham'], ['houmous', 'the houmous'], ['cooked chicken slices', 'the chicken'], ['soft cheese', 'the cheese'], ['fresh soup', 'the soup'], ['smoked salmon', 'the salmon']];

/** "Eat within three days of opening", and a use by date: whichever comes first. */
function opened(level: Level, r: Random, id: string): ChoiceQuestion {
  const month = r.pick(MONTHS);
  const [what, the] = r.pick(OPENED);
  const within = r.int(2, 4);
  const open = r.int(8, 18);
  const said = wide(within);
  if (level === 2) {
    const since = r.pick([within - 1, within + 1, within + 2]);
    const good = since < within;
    const today = open + since;
    return verdict('opened', level, id, [`The label on the ${what} says: "Use by ${open + within + r.int(4, 7)} ${month}. Once opened, eat within ${said} days."`, `You opened it on ${open} ${month}. Today is ${today} ${month}.`], `What do you do with ${the}?`, good ? 'eat' : 'bin',
      good
        ? { eat: `It has been open for ${since === 1 ? 'one day' : `${wide(since)} days`}, and you have ${said}. The use by date is still to come, too.`, freeze: '', bin: `It is still inside the ${said} days, and inside the use by date.` }
        : { eat: `It looks safe from the use by date. That date is for a pack that hasn't been opened, and this has been open for ${wide(since)} days.`, freeze: '', bin: `It has been open for ${wide(since)} days, and the label says ${said}. The use by date is for a pack that is still closed.` },
      ['There are two limits: the days since you opened it, and the use by date. Whichever comes first wins.'], undefined, ['eat', 'bin']);
  }
  // The last safe day, worked out.
  const gap = r.pick([-2, -1, 2, 3, 5]);
  const useBy = open + within + gap;
  const last = Math.min(useBy, open + within);
  const date = (n: number) => `${n} ${month}`;
  return fromDraft('fridge', 'opened', level, r, id, {
    scene: [`The label on the ${what} says: "Use by ${date(useBy)}. Once opened, eat within ${said} days."`, `You open it on ${date(open)}.`],
    ask: 'What is the last day you can eat it?',
    right: { text: date(last), why: gap < 0 ? `${said[0].toUpperCase()}${said.slice(1)} days from opening would be ${date(open + within)}. The use by date comes first.` : `${said[0].toUpperCase()}${said.slice(1)} days after ${date(open)} is ${date(last)}. That is before the use by date, so it wins.` },
    wrong: [
      { text: date(Math.max(useBy, open + within)), why: gap < 0 ? 'That is the days since opening. The use by date has passed by then.' : 'That is the use by date, which is for a pack that hasn\'t been opened.' },
      { text: date(last + 1), why: 'One day too many. Count the first day after you opened it as one.' },
      { text: date(last - 1), why: 'It is still fine on that day, and on one more.' },
      { text: date(last + 4), why: 'Both of the limits have passed by then.' },
    ],
    method: [`Opened on ${date(open)}, plus ${said} days: ${date(open + within)}.`, `Use by: ${date(useBy)}.`, 'Take the earlier of the two.'],
  });
}

function frozen(level: Level, r: Random, id: string): ChoiceQuestion {
  const today = r.int(0, 6);
  const [what, the] = r.pick([['chicken', 'the chicken'], ['mince', 'the mince'], ['fish', 'the fish']]);
  const kind = r.pick(level === 2 ? ['late', 'today', 'side'] : ['again', 'late', 'cooked']);
  if (kind === 'late')
    return verdict('frozen', level, id, [`You moved some ${what} from the freezer to the fridge on ${day(today - 3)}. By ${day(today - 2)} morning it was soft all the way through. It is now ${day(today)} evening.`], `What do you do with ${the}?`, 'bin',
      { eat: 'Once it has defrosted, it goes off like fresh food. You have one day to cook it, and this has had more than two.', freeze: 'Don\'t freeze raw meat or fish again once it has defrosted. It is past its day as well.', bin: 'You have one day to cook it once it has defrosted. It is well past that.' },
      ['Defrost it in the fridge, and cook it within one day of it being soft.'], undefined, undefined, COOK);
  if (kind === 'today')
    return verdict('frozen', level, id, [`You moved some ${what} from the freezer to the fridge last night. It is ${day(today)} evening, and it is soft all the way through.`], `What do you do with ${the}?`, 'eat',
      { eat: 'It defrosted in the fridge, and it has been less than a day. Cook it well tonight.', freeze: 'Don\'t freeze it again while it is raw. Cook it, and then you can freeze the meal.', bin: 'You did it the right way, and it is ready. Cook it tonight.' },
      ['Defrost it in the fridge, and cook it within one day of it being soft.'], undefined, undefined, COOK);
  if (kind === 'side')
    return verdict('frozen', level, id, [`You left some frozen ${what} on the worktop this morning. It is ${day(today)} evening, and it is warm and soft.`], `What do you do with ${the}?`, 'bin',
      { eat: 'It has been warm for hours, which is when germs grow fastest. Cooking doesn\'t always undo that.', freeze: 'Freezing it stops germs from growing. They would all still be there.', bin: 'It has been warm for hours. Next time, leave it in the fridge overnight.' },
      ['Defrost food in the fridge, or in a microwave just before you cook it.'], undefined, undefined, COOK);
  if (kind === 'cooked')
    return verdict('frozen', level, id, [`You defrosted some ${what} in the fridge, and cooked it in a big curry tonight. There is too much for the next two days.`], 'What do you do with what is left?', 'freeze',
      { eat: 'That is fine for some of it. What you can\'t eat in two days would be wasted.', freeze: 'It was frozen raw, and now it is cooked, so it can be frozen again. When it comes out, heat it up once.', bin: 'Cooking it makes it a new meal. There is no need to waste it.' },
      ['Raw, defrosted, cooked: you can freeze it again once it is cooked.'], 'eat');
  return verdict('frozen', level, id, [`You took some ${what} out of the freezer last night, and it defrosted in the fridge. Now your plans have changed. You are out tonight and tomorrow.`], `What is the best thing to do with ${the}?`, 'eat',
    { eat: 'Do it before you go. Once it is cooked, you have two days in the fridge, or it can go back in the freezer.', freeze: 'Not while it is raw. Cook it first, and then you can freeze it.', bin: 'You have time to save it. Cook it first, and decide after that.' },
    ['Raw, defrosted, cooked: you can freeze it again once it is cooked.'], undefined, undefined, 'Cook it now');
}

/** Four things with different rules: which one has to be eaten first? */
function first(level: Level, r: Random, id: string): ChoiceQuestion {
  const month = r.pick(MONTHS);
  const today = r.int(10, 20);
  const date = (n: number) => `${n} ${month}`;
  const [meat, meal] = [r.pick(['Chicken', 'Mince', 'Fish']), r.pick(MEALS)];
  const [jar] = r.pick(OPENED.slice(1, 5));
  const left = r.shuffle([0, 1, 2, 3]);
  const within = Math.max(3, left[2] + 1);
  const made = today - 2 + Math.min(left[1], 2);
  // Each one's last safe day.
  const lasts = [
    { name: `${meat}`, label: `Use by ${date(today + left[0])}`, last: today + left[0], why: `Its use by date is ${date(today + left[0])}.` },
    { name: `Cooked ${meal}`, label: `You made it on ${date(made)}`, last: made + 2, why: `Leftovers keep for two days: until ${date(made + 2)}.` },
    { name: `${jar[0].toUpperCase()}${jar.slice(1)}`, label: `Opened ${date(today + left[2] - within)}. Eat within ${wide(within)} days of opening`, last: today + left[2], why: `Opened on ${date(today + left[2] - within)}, and good for ${wide(within)} days: until ${date(today + left[2])}.` },
    { name: 'Carrots', label: `Best before ${date(today - r.int(1, 3))}. They look fine`, last: today + 20, why: 'Best before is about quality. They can wait, as long as they look fine.' },
  ];
  const soonest = Math.min(...lasts.map((x) => x.last));
  const firsts = lasts.filter((x) => x.last === soonest);
  // Two on the same day would have two right answers.
  if (firsts.length > 1) return first(level, r, id);
  const rows = r.shuffle(lasts);
  return {
    kind: 'choice', id, game: 'fridge', skill: 'first', level,
    scene: [`It is ${date(today)}. You want to waste nothing.`],
    table: { caption: 'In your fridge', head: ['Food', 'What you know'], rows: rows.map((x) => [x.name, x.label]) },
    ask: 'Which one do you have to eat first?',
    options: rows.map((x) => ({ text: x.name, why: x === firsts[0] ? `${x.why} Nothing else runs out as soon.` : x.why, call: x === firsts[0] ? 'best' : 'risky' })),
    method: ['Find the last safe day for each one, and eat the earliest first.', 'Use by is a day to obey. Best before is a guess at when it stops being at its best.'],
  };
}

const makers: Record<string, (level: Level, r: Random, id: string) => ChoiceQuestion> = { dates, leftovers, opened, frozen, first };
export const makeFridge = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => makers[skill](level, r, id);
