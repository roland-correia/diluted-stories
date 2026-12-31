// The opportunities list. The app comes with the website's list as it was when the app was
// made, and reads the website's current one every few hours, so new ones appear and
// closed ones go without an app update. The request says nothing about who is asking.
// Offline, the last list it read stands. Anything past its deadline is left out here too.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';
import { AppState } from 'react-native';
import { WEBSITE } from './components/shell';
import { cleanOpportunities, newestCheck, openTo } from '../../client/src/opportunities';
import { opportunities as bundled, type Opportunity } from './website';

const KEY = 'gc-opportunities';
/** The website's changes four times a day. */
const STALE = 3 * 60 * 60 * 1000;
/** After a read that didn't work, the wait before the next try. */
const HALF_HOUR = 30 * 60 * 1000;

let list: Opportunity[] = bundled;
let readAt = 0;
let triedAt = 0;
let started: Promise<void> | null = null;
const listeners = new Set<() => void>();

/** Takes a list in place of the one held, unless it was checked longer ago (after an app update, say). */
function take(next: Opportunity[]) {
  if (next.length === 0 || newestCheck(next) < newestCheck(bundled)) return;
  list = next;
  listeners.forEach((listener) => listener());
}

async function refresh() {
  if (!started) {
    started = AsyncStorage.getItem(KEY)
      .then((saved) => {
        const { at, items } = saved ? (JSON.parse(saved) as { at: number; items: unknown }) : { at: 0, items: [] };
        readAt = Number(at) || 0;
        take(cleanOpportunities(items));
      })
      .catch(() => undefined);
  }
  await started;
  if (Math.abs(Date.now() - readAt) < STALE || Math.abs(Date.now() - triedAt) < HALF_HOUR) return;
  triedAt = Date.now();
  try {
    const response = await fetch(`${WEBSITE}/data/opportunities.json`);
    if (!response.ok) return;
    const items = cleanOpportunities(((await response.json()) as { opportunities?: unknown }).opportunities);
    if (items.length === 0) return;
    readAt = Date.now();
    take(items);
    await AsyncStorage.setItem(KEY, JSON.stringify({ at: readAt, items }));
  } catch {
    // Offline: the list held already stands.
  }
}

/** What is open to this age now, the nearest deadline first. */
export function useOpportunities(age: number): Opportunity[] {
  const [drawn, redraw] = useState(0);
  useEffect(() => {
    const listener = () => redraw((n) => n + 1);
    listeners.add(listener);
    void refresh();
    // Coming back to the app: deadlines may have passed.
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      listener();
      void refresh();
    });
    return () => {
      listeners.delete(listener);
      sub.remove();
    };
  }, []);
  // Sorted again only when the list changes or the app is opened again: it can be long.
  return useMemo(() => openTo(list, age), [age, drawn, list]);
}
