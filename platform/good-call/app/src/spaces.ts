// What this person sees of the spaces: those for their age, without the sections they have
// switched off under Aa.

import { useMemo } from 'react';
import { useLibrary } from './library';
import { useSession } from './session';
import { useSettings } from './theme';
import { COMMUNITY_AGE, isSection, spaces, type Article, type ChannelId, type Space } from './website';

export function useSpaces() {
  const { age, modules } = useLibrary();
  const { profile } = useSession();
  const { settings } = useSettings();
  return useMemo(() => {
    const off = settings.off.split(' ');
    const shows = (section: string) => !off.includes(section);
    // A pupil sees a space only if their school shows them something in it.
    const open = spaces.filter((s) => s.minAge <= age && (profile?.mode !== 'pupil' || modules.some((m) => m.space === s.id)));
    /** A space's tabs, whether or not they are switched off. */
    const tabsOf = (space: Space): ChannelId[] => space.channels.filter((id) => id !== 'community' || age >= COMMUNITY_AGE);
    const channelsOf = (space: Space) => tabsOf(space).filter((id) => !isSection(id) || shows(id));
    const read = (list: Article[]) => list.filter((a) => a.minAge <= age);
    return { age, shows, open, tabsOf, channelsOf, read };
  }, [age, modules, profile?.mode, settings.off]);
}
