// "This week" on Home (apps/good-call/src/lib/spotlight.ts): the website and the app each list
// things in their own order, and still have to show the same ones all week.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const lib = (file: string) => import(pathToFileURL(resolve(import.meta.dirname, '../../../apps/good-call/src/lib', file)).href);
const s = await lib('spotlight.ts');
const { games } = await lib('games/index.ts');
const { GAME_IDS } = await lib('games/record.ts');
const { articles } = await lib('articles.ts');
const { spaces, mainSpaces } = await lib('spaces.ts');

const spaceOf = (id: string) => spaces.find((space: any) => space.id === id);
const read = articles.map((a: any) => s.article(a, 2, ''));
// As the website lists them, then as the app does: space by space.
const website = { articles: read, games: games.map((g: any) => s.game(g, spaceOf(g.space))), openings: [] };
const app = { articles: read, games: spaces.flatMap((space: any) => games.filter((g: any) => g.space === space.id).map((g: any) => s.game(g, space))), openings: [] };
const weeks = Array.from({ length: 40 }, (_, i) => new Date(2027, 0, 4 + 7 * i, 9));
const at = (picks: any, age: number, now: Date) => s.chosen(picks, age, now);

test('the website and the app show the same article, game and challenge, every week and at every age', () => {
  assert.notDeepEqual(website.games.map((g: any) => g.id), app.games.map((g: any) => g.id), 'they are listed the same way, so this test shows nothing');
  for (const age of [13, 16, 18]) for (const now of weeks) assert.deepEqual(at(website, age, now), at(app, age, now), `${age} on ${now.toDateString()}`);
});

test('every space takes a turn, nobody gets something above their age, and the game is never the challenge', () => {
  assert.deepEqual([...GAME_IDS].sort(), games.map((g: any) => g.id).sort(), 'a game that is not in GAME_IDS');
  for (const age of [13, 16, 18]) {
    const seen = { articles: new Set<string>(), games: new Set<string>() };
    for (const now of weeks) {
      const { challenge, cards } = at(website, age, now);
      const [article, game] = cards;
      assert.equal(article.section, 'articles');
      assert.equal(game.section, 'games');
      assert.notEqual(game.id, challenge.id, `${game.id} twice`);
      for (const card of cards) assert.ok(card.minAge <= age, `${card.id} at ${age}`);
      seen.articles.add(article.hue);
      seen.games.add(game.hue);
    }
    // Parenting has its own door, and isn't among the week's picks.
    const theirs = mainSpaces.filter((space: any) => space.minAge <= age).map((space: any) => space.id).sort();
    assert.deepEqual([...seen.articles].sort(), theirs, `articles at ${age}`);
    assert.deepEqual([...seen.games].sort(), theirs, `games at ${age}`);
  }
});

test('with nothing new, every space has a week before one comes round again, and then it is something else', () => {
  for (const age of [13, 16, 18]) {
    const theirs = mainSpaces.filter((space: any) => space.minAge <= age).length;
    // Long after the last thing was added.
    const later = Array.from({ length: theirs * 3 }, (_, i) => at(website, age, new Date(2028, 0, 3 + 7 * i, 9)).cards);
    for (const [place, name] of [[0, 'article'], [1, 'game']] as const) {
      const rounds = [0, 1, 2].map((r) => later.slice(r * theirs, (r + 1) * theirs).map((cards: any) => cards[place]));
      for (const round of rounds) assert.equal(new Set(round.map((card: any) => card.hue)).size, theirs, `${name}s at ${age}: ${round.map((card: any) => card.hue)}`);
      // A space may only repeat itself if it has nothing else that Home can show.
      const from = place ? website.games.filter((g: any) => !g.quiet && !g.id.startsWith('words-')) : website.articles;
      const others = (card: any) => from.filter((pick: any) => pick.hue === card.hue && pick.minAge <= age).length - 1;
      assert.deepEqual(rounds[0].filter((card: any, i: number) => card.id === rounds[1][i].id && others(card) > 0).map((card: any) => card.id), [], `${name}s at ${age}: the same ones twice`);
    }
  }
});

test('nothing that somebody would have to explain is put on Home', () => {
  const byId = (id: string) => articles.find((a: any) => a.id === id);
  // About a private module, or marked by hand.
  for (const id of ['you-might-be-pregnant', 'somebody-has-a-knife', 'love-or-control', 'when-someone-dies']) assert.equal(s.featured(byId(id)), false, id);
  for (const id of ['cheaper-buses-and-trains', 'teenage-sleep']) assert.equal(s.featured(byId(id)), true, id);
  // A game about control is played from its space, and is never the week's game.
  assert.ok(website.games.find((g: any) => g.id === 'flags').quiet);
  for (const now of weeks) for (const picks of [website, app]) assert.ok(at(picks, 18, now).cards.every((card: any) => card.id !== 'flags'), now.toDateString());
  // Still plenty left to choose from, at every age.
  for (const age of [13, 16, 18]) assert.ok(articles.filter((a: any) => s.featured(a) && a.minAge <= age).length > 50);
});
