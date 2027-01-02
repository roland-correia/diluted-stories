// The rules of the game layer: character options, points, streaks and achievements.
// Shared by the pages (to list things) and by the browser scripts (to work out
// what each visitor has earned). Everything is worked out from what is saved in
// the visitor's own browser; nothing is sent anywhere.

import { DEFAULT_CHARACTER } from './characters';

// ---------------------------------------------------------------- character

// The visitor picks one of the characters (src/lib/characters.ts), shown against a
// background colour of their choice.
export const backgrounds = ['#bfe6d5', '#c6d9f3', '#f8d3c2', '#ddd0f2', '#f6e2a8', '#d9dedb'] as const;

// Extra backgrounds earned through achievements.
export const bonusBackgrounds = {
  gold: { colour: '#d9b44a', achievement: 'deep-learner' },
  racing: { colour: '#004225', achievement: 'week-strong' },
} as const;

export interface Character {
  name: string;
  /** Which character: an id from src/lib/characters.ts. */
  cast: string;
  /** An index into `backgrounds`, or a key of `bonusBackgrounds`. */
  background: number | keyof typeof bonusBackgrounds;
}

export const defaultCharacter: Character = {
  name: '',
  cast: DEFAULT_CHARACTER,
  background: 0,
};

/** The name to show for a character that has not been named yet. */
export const FALLBACK_NAME = 'You';

// ---------------------------------------------------------------- points

// Points are earned by answering and by finishing modules, and for now they are
// simply collected. Turning them into real donations to charities is planned but
// not released: until it is, nothing on the site may suggest that points are donated.
export const POINTS = { best: 10, okay: 5, risky: 2, moduleComplete: 20, followThrough: 15, dailyMix: 10, weeklyChallenge: 20, recap: 10 } as const;

/** Questions a day that count as a good session: about five minutes. */
export const DAILY_GOAL = 5;

// ---------------------------------------------------------------- achievements

export interface Facts {
  answered: number;
  goodCalls: number;
  /** Spaces with at least one question answered. */
  spacesStarted: number;
  modulesCompleted: number;
  seconds: number;
  streak: number;
  /** The longest streak there has ever been, so a broken streak keeps its achievement. */
  bestStreak: number;
  /** Every point earned so far. */
  points: number;
  customised: boolean;
  /** Habits the visitor planned and then said they tried. */
  habitsDone: number;
  /** Days on which the daily mix of games was finished (src/lib/games/practice.ts). */
  mixes: number;
  /** Weekly challenges finished. */
  challenges: number;
}

export interface Achievement {
  id: string;
  name: string;
  /** What it takes, shown while it is still locked. */
  goal: string;
  /** Shown once it is unlocked. */
  praise: string;
  /** A small picture, drawn in the badge. */
  icon: 'spark' | 'target' | 'eye' | 'book' | 'books' | 'clock' | 'hourglass' | 'flame' | 'fire' | 'heart' | 'person' | 'compass' | 'check' | 'grid';
  test: (facts: Facts) => boolean;
}

