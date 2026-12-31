// The wall of tiles on Search: every group of modules and every section a visitor can
// open, each on its space's colour. The website and the app both draw it from this.

import { moduleIcon } from './module-icons';
import { categories, sets, type Group, type SetId } from './site';
import { channels, spaces, type ChannelId, type SpaceId } from './spaces';

export interface Tile {
  id: string;
  name: string;
  space: SpaceId;
  /** A group of modules, or one of the space's sections. */
  group?: SetId;
  channel?: ChannelId;
  /** Who is on it, or a 24 x 24 line icon where there is no one. */
  face?: string;
  icon?: string;
}

/** A group's line icon: its first module's. */
export const groupIcon = (id: SetId): string => moduleIcon(id, Object.keys(categories[id])[0]);

/** A group's picture on Search: someone, or its icon. People are only here, so that they stay special. */
export function pictureOf(id: SetId): { face?: string; icon?: string } {
  const { face }: Group = sets[id];
  return face ? { face } : { icon: groupIcon(id) };
}

// Sections with things to look up or play. Articles belong to every space, so they are
// left to the search itself, and the community isn't open yet.
const sections: [SpaceId, ChannelId][] = [
  ['work', 'games'],
  ['money', 'library'],
  ['work', 'opportunities'],
];

const all: Tile[] = [
  ...(Object.keys(sets) as SetId[]).map((id): Tile => ({ id, name: sets[id].name, space: sets[id].space, group: id, ...pictureOf(id) })),
  ...sections.map(([space, channel]): Tile => ({ id: channel, name: channels[channel].name, space, channel, icon: channels[channel].icon })),
];

/**
 * The tiles someone can open, in an order that keeps the colours mixed. It starts with one
 * from each space, in the order Home has them. After that the space with the most left goes
 * next, unless a tile beside or just above it (in two columns) has the same colour.
 */
export function wall(shown: (tile: Tile) => boolean): Tile[] {
  const rows = spaces.map((space) => all.filter((tile) => tile.space === space.id && shown(tile))).filter((row) => row.length);
  const mixed = rows.map((row) => row.shift()!);
  const left = () => rows.filter((row) => row.length).sort((a, b) => b.length - a.length);
  for (let waiting = left(); waiting.length; waiting = left()) {
    const [beside, above] = [mixed.at(-1)?.space, mixed.at(-2)?.space];
    const next = waiting.find(([tile]) => tile.space !== beside && tile.space !== above) ?? waiting.find(([tile]) => tile.space !== beside) ?? waiting[0];
    mixed.push(next.shift()!);
  }
  return mixed;
}
