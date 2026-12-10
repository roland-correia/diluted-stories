// The app's one link to the API: the shared sync client, with this device's storage.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { randomUUID } from 'expo-crypto';
import { apiUrl } from '../../client/src/api-url';
import { SyncClient } from '../../client/src/sync';

/** Where the API is: EXPO_PUBLIC_API_URL, or the local server while developing. */
export const API_URL = apiUrl(process.env.EXPO_PUBLIC_API_URL, __DEV__);

let signedOutListener: () => void = () => {};
export const onSignedOut = (listener: () => void) => (signedOutListener = listener);

export const client = new SyncClient({
  base: API_URL,
  storage: AsyncStorage,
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

/** How this device is signed in: a trial (on this device only) or a pupil in a class. */
export interface Profile {
  mode: 'trial' | 'pupil';
  ageBand: AgeBand;
  name?: string;
}

const PROFILE_KEY = 'gc-profile';

export async function loadProfile(): Promise<Profile | null> {
  if (!(await client.token())) return null;
  const raw = await AsyncStorage.getItem(PROFILE_KEY);
  try {
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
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
export async function get<T>(path: string): Promise<T> {
  let res;
  try {
    res = await client.request('GET', path);
  } catch {
    throw new ApiError('offline');
  }
  if (res.status !== 200) throw new ApiError(res.data?.error ?? `status_${res.status}`);
  return res.data as T;
}
