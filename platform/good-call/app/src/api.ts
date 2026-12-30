// The app's one link to the API: the shared sync client, with this device's storage.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { randomUUID } from 'expo-crypto';
import { apiUrl } from '../../client/src/api-url';
import { SyncClient } from '../../client/src/sync';
import { storage } from './storage';

/** Where the API is: EXPO_PUBLIC_API_URL, or the local server while developing. */
export const API_URL = apiUrl(process.env.EXPO_PUBLIC_API_URL, __DEV__);

let signedOutListener: () => void = () => {};
export const onSignedOut = (listener: () => void) => (signedOutListener = listener);

export const client = new SyncClient({
  base: API_URL,
  storage,
  fetch: (url, init) => fetch(url, init),
  newId: randomUUID,
  onSignedOut: () => signedOutListener(),
});

export type AgeBand = 'under13' | '13to15' | '16to17' | 'adult';
export type Call = 'best' | 'okay' | 'risky';

export interface KeyWord {
  term: string;
  meaning: string;
}

export interface CatalogueModule {
  id: string;
  name: string;
  blurb: string;
  open: boolean;
  words?: KeyWord[];
}

export interface CatalogueCourse {
  id: string;
  name: string;
  modules: CatalogueModule[];
}

export interface Option {
  index: number;
  text: string;
  call: Call;
  why: string;
}

export interface Scenario {
  id: string;
  title: string;
  situation: string;
  question: string;
  options: Option[];
  order: number[];
  principle: string;
}

export interface Episode {
  module: { id: string; name: string; words: KeyWord[]; learned: { text: string }[] };
  scenarios: Scenario[];
}

/** How this device is signed in: a trial (on this device only), a pupil in a class, or a member of staff. */
export interface Profile {
  mode: 'trial' | 'pupil' | 'staff';
  ageBand: AgeBand;
  /** A trial only, from their date of birth: the day they move up a group, and the day they last moved themselves up (src/age.ts). */
  until?: string;
  raised?: string;
  name?: string;
  /** Staff only. */
  role?: 'teacher' | 'admin';
  orgId?: string;
  orgName?: string;
  isDsl?: boolean;
}

export interface Me {
  user: { id: string; displayName: string; ageBand: AgeBand };
  email: string | null;
  memberships: { orgId: string; role: 'student' | 'teacher' | 'admin'; isDsl: boolean }[];
  classes: { id: string; name: string }[];
  /** coachAvailable: whether the coach exists at all yet (off for now). */
  org: { id: string; name: string; type: string; coachAvailable: boolean; coachEnabled: boolean; dslToConfirm: boolean } | null;
}

/** A member of staff's profile, from who the API says they are. */
export function staffProfile(me: Me): Profile {
  const membership = me.memberships[0];
  return {
    mode: 'staff',
    ageBand: 'adult',
    name: me.user.displayName,
    role: membership?.role === 'admin' ? 'admin' : 'teacher',
    orgId: membership?.orgId,
    orgName: me.org?.name,
    isDsl: Boolean(membership?.isDsl),
  };
}

const PROFILE_KEY = 'gc-profile';

export async function loadProfile(): Promise<Profile | null> {
  const raw = await AsyncStorage.getItem(PROFILE_KEY);
  let profile: Profile | null = null;
  try {
    profile = raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
  // A trial has no sign-in: it reads public content. Everyone else needs one.
  if (profile?.mode === 'trial') return profile;
  return (await client.token()) ? profile : null;
}

export const saveProfile = (profile: Profile) => AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
export const clearProfile = () => AsyncStorage.removeItem(PROFILE_KEY);

export class ApiError extends Error {
  code: string;
  constructor(code: string) {
    super(code);
    this.code = code;
  }
}

/** A GET that throws ApiError('offline') with no connection, or the API's error code. */
export const get = <T>(path: string) => send<T>('GET', path);

/** Any request: throws ApiError('offline') with no connection, or the API's error code. */
export async function send<T = any>(method: string, path: string, body?: unknown): Promise<T> {
  let res;
  try {
    res = await client.request(method, path, body);
  } catch {
    throw new ApiError('offline');
  }
  if (res.status < 200 || res.status > 299) throw new ApiError(res.data?.error ?? `status_${res.status}`);
  return res.data as T;
}

const messages: Record<string, string> = {
  offline: "You're offline. Check your connection and try again.",
  invalid_credentials: "That email and password don't match. Check them, or ask your school's admin for a reset code.",
  email_taken: 'There is already an account with that email. Sign in instead.',
  weak_password: 'Use a password of at least 10 characters.',
  unknown_invite: "That invitation code doesn't work. It may have been used or run out: ask your admin for a new one.",
  unknown_reset_code: "That reset code doesn't work. It may have been used or run out: ask your admin for a new one.",
  unknown_return_code: "That return code doesn't work. It may have been used or run out: ask your teacher for a new one.",
  too_many_requests: 'Too many tries. Wait a few minutes, then try again.',
  last_admin: 'Your school needs at least one admin. Make someone else an admin first.',
  use_account_deletion: 'To remove yourself, delete your account in Settings.',
  dsl_not_confirmed: 'The safeguarding lead must confirm the role before the coach can be switched on.',
  confirm_name: "The name doesn't match. Type the school's name exactly.",
  no_password: "This account doesn't use a password.",
  forbidden: "You can't do that with your account.",
  not_found: "That isn't there any more. Go back and try again.",
  invalid_field: 'Check what you typed and try again.',
  coach_off: "Your school hasn't switched the coach on.",
  tap_to_ask_only: 'Choose one of the questions.',
};

/** What to tell someone when a request fails. */
export const messageFor = (error: unknown, fallback = 'Something went wrong. Try again.') =>
  (error instanceof ApiError || error instanceof Error ? messages[error.message] : undefined) ?? fallback;