export const achievements: Achievement[] = [
  {
    id: 'first-call',
    name: 'Starter',
    goal: 'Answer your first question.',
    praise: 'One down. That is how it starts.',
    icon: 'spark',
    test: (f) => f.answered >= 1,
  },
  {
    id: 'good-instincts',
    name: 'Instinct',
    goal: 'Make 10 good calls.',
    praise: 'Your judgement is getting sharper.',
    icon: 'target',
    test: (f) => f.goodCalls >= 10,
  },
  {
    id: 'sound-judgement',
    name: 'Judgement',
    goal: 'Make 50 good calls.',
    praise: 'Fifty times you made the call that respects everyone.',
    icon: 'eye',
    test: (f) => f.goodCalls >= 50,
  },
  {
    id: 'explorer',
    name: 'Explorer',
    goal: 'Start a module in 3 spaces.',
    praise: 'Curious about more than one corner of life.',
    icon: 'compass',
    test: (f) => f.spacesStarted >= 3,
  },
  {
    id: 'first-book',
    name: 'Finisher',
    goal: 'Finish a module.',
    praise: 'A whole module, start to finish.',
    icon: 'book',
    test: (f) => f.modulesCompleted >= 1,
  },
  {
    id: 'bookworm',
    name: 'Scholar',
    goal: 'Finish 10 modules.',
    praise: 'Ten modules, and it shows.',
    icon: 'books',
    test: (f) => f.modulesCompleted >= 10,
  },
  {
    id: 'time-well-spent',
    name: 'Timekeeper',
    goal: 'Spend 1 hour learning on Good Call.',
    praise: 'An hour of practice for the moments that count.',
    icon: 'clock',
    test: (f) => f.seconds >= 3600,
  },
  {
    id: 'deep-learner',
    name: 'Dedicated',
    goal: 'Spend 5 hours learning on Good Call.',
    praise: 'Five hours in. Unlocks a gold background for your character.',
    icon: 'hourglass',
    test: (f) => f.seconds >= 5 * 3600,
  },
  {
    id: 'on-a-roll',
    name: 'Momentum',
    goal: 'Learn on 3 days in a row.',
    praise: 'Three days running.',
    icon: 'flame',
    test: (f) => f.bestStreak >= 3,
  },
  {
    id: 'week-strong',
    name: 'Weeklong',
    goal: 'Learn on 7 days in a row.',
    praise: 'A full week. Unlocks a racing green background for your character.',
    icon: 'fire',
    test: (f) => f.bestStreak >= 7,
  },
  {
    id: 'point-collector',
    name: 'Collector',
    goal: 'Collect 500 points.',
    praise: 'Five hundred points, and counting.',
    icon: 'heart',
    test: (f) => f.points >= 500,
  },
  {
    id: 'follow-through',
    name: 'Follow-through',
    goal: 'Plan a habit at the end of a module, then try it.',
    praise: 'You turned a good call into something you did.',
    icon: 'check',
    test: (f) => f.habitsDone >= 1,
  },
  {
    id: 'warmed-up',
    name: 'Regular',
    goal: 'Finish the daily mix of games on 5 different days.',
    praise: 'Five short sessions. Little and often is what makes it stick.',
    icon: 'grid',
    test: (f) => f.mixes >= 5,
  },
  {
    id: 'challenger',
    name: 'Challenger',
    goal: 'Finish the weekly challenge in 4 different weeks.',
    praise: 'Four challenges, each on something different.',
    icon: 'target',
    test: (f) => f.challenges >= 4,
  },
  {
    id: 'make-it-yours',
    name: 'Original',
    goal: 'Choose your character.',
    praise: 'You look ready.',
    icon: 'person',
    test: (f) => f.customised,
  },
];

// ---------------------------------------------------------------- dates and streaks

/** Today's date in the visitor's own time zone, as YYYY-MM-DD. */
export function dayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** A day some days after another, both as YYYY-MM-DD. */
export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  // Midday, so a clock change never moves the date.
  return new Date(Date.UTC(y, m - 1, d + n, 12)).toISOString().slice(0, 10);
}

function previousDay(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d - 1));
}

/**
 * The current streak: consecutive learning days ending today, or ending yesterday
 * if today has not been counted yet (so the streak survives until the day is over).
 */
export function currentStreak(days: Set<string>, today = dayKey()): number {
  let day = days.has(today) ? today : previousDay(today);
  let streak = 0;
  while (days.has(day)) {
    streak += 1;
    day = previousDay(day);
  }
  return streak;
}

/** The longest run of consecutive learning days ever. */
export function longestStreak(days: Set<string>): number {
  let best = 0;
  for (const day of days) {
    // Only count from the first day of each run.
    if (days.has(previousDay(day))) continue;
    let length = 0;
    const [y, m] = day.split('-').map(Number);
    let d = Number(day.split('-')[2]);
    let key = day;
    while (days.has(key)) {
      length += 1;
      d += 1;
      key = dayKey(new Date(y, m - 1, d));
    }
    best = Math.max(best, length);
  }
  return best;
}

/** "2 hr 5 min", "12 min", or "Under a minute". */
export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  if (minutes < 1) return 'Under a minute';
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${minutes} min`;
  return rest === 0 ? `${hours} hr` : `${hours} hr ${rest} min`;
}
