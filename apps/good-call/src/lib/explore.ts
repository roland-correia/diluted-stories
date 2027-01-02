// Search, before anything is typed: a tile for every group of modules, and for the sections
// with things to look up or play, under the name of the space they are in. The website and
// the app both draw it from this. A tile is only there if it opens something.

import { groupArt, sectionArt } from './group-art';
import { sets, type SetId } from './site';
import { channels, mainSpaces, type ChannelId, type SpaceId } from './spaces';

export interface Tile {
  id: string;
  name: string;
  /** What is inside, in a few words. */
  blurb: string;
  space: SpaceId;
  /** A group of modules, or one of the space's sections. */
  group?: SetId;
  channel?: ChannelId;
  /** Its drawing (src/lib/group-art.ts). */
  art: string;
}

// Articles belong to every space, so they are left to the search itself, and the
// community isn't open yet.
const sections: [SpaceId, 'games' | 'library' | 'opportunities' | 'garage', string][] = [
  ['wellbeing', 'games', 'First aid, and fairer thoughts'],
  ['living', 'games', 'Your fridge, and six stories'],
  ['money', 'games', 'Budgets, deals, odds and scams'],
  ['money', 'library', 'Every known scam, explained'],
  ['work', 'games', "Practice for employers' tests"],
  ['work', 'opportunities', 'Jobs, training and more'],
  ['skills', 'games', 'When to use AI, and code'],
  ['driving', 'games', 'A mock test, signs and hazards'],
  ['driving', 'garage', 'Look inside a car, part by part'],
  ['business', 'games', 'Prices, costs and decisions'],
  ['media', 'games', 'Charts, adverts and headlines'],
];

const all: Tile[] = [
  ...(Object.keys(sets) as SetId[]).map((id): Tile => ({ id, name: sets[id].name, blurb: sets[id].blurb, space: sets[id].space, group: id, art: groupArt[id] })),
  ...sections.map(([space, channel, blurb]): Tile => ({ id: `${space}-${channel}`, name: channels[channel].name, blurb, space, channel, art: sectionArt[channel] })),
];

export interface Shelf {
  space: SpaceId;
  tiles: Tile[];
}

/** The tiles someone can open, by space, in the order Home has the spaces. */
export const shelves = (shown: (tile: Tile) => boolean): Shelf[] =>
  mainSpaces.map(({ id }) => ({ space: id, tiles: all.filter((tile) => tile.space === id && shown(tile)) })).filter((shelf) => shelf.tiles.length > 0);
