// The minimum wage, in pence an hour, by when each rate starts. The government sets the next
// year's each autumn: add it here, and in the lesson for Rights, Pay (src/lib/lessons.ts).
// Source: https://www.gov.uk/national-minimum-wage-rates

export interface Wages {
  /** The first day of these rates. */
  from: string;
  /** 21 or over. */
  adult: number;
  /** 18 to 20. */
  young: number;
  /** Under 18, and over school leaving age. */
  under18: number;
}

export const WAGES: Wages[] = [
  { from: '2026-04-01', adult: 1271, young: 1085, under18: 800 },
  { from: '2027-04-01', adult: 1321, young: 1127, under18: 831 },
];

/** The rates on a day. */
export const wagesOn = (now = new Date()): Wages => WAGES.filter((w) => new Date(`${w.from}T00:00`) <= now).at(-1) ?? WAGES[0];
