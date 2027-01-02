// Ideas of what to search for, typed out in the empty search box, on the website
// (src/scripts/search.ts) and in the app (components/SearchBox.tsx).
//
// Each is in the words people use. Only the ones that find something for the person looking
// are shown, so nobody is sent to a space that is switched off, locked or for older people.
// It stops as soon as the box is used, and after one round, so nothing keeps moving beside
// what someone is reading. With reduced motion, one idea is there and stays still.

export const IDEAS = [
  'day trading',
  'theory test',
  'exam stress',
  'making friends',
  'first payslip',
  'getting over an ex',
  'start a business',
  'saturday job',
  'is this a scam',
  'build an app',
  "can't sleep",
  'road signs',
  'council tax',
  'missing parcel',
  'warning lights',
  'asking someone out',
  'missing home',
  'budgeting',
  'interview nerves',
  'public speaking',
  'first aid',
  'adhd',
  'fake photos',
  'get rich quick',
  'learn to code',
  'peer pressure',
  'making a decision',
  'driving test',
  'apprenticeship',
  'renting a flat',
  'using AI well',
  'seeing a doctor',
  'passport',
  'stop and search',
  'toothache',
  'spots',
  'writing an essay',
  'periods',
  'cover letter',
  'hacked account',
  'credit score',
  'climate change',
];

/** How many go by before it rests. */
export const ROUND = 8;

const LETTER = 60;
const READ = 1900;
const GAP = 350;

/** The ideas for one round, from a different place each time. `at` is from 0 up to 1. */
export function round(ideas: readonly string[], at: number): string[] {
  const from = Math.floor(at * ideas.length);
  return [...ideas.slice(from), ...ideas.slice(0, from)].slice(0, ROUND);
}

/** What the box says, and for how many milliseconds: a letter at a time, a rest to read it, then the next. The last one stays. */
export function* typing(ideas: readonly string[]): Generator<{ text: string; ms: number }> {
  for (const [i, idea] of ideas.entries()) {
    for (let n = 1; n < idea.length; n++) yield { text: idea.slice(0, n), ms: LETTER };
    yield { text: idea, ms: READ };
    if (i < ideas.length - 1) yield { text: '', ms: GAP };
  }
}

/** As the box says it. */
export const saying = (text: string): string => `Try ${text}`;
