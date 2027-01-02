// The shape of the app's content (src/content/), as server/scripts/app-content.ts
// makes it from the website's own files.

import type { SpaceId } from './website';

export type Call = 'best' | 'okay' | 'risky';

/** What Listen says: the recorded clips (pieces of sentences), and the same as text for the device's voice. */
export interface Speech {
  clips: string[][] | null;
  text: string[];
}

export interface Help {
  summary: string;
  lead: string;
  services: { name: string; detail: string; url: string }[];
}

/** Who something is written for (apps/good-call/src/lib/ages.ts). */
export interface Ages {
  minAge: number;
  maxAge?: number;
}

/** A question, as far as lists and Search need to know it. */
export interface QuestionInfo extends Ages {
  id: string;
  /** Its title and topic. */
  words: string;
}

export interface ModuleInfo {
  /** `${group}/${id}`: what habit plans and class schedules are filed under. */
  key: string;
  group: string;
  id: string;
  space: SpaceId;
  name: string;
  /** What the name stands for, in more words. */
  full: string;
  blurb: string;
  /** Every question in it, for every age, in order. */
  questions: QuestionInfo[];
}

/** Modules that belong together in a space: "Dating", "Toddler". */
export interface GroupInfo {
  id: string;
  name: string;
  full: string;
  space: SpaceId;
  help: Help | null;
}

export interface LessonSection {
  heading: string;
  minAge?: number;
  maxAge?: number;
  text?: string;
  table?: { head: string[]; rows: string[][] };
  points?: { term: string; text: string }[];
  /** Pictures by name (the website's src/lib/driving/pictures.ts). */
  pictures?: { art: string; term: string; text: string }[];
  items?: string[];
  mark?: 'dot' | 'no';
  ordered?: boolean;
  after?: string;
}

export interface Habit {
  name: string;
  text: string;
}

/** Everything the reader shows around a module's questions. */
export interface ModuleFull {
  /** The key of its scene in the file's `scenes`. */
  scene: string;
  lead: string[];
  sections: LessonSection[];
  habit: Habit;
  cues: [string, string];
  words: { term: string; meaning: string }[];
  /** What to remember, each line for the ages (13, 16, 18) it is shown to. */
  learned: { text: string; ages: number[]; say: Speech }[];
  fact: { text: string; source: { name: string; url: string } } | null;
  say: {
    intro: Speech;
    learn: Speech[];
    finish: { complete: Speech; partial: Speech; habit: Speech; planned: Speech; plan: Speech };
  };
}

export interface ChatSpec {
  app: 'text' | 'group' | 'snap' | 'dating' | 'dm';
  with: string;
  status?: string;
  messages: { from: string; text: string; time?: string }[];
}

export interface Scenario {
  id: string;
  title: string;
  situation: string[];
  question: string;
  options: { text: string; call: Call; why: string }[];
  /** Source indexes in the order they are shown. */
  order: number[];
  principle: string;
  chat: ChatSpec | null;
  scene: string | null;
  say: { base: Speech; options: Speech; chosen: Speech[]; other: Speech[]; good: Speech; takeaway: Speech };
}

/** A group's full content: one file, loaded the first time one of its modules is opened. */
export interface GroupFile {
  modules: Record<string, ModuleFull>;
  scenarios: Record<string, Scenario>;
  /** Drawings, with ME where the learner's character goes. */
  scenes: Record<string, string>;
}

export interface Catalogue {
  version: string;
  groups: GroupInfo[];
  modules: ModuleInfo[];
  /** The achievements' pictures. */
  badges: Record<string, string>;
  sample: Speech;
  /** Where the recorded clips are served from. */
  voice: string;
}
