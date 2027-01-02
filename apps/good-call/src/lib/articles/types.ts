// What an article is. The articles themselves are in the files beside this one, by space,
// and src/lib/articles.ts puts them together.

import type { GameId } from '../games/types';
import type { IconId } from '../module-icons';
import type { SpaceId } from '../spaces';

export interface Part {
  heading: string;
  text?: string[];
  list?: string[];
  /** A line after the list. */
  after?: string;
  /** Two short lists, side by side in meaning: what helps, and what to avoid. */
  dos?: string[];
  donts?: string[];
}

export interface Article {
  id: string;
  /** Its picture in a list, on its space's colour (src/lib/module-icons.ts). */
  icon: IconId;
  title: string;
  /** One or two sentences: the whole point, for people who read no further. */
  summary: string;
  /** Other words that people search for (src/lib/find.ts). Nobody sees them. */
  also?: string;
  /** The first is where it lives; it is listed in the others too. */
  spaces: SpaceId[];
  minAge: number;
  /**
   * Never in the spotlight on Home, where somebody else may see it and wonder. Those that lead
   * to a private module (src/lib/private.ts) are left out without this.
   */
  quiet?: true;
  published: string;
  checked: string;
  parts: Part[];
  sources: { name: string; url: string }[];
  /** A module to go on to: its key in src/lib/site.ts. */
  module?: string;
  /** A game that practises the same thing (src/lib/games). */
  game?: GameId;
  /** Leads to all of Career's games instead. */
  games?: boolean;
  draft?: boolean;
}
