// Moving between screens: a stack, so Back (on screen, or Android's own button) goes
// to the screen before.

import { createContext, useContext } from 'react';
import type { Tab } from './components/shell';
import type { ChannelId, GameId, SpaceId } from './website';

export type Route =
  | { name: 'start' }
  | { name: 'join' }
  | { name: 'staff-start' }
  | { name: 'tabs'; tab: Tab; focus?: 'stats' | 'points' | 'settings'; category?: string }
  | { name: 'course'; id: string }
  | { name: 'reader'; id: string; step?: string }
  | { name: 'space'; id: SpaceId; channel?: ChannelId }
  | { name: 'article'; id: string }
  | { name: 'game'; id: GameId | 'mix' }
  | { name: 'character' }
  | { name: 'seasons' }
  | { name: 'season'; id: string }
  | { name: 'account' }
  | { name: 'coach'; course?: { courseId: string; moduleId: string; name: string } }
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
  canGoBack: boolean;
}

export const NavContext = createContext<Nav | null>(null);

export function useNav(): Nav {
  const nav = useContext(NavContext);
  if (!nav) throw new Error('useNav needs the NavContext');
  return nav;
}
