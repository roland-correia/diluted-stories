// Which modules this person can see, and which are open.
//
// - Free (no account): every module written for their age, all open, as on the website.
//   Nothing is asked of the server.
// - A pupil: what their school shows them (the server's catalogue, which follows the
//   school's age setting, hidden groups, sex education withdrawals and the class's
//   schedule), kept on the device so it opens offline too.
// - Staff previewing: everything their school shows, all open.
//
// Each question says which ages it is for, so a module holds the questions written for the
// reader. The content itself (lessons, questions, scenes, voice) is in the app
// (src/content), made from the website's files, so it reads the same everywhere.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { catalogue, groupFiles } from './content';
import type { GroupFile, GroupInfo, ModuleInfo } from './content-types';
import { ApiError, get, type AgeBand, type Profile } from './api';
import type { ModuleIds } from './learner';
import { AGE_BANDS, ageOf, suits, type SpaceId } from './website';

export interface LibraryModule extends ModuleInfo {
  open: boolean;
  /** Its questions for this person: what counts for progress and points. */
  ids: string[];
}

/** The modules of one group that this person can see: "Dating", say. */
export interface LibraryGroup extends GroupInfo {
  modules: LibraryModule[];
}

export interface Library {
  status: 'loading' | 'ready' | 'offline' | 'error';
  modules: LibraryModule[];
  /** Modules a pupil's school shows that this copy of the app doesn't have yet. */
  missing: number;
  byKey: (key: string) => LibraryModule | undefined;
  groupsIn: (space: SpaceId) => LibraryGroup[];
  /** The age this person is shown things for: the lowest of their age group, or their school's if that is lower. */
  age: number;
  /** For the learner's facts: every visible module's question ids. */
  moduleIds: ModuleIds;
  reload: () => void;
}

// The youngest age in each group, as the website counts it (src/lib/ages.ts). Under 13
// is only for pupils, whose school decides what they see.
const ages: Record<AgeBand, number> = { under13: 0, '13to15': ageOf('13to15'), '16to17': ageOf('16to17'), adult: ageOf('adult') };

/** The age groups someone learning for free chooses from: the website's three. */
export const freeBands: { value: AgeBand; label: string }[] = AGE_BANDS.map((band) => ({ value: band.id, label: band.label }));

/** The free version: by age, everything open. */
export function freeLibrary(band: AgeBand): LibraryModule[] {
  const age = ages[band];
  return catalogue.modules
    .map((module) => ({ ...module, open: true, ids: module.questions.filter((q) => suits(q, age)).map((q) => q.id) }))
    .filter((module) => module.ids.length > 0);
}

/** As the server lists them: a group is a "course" there, and `ids` are the module's questions for this pupil. */
interface ServerCourse {
  id: string;
  modules: { id: string; open: boolean; ids: string[] }[];
}

interface ServerCatalogue {
  /** The age it is made for: the pupil's, or the school's if that is lower. */
  age: number;
  courses: ServerCourse[];
}

/** A school's catalogue, drawn from the app's own content. */
function fromServer({ age, courses }: ServerCatalogue, everythingOpen: boolean) {
  const shown = new Map<string, ServerCourse['modules'][number]>(courses.flatMap((c) => c.modules.map((m) => [`${c.id}/${m.id}`, m] as const)));
  const modules = catalogue.modules.flatMap((module): LibraryModule[] => {
    const theirs = shown.get(module.key);
    if (!theirs) return [];
    const known = new Set<string>(theirs.ids);
    const ids = module.questions.map((q) => q.id).filter((id) => known.has(id));
    return ids.length ? [{ ...module, open: everythingOpen || theirs.open, ids }] : [];
  });
  return { age, modules, missing: shown.size - modules.length };
}

// "gc-library" held an older list, before modules moved into spaces.
const CACHE_KEY = 'gc-modules';
const OLD_CACHE_KEY = 'gc-library';

/** The modules, and who they are for: until that matches the profile, they belong to whoever was here before. */
type Loaded = { who: string; status: Library['status']; age: number; modules: LibraryModule[]; missing: number };

const LibraryContext = createContext<Library | null>(null);

export function LibraryProvider({ profile, children }: { profile: Profile | null; children: ReactNode }) {
  const [state, setState] = useState<Loaded>({ who: '', status: 'loading', age: 0, modules: [], missing: 0 });
  const [attempt, setAttempt] = useState(0);
  const mode = profile?.mode;
  const band = profile?.ageBand;
  const who = `${mode ?? ''}:${band ?? ''}`;

  useEffect(() => {
    let cancelled = false;
    if (!mode || !band) {
      setState({ who, status: 'ready', age: 0, modules: [], missing: 0 });
      return;
    }
    if (mode === 'trial') {
      setState({ who, status: 'ready', age: ages[band], modules: freeLibrary(band), missing: 0 });
      return;
    }
    // Trying again keeps the modules already here; someone new starts with none.
    setState((s) => ({ ...(s.who === who ? s : { who, age: ages[band], modules: [], missing: 0 }), status: 'loading' }));
    (async () => {
      // A pupil's last copy first, so the modules show at once and offline.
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
        const res = await get<ServerCatalogue>('/v1/catalogue');
        if (cancelled) return;
        if (mode === 'pupil') AsyncStorage.setItem(CACHE_KEY, JSON.stringify(res)).catch(() => undefined);
        setState({ who, status: 'ready', ...fromServer(res, mode === 'staff') });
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
    const { status, age, modules, missing } = state.who === who ? state : { status: 'loading' as const, age: band ? ages[band] : 0, modules: [], missing: 0 };
    const byKey = new Map(modules.map((m) => [m.key, m]));
    return {
      status,
      modules,
      missing,
      age,
      byKey: (key) => byKey.get(key),
      groupsIn: (space) =>
        catalogue.groups
          .filter((group) => group.space === space)
          .map((group) => ({ ...group, modules: modules.filter((m) => m.group === group.id) }))
          .filter((group) => group.modules.length > 0),
      moduleIds: modules.map(({ key, space, ids }) => ({ key, space, ids })),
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
export const forgetLibrary = () => AsyncStorage.multiRemove([CACHE_KEY, OLD_CACHE_KEY]).catch(() => undefined);

const files = new Map<string, GroupFile>();

/** A group's full content, loaded the first time one of its modules is opened. */
export function groupFile(id: string): GroupFile | undefined {
  let file = files.get(id);
  if (!file && groupFiles[id]) {
    file = groupFiles[id]();
    files.set(id, file);
  }
  return file;
}

export const groupOf = (id: string): GroupInfo => catalogue.groups.find((group) => group.id === id)!;
