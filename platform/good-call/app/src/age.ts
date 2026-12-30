// The age of someone learning on their own, from the date of birth they gave. The rules are
// the website's (apps/good-call/src/lib/ages.ts); this keeps the result in the app's profile.

import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AgeBand, Profile } from './api';
import { ageNow, mustWait, WAIT_KEY, waitUntil, type KeptAge } from './website';

/** What the profile keeps of their age. */
export const keptAge = ({ ageBand, until, raised }: Profile): KeptAge => ({
  age: ageBand as KeptAge['age'],
  ...(until ? { until } : {}),
  ...(raised ? { raised } : {}),
});

/** The profile with another age. */
export const withAge = ({ until: _until, raised: _raised, ...profile }: Profile, { age, ...rest }: KeptAge): Profile => ({ ...profile, ageBand: age as AgeBand, ...rest });

/** The profile as it should be today: on a 16th or 18th birthday, they move up a group. */
export function grownUp(profile: Profile): Profile {
  if (profile.mode !== 'trial' || !profile.until) return profile;
  const now = ageNow(keptAge(profile));
  return now.age === profile.ageBand && now.until === profile.until ? profile : withAge(profile, now);
}

/** True for the rest of the day after a date of birth made someone too young. */
export const isWaiting = () => AsyncStorage.getItem(WAIT_KEY).then((saved) => mustWait(saved)).catch(() => false);
export const startWaiting = () => AsyncStorage.setItem(WAIT_KEY, waitUntil()).catch(() => undefined);
