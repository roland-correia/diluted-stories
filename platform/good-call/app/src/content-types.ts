// The shape of the app's content (src/content/), as server/scripts/app-content.ts
// makes it from the website's own files.

export type Call = 'best' | 'okay' | 'risky';
export type Group = 'everyday' | 'parenting' | 'work';

/** What Listen says: the recorded clips (pieces of sentences), and the same as text for the device's voice. */
export interface Speech {
  clips: string[][] | null;
  text: string[];
}

export interface Cover {
  lines: string[];
  sub: string | null;
  from: string;
  to: string;
  accent: string;
  /** The title's size, and where the title, its last line and the picture sit, in the cover's 200 x 300 units. */
  size: number;
  titleTop: number;
  titleBottom: number;
  motifTop: number;
  /** The picture, as SVG in a 100 x 100 box. */
  motif: string;
  /** The small Good Call mark at the foot. */
  brand: string;
}

export interface Charity {
  name: string;
  url: string;
  why: string;
}

export interface Help {
  summary: string;
  lead: string;
  services: { name: string; detail: string; url: string }[];
}

export interface ModuleSummary {
  id: string;
  name: string;
  blurb: string;
  strand: 'relationships' | 'sex' | null;
  sexEducation: boolean;
  minAge: number;
  /** Its questions' ids, in order. */
  ids: string[];
}

export interface CourseSummary {
  id: string;
  name: string;
  /** The name before any colon, as under a book on a shelf. */
  /** What the name stands for, in more words. */
  full: string;
  group: Group;
  blurb: string;
  tagline: string;
  category: string;
  cover: Cover;
  /** False for a course that is coming later: it has a cover, but nothing to read yet. */
  live: boolean;
  intro?: string;
  /** In place of the intro for anyone under `below`, when modules are hidden from them. */
  introYounger?: { below: number; text: string };
  note?: string;
  rules?: string[];
  minAge?: number;
  questions?: number;
  minutes?: number;
  modules?: ModuleSummary[];
  charities?: Charity[];
  /** The character finishing it unlocks, once their art is here. */
  unlock?: { id: string; name: string } | null;
  help?: Help | null;
  /** Courses that can bring something up get a quiet link to the help list. */
  sensitive?: boolean;
  /** Everything Explore searches, in lower case. */
  keywords?: string;
}

export type LiveCourse = CourseSummary & Required<Pick<CourseSummary, 'intro' | 'rules' | 'minAge' | 'questions' | 'minutes' | 'modules' | 'charities' | 'keywords'>>;

export interface LessonSection {
  heading: string;
  text?: string;
  table?: { head: string[]; rows: string[][] };
  points?: { term: string; text: string }[];
  items?: string[];
  ordered?: boolean;
  after?: string;
}

export interface Habit {
  name: string;
  text: string;
}

export interface ModuleFull extends ModuleSummary {
  first: boolean;
  minutes: number;
  /** The key of its scene in the course file's `scenes`. */
  scene: string;
  lead: string[];
  sections: LessonSection[];
  habit: Habit | null;
  words: { term: string; meaning: string }[];
  learned: { from: string; id: string; title: string; text: string }[];
  fact: { text: string; source: { name: string; url: string } } | null;
  say: {
    intro: Speech | null;
    learn: (Speech | null)[];
    words: Speech | null;
    recap: Speech | null;
    wrap: { complete: Speech; partial: Speech; planned: Speech; plan: Speech } | null;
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
  slug: string;
  module: string;
  title: string;
  topic: string;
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

export interface SceneArt {
  svg: string;
  /** Where the visitor's character stands, in the scene's 360 x 200 units. */
  me: { x: number; y: number; width: number; height: number };
  night: boolean;
}

export interface CourseFile {
  id: string;
  cues: string[];
  modules: ModuleFull[];
  scenarios: Record<string, Scenario>;
  scenes: Record<string, SceneArt>;
  done: { complete: Speech; progress: Speech };
}

export interface SeasonInfo {
  id: string;
  name: string;
  blurb: string;
  set: string;
  episodes: string[];
}

export interface CastInfo {
  name: string;
  poses: string[];
  unlock: string | null;
  showcase: { label: string; detail: string; x: number; y: number; zoom: number }[];
}

export interface Catalogue {
  version: string;
  site: { name: string; tagline: string };
  shelves: { id: Group; name: string }[];
  categories: Record<string, { name: string; blurb: string; colour: string }>;
  strands: Record<'relationships' | 'sex', { name: string; short: string }>;
  calls: Record<Call, { label: string; mark: string }>;
  courses: CourseSummary[];
  seasons: SeasonInfo[];
  cast: Record<string, CastInfo>;
  badges: Record<string, string>;
  sample: Speech;
  /** Where the recorded clips are served from. */
  voice: string;
}
