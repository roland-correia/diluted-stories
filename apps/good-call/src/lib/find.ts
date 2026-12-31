// How Search matches what someone types, for the website (src/scripts/search.ts) and the app
// (screens/Search.tsx), so that both find the same things. Nothing typed is kept or sent.
//
// People don't search in our words. So plurals and small words don't matter, a slip in the
// spelling is put right ("interveiw"), and a whole question finds the closest things.

/** One thing that can be found. The first words, its name, count for the most. */
export interface Findable {
  /** All of its words, each with a space before and after. */
  words: string;
  /** Only the words of its name. */
  name: string;
}

/** Lower case, without accents, apostrophes or punctuation. */
const plain = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f'’]/g, '');
const split = (text: string) => plain(text).split(/[^a-z0-9]+/).filter(Boolean);
/** "Pre-school" is kept as "pre", "school" and "preschool". */
const wordsOf = (text: string) => [...split(text), ...(plain(text).match(/[a-z0-9]+(?:-[a-z0-9]+)+/g) ?? []).map((word) => word.replace(/-/g, ''))];

export const findable = (name: string, ...more: string[]): Findable => ({ name: ` ${wordsOf(name).join(' ')} `, words: ` ${wordsOf([name, ...more].join(' . ')).join(' ')} ` });

/** Words that say nothing about the subject: "how do i ask for a day off" is "ask", "day" and "off". */
const SMALL = new Set(
  'a about am an and any are as at be been can cant could did do does doesnt dont for from get gets getting got had has have having he her him his how i if im in is it its ive me much my of on one or our shall she should so some that the their them then there they this to was we were what whats when where which who why will with would you your youre'.split(' '),
);

/** Words that say what someone wants of a subject. They only count alone: "debt help" is "debt". */
const ASKING = new Set('advice best good guide help info information know need please tips today tomorrow want way ways'.split(' '));

/** The ways a typed word is looked for: as it is, one of it when it says many, and "babies" for "baby". */
function forms(term: string): string[] {
  const list = [term];
  if (term.length > 3 && /[^aeiou]y$/.test(term)) list.push(`${term.slice(0, -1)}ies`);
  if (term.length > 4 && term.endsWith('ies')) list.push(`${term.slice(0, -3)}y`);
  if (term.length > 4 && /(?:s|x|z|ch|sh)es$/.test(term)) list.push(term.slice(0, -2));
  if (term.length > 3 && /[^su]s$/.test(term)) list.push(term.slice(0, -1));
  return list;
}
/** A typed word has to start a word, so "cv" doesn't find "received", or "rent" find "parenting". */
const has = (words: string, term: string) => forms(term).some((form) => words.includes(` ${form}`));
/** The word itself, or many of it: "exam" is closer to "exams" than to "examples". */
const is = (words: string, term: string) => forms(term).some((form) => words.includes(` ${form} `) || words.includes(` ${form}s `));

