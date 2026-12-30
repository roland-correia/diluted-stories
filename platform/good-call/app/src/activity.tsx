// As the website's activity script (apps/good-call/src/scripts/activity.ts):
// - counts the time spent learning, only while the app is open and the learner has
//   touched, scrolled or typed in the last three minutes, so a phone left open
//   overnight doesn't count;
// - announces each newly earned achievement, and each character unlocked by a course,
//   once.

import { useEffect, useRef, type ReactNode } from 'react';
import { AppState, Platform, View } from 'react-native';
import { useToast } from './components/shell';
import { catalogue } from './content';
import { addSeconds, factsOf, getRecord, hasRestored, isReady, restoredNoted, subscribe, unlockedAchievements, updateMe, type CourseIds } from './learner';
import { useSettings } from './theme';
import { achievements } from './website';

const IDLE_AFTER = 3 * 60 * 1000;
const TICK = 5000;
const FLUSH = 15000;

let lastActivity = Date.now();
/** Call on any touch, scroll or key press. */
export const noteActivity = () => {
  lastActivity = Date.now();
};

/** Wraps the screens, noting every touch as activity. */
export function ActivityArea({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const doc = (globalThis as any).document;
    const types = ['pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart'];
    types.forEach((type) => doc?.addEventListener(type, noteActivity, { passive: true, capture: true }));
    return () => types.forEach((type) => doc?.removeEventListener(type, noteActivity, { capture: true }));
  }, []);
  return (
    <View style={{ flex: 1 }} onTouchStart={noteActivity} onTouchMove={noteActivity}>
      {children}
    </View>
  );
}

/**
 * The clock and the celebrations, for a learner whose record is kept (not staff
 * previewing). `courseIds` are the courses they can see.
 */
export function useActivity(enabled: boolean, courseIds: CourseIds) {
  const toast = useToast();
  const ids = useRef(courseIds);
  ids.current = courseIds;
  const { settings } = useSettings();
  const rewardsHidden = useRef(false);
  rewardsHidden.current = settings.rewards === 'hide';

  useEffect(() => {
    if (!enabled) return;
    let pending = 0;
    let lastTick = Date.now();
    let active = AppState.currentState === 'active';

    const tick = () => {
      const now = Date.now();
      const elapsed = Math.min(now - lastTick, TICK * 2);
      lastTick = now;
      if (active && now - lastActivity < IDLE_AFTER) pending += elapsed;
    };
    // `announce` is false while the app goes to the background: anything earned then
    // is celebrated when it comes back, where it can be seen.
    const flush = (announce = true) => {
      tick();
      const seconds = Math.floor(pending / 1000);
      if (seconds < 1 || !isReady()) return;
      pending -= seconds * 1000;
      addSeconds(seconds);
      if (announce) celebrate();
    };

    const celebrate = () => {
      if (!isReady()) return;
      // What a returning pupil's answers earned was celebrated when they gave them: it is
      // noted, not announced again. That needs the course list, which can arrive later.
      const quiet = hasRestored();
      if (quiet && ids.current.length === 0) return;
      if (quiet) restoredNoted();
      const record = getRecord();
      const seen = new Set(record.me.seen);
      const fresh: string[] = [];
      for (const id of unlockedAchievements(factsOf(ids.current, record))) {
        if (seen.has(id)) continue;
        const a = achievements.find((x) => x.id === id);
        if (a && !quiet && !rewardsHidden.current) toast(`Achievement unlocked: ${a.name}`, a.praise);
        fresh.push(id);
      }
      // A character unlocked by a finished course (not those open from the start), once their art is here.
      for (const [id, member] of Object.entries(catalogue.cast)) {
        const key = `cast:${id}`;
        if (!member.unlock || seen.has(key)) continue;
        const course = ids.current.find((c) => c.id === member.unlock);
        if (!course || !course.ids.every((q) => record.progress[q])) continue;
        if (!quiet) toast(`New character: ${member.name}`, 'Choose them in your profile.');
        fresh.push(key);
      }
      if (fresh.length) updateMe((me) => ({ ...me, seen: [...me.seen, ...fresh] }));
    };

    const ticker = setInterval(tick, TICK);
    const flusher = setInterval(flush, FLUSH);
    const appState = AppState.addEventListener('change', (next) => {
      if (next === 'active') {
        active = true;
        lastTick = Date.now();
        setTimeout(celebrate, 600);
      } else {
        flush(false);
        active = false;
      }
    });

    // Anything new in the record (an answer, a habit tried, a saved character) may earn something.
    let lastProgress = getRecord().progress;
    let lastMe = getRecord().me;
    const unsubscribe = subscribe(() => {
      const r = getRecord();
      if (r.progress !== lastProgress || r.me.plans !== lastMe.plans || r.me.customised !== lastMe.customised) {
        lastProgress = r.progress;
        lastMe = r.me;
        celebrate();
      }
    });
    // Give the screen a moment to settle before celebrating anything earned earlier.
    const first = setTimeout(celebrate, 600);

    return () => {
      flush(false);
      clearInterval(ticker);
      clearInterval(flusher);
      clearTimeout(first);
      appState.remove();
      unsubscribe();
    };
  }, [enabled, toast]);
}
