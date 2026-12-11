// Who is using the app on this device: the free version, a pupil in a class, or a
// member of staff (see api.ts), and what changes with it.

import { createContext, useContext } from 'react';
import type { Profile } from './api';

export interface Session {
  profile: Profile | null;
  /** Someone has just started, joined or signed in. */
  ready: (profile: Profile) => Promise<void>;
  /** Back to the start, signed out. */
  signedOut: () => Promise<void>;
  /** Staff only: the profile changed (the school's name, say). */
  setProfile: (profile: Profile) => void;
  /** A pupil's school has the coach switched on (it is off everywhere for now). */
  coach: boolean;
}

export const SessionContext = createContext<Session | null>(null);

export function useSession(): Session {
  const session = useContext(SessionContext);
  if (!session) throw new Error('useSession needs the SessionContext');
  return session;
}
