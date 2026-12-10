// The course content the platform serves, as made by server/scripts/import-content.ts
// from the web app's YAML scenarios and lesson files. Read-only at run time.
//
// An episode is one of a course's modules. A season (where the web app defines one)
// lists a course's episodes in the order a class releases them.

import { readFileSync } from 'node:fs';

export type Call = 'best' | 'okay' | 'risky';
export type AgeBand = 'under13' | '13to15' | '16to17' | 'adult';
/** The youngest age band an organisation or a course is set to. */
export type OrgAgeBand = '13+' | '16+' | 'adult';

export interface Option {
  /** Its place in the source file. Attempts record this, never the place on screen. */
  index: number;
  text: string;
  call: Call;
  why: string;
}

export interface Scenario {
  id: string;
  course: string;
  module: string;
  title: string;
  situation: string;
  question: string;
  options: Option[];
  /** The fixed order the options are shown in, as source indexes. */
  order: number[];
  principle: string;
}

export interface KeyWord {
  term: string;
  meaning: string;
}

export interface Module {
  id: string;
  name: string;
  blurb: string;
  /** Sex education, as the RSE guidance defines it, so a school can switch it off for a withdrawn pupil. */
  sexEducation: boolean;
  /** The youngest age this module is written for. */
  minAge: number;
  scenarios: string[];
  words: KeyWord[];
  learned: { from: string; text: string }[];
}

export interface Course {
  id: string;
  name: string;
  group: string;
  minAge: number;
  modules: Module[];
}

export interface Season {
  id: string;
  name: string;
  course: string;
  episodes: string[];
}

export interface Content {
  version: string;
  courses: Course[];
  scenarios: Record<string, Scenario>;
  seasons: Season[];
}

export function loadContent(path: string): Content {
  return JSON.parse(readFileSync(path, 'utf8')) as Content;
}

const bandAge: Record<OrgAgeBand, number> = { '13+': 13, '16+': 16, adult: 18 };
const userAge: Record<AgeBand, number> = { under13: 0, '13to15': 13, '16to17': 16, adult: 18 };

/** The age a user's band starts at, for comparing with a course's or module's minimum. */
export const ageOf = (band: AgeBand) => userAge[band];
/** The age an organisation's band starts at. */
export const orgAgeOf = (band: OrgAgeBand) => bandAge[band];

export interface Visibility {
  /** Courses the organisation has hidden for everyone in it. */
  hiddenCourses: string[];
  /** The organisation's age band; courses and modules for older ages are left out. */
  orgAge: number;
  /** The user's own age, where known. */
  userAge: number;
  /** Leave out sex education modules (a pupil whose parent has withdrawn them). */
  withdrawnFromSexEducation: boolean;
}

/**
 * The catalogue as one person may see it. Hidden courses disappear entirely, as do
 * courses and modules written for older ages, and sex education modules for a pupil
 * withdrawn from them.
 */
export function visibleCourses(content: Content, v: Visibility): Course[] {
  const age = Math.min(v.orgAge, v.userAge);
  return content.courses
    .filter((course) => !v.hiddenCourses.includes(course.id) && course.minAge <= age)
    .map((course) => ({
      ...course,
      modules: course.modules.filter((m) => m.minAge <= age && !(v.withdrawnFromSexEducation && m.sexEducation)),
    }))
    .filter((course) => course.modules.length > 0);
}

/** A scenario is visible if its module is in the visible catalogue. */
export function canSeeScenario(courses: Course[], scenarioId: string): boolean {
  return courses.some((course) => course.modules.some((m) => m.scenarios.includes(scenarioId)));
}

export function moduleOf(content: Content, courseId: string, moduleId: string): Module | undefined {
  return content.courses.find((c) => c.id === courseId)?.modules.find((m) => m.id === moduleId);
}
