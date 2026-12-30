// Which courses and modules this person can see, and which are open.
//
// - Free (no account): every live course and module written for their age, all open,
//   as on the website. Nothing is asked of the server.
// - A pupil: what their school shows them (the server's catalogue, which follows the
//   school's age setting, hidden courses, sex education withdrawals and releases),
//   kept on the device so it opens offline too.
// - Staff previewing: everything their school shows, all open.
//
// The content itself (covers, lessons, questions, scenes, voice) is in the app
// (src/content), made from the website's files, so it reads the same everywhere.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { catalogue, courseFiles } from './content';
import type { CourseFile, CourseSummary, LiveCourse, ModuleSummary } from './content-types';
import { ApiError, get, type AgeBand, type Profile } from './api';
import type { CourseIds } from './learner';
import { AGE_BANDS, ageOf } from './website';

export interface LibraryModule extends ModuleSummary {
  open: boolean;
}

export interface LibraryCourse {
  course: LiveCourse;
  /** The modules this person can see, in order. */
  modules: LibraryModule[];
  /** The questions in those modules: what counts for progress and points. */
  ids: string[];
}

export interface Library {
  status: 'loading' | 'ready' | 'offline' | 'error';
  courses: LibraryCourse[];
  /** Courses a pupil's school shows that this copy of the app doesn't have yet. */
  missing: number;
  byId: (id: string) => LibraryCourse | undefined;
  /** This person's age, as the lowest age of their age group (0 under 13). */
  age: number;
  /** Whether a course goes on this person's shelves: one they can open, or one coming later for their age. */
  shows: (course: CourseSummary) => boolean;
  /** For the learner's facts: every visible course's question ids. */
  courseIds: CourseIds;
  reload: () => void;
}

// The youngest age in each group, as the website counts it (src/lib/ages.ts). Under 13
// is only for pupils, whose school decides what they see.
const ages: Record<AgeBand, number> = { under13: 0, '13to15': ageOf('13to15'), '16to17': ageOf('16to17'), adult: ageOf('adult') };

/** The age groups someone learning for free chooses from: the website's three. */
export const freeBands: { value: AgeBand; label: string }[] = AGE_BANDS.map((band) => ({ value: band.id, label: band.label }));

const live = (c: CourseSummary): c is LiveCourse => c.live && Boolean(c.modules);

/** The free version: by age, everything open. */
export function freeLibrary(band: AgeBand): LibraryCourse[] {
  const age = ages[band];
  return catalogue.courses
    .filter(live)
    .filter((c) => c.minAge <= age)
    .map((course) => {
      const modules = course.modules.filter((m) => m.minAge <= age).map((m) => ({ ...m, open: true }));
      return { course, modules, ids: modules.flatMap((m) => m.ids) };
    })
    .filter((c) => c.modules.length > 0);
}

interface ServerCourse {
  id: string;
  modules: { id: string; open: boolean }[];
}

/** A school's catalogue, drawn from the app's own content. */
function fromServer(courses: ServerCourse[], everythingOpen: boolean) {
  const out: LibraryCourse[] = [];
  let missing = 0;
  for (const sc of courses) {
    const course = catalogue.courses.find((c) => c.id === sc.id);
    if (!course || !live(course)) {
      missing += 1;
      continue;
    }
    const modules: LibraryModule[] = [];
    for (const sm of sc.modules) {
      const m = course.modules.find((x) => x.id === sm.id);
      if (m) modules.push({ ...m, open: everythingOpen || sm.open });
    }
    if (modules.length) out.push({ course, modules, ids: modules.flatMap((m) => m.ids) });
  }
  return { courses: out, missing };
}

const CACHE_KEY = 'gc-library';

/** The courses, and who they are for: until that matches the profile, they belong to whoever was here before. */
type Loaded = { who: string; status: Library['status']; courses: LibraryCourse[]; missing: number };

const LibraryContext = createContext<Library | null>(null);

export function LibraryProvider({ profile, children }: { profile: Profile | null; children: ReactNode }) {
  const [state, setState] = useState<Loaded>({ who: '', status: 'loading', courses: [], missing: 0 });
  const [attempt, setAttempt] = useState(0);
  const mode = profile?.mode;
  const band = profile?.ageBand;
  const who = `${mode ?? ''}:${band ?? ''}`;

  useEffect(() => {
    let cancelled = false;
    if (!mode || !band) {
      setState({ who, status: 'ready', courses: [], missing: 0 });
      return;
    }
    if (mode === 'trial') {
      setState({ who, status: 'ready', courses: freeLibrary(band), missing: 0 });
      return;
    }
    // Trying again keeps the courses already here; someone new starts with none.
    setState((s) => ({ ...(s.who === who ? s : { who, courses: [], missing: 0 }), status: 'loading' }));
    (async () => {
      // A pupil's last copy first, so the courses show at once and offline.
      if (mode === 'pupil') {
        const cached = await AsyncStorage.getItem(CACHE_KEY).catch(() => null);
        if (cached && !cancelled) {
          try {
            setState({ who, status: 'loading', ...fromServer(JSON.parse(cached), false) });
          } catch {
            // A damaged copy is fetched again below.
          }
        }
      }
      try {
        const res = await get<{ courses: ServerCourse[] }>('/v1/catalogue');
        if (cancelled) return;
        if (mode === 'pupil') AsyncStorage.setItem(CACHE_KEY, JSON.stringify(res.courses)).catch(() => undefined);
        setState({ who, status: 'ready', ...fromServer(res.courses, mode === 'staff') });
      } catch (e) {
        if (cancelled) return;
        const offline = e instanceof ApiError && e.code === 'offline';
        setState((s) => ({ ...s, status: offline ? 'offline' : 'error' }));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [who, mode, band, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  const value = useMemo<Library>(() => {
    const { status, courses, missing } = state.who === who ? state : { status: 'loading' as const, courses: [], missing: 0 };
    const byId = new Map(courses.map((c) => [c.course.id, c]));
    const age = band ? ages[band] : 0;
    return {
      status,
      courses,
      missing,
      age,
      byId: (id) => byId.get(id),
      shows: (course) => (course.live ? byId.has(course.id) : (course.minAge ?? ageOf('adult')) <= age),
      courseIds: courses.map((c) => ({ id: c.course.id, ids: c.ids })),
      reload,
    };
  }, [state, who, reload, band]);

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary(): Library {
  const library = useContext(LibraryContext);
  if (!library) throw new Error('useLibrary needs the LibraryProvider');
  return library;
}

/** Forgets the pupil's cached catalogue, when they sign out. */
export const forgetLibrary = () => AsyncStorage.removeItem(CACHE_KEY).catch(() => undefined);

const files = new Map<string, CourseFile>();

/** A course's full content, loaded the first time it is needed. */
export function courseFile(id: string): CourseFile | undefined {
  let file = files.get(id);
  if (!file && courseFiles[id]) {
    file = courseFiles[id]();
    files.set(id, file);
  }
  return file;
}

/** A course on its shelf, whether or not this person can open it (for covers of courses coming later). */
export const summaryOf = (id: string) => catalogue.courses.find((c) => c.id === id);
