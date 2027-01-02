// "This week" on Home: the challenge, then an article, a game and an opportunity, chosen
// for the visitor's age (src/lib/week.ts). The website and the app both use it, so both show
// the same ones. A new thing says so, and new things go first.

import { suits } from './ages';
import type { Article } from './articles';
import { isPrivate } from './private';
import { spaceOf, type Space, type SpaceId } from './spaces';
import { timeLeft } from './today';
import { CHALLENGES, challengeGame, isNew, openingsOfWeek, pickOfWeek, turn, weekNumber } from './week';
import type { Game } from './games/index';
import { GAME_IDS } from './games/record';
import type { GameId } from './games/types';
import type { Opportunity } from './opportunities';

/** Something that may be picked: only what the card needs, as Home carries them all. */
export interface Pick {
  id: string;
  title: string;
  /** What is under the title, unless it depends on the day. */
  note: string;
  path: string;
  /** Whose colour it wears. */
  hue: SpaceId;
  icon: string;
  minAge: number;
  /** The day it came out, or for an opportunity when it opens and closes. */
  added?: string;
  opens?: string;
  closes?: string;
  /** A game whose card would say too much about whoever has it on their phone. */
  quiet?: true;
}
export interface Picks {
  articles: Pick[];
  games: Pick[];
  openings: Pick[];
}
export interface Card extends Pick {
  section: 'articles' | 'games' | 'opportunities';
  /** "New article", "Game", "Opportunity": what it is. */
  kind: string;
}

/** Whether an article may be on Home at all: nobody should have to explain why it's on their phone. */
export const featured = (a: Article): boolean => !a.quiet && !(a.module && isPrivate(a.module));

export const article = (a: Article, minutes: number, icon: string): Pick => ({ id: a.id, title: a.title, note: `${minutes} min read`, path: `/articles/${a.id}/`, hue: a.spaces[0], icon, minAge: a.minAge, added: a.published });
export const game = (g: Game, space: Space): Pick => ({ id: g.id, title: g.name, note: g.blurb, path: `/games/${g.id}/`, hue: g.space, icon: g.icon, minAge: space.minAge, added: g.added, quiet: g.quiet });
export const opening = (o: Opportunity, hue: SpaceId, icon: string): Pick => ({ id: o.id, title: o.title, note: o.org, path: `/spaces/work/opportunities/#${o.id}`, hue, icon, minAge: o.minAge, opens: o.opens, closes: o.closes });

/** One from each space in turn, so that a space with a lot that is new doesn't have Home for weeks. */
export function inTurn(list: readonly Pick[]): Pick[] {
  const spaces = [...new Set(list.map((pick) => pick.hue))].map((hue) => list.filter((pick) => pick.hue === hue));
  return Array.from({ length: Math.max(0, ...spaces.map((s) => s.length)) }, (_, i) => spaces.flatMap((s) => s.slice(i, i + 1))).flat();
}

/**
 * This week's one: new things first. With nothing new, the spaces take a week each in turn, however
 * much each of them has, and a space brings a different one every time it comes round. `not` says
 * what a week can't have.
 */
function ofWeek(list: readonly Pick[], now: Date, not: (week: number) => string | undefined = () => undefined): Pick | undefined {
  const added = (pick: Pick) => pick.added!;
  const out = list.filter((pick) => new Date(added(pick)) <= now);
  const n = weekNumber(now);
  const mine = out.filter((pick) => pick.id !== not(n));
  if (mine.some((pick) => isNew(added(pick), now))) return pickOfWeek(inTurn(mine), added, now);
  const spaces = [...new Set(out.map((pick) => pick.hue))];
  for (let i = 0; i < spaces.length; i++) {
    const hue = turn(spaces, n + i);
    if (!mine.some((pick) => pick.hue === hue)) continue;
    // Gone through from the start, so that one that is left out doesn't bring the last one back.
    const here = out.filter((pick) => pick.hue === hue);
    const round = Math.floor(n / spaces.length);
    let at = 0;
    for (let past = 0; past <= round; past++) {
      if (past) at++;
      if (turn(here, at).id === not(n - (round - past) * spaces.length)) at++;
    }
    return turn(here, at);
  }
  return undefined;
}

/** This week's for someone this age. There is no challenge if its game isn't among theirs, as a school may leave a space out. */
export function chosen(picks: Picks, age: number, now = new Date()): { challenge?: { id: GameId; name: string; hue: SpaceId }; cards: Card[] } {
  const mine = (list: Pick[]) => list.filter((pick) => suits(pick, age));
  // A space that is apart isn't for everyone who opens Home.
  const forAll = (list: Pick[]) => mine(list).filter((pick) => !spaceOf(pick.hue).apart);
  const id = challengeGame(now);
  const challenge = picks.games.find((g) => g.id === id);
  const read = ofWeek(forAll(picks.articles), now);
  // Not the one the challenge is about, and not the words: those are for after some modules.
  // Always in the same order first: the app lists its games by space, and the website doesn't.
  const games = forAll(picks.games).sort((a, b) => GAME_IDS.indexOf(a.id as GameId) - GAME_IDS.indexOf(b.id as GameId));
  const play = ofWeek(games.filter((g) => !g.quiet && !g.id.startsWith('words-')), now, (week) => turn(CHALLENGES, week));
  const apply = openingsOfWeek(mine(picks.openings) as (Pick & { closes: string })[], now)[0];
  const kind = (name: string, added: string) => (isNew(added, now) ? `New ${name.toLowerCase()}` : name);
  return {
    challenge: challenge && { id, name: challenge.title, hue: challenge.hue },
    cards: [
      ...(read ? [{ ...read, section: 'articles' as const, kind: kind('Article', read.added!) }] : []),
      ...(play ? [{ ...play, section: 'games' as const, kind: kind('Game', play.added!) }] : []),
      ...(apply ? [{ ...apply, section: 'opportunities' as const, kind: 'Opportunity', note: `${apply.note}. ${timeLeft(apply.closes, now)}` }] : []),
    ],
  };
}

/** Under the challenge's name: what it is, or how it went. */
export const challengeText = (done?: { right: number; of: number }): string => (done ? `You got ${done.right} of ${done.of}. New one on Monday` : 'Six questions, from easy to hard');
