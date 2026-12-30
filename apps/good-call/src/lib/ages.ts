// Everyone sees the questions written for their age, and nothing says who else sees what.
// Each question names the ages it is for (`minAge`, and `maxAge` when an older version of
// the same situation takes over; see src/content.config.ts). The website, the app and the
// school platform all use these rules, so a question reaches the same ages everywhere.
// To confirm with a reviewer before schools use it.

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
