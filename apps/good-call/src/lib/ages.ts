// Everyone sees the questions written for their age, and nothing says who else sees what.
// Each question names the ages it is for (`minAge`, and `maxAge` when an older version of
// the same situation takes over; see src/content.config.ts). The website, the app and the
// school platform all use these rules, so a question reaches the same ages everywhere.
// To confirm with a reviewer before schools use it.

/** The age groups. A visitor's comes from their date of birth: they never pick one. */
export const AGE_BANDS = [
  { id: '13to15', label: '13 to 15', age: 13 },
  { id: '16to17', label: '16 or 17', age: 16 },
  { id: 'adult', label: '18 or over', age: 18 },
] as const;

export type AgeBand = (typeof AGE_BANDS)[number]['id'];

export const isAgeBand = (value: unknown): value is AgeBand => AGE_BANDS.some((band) => band.id === value);

/** The youngest age in a group: 13, 16 or 18. */
export const ageOf = (band: AgeBand): number => AGE_BANDS.find((b) => b.id === band)!.age;

export interface Ages {
  /** The youngest age it is for. */
  minAge: number;
  /** The oldest, when people older than that get another version. */
  maxAge?: number;
}

/** Whether something is for a visitor of this age (13, 16 or 18, as ageOf gives it). */
export const suits = (ages: Ages, age: number): boolean => ages.minAge <= age && (ages.maxAge === undefined || age <= ages.maxAge);

/** Before a visitor has said their age (a browser that blocks storage can't be asked), they are shown what adults see. */
export const UNKNOWN_AGE = 18;

/** Every age group these questions reach, as 13, 16 and 18. */
export const agesOf = (list: readonly Ages[]): number[] => AGE_BANDS.map((band) => band.age).filter((age) => list.some((item) => suits(item, age)));

/** The same, as written into a page: data-ages="13 16". The stylesheet hides it from everyone else. */
export const agesText = (list: readonly Ages[]): string => agesOf(list).join(' ');

/** For parents, schools and staff only: "Ages 13+", or "Ages 13 to 17". */
export function ageLabel(list: readonly Ages[]): string {
  const min = Math.min(...list.map((item) => item.minAge));
  const max = list.some((item) => item.maxAge === undefined) ? undefined : Math.max(...list.map((item) => item.maxAge!));
  return max === undefined ? `Ages ${min}+` : `Ages ${min} to ${max}`;
}

// ---------------------------------------------------------------- from a date of birth
//
// The website and the app ask for a date of birth and work out the group from it, because
// a button that says "18 or over" is one tap for anyone. What is kept is the group and, for
// someone under 18, the day they move up to the next one. That day is their birthday, so it
// counts as personal: it stays on their device, and a school never gets it.
//
// Saying an age is not proof of it, so nothing that needs proof may rest on this alone
// (the community stays closed until there is a real check). What it does is stop someone
// changing age on a whim, or trying dates until one works: see LOCKED_DAYS and WAIT_KEY.

/** The free version is for this age and over. */
export const YOUNGEST = 13;

const pad = (n: number) => String(n).padStart(2, '0');
/** A day as YYYY-MM-DD, by the visitor's own clock. */
export const isoDay = (date: Date): string => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** The month someone typed, as a number or a name: "3", "03", "Mar" or "March". */
function monthOf(text: string): number {
  if (/^\d{1,2}$/.test(text)) return Number(text);
  return /^[a-z]{3,9}$/i.test(text) ? MONTHS.indexOf(text.slice(0, 3).toLowerCase()) + 1 : 0;
}

/** The date of birth typed into the three boxes, if it is a real day someone alive could have been born on. */
export function readBirth(day: string, month: string, year: string, today = new Date()): Date | undefined {
  const [d, m, y] = [day.trim(), month.trim(), year.trim()];
  if (!/^\d{1,2}$/.test(d) || !/^\d{4}$/.test(y)) return undefined;
  const born = new Date(Number(y), monthOf(m) - 1, Number(d));
  const real = born.getFullYear() === Number(y) && born.getMonth() === monthOf(m) - 1 && born.getDate() === Number(d);
  return real && born <= today && today.getFullYear() - born.getFullYear() <= 120 ? born : undefined;
}

/** What to say when the three boxes aren't a date someone could have been born on. */
export const birthError = ({ day, month, year }: { day: string; month: string; year: string }): string =>
  day.trim() && month.trim() && year.trim() ? "That date doesn't look right. Check the day, month and year." : 'Fill in the day, month and year.';

