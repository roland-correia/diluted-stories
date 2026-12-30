// What the learner has done, over the modules they can see: for the rings, the points and
// the way back into a module (as the website's src/scripts/mine.ts).

import { useMemo } from 'react';
import { factsOf, moduleStates, useRecord, type ModuleState } from './learner';
import { useLibrary } from './library';

/** The learner's facts: points, streaks and what achievements depend on. */
export function useFacts() {
  const record = useRecord();
  const { moduleIds } = useLibrary();
  return useMemo(() => factsOf(moduleIds, record), [moduleIds, record]);
}

/** Every visible module's state, by key, in order. */
export function useModuleStates(): Map<string, ModuleState> {
  const { progress } = useRecord();
  const { moduleIds } = useLibrary();
  return useMemo(() => new Map(moduleStates(moduleIds, progress).map((s) => [s.key, s])), [moduleIds, progress]);
}

export const describe = (state: ModuleState): string => (state.complete ? 'Finished' : state.answered === 0 ? 'Not started' : `${state.answered} of ${state.total} answered`);

/** The module opened last, if it is started and unfinished; otherwise any that is. */
export function toContinue(states: Iterable<ModuleState>, last?: string): ModuleState | undefined {
  const open = [...states].filter((state) => state.answered > 0 && !state.complete);
  return open.find((state) => state.key === last) ?? open[0];
}

/** "Good morning" before noon, "Good afternoon" until 5pm, then "Good evening", by the device's own clock. */
export function greeting(now = new Date()): string {
  const hour = now.getHours();
  if (hour >= 5 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 17) return 'Good afternoon';
  return 'Good evening';
}
