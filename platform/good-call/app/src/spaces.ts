// What this person sees of the spaces: those for their age, without the sections they have
// switched off under Aa.

import { useMemo } from 'react';
import { useLibrary } from './library';
import { useSession } from './session';
import { useSettings } from './theme';
import { COMMUNITY_AGE, gamesIn, isSection, isWords, mixed, spaces, takeaways, type Article, type ChannelId, type Game, type Space, type SpaceId, type SpaceWord } from './website';

export function useSpaces() {
  const { age, modules } = useLibrary();
  const { profile } = useSession();
  const { settings } = useSettings();
  return useMemo(() => {
    const off = settings.off.split(' ');
    const shows = (section: string) => !off.includes(section);
    // A pupil sees a space only if their school shows them something in it.
    const open = spaces.filter((s) => s.minAge <= age && (profile?.mode !== 'pupil' || modules.some((m) => m.space === s.id)));
    /** The ones to choose from: all but those that are apart. */
    const main = open.filter((s) => !s.apart);
    /** A space's tabs, whether or not they are switched off. */
    const tabsOf = (space: Space): ChannelId[] => space.channels.filter((id) => id !== 'community' || age >= COMMUNITY_AGE);
    const channelsOf = (space: Space) => tabsOf(space).filter((id) => !isSection(id) || shows(id));
    const read = (list: Article[]) => list.filter((a) => a.minAge <= age);
    /** The key words of a space's modules, for its Words game: only from modules this person can open. */
    const wordsOf = (id: SpaceId): SpaceWord[] => modules.filter((m) => m.space === id && m.open).flatMap((m) => (takeaways[m.key]?.words ?? []).map((word) => ({ ...word, group: m.group as SpaceWord['group'], ages: [age] })));
    /** A space's games. Its words need four to choose between. */
    const gamesOf = (id: SpaceId): Game[] => (shows('games') && open.some((s) => s.id === id) ? gamesIn(id).filter((game) => !isWords(game.id) || wordsOf(id).length >= 4) : []);
    /** The day's mix is made from Career and Money. */
    const mixes = mixed.some((game) => gamesOf(game.space).length > 0);
    return { age, shows, open, main, tabsOf, channelsOf, read, wordsOf, gamesOf, mixes };
  }, [age, modules, profile?.mode, settings.off]);
}
