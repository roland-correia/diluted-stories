// A space, as on the website (pages/spaces/ and components/SpaceShell.astro): its name, its
// tabs, then its modules group by group, or one of its channels. On a wide screen the
// other spaces are down the side.

import { useCallback, useRef, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions, type ScrollViewInstance } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArticleCard, Chips, Fine, GroupCard, ModuleCard, SpaceTile } from '../components/cards';
import { Community } from '../components/Community';
import { GameList } from '../components/GameCards';
import { Garage } from '../components/Garage';
import { LibraryNotice } from '../components/LibraryNotice';
import { Opportunities } from '../components/Opportunities';
import { ScamLibrary } from '../components/ScamLibrary';
import { Footer, RoundButton, TabBar, useOpenSettings } from '../components/shell';
import { updateMe, useRecord } from '../learner';
import { useLibrary } from '../library';
import { useNav } from '../nav';
import { useModuleStates } from '../progress';
import { useSession } from '../session';
import { useSpaces } from '../spaces';
import { hue, useSettings, useTheme } from '../theme';
import { Button, COLUMN, Notice, Screen, T, Title, useRoom } from '../ui';
import { articlesIn, channels, isSection, type ChannelId, type Space, type SpaceId } from '../website';

export function SpaceScreen({ id, channel, group, scam, opening, part }: { id: SpaceId; channel?: ChannelId; group?: string; scam?: string; opening?: string; part?: string }) {
  const scroll = useRef<ScrollViewInstance>(null);
  const t = useTheme();
  const nav = useNav();
  const openSettings = useOpenSettings();
  const { profile } = useSession();
  const { status } = useLibrary();
  const { width } = useWindowDimensions();
  const room = useRoom();
  const insets = useSafeAreaInsets();
  const { open, main, tabsOf, channelsOf, read, shows } = useSpaces();
  const space = open.find((s) => s.id === id);
  const wide = width >= 960;
  const back = () => (nav.canGoBack ? nav.back() : nav.reset({ name: 'tabs', tab: 'home' }));
  const go = (to: SpaceId, ch?: ChannelId) => nav.replace({ name: 'space', id: to, channel: ch });
  const tabs = <TabBar current="home" onTab={(tab) => nav.reset({ name: 'tabs', tab })} />;
  // The bar is the space's own colour, up behind the clock.
  const head = (of?: Space) => (
    <View style={{ paddingTop: insets.top, backgroundColor: of?.banner.back ?? t.ground }}>
      {of ? <StatusBar style={of.banner.ink === '#ffffff' ? 'light' : 'dark'} /> : null}
      <View style={{ width: '100%', maxWidth: wide ? t.rem * 64 : COLUMN + t.rem * 2.3, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: t.rem * 0.75, minHeight: t.rem * 4.2, paddingHorizontal: t.rem * 1.15 }}>
        <RoundButton label="Back" icon="back" onPress={back} />
        <View style={{ flex: 1 }}>
          {of ? (
            <T size="2xl" w={800} lh={1.2} header color={of.banner.ink} fit={room - t.rem * 7} close>
              {of.name}
            </T>
          ) : null}
        </View>
        <RoundButton label="Settings" text="Aa" onPress={openSettings} />
      </View>
    </View>
  );

  if (!space) {
    return (
      <Screen edges={['left', 'right']} header={head()} bottom={tabs}>
        {status === 'loading' ? <LibraryNotice /> : <NotForYou free={profile?.mode === 'trial'} />}
      </Screen>
    );
  }

  const shown = channelsOf(space);
  const current = channel && tabsOf(space).includes(channel) ? channel : undefined;
  // Switched off under Aa: say so, and offer it back.
  const off = current && !shown.includes(current) ? current : undefined;
  const research = shows('articles') ? () => nav.push({ name: 'article', id: 'practice-for-tests' }) : undefined;

  let page: ReactNode;
  if (off) page = <SectionOff id={off} />;
  else if (!current) page = <Modules key={space.id} space={space} group={group} />;
  else if (current === 'articles') page = read(articlesIn(space.id)).map((article) => <ArticleCard key={article.id} article={article} space={space.id} />);
  else if (current === 'games') page = <GameList space={space.id} onResearch={research} />;
  else if (current === 'opportunities') page = <Opportunities opening={opening} />;
  else if (current === 'garage') page = <Garage part={part} toTop={() => scroll.current?.scrollTo({ y: 0, animated: !t.reduced })} />;
  else if (current === 'library') page = <ScamLibrary scam={scam} />;
  else page = <Community space={space} />;

  const channelTabs = <Tabs space={space} channels={shown} current={current} onChannel={(ch) => go(space.id, ch)} />;
  const content = (
    <>
      {page}
      <Footer />
    </>
  );

  if (wide) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: t.ground }} edges={['left', 'right']}>
        {head(space)}
        <View style={{ flex: 1, width: '100%', maxWidth: t.rem * 64, alignSelf: 'center' }}>
          <View style={{ flex: 1, flexDirection: 'row' }}>
            <ScrollView style={{ flexGrow: 0, width: t.rem * 15 }} contentContainerStyle={{ padding: t.rem, gap: 4 }}>
              {(space.apart ? [...main, space] : main).map((item) => (
                <RailItem key={item.id} space={item} on={item.id === space.id} onPress={() => go(item.id)} />
              ))}
            </ScrollView>
            <View style={{ flex: 1 }}>
              <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center' }}>{channelTabs}</View>
              <Screen key={`${space.id}/${current}`} edges={[]} scrollRef={scroll}>
                {content}
              </Screen>
            </View>
          </View>
        </View>
        {tabs}
      </SafeAreaView>
    );
  }
  return (
    <Screen
      key={`${space.id}/${current}`}
      edges={['left', 'right']}
      scrollRef={scroll}
      header={
        <>
          {head(space)}
          <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center' }}>{channelTabs}</View>
        </>
      }
      bottom={tabs}
    >
      {content}
    </Screen>
  );
}

