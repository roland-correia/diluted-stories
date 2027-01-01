// The Search tab, as on the website (pages/search.astro and scripts/search.ts): every
// module, article, scam and game, found by its words (lib/find.ts). A module is also found by
// its questions' titles, if they are written for this person's age, and by the words people
// use for its subject (lib/also.ts). Nothing is sent anywhere, and past searches aren't kept or
// shown: a phone can be shared. Until something is typed, every topic is there to open, under
// the space it belongs to.

import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { bannerOf, TopicTile } from '../components/banners';
import { ArticleCard, Group, ModuleCard, PlaceCard, Words } from '../components/cards';
import { GameCard } from '../components/GameCards';
import { LibraryNotice } from '../components/LibraryNotice';
import { SearchBox } from '../components/SearchBox';
import { Footer } from '../components/shell';
import { groupOf, useLibrary, type LibraryModule } from '../library';
import { useNav } from '../nav';
import { useSpaces } from '../spaces';
import { useTheme } from '../theme';
import { Inset, T, Title, useRoom } from '../ui';
import { also, articles, asks, channels, find, findable, HELP_NOW, IDEAS, needsHelp, OPENINGS, SCAM_GROUPS, scams, shelves, spaceOf, type Article, type Findable, type Game, type Scam } from '../website';

type Entry = Findable & ({ kind: 'module'; item: LibraryModule } | { kind: 'article'; item: Article } | { kind: 'scam'; item: Scam } | { kind: 'game'; item: Game } | { kind: 'openings'; item: null });

/** What the search last held, so coming back from a result finds it as it was. */
let lastQuery = '';

export function Search() {
  const t = useTheme();
  const nav = useNav();
  const { modules } = useLibrary();
  const { open, shows, read, gamesOf } = useSpaces();
  const [query, setQueryState] = useState(lastQuery);
  const setQuery = (text: string) => setQueryState((lastQuery = text));

  const all = useMemo((): Entry[] => {
    const isOpen = (id: string) => open.some((s) => s.id === id);
    return [
      ...(isOpen('work') && shows('opportunities') ? [{ kind: 'openings' as const, item: null, ...findable(OPENINGS.name, OPENINGS.also) }] : []),
      ...modules
        .filter((m) => m.open)
        .map((m) => {
          const group = groupOf(m.group);
          const titles = m.questions.filter((q) => m.ids.includes(q.id)).map((q) => q.words);
          return { kind: 'module' as const, item: m, ...findable(`${m.name} ${group.name}`, m.full, m.blurb, group.full, spaceOf(m.space).name, also[m.key] ?? '', ...titles) };
        }),
      ...(shows('articles') ? read(articles).filter((a) => a.spaces.some(isOpen)) : []).map((a) => ({ kind: 'article' as const, item: a, ...findable(a.title, a.summary, ...a.parts.map((part) => part.heading), ...a.spaces.map((id) => spaceOf(id).name)) })),
      ...(isOpen('money') && shows('library') ? scams : []).map((s) => ({ kind: 'scam' as const, item: s, ...findable(s.name, s.also ?? '', SCAM_GROUPS[s.group], 'scam') })),
      ...open.flatMap((s) => gamesOf(s.id)).map((g) => ({ kind: 'game' as const, item: g, ...findable(g.name, g.blurb, g.why, spaceOf(g.space).name, ...Object.values(g.skills), 'game practice test') })),
    ];
  }, [modules, open, shows, read, gamesOf]);

  const ideas = useMemo(() => IDEAS.filter((idea) => find(idea, all).items.length > 0), [all]);
  const { items, instead } = useMemo(() => find(query, all), [query, all]);
  const help = needsHelp(query);
  const count = items.length;
  const results = {
    openings: items.some((e) => e.kind === 'openings'),
    modules: items.flatMap((e) => (e.kind === 'module' ? [e.item] : [])),
    articles: items.flatMap((e) => (e.kind === 'article' ? [e.item] : [])),
    scams: items.flatMap((e) => (e.kind === 'scam' ? [e.item] : [])),
    games: items.flatMap((e) => (e.kind === 'game' ? [e.item] : [])),
  };

  return (
    <>
      <Title>Search</Title>
      <SearchBox label="Search Good Call" ideas={ideas} value={query} onChange={setQuery} />
      <LibraryNotice />
      {help ? (
        <View accessibilityLiveRegion="polite" style={{ gap: t.rem * 0.6, padding: t.rem * 1.2, borderRadius: 18, borderWidth: 2, borderColor: t.accent, backgroundColor: t.surface }}>
          <Inset less={t.rem * 2.4 + 4}>
            <T size="md" w={700} header>
              {HELP_NOW.title}
            </T>
            {HELP_NOW.text.map((line) => (
              <T key={line} reading>
                <Words text={line} />
              </T>
            ))}
          </Inset>
        </View>
      ) : null}
      {instead ? (
        <T color={t.muted}>
          Showing results for <T w={700}>{instead}</T>
        </T>
      ) : null}
      {asks(query) && !help ? (
        // Said aloud. With results it takes no room, as they speak for themselves.
        <View accessible accessibilityLiveRegion="polite" accessibilityLabel={`${count} ${count === 1 ? 'result' : 'results'}`} style={count ? { position: 'absolute', width: 1, height: 1 } : undefined}>
          {count === 0 ? <T color={t.muted}>Nothing found. Try another word, or pick something below.</T> : null}
        </View>
      ) : null}
      {results.openings ? (
        <Group title={OPENINGS.name}>
          <PlaceCard name={OPENINGS.line} text={OPENINGS.text} icon={channels.opportunities.icon} space="work" onPress={() => nav.push({ name: 'space', id: 'work', channel: 'opportunities' })} />
        </Group>
      ) : null}
      {results.modules.length ? (
        <Group title="Modules">
          {results.modules.map((m) => (
            <ModuleCard key={m.key} module={m} where={groupOf(m.group).name} />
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
            <GameCard key={g.id} game={g} where />
          ))}
        </Group>
      ) : null}
      {count === 0 && !help ? <Explore /> : null}
      <Footer />
    </>
  );
}

/** Every topic they can open, under the space it belongs to. */
function Explore() {
  const t = useTheme();
  const nav = useNav();
  const room = useRoom();
  const { groupsIn } = useLibrary();
  const { open, channelsOf } = useSpaces();
  const list = useMemo(
    () =>
      shelves(({ space, group, channel }) => {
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

  return (
    <>
      {list.map(({ space, tiles }) => (
        <Group key={space} title={spaceOf(space).name}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
            {tiles.map(({ id, name, blurb, group, channel, art }) => (
              <TopicTile key={id} name={name} text={blurb} art={art} colours={bannerOf(space)} width={width} onPress={() => nav.push({ name: 'space', id: space, group, channel })} />
            ))}
          </View>
        </Group>
      ))}
    </>
  );
}
