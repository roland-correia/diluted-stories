// Who each course is written for: the youngest age, from each course's own note.
// The website, the app (free and school) and the school platform all read this file,
// so a course is shown to the same ages everywhere. To confirm with each course's
// reviewer before schools use it.

/** The age groups a visitor chooses from, as the website and the app ask them. */
export const AGE_BANDS = [
  { id: '13to15', label: '13 to 15', age: 13 },
  { id: '16to17', label: '16 or 17', age: 16 },
  { id: 'adult', label: '18 or over', age: 18 },
] as const;

export type AgeBand = (typeof AGE_BANDS)[number]['id'];

export const isAgeBand = (value: unknown): value is AgeBand => AGE_BANDS.some((band) => band.id === value);

/** The youngest age in a group: 13, 16 or 18. */
export const ageOf = (band: AgeBand): number => AGE_BANDS.find((b) => b.id === band)!.age;

/** Courses not named here are written for adults. */
export const DEFAULT_AGE = 18;

export const courseAge: Record<string, number> = {
  consent: 18,
  'respect-first': 13,
  online: 16,
  'online-teen': 13,
  racism: 18,
  scams: 13,
  interview: 16,
  administrator: 16,
  'customer-service': 16,
  'work-tests': 16,
};

/** Modules written for an older age than the rest of their course: `${course}/${module}`. */
export const moduleAge: Record<string, number> = {
  'respect-first/porn': 16,
  'respect-first/habit': 16,
};

export const minAgeOf = (course: string): number => courseAge[course] ?? DEFAULT_AGE;

export const moduleMinAge = (course: string, module: string): number => Math.max(minAgeOf(course), moduleAge[`${course}/${module}`] ?? 0);

/** The rating on a cover: "13+". */
export const ageBadge = (age: number): string => `${age}+`;

/** The rating written under a course's title: "Ages 13+". */
export const ageLabel = (age: number): string => `Ages ${age}+`;

/** "For ages 16 and over", for a course or module someone is too young for. */
export const ageNote = (age: number): string => `For ages ${age} and over`;