/** How many letters have to change to turn one word into the other. Two swapped letters count once. */
function apart(a: string, b: string, limit: number): number {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let before: number[] = [];
  let last = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      row[j] = Math.min(row[j - 1] + 1, last[j] + 1, last[j - 1] + (same ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    if (Math.min(...row) > limit) return limit + 1;
    before = last;
    last = row;
  }
  return last[b.length];
}

/** The word someone probably meant, if it is close and starts with the same letter. */
function meant(term: string, vocabulary: string[]): string | undefined {
  const limit = term.length > 9 ? 2 : term.length > 4 ? 1 : 0;
  if (!limit) return undefined;
  let best: string | undefined;
  let least = limit + 1;
  for (const word of vocabulary) {
    if (word[0] !== term[0] || word.length < term.length - limit) continue;
    // Part of a word counts too, as it is matched while it is being typed.
    const whole = apart(term, word, limit);
    const start = word.length > term.length ? apart(term, word.slice(0, term.length), limit) + 0.5 : whole;
    const far = Math.min(whole, start);
    if (far < least) [least, best] = [far, word];
  }
  return best;
}

export interface Found<Item> {
  items: Item[];
  /** What was looked for instead, when the spelling was put right. */
  instead?: string;
}

/** The words worth looking for. None yet, while someone has only typed "how do i". */
const useful = (query: string) => {
  const terms = split(query).filter((term) => !SMALL.has(term));
  const subject = terms.filter((term) => !ASKING.has(term));
  return subject.length ? subject : terms;
};
export const asks = (query: string): boolean => useful(query).length > 0;

/** What matches, the closest first. Give it everything there is to find at once. */
export function find<Item extends Findable>(query: string, all: readonly Item[]): Found<Item> {
  let terms = useful(query);
  if (!terms.length) return { items: [] };
  // "Co-parenting" is one word, if anything knows it as one.
  const joined = useful(query.replace(/(?<=\w)-(?=\w)/g, ''));
  if (joined.length < terms.length && joined.every((term) => all.some(({ words }) => has(words, term)))) terms = joined;

  const trouble = needsHelp(query);
  let instead: string | undefined;
  if (!trouble && terms.some((term) => !all.some(({ words }) => has(words, term)))) {
    const vocabulary = [...new Set(all.flatMap(({ words }) => words.split(' ').filter((word) => word.length > 3)))];
    const right = terms.map((term) => (all.some(({ words }) => has(words, term)) ? term : (meant(term, vocabulary) ?? term)));
    if (right.join() !== terms.join()) [terms, instead] = [right, right.join(' ')];
  }

  // The start of a word is enough, as it may still be being typed. But next to other words, a
  // short one has to be the whole word: the "off" of "a day off" isn't the start of "offers".
  const fits = (words: string, term: string) => (terms.length > 1 && term.length < 4 ? is(words, term) : has(words, term));
  // The words together, as they were typed, are closer than the same words apart: "fake news".
  const phrase = ` ${terms.join(' ')} `;
  const counted = all.map((item) => ({ item, together: terms.length > 1 && item.words.includes(phrase), matched: terms.filter((term) => fits(item.words, term)).length, named: terms.filter((term) => fits(item.name, term)).length, near: terms.filter((term) => is(item.name, term)).length * 2 + terms.filter((term) => is(item.words, term)).length }));
  // Every word if anything has them all. If not, whatever has the most of them: two at least,
  // or one that is in its name, so "revision tips" finds Revision.
  const most = Math.max(0, ...counted.map(({ matched }) => matched));
  // Someone in trouble is shown who to call, and nothing that only half fits.
  if (most === 0 || (trouble && most < terms.length)) return { items: [] };
  return {
    items: counted
      .filter(({ matched, named }) => matched === most && (matched >= Math.min(terms.length, 2) || named > 0))
      .sort((a, b) => Number(b.together) - Number(a.together) || b.near - a.near || b.named - a.named)
      .map(({ item }) => item),
    ...(instead ? { instead } : {}),
  };
}

/** Words that may mean someone is in trouble now. Search shows who to call before anything else. */
const TROUBLE = [
  /\bsuicid/,
  /\bself ?harm/,
  /\boverdos/,
  /\b(?:kill|killing|hurt|hurting|harm|harming|cut|cutting) my ?self\b/,
  /\b(?:end|ending) (?:it all|my life)\b/,
  /\b(?:want to|wanna) die\b/,
  /\bdont want to (?:live|be here|be alive|wake up)\b/,
  /\b(?:hit|hits|hitting|hurt|hurts|hurting|beat|beats|beating|choke|choked|strangled) me\b/,
  /\b(?:scared|afraid|frightened) (?:to go|of going|to be|at) home\b/,
  /\bnot safe at home\b/,
  /\brap(?:e|ed)\b/,
  /\babus(?:e|ed|ing|ive)\b/,
  /\bassault/,
];
export const needsHelp = (query: string): boolean => {
  const text = split(query).join(' ');
  return TROUBLE.some((pattern) => pattern.test(text));
};
export const HELP_NOW = {
  title: 'Talk to someone now',
  text: [
    "If you're in danger, call 999, or your own country's emergency number.",
    'Samaritans listen for free, day or night, on 116 123. If you are under 19, Childline is free on 0800 1111.',
    "If you can't talk out loud, text SHOUT to 85258.",
    'Not in the UK? Find a free helpline near you at findahelpline.com.',
  ],
};
