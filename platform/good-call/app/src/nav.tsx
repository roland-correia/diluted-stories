// Moving between screens: a stack, so Back (on screen, or Android's own button) goes
// to the screen before.

import { createContext, useContext } from 'react';
import type { Tab } from './components/shell';
import type { ChannelId, Play, SpaceId } from './website';

export type Route =
  | { name: 'start' }
  | { name: 'join' }
  | { name: 'staff-start' }
  // A pupil's character, once they have joined.
  | { name: 'choose' }
  | { name: 'tabs'; tab: Tab; focus?: 'stats' | 'settings' }
  // One of a space's channels, or its modules; `group` shows one group of them, `scam` opens one in the library, and `part` one in the garage.
  | { name: 'space'; id: SpaceId; channel?: ChannelId; group?: string; scam?: string; opening?: string; part?: string }
  // One module, by its key.
  | { name: 'reader'; id: string }
  // Three questions that are ready to come back.
  | { name: 'recap' }
  | { name: 'article'; id: string }
  | { name: 'game'; id: Play }
  | { name: 'about' }
  | { name: 'journey' }
  | { name: 'character' }
  | { name: 'account' }
  | { name: 'coach'; module?: { key: string; name: string } }
  // Staff
  | { name: 'staff-home' }
  | { name: 'class'; id: string }
  | { name: 'admin' }
  | { name: 'safeguarding' };

export interface Nav {
  route: Route;
  /** Opens a screen on top. */
  push: (route: Route) => void;
  /** Replaces this screen. */
  replace: (route: Route) => void;
  /** Back to the screen before, if there is one. */
  back: () => void;
  /** Starts again from this screen. */
  reset: (route: Route) => void;
  /** Goes to this screen with the learner's Home behind it, whatever was open before. */
  open: (route: Route) => void;
  canGoBack: boolean;
}

export const NavContext = createContext<Nav | null>(null);

export function useNav(): Nav {
  const nav = useContext(NavContext);
  if (!nav) throw new Error('useNav needs the NavContext');
  return nav;
}