/** A link to something for another age, or that a school doesn't show. */
export function NotForYou({ free }: { free: boolean }) {
  const nav = useNav();
  return (
    <>
      <Title>{free ? "This isn't for your age group" : "This isn't open to you"}</Title>
      <Button label="Back to Home" onPress={() => nav.reset({ name: 'tabs', tab: 'home' })} />
    </>
  );
}

/** Shown in place of a section switched off under Aa, when something leads to it. */
export function SectionOff({ id }: { id: ChannelId }) {
  const t = useTheme();
  const { settings, setSetting } = useSettings();
  if (!isSection(id)) return null;
  return (
    <View style={{ gap: t.rem * 0.75, padding: t.rem, borderRadius: 18, borderWidth: 1, borderColor: t.okay.line, backgroundColor: t.okay.bg }}>
      <T w={700} color={t.okay.ink}>
        You have turned {channels[id].name} off.
      </T>
      <Button
        kind="secondary"
        label="Show it again"
        onPress={() =>
          setSetting(
            'off',
            settings.off
              .split(' ')
              .filter((section) => section && section !== id)
              .join(' '),
          )
        }
      />
    </View>
  );
}

// ---------------------------------------------------------------- its modules

function Modules({ space, group: asked }: { space: Space; group?: string }) {
  const { me } = useRecord();
  const library = useLibrary();
  // Only what can be read today. A class's teacher opens the rest when it gets there.
  const all = library.groupsIn(space.id);
  const groups = all.map((g) => ({ ...g, modules: g.modules.filter((m) => m.open) })).filter((g) => g.modules.length > 0);
  const waiting = all.some((g) => g.modules.some((m) => !m.open));
  const states = useModuleStates();
  // A child's age stays the same from one visit to the next, so Parenting remembers it.
  const remembers = space.id === 'parenting';
  const [chosen, setChosen] = useState(asked ?? (remembers ? (me.parenting ?? '') : ''));
  const group = groups.some((g) => g.id === chosen) ? chosen : '';
  const choose = (id: string) => {
    setChosen(id);
    if (remembers) updateMe(({ parenting: _, ...rest }) => (id ? { ...rest, parenting: id } : rest));
  };
  return (
    <>
      <LibraryNotice />
      {groups.length > 1 ? <Chips label="Show" options={[['', 'All'], ...groups.map((g): [string, string] => [g.id, g.name])]} value={group} onChange={choose} /> : null}
      {groups
        .filter((g) => !group || g.id === group)
        .map((g) => (
          <GroupCard key={g.id} group={g} total={g.modules.length} done={g.modules.filter((module) => states.get(module.key)?.complete).length}>
            {g.modules.map((module) => (
              <ModuleCard key={module.key} module={module} row />
            ))}
          </GroupCard>
        ))}
      {waiting ? <Notice>{groups.length ? 'Your teacher will open more here.' : "Your teacher hasn't opened anything here yet."}</Notice> : null}
      {space.note ? <Fine>{space.note}</Fine> : null}
    </>
  );
}

