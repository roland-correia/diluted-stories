// The Search tab, as on the website (pages/search.astro and scripts/search.ts): every
// module, article, scam and game, found by its words. A module is also found by its
// questions' titles, but only those written for this person's age. Nothing is sent anywhere,
// and past searches aren't kept or shown: a phone can be shared. Until something is typed,
// there is a wall of everything to open, by colour and face.

import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Banner, bannerOf, WallTile, type BannerColours } from '../components/banners';
import { ArticleCard, Group, ModuleCard } from '../components/cards';
import { GameCard } from '../components/GameCards';
import { LibraryNotice } from '../components/LibraryNotice';
import { SearchBox } from '../components/SearchBox';
import { Footer } from '../components/shell';
import { groupOf, useLibrary, type LibraryModule } from '../library';
import { useRecord } from '../learner';
import { useNav } from '../nav';
import { useModuleStates } from '../progress';
import { useSpaces } from '../spaces';
import { useTheme } from '../theme';
import { T, Title, useRoom } from '../ui';
import { articles, channels, games, SCAM_GROUPS, scams, spaceOf, wall, type Article, type Game, type Scam } from '../website';

/** Lower case, without accents or punctuation, so "Pre-school" matches "preschool" and "pre school". */
const normal = (text: string) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ');

type Entry<Item> = { item: Item; words: string; squashed: string };
const entry = <Item,>(item: Item, words: string[]): Entry<Item> => {
  const text = normal(words.join(' '));
  return { item, words: ` ${text}`, squashed: text.replace(/ /g, '') };
};

/** What the search last held, so coming back from a result finds it as it was. */
let lastQuery = '';

export function Search() {
  const t = useTheme();
  const nav = useNav();
  const { modules } = useLibrary();
  const { open, shows, read } = useSpaces();
  const [query, setQueryState] = useState(lastQuery);
  const setQuery = (text: string) => setQueryState((lastQuery = text));

  const index = useMemo(() => {
    const has = (space: string, channel: 'library' | 'games') => open.some((s) => s.id === space) && shows(channel);
    return {
      modules: modules
        .filter((m) => m.open)
        .map((m): Entry<LibraryModule> => {
          const group = groupOf(m.group);
          const titles = m.questions.filter((q) => m.ids.includes(q.id)).map((q) => q.words);
          return entry(m, [m.name, m.full, m.blurb, group.name, group.full, spaceOf(m.space).name, ...titles]);
        }),
      articles: shows('articles') ? read(articles).filter((a) => a.spaces.some((id) => open.some((s) => s.id === id))).map((a): Entry<Article> => entry(a, [a.title, a.summary, ...a.spaces.map((id) => spaceOf(id).name)])) : [],
      scams: has('money', 'library') ? scams.map((s): Entry<Scam> => entry(s, [s.name, s.also ?? '', SCAM_GROUPS[s.group], 'scam scams'])) : [],
      games: has('work', 'games') ? games.map((g): Entry<Game> => entry(g, [g.name, g.blurb, g.why, 'game games practice test tests'])) : [],
    };
  }, [modules, open, shows, read]);

  const terms = normal(query).split(' ').filter(Boolean);
  // Each word has to start a word, so "cv" does not find "received".
  const found = <Item,>(entries: Entry<Item>[]): Item[] =>
    terms.length ? entries.filter(({ words, squashed }) => terms.every((term) => words.includes(` ${term}`) || (term.length > 3 && squashed.includes(term)))).map(({ item }) => item) : [];
  const results = { modules: found(index.modules), articles: found(index.articles), scams: found(index.scams), games: found(index.games) };
  const count = results.modules.length + results.articles.length + results.scams.length + results.games.length;

  return (
    <>
      <Title>Search</Title>
      <SearchBox label="Search Good Call" placeholder="Try hug, parcel or CV" value={query} onChange={setQuery} />
      <LibraryNotice />
      {terms.length > 0 ? (
        <View accessible accessibilityLiveRegion="polite" accessibilityLabel={`${count} ${count === 1 ? 'result' : 'results'}`}>
          {count === 0 ? <T color={t.muted}>Nothing found. Try another word, or pick something below.</T> : null}
        </View>
      ) : null}
      {results.modules.length ? (
        <Group title="Modules">
          {results.modules.map((m) => (
            <ModuleCard key={m.key} module={m} where={m.space === 'parenting' ? groupOf(m.group).name : spaceOf(m.space).name} />
          ))}
        </Group>
      ) : null}
      {results.articles.length ? (
        <Group title="Articles">
          {results.articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </Group>
      ) : null}
      {results.scams.length ? (
        <Group title="Scams">
          <View>
            {results.scams.map((s) => (
              <Pressable key={s.id} accessibilityRole="button" accessibilityLabel={`${s.name}. ${SCAM_GROUPS[s.group]}`} onPress={() => nav.push({ name: 'space', id: 'money', channel: 'library', scam: s.id })} style={{ paddingVertical: 7, minHeight: 48 }}>
                <T w={600} color={t.accent} lh={1.4} style={{ textDecorationLine: 'underline' }}>
                  {s.name}
                </T>
                <T size="sm" color={t.muted}>
                  {SCAM_GROUPS[s.group]}
                </T>
              </Pressable>
            ))}
          </View>
        </Group>
      ) : null}
      {results.games.length ? (
        <Group title="Games">
          {results.games.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </Group>
      ) : null}
      {count === 0 ? <Explore /> : null}
      <Footer />
    </>
  );
}

/** Good Call's own green, for the banner that belongs to no space. */
const GREEN: BannerColours = { back: '#0a7a57', ink: '#ffffff', light: '#2c9270', deep: '#086347' };

/** Something picked for you, then a tile for everything there is. */
function Explore() {
  const t = useTheme();
  const nav = useNav();
  const room = useRoom();
  const { modules, groupsIn } = useLibrary();
  const { open, channelsOf } = useSpaces();
  const { character } = useRecord().me;
  const states = useModuleStates();
  const tiles = useMemo(
    () =>
      wall(({ space, group, channel }) => {
        const home = open.find((s) => s.id === space);
        if (!home) return false;
        if (channel) return channelsOf(home).includes(channel);
        return groupsIn(space).some((g) => g.id === group && g.modules.some((m) => m.open));
      }),
    [open, channelsOf, groupsIn],
  );
  // As many to a row as fit, two on a phone.
  const gap = t.rem * 0.65;
  const across = t.scale > 1.3 ? 1 : Math.max(2, Math.floor((room + gap) / (t.rem * 11.5 + gap)));
  const width = Math.floor((room - gap * (across - 1)) / across);

  function surprise() {
    const ready = modules.filter((m) => m.open);
    const fresh = ready.filter((m) => !states.get(m.key)?.complete);
    const from = fresh.length ? fresh : ready;
    nav.push({ name: 'reader', id: from[Math.floor(Math.random() * from.length)].key });
  }

  return (
    <>
      {modules.some((m) => m.open) ? <Banner small colours={GREEN} face={character.cast} title="Surprise me" text="Opens a module picked at random" onPress={surprise} /> : null}
      {tiles.length ? (
        <Group title="Explore">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
            {tiles.map(({ id, name, space, group, channel, face, icon }) => (
              <WallTile
                key={id}
                name={name}
                hint={channel ? channels[channel].blurb : `In ${spaceOf(space).name}`}
                colours={bannerOf(space)}
                face={face}
                icon={icon}
                width={width}
                onPress={() => nav.push({ name: 'space', id: space, group, channel })}
              />
            ))}
          </View>
        </Group>
      ) : null}
    </>
  );
}