/** A birthday, as a day. Someone born on 29 February has theirs on 1 March in other years, as the law in England has it. */
const birthday = (born: Date, age: number): Date => new Date(born.getFullYear() + age, born.getMonth(), born.getDate());

/** How old someone is, in whole years. */
export function yearsOld(born: Date, today = new Date()): number {
  const years = today.getFullYear() - born.getFullYear();
  return birthday(born, years) <= today ? years : years - 1;
}

/** The age group for someone this old; none below 13. */
export const bandFor = (years: number): AgeBand | undefined => [...AGE_BANDS].reverse().find((band) => years >= band.age)?.id;

/** What is kept of an age: the group, and for someone who will move up, the day they do. */
export interface KeptAge {
  age: AgeBand;
  /** The day they move up to the next group, YYYY-MM-DD: their 16th or 18th birthday. */
  until?: string;
  /** The day they last moved themselves up a group by giving another date, YYYY-MM-DD. */
  raised?: string;
}

/** The group for a date of birth; none if they are under 13. */
export function ageFrom(born: Date, today = new Date()): KeptAge | undefined {
  const age = bandFor(yearsOld(born, today));
  if (!age) return undefined;
  const next = AGE_BANDS.find((band) => band.age > ageOf(age));
  return next ? { age, until: isoDay(birthday(born, next.age)) } : { age };
}

/** The same, once birthdays since it was kept have been counted: a visitor moves up by themselves. */
export function ageNow<Kept extends KeptAge>(kept: Kept, today = new Date()): Kept {
  if (!kept.until || kept.until > isoDay(today)) return kept;
  const next = AGE_BANDS.find((band) => band.age > ageOf(kept.age));
  const { until, ...rest } = kept;
  if (!next) return rest as Kept;
  const after = AGE_BANDS.find((band) => band.age > next.age);
  const moved = { ...rest, age: next.id } as Kept;
  // From 16 to 18 is two birthdays on. Someone away for years moves up twice.
  return after ? ageNow({ ...moved, until: `${Number(until.slice(0, 4)) + after.age - next.age}${until.slice(4)}` }, today) : moved;
}

/** After moving up a group by giving another date, it can't be done again for this many days. */
export const LOCKED_DAYS = 30;

const daysAfter = (day: string, days: number): string => {
  const [y, m, d] = day.split('-').map(Number);
  return isoDay(new Date(y, m - 1, d + days));
};

/** Said when it is too soon to move up again. */
export const lockedText = (until: string): string =>
  `You moved up an age group not long ago. You can do it again on ${new Date(`${until}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}.`;

/** What happens when a visitor gives a date of birth to change their age. */
export type AgeChange =
  /** They are in the right group already. */
  | { result: 'same'; kept: KeptAge }
  | { result: 'changed'; kept: KeptAge }
  /** They moved themselves up not long ago: not again until this day. */
  | { result: 'locked'; until: string }
  /** The date makes them younger than 13. */
  | { result: 'young' };

/** Moving to a younger group is always allowed; to an older one, once in LOCKED_DAYS. */
export function changeAge(current: KeptAge, born: Date, today = new Date()): AgeChange {
  const next = ageFrom(born, today);
  if (!next) return { result: 'young' };
  const { raised } = current;
  if (next.age === current.age) return { result: 'same', kept: { ...next, ...(raised ? { raised } : {}) } };
  if (ageOf(next.age) < ageOf(current.age)) return { result: 'changed', kept: { ...next, ...(raised ? { raised } : {}) } };
  const free = raised ? daysAfter(raised, LOCKED_DAYS) : '';
  if (free > isoDay(today)) return { result: 'locked', until: free };
  return { result: 'changed', kept: { ...next, raised: isoDay(today) } };
}

/** Kept when a date makes someone too young, so another date can't be tried straight away: the day it can, YYYY-MM-DD. */
export const WAIT_KEY = 'gc-wait';
/** That day: tomorrow, so a slip of the finger is not for good. */
export const waitUntil = (today = new Date()): string => daysAfter(isoDay(today), 1);
export const mustWait = (saved: string | null, today = new Date()): boolean => Boolean(saved && /^\d{4}-\d\d-\d\d$/.test(saved) && saved > isoDay(today));
