// The content the platform serves, as made by server/scripts/import-content.ts from the
// website's own files. Read-only at run time.
//
// A space (Relationships) holds groups (Consent), and a group holds modules (Touch). In
// the API and the database a group is a "course" and a module an "episode": names that
// pupils and staff never see.
//
// Each question says which ages it is for, so everyone in a class gets the version written
// for them. The same rules decide what the website and the app show without an account.

import { readFileSync } from 'node:fs';

export type Call = 'best' | 'okay' | 'risky';
export type AgeBand = 'under13' | '13to15' | '16to17' | 'adult';
/** The youngest age band an organisation is set to. */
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
  /** The youngest age it is for, and the oldest where older people get another version. */
  minAge: number;
  maxAge?: number;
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
  /** One word. */
  name: string;
  /** The longer name, for staff. */
  full: string;
  blurb: string;
  /** Sex education, as the RSE guidance defines it, so a school can switch it off for a withdrawn pupil. */
  sexEducation: boolean;
  /** Something a pupil might not want known, so a teacher is never told how one pupil did in it. */
  private?: boolean;
  /** The youngest age with something in this module. */
  minAge: number;
  scenarios: string[];
  words: KeyWord[];
  /** Lines to remember, each from the question (its file name) that teaches it. */
  learned: { from: string; text: string }[];
}

export interface Course {
  id: string;
  name: string;
  full: string;
  /** The space it is in: relationships, money, work, parenting or equality. */
  space: string;
  spaceName: string;
  minAge: number;
  modules: Module[];
}

export interface Content {
  version: string;
  courses: Course[];
  scenarios: Record<string, Scenario>;
}

export function loadContent(path: string): Content {
  return JSON.parse(readFileSync(path, 'utf8')) as Content;
}

const bandAge: Record<OrgAgeBand, number> = { '13+': 13, '16+': 16, adult: 18 };
const userAge: Record<AgeBand, number> = { under13: 0, '13to15': 13, '16to17': 16, adult: 18 };

/** The age a user's band starts at, for comparing with the ages a question is for. */
export const ageOf = (band: AgeBand) => userAge[band];
/** The age an organisation's band starts at. */
export const orgAgeOf = (band: OrgAgeBand) => bandAge[band];

export interface Visibility {
  /** Courses the organisation has hidden for everyone in it. */
  hiddenCourses: string[];
  /** The organisation's age band: nobody in it sees anything written for older ages. */
  orgAge: number;
  /** The user's own age, where known. */
  userAge: number;
  /** Leave out sex education modules (a pupil whose parent has withdrawn them). */
  withdrawnFromSexEducation: boolean;
}

/** How many lines to remember a module ends with, as on the website (src/lib/takeaways.ts). */
const LEARNED_SHOWN = 3;

/** Whether a question is written for someone of this age. */
export const suits = (q: { minAge: number; maxAge?: number }, age: number) => q.minAge <= age && (q.maxAge === undefined || age <= q.maxAge);

const made = new WeakMap<Content, Map<string, Course[]>>();
/** Catalogues kept for reuse: one for each age and school setting, so a few cover everyone. */
const KEPT = 500;

/**
 * The catalogue as one person may see it: the questions written for their age, in the
 * modules that still have some. Hidden groups disappear entirely, as do sex education
 * modules for a pupil withdrawn from them. Shared between requests: don't change it.
 */
export function visibleCourses(content: Content, v: Visibility): Course[] {
  const age = Math.min(v.orgAge, v.userAge);
  const key = JSON.stringify([age, v.withdrawnFromSexEducation, [...v.hiddenCourses].sort()]);
  let kept = made.get(content);
  if (!kept) made.set(content, (kept = new Map()));
  let courses = kept.get(key);
  if (!courses) {
    if (kept.size >= KEPT) kept.clear();
    kept.set(key, (courses = makeCourses(content, age, v)));
  }
  return courses;
}

function makeCourses(content: Content, age: number, v: Visibility): Course[] {
  return content.courses
    .filter((course) => !v.hiddenCourses.includes(course.id))
    .map((course) => ({
      ...course,
      modules: course.modules
        .filter((m) => !(v.withdrawnFromSexEducation && m.sexEducation))
        .map((m) => forAge(content, m, age))
        .filter((m) => m.scenarios.length > 0),
    }))
    .filter((course) => course.modules.length > 0);
}

/** A module with only the questions, and the lines to remember, written for someone of this age. */
function forAge(content: Content, module: Module, age: number): Module {
  const scenarios = module.scenarios.filter((id) => suits(content.scenarios[id], age));
  const slugs = new Set(scenarios.map((id) => id.split('/').pop()));
  return { ...module, scenarios, learned: module.learned.filter((line) => slugs.has(line.from)).slice(0, LEARNED_SHOWN) };
}

/** Whether a question is in someone's catalogue. */
export function canSeeScenario(courses: Course[], scenarioId: string): boolean {
  return courses.some((course) => course.modules.some((m) => m.scenarios.includes(scenarioId)));
}

/** Whether a question is in a module that is private to the pupil. */
export function isPrivate(content: Content, scenarioId: string): boolean {
  const s = content.scenarios[scenarioId];
  return Boolean(s && moduleOf(content, s.course, s.module)?.private);
}

export function moduleOf(content: Content, courseId: string, moduleId: string): Module | undefined {
  return content.courses.find((c) => c.id === courseId)?.modules.find((m) => m.id === moduleId);
}
