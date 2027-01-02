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
  'a about am an and any are as at be been can cant could did do does doesnt dont for from get gets getting going got had has have having he her him his how i if im in is it its ive me much my of on one or our shall she should so some that the their them then there they this to was we were what whats when where which who why will with would you your youre'.split(' '),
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

  const trouble = Boolean(helpFor(query));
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
/** Everyone is told these, whatever the trouble is. */
const DANGER = "If you're in danger, call 999, or your own country's emergency number.";
const ABROAD = 'Not in the UK? Find a free helpline near you at findahelpline.com.';

export interface Help {
  id: string;
  title: string;
  text: string[];
}

/**
 * Who to call, for what was typed. The first that fits is shown, so the one for anything
 * comes last. The numbers are from GOV.UK, the NHS and the helplines' own pages, read on
 * 1 January 2027.
 */
const HELP: (Help & { when: RegExp[] })[] = [
  {
    id: 'medical',
    title: 'Is it happening now? Ring 999',
    when: [
      /\b(?:cant|cannot|can not|struggling to|hard to) breathe\b/,
      /\b(?:not|stopped|isnt) breathing\b/,
      /\bchest (?:pains?|hurts)\b/,
      /\bheart attack\b/,
      /\bhaving a (?:stroke|seizure|fit)\b/,
      /\bunconscious\b/,
      /\bwont wake(?: up)?\b/,
      /\b(?:is|hes|shes|im|someones) choking\b/,
      /\bthroat (?:is )?(?:swelling|swollen|closing)\b/,
      /\bbleeding (?:a lot|badly|heavily)\b/,
      /\bwont stop bleeding\b/,
    ],
    text: [
      "Can't breathe? Chest pain? Somebody who won't wake up? Call 999 now, and they'll tell you what to do.",
      "It can't wait, but it isn't life or death? Call 111, day or night.",
      "Not in the UK? Call your own country's emergency number.",
    ],
  },
  {
    id: 'home',
    title: 'Help with abuse from a partner or family',
    when: [
      /\bdomestic (?:abuse|violence)\b/,
      /\bcoerci(?:ve|on)\b/,
      /\bcontrolling (?:partner|boyfriend|girlfriend|husband|wife|relationship|parents?|behaviou?r)\b/,
      /\b(?:partner|boyfriend|girlfriend|husband|wife|ex|he|she) (?:is |keeps )?(?:control(?:s|ling)|threaten(?:s|ing)) me\b/,
      /\babusive (?:partner|boyfriend|girlfriend|husband|wife|relationship|home|parents?)\b/,
    ],
    text: [
      "If you're in danger, call 999. If you can't speak, press 55 on a mobile.",
      'In England, the National Domestic Abuse Helpline is free, day or night, on 0808 2000 247. Scotland: 0800 027 1234. Wales: 0808 80 10 100. Northern Ireland: 0808 802 1414.',
      "There is a line for men on 0808 801 0327, and one for LGBT+ people on 0800 999 5428. If you're under 19, Childline is free on 0800 1111.",
      ABROAD,
    ],
  },
  {
    id: 'marriage',
    title: 'Help with a forced marriage',
    when: [/\bforced marriage\b/, /\bforc(?:e|ed|ing) (?:me |him |her |them )?(?:to marry|into (?:a )?marriage)\b/, /\bmade to marry\b/, /\bhonou?r (?:based|abuse|violence|killing)\b/],
    text: [
      "You choose who you marry, when, and whether you do. If you're in danger, call 999.",
      "The Forced Marriage Unit gives free advice, and can help you to find somewhere safe. Call 020 7008 0151 on a weekday, or 020 7008 5000 at other times.",
      "Already abroad? Call +44 20 7008 0151. If you're under 19 and in the UK, Childline is free on 0800 1111.",
    ],
  },
  {
    id: 'stalking',
    title: 'Help with stalking',
    when: [/\bstalk(?:ing|er|ers|ed|s)?\b/, /\b(?:following|watching|tracking) me\b/, /\bwont leave me alone\b/],
    text: [
      "Being followed, watched or messaged again and again is a crime. If you're in danger, call 999. If not, call the police on 101.",
      'The National Stalking Helpline gives advice on weekdays, on 0808 802 0300.',
      ABROAD,
    ],
  },
  {
    id: 'eating',
    title: 'Help with eating',
    when: [/\beating disorders?\b/, /\banorexi/, /\bbulimi/, /\bbinge ?eat/, /\barfid\b/, /\b(?:scared|afraid) (?:to eat|of (?:food|eating))\b/, /\bcant stop eating\b/, /\bstarv(?:e|ing) my ?self\b/],
    text: [
      "Anyone can have trouble with food, whatever they weigh. Most people can recover with treatment, so see a GP as soon as you can.",
      'The charity Beat listens in confidence, on 0808 801 0677.',
      'If you feel very ill, call 111, or 999 in an emergency.',
      ABROAD,
    ],
  },
  {
    id: 'gangs',
    title: 'Help with getting out',
    when: [/\bcounty lines?\b/, /\bgangs?\b/, /\b(?:made|make|making|forced|forcing) me (?:to )?(?:sell|carry|deliver|hold)\b/, /^(?!.*\b(?:dog|cat|pet|hair)s?\b).*\bgroom(?:ed|ing|er)\b/, /\bexploit(?:ed|ing|ation)\b/],
    text: [
      "If someone is using you, it isn't your fault, and you can get out. If you're in danger, call 999.",
      "Call or text Missing People on 116 000. It's free, and you don't have to give your name.",
      "If you're under 19, Childline is free on 0800 1111.",
      ABROAD,
    ],
  },
  {
    id: 'nowhere',
    title: 'Somewhere to sleep tonight',
    when: [/\bnowhere to (?:live|sleep|stay|go)\b/, /\bkick(?:ed|ing)? (?:me )?out\b/, /\bthrown out of (?:my )?home\b/, /\bsleeping rough\b/, /\brun(?:ning)? away\b/, /\bran away\b/, /\bhomeless(?:ness)?\b/],
    text: [
      "Tell your council today. They have a duty to help people who are homeless, or about to be. If you're in danger, call 999.",
      "In England, Shelter's free line is open on weekdays, on 0808 800 4444. If you're 16 to 25, Centrepoint can help too, on 0808 800 0661.",
      "Thinking of leaving home, or already away? Call or text Missing People on 116 000. It's free, and you don't have to give your name.",
      ABROAD,
    ],
  },
  {
    id: 'gambling',
    title: 'Help with gambling',
    when: [/\bgambling (?:addiction|problems?|help)\b/, /\baddicted to (?:gambling|betting)\b/, /\bcant stop (?:gambling|betting)\b/],
    text: ['The National Gambling Helpline is free, day or night, on 0808 8020 133. You can call about yourself or somebody else.', ABROAD],
  },
  {
    id: 'now',
    title: 'Talk to someone now',
    when: TROUBLE,
    text: [
      DANGER,
      'Samaritans listen for free, day or night, on 116 123. If you are under 19, Childline is free on 0800 1111.',
      "If you can't talk out loud, text SHOUT to 85258.",
      ABROAD,
    ],
  },
];
export const helpCards: Help[] = HELP;
export const helpFor = (query: string): Help | undefined => {
  const text = split(query).join(' ');
  return HELP.find(({ when }) => when.some((pattern) => pattern.test(text)));
};