// ---------------------------------------------------------------- tabs and the rail

function Tabs({ space, channels: list, current, onChannel }: { space: Space; channels: ChannelId[]; current?: ChannelId; onChannel: (id?: ChannelId) => void }) {
  const t = useTheme();
  const row = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const size = useRef(0);
  const item = useRef<{ x: number; w: number } | null>(null);
  // Keeps the current tab in view.
  const centre = useCallback(() => {
    if (item.current && size.current) row.current?.scrollTo({ x: Math.max(0, item.current.x + item.current.w / 2 - size.current / 2), animated: false });
  }, []);
  const all: { id?: ChannelId; name: string }[] = [{ name: 'Modules' }, ...list.map((id) => ({ id, name: channels[id].name }))];
  return (
    <View accessibilityRole="tablist" accessibilityLabel={space.name} style={{ borderBottomWidth: 1, borderBottomColor: t.line }}>
      <ScrollView
        ref={row}
        horizontal
        showsHorizontalScrollIndicator={false}
        onLayout={(e) => {
          size.current = e.nativeEvent.layout.width;
          centre();
        }}
        contentContainerStyle={{ gap: t.rem * 1.5, paddingHorizontal: t.rem * 1.15 }}
      >
        {all.map(({ id, name }) => {
          const on = id === current;
          return (
            <Pressable
              key={name}
              accessibilityRole="tab"
              accessibilityLabel={name}
              accessibilityState={{ selected: on }}
              aria-selected={on}
              onPress={() => !on && onChannel(id)}
              onLayout={
                on
                  ? (e) => {
                      item.current = { x: e.nativeEvent.layout.x, w: e.nativeEvent.layout.width };
                      centre();
                    }
                  : undefined
              }
              style={{ minHeight: t.rem * 3, justifyContent: 'center', borderBottomWidth: 3, borderBottomColor: on ? hue(t, space.id).c : 'transparent' }}
            >
              <T size="sm" w={600} lh={1.3} color={on ? t.ink : t.muted}>
                {name}
              </T>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

function RailItem({ space, on, onPress }: { space: Space; on: boolean; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={space.name}
      accessibilityState={{ selected: on }}
      aria-current={on ? 'true' : undefined}
      onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 13, minHeight: t.rem * 3.25, paddingHorizontal: 11, paddingVertical: 6, borderRadius: 12, backgroundColor: on ? t.surface2 : 'transparent' }}
    >
      <SpaceTile space={space} size={t.rem * 2.25} />
      <T size="sm" w={600} lh={1.3} color={on ? t.ink : t.muted} style={{ flex: 1 }}>
        {space.name}
      </T>
    </Pressable>
  );
}
