// Spaces, as on the website (pages/spaces/ and pages/articles/): everything on one
// subject in one place. Courses, games, articles, opportunities, the scam library and the
// community, which isn't open yet. The words all come from the website's own files.

import { columnsIn, grown } from '../../../client/src/text-scale';
import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { Linking, Platform, Pressable, ScrollView, TextInput, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { Book, useCourseStates } from '../components/books';
import { Icon } from '../components/art';
import { GameList, MixCard } from '../components/GameCards';
import { Disclosure, Footer, openLink, RoundButton, TabBar, useOpenSettings, useToast } from '../components/shell';
import { catalogue } from '../content';
import { addToCalendar } from '../files';
import { useLibrary } from '../library';
import { useNav } from '../nav';
import { timeLeft } from '../../../client/src/opportunities';
import { Chevron, Fold } from '../components/shell';
import { useOpportunities } from '../opportunities';
import { useSession } from '../session';
import { mix, useSettings, useTheme } from '../theme';
import { Button, COLUMN, Kicker, Screen, T, TextButton, useRoom } from '../ui';
import { speak, stopSpeaking, useVoiceStatus } from '../voice';
import {
  articles,
  articlesIn,
  care,
  channels,
  checkPost,
  COMMUNITY_AGE,
  finders,
  isSection,
  KINDS,
  MAX_POST,
  minutesToRead,
  rules,
  SCAM_GROUPS,
  SCAM_READERS,
  scams,
  SCAMS_CHECKED,
  scamSources,
  spaces,
  starters,
  type Article,
  type ChannelId,
  type FilterResult,
  type Kind,
  type Opportunity,
  type Scam,
  type ScamGroup,
  type ScamReader,
  type Space,
  type SpaceId,
} from '../website';

const longDate = (date: string) => new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** What this person sees: the spaces for their age, without the sections they have switched off. */
export function useSpaces() {
  const library = useLibrary();
  const { profile } = useSession();
  const { settings } = useSettings();
  return useMemo(() => {
    const off = settings.off.split(' ');
    const shows = (section: string) => !off.includes(section);
    const { age } = library;
    // A pupil sees a space only if their school shows them a course in it.
    const open = spaces.filter((s) => s.minAge <= age && (profile?.mode !== 'pupil' || s.sets.some((id) => library.byId(id))));
    const channelsOf = (space: Space) => space.channels.filter((id) => (!isSection(id) || shows(id)) && (id !== 'community' || age >= COMMUNITY_AGE));
    const read = (list: Article[]) => list.filter((a) => a.minAge <= age);
    return { age, shows, open, channelsOf, read };
  }, [library, profile?.mode, settings.off]);
}

// ---------------------------------------------------------------- pieces

/** Each tile is as wide as its name, and never narrower than this, so no name breaks mid-word at any text size. */
function useTileWidth() {
  const t = useTheme();
  return t.rem * 4.2;
}

function Tile({ svg, colour, size }: { svg: string; colour: string; size?: number }) {
  const t = useTheme();
  const d = size ?? t.rem * 2.75;
  const id = `tile${colour.slice(1)}`;
  return (
    <View style={{ width: d, height: d, borderRadius: 14, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={d} height={d} style={{ position: 'absolute' }}>
        <Defs>
          <LinearGradient id={id} x1="0.2" y1="0" x2="0.8" y2="1">
            <Stop offset="0" stopColor={colour} />
            <Stop offset="1" stopColor={mix(colour, 45, '#000000')} />
          </LinearGradient>
        </Defs>
        <Rect width={d} height={d} fill={`url(#${id})`} />
      </Svg>
      <Icon svg={svg} size={d * 0.53} color="#ffffff" width={1.8} />
    </View>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  const t = useTheme();
  return (
    <View style={{ gap: t.rem * 0.8, marginTop: t.rem * 0.4 }}>
      <T size="lg" w={700} lh={1.3} header>
        {title}
      </T>
      {children}
    </View>
  );
}

/** A row that leads somewhere: the scam library, a course to practise, what to do first. */
function Feature({ title, text, icon, colour, urgent, onPress }: { title: string; text: string; icon?: string; colour?: string; urgent?: boolean; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${text}`}
      onPress={onPress}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: t.rem * 0.9, padding: t.rem, borderRadius: 20, borderWidth: 1, borderColor: pressed ? t.accent : urgent ? t.risky.line : t.line, backgroundColor: urgent ? t.risky.bg : t.surface })}
    >
      {icon && colour ? <Tile svg={icon} colour={colour} /> : null}
      <View style={{ flex: 1, gap: 3 }}>
        <T w={700} lh={1.35} color={urgent ? t.risky.ink : t.ink}>
          {title}
        </T>
        <T size="sm" lh={1.5} color={urgent ? t.risky.ink : t.muted}>
          {text}
        </T>
      </View>
    </Pressable>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const t = useTheme();
  const nav = useNav();
  const minutes = `${minutesToRead(article)} min read`;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${article.title}. ${article.summary} ${minutes}`}
      onPress={() => nav.push({ name: 'article', id: article.id })}
      style={({ pressed }) => ({ gap: t.rem * 0.35, padding: t.rem, borderRadius: 20, borderWidth: 1, borderColor: pressed ? t.accent : t.line, backgroundColor: t.surface })}
    >
      <T size="md" w={700} lh={1.3}>
        {article.title}
      </T>
      <T size="sm" color={t.muted} lh={1.55}>
        {article.summary}
      </T>
      <T size="xs" w={700} color={t.accent}>
        {minutes}
      </T>
    </Pressable>
  );
}

function Tag({ children, soon }: { children: ReactNode; soon?: boolean }) {
  const t = useTheme();
  return (
    <View style={{ paddingHorizontal: 11, paddingVertical: 3, borderRadius: 999, backgroundColor: soon ? t.okay.bg : t.surface2 }}>
      <T size="xs" w={700} lh={1.4} color={soon ? t.okay.ink : t.ink}>
        {children}
      </T>
    </View>
  );
}

/** Closed, what helps someone decide whether to look; the rest on opening, as on the website. */
function OpportunityCard({ item }: { item: Opportunity }) {
  const [open, setOpen] = useState(false);
  const t = useTheme();
  const toast = useToast();
  const left = timeLeft(item);
  const notOpen = item.opens && Date.parse(item.opens) > Date.now();
  const rows: [string, string][] = [
    ['When', item.when],
    ['Pay', item.pay],
    ['Who', item.who],
    ...(notOpen ? ([['Opens', new Date(item.opens!).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })]] as [string, string][]) : []),
    ['Apply by', item.deadline],
  ];

  async function remind() {
    const closes = new Date(item.closes);
    // Two days before the deadline at 6pm, or an hour from now if that has gone, as on the website.
    let start = new Date(closes.getFullYear(), closes.getMonth(), closes.getDate() - 2, 18, 0, 0);
    if (start.getTime() < Date.now() + 30 * 60_000) start = new Date(Date.now() + 60 * 60_000);
    try {
      const given = await addToCalendar({ title: `Apply: ${item.title}, ${item.org}`, start, minutes: 30, description: `Closes: ${item.deadline}`, url: item.url }, 'good-call-deadline.ics');
      if (given && Platform.OS === 'web') toast('Reminder ready', 'Open the file to add it to your calendar.');
    } catch {
      toast("That didn't work", 'Try again in a moment.');
    }
  }

  return (
    <View style={{ borderRadius: 20, borderWidth: 1, borderColor: open ? t.accent : t.line, backgroundColor: t.surface }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.title}, ${item.org}, ${item.place}. ${KINDS[item.kind]}. ${left.text}`}
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        onPress={() => setOpen(!open)}
        style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: t.rem }}
      >
        <View style={{ flex: 1, gap: 4 }}>
          <T size="md" w={700} lh={1.3} header>
            {item.title}
          </T>
          <T size="sm" color={t.muted}>
            {item.org}
          </T>
          <T size="sm" color={t.muted}>
            {item.place}
          </T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
            <Tag>{KINDS[item.kind]}</Tag>
            <Tag soon={left.soon}>{left.text}</Tag>
          </View>
        </View>
        <View style={{ marginTop: t.rem * 0.5 }}>
          <Chevron open={open} />
        </View>
      </Pressable>
      {open ? (
      <View style={{ gap: t.rem * 0.6, paddingHorizontal: t.rem, paddingBottom: t.rem }}>
      <View style={{ gap: 6, marginVertical: 4 }}>
        {rows.map(([name, value]) => (
          <View key={name} style={{ flexDirection: 'row', gap: 10 }} accessible accessibilityLabel={`${name}: ${value}`}>
            <T size="sm" color={t.muted} lh={1.5} style={{ width: t.rem * 4.6 }}>
              {name}
            </T>
            <T size="sm" lh={1.5} w={name === 'Apply by' ? 700 : 400} style={{ flex: 1 }}>
              {value}
            </T>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        <Button label="See it on their site" hint={`${item.title}, ${item.org}. Opens in your browser`} onPress={() => openLink(item.url)} style={{ flexGrow: 1, flexBasis: t.rem * 9 }} />
        <Button kind="secondary" label="Remind me" hint={`Adds the deadline for ${item.title} to your calendar`} onPress={remind} style={{ flexGrow: 1, flexBasis: t.rem * 9 }} />
      </View>
      </View>
      ) : null}
    </View>
  );
}

/** A link out to a source, or to somewhere else to look. */
function LinkRow({ name, url, text }: { name: string; url: string; text?: string }) {
  const t = useTheme();
  return (
    <View>
      <Pressable accessibilityRole="link" accessibilityLabel={`${name}, opens in your browser`} onPress={() => openLink(url)} style={{ minHeight: 44, justifyContent: 'center' }}>
        <T w={600} color={t.accent} lh={1.4} style={{ textDecorationLine: 'underline' }}>
          {name}
        </T>
      </Pressable>
      {text ? (
        <T size="sm" color={t.muted}>
          {text}
        </T>
      ) : null}
    </View>
  );
}

function Bullets({ items, color }: { items: string[]; color?: string }) {
  const t = useTheme();
  return (
    <View style={{ gap: 8 }}>
      {items.map((item) => (
        <View key={item} style={{ flexDirection: 'row', gap: 10 }}>
          <T color={color ?? t.accent} w={800}>
            •
          </T>
          <T reading style={{ flex: 1 }}>
            {item}
          </T>
        </View>
      ))}
    </View>
  );
}

/** A pill that is on or off, for choosing what a list shows. */
function Pill({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: on }}
      aria-pressed={on}
      onPress={onPress}
      style={{ minHeight: 44, paddingHorizontal: t.rem * 0.85, borderRadius: 999, borderWidth: 1, justifyContent: 'center', borderColor: on ? t.accent : t.line, backgroundColor: on ? t.accent : t.surface }}
    >
      <T size="sm" w={600} lh={1.3} color={on ? t.accentInk : t.ink}>
        {label}
      </T>
    </Pressable>
  );
}

const cardList = (t: ReturnType<typeof useTheme>) => ({ borderRadius: 20, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, paddingHorizontal: t.rem }) as const;

// ---------------------------------------------------------------- on Home

/** The row of spaces on Home. */
export function SpaceRow() {
  const t = useTheme();
  const nav = useNav();
  const { open } = useSpaces();
  const tile = useTileWidth();
  if (open.length === 0) return null;
  return (
    <Group title="Spaces">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -t.rem * 1.15 }} contentContainerStyle={{ gap: t.rem * 0.2, paddingHorizontal: t.rem * 1.15, flexGrow: 1 }}>
        {open.map((space) => (
          <Pressable
            key={space.id}
            accessibilityRole="button"
            accessibilityLabel={`${space.name} space`}
            onPress={() => nav.push({ name: 'space', id: space.id })}
            style={({ pressed }) => ({ flexGrow: 1, minWidth: tile, paddingHorizontal: t.rem * 0.25 * t.scale, alignItems: 'center', gap: t.rem * 0.45, paddingVertical: 6, borderRadius: 14, opacity: pressed ? 0.7 : 1 })}
          >
            <Tile svg={space.icon} colour={space.colour} />
            <T size="xs" w={600} lh={1.3} align="center">
              {space.name}
            </T>
          </Pressable>
        ))}
      </ScrollView>
    </Group>
  );
}

// ---------------------------------------------------------------- the Spaces tab

export function Spaces() {
  const t = useTheme();
  const nav = useNav();
  const room = useRoom();
  const { age, shows, open, channelsOf, read } = useSpaces();
  const soon = useOpportunities(age).slice(0, 3);
  const work = open.some((s) => s.id === 'work');
  // One from each space first, so the list shows the range.
  const reads = open.map((s) => read(articles).find((a) => a.spaces[0] === s.id)).filter((a): a is Article => Boolean(a));
  return (
    <>
      <View style={{ gap: 6 }}>
        <T size="2xl" w={700} lh={1.2} header>
          Spaces
        </T>
        <T size="md" color={t.muted} lh={1.5}>
          Everything on one subject, in one place. Hide what you don't need under{' '}
          <T size="md" w={700} color={t.muted}>
            Aa
          </T>
          .
        </T>
      </View>
      {open.length === 0 ? <T color={t.muted}>There is nothing here for your age group yet. Your courses are on Home.</T> : null}
      {open.map((space) => (
        <View key={space.id} style={{ gap: t.rem * 0.75, padding: t.rem, borderRadius: 20, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface }}>
          <Pressable accessibilityRole="button" accessibilityLabel={`${space.name}. ${space.blurb}`} onPress={() => nav.push({ name: 'space', id: space.id })} style={{ flexDirection: 'row', gap: t.rem * 0.9 }}>
            <Tile svg={space.icon} colour={space.colour} />
            <View style={{ flex: 1, gap: 3 }}>
              <T size="md" w={700} lh={1.3} fit={room - t.rem * 5.65 - 2}>
                {space.name}
              </T>
              <T size="sm" color={t.muted} lh={1.5}>
                {space.blurb}
              </T>
            </View>
          </Pressable>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {channelsOf(space).map((id) => (
              <Pressable
                key={id}
                accessibilityRole="button"
                accessibilityLabel={`${space.name}: ${channels[id].name}`}
                onPress={() => nav.push({ name: 'space', id: space.id, channel: id })}
                style={({ pressed }) => ({ minHeight: 44, justifyContent: 'center', paddingHorizontal: t.rem * 0.8, borderRadius: 999, borderWidth: 1, borderColor: pressed ? t.accent : t.line })}
              >
                <T size="sm" w={600} lh={1.3}>
                  {channels[id].name}
                </T>
              </Pressable>
            ))}
          </View>
        </View>
      ))}
      {work && shows('opportunities') && soon.length ? (
        <Group title="Deadlines">
          {soon.map((item) => (
            <OpportunityCard key={item.id} item={item} />
          ))}
          <Button kind="secondary" label="See every opportunity" onPress={() => nav.push({ name: 'space', id: 'work', channel: 'opportunities' })} />
        </Group>
      ) : null}
      {shows('articles') && reads.length ? (
        <Group title="Articles">
          {reads.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </Group>
      ) : null}
      <Footer />
    </>
  );
}

// ---------------------------------------------------------------- a space

/** One space: its channels along the top (down the side on a wide screen), then the page. */
export function SpaceScreen({ id, channel }: { id: SpaceId; channel?: ChannelId }) {
  const t = useTheme();
  const nav = useNav();
  const openSettings = useOpenSettings();
  const room = useRoom();
  const { width } = useWindowDimensions();
  const { open, channelsOf, read, shows } = useSpaces();
  const space = open.find((s) => s.id === id);
  const wide = width >= 900;
  const back = () => (nav.canGoBack ? nav.back() : nav.reset({ name: 'tabs', tab: 'spaces' }));
  const go = (to: SpaceId, ch?: ChannelId) => nav.replace({ name: 'space', id: to, channel: ch });
  const list = space ? channelsOf(space) : [];
  // Switched off just now under Aa, or not for this age: the space's front page instead.
  const current = channel && list.includes(channel) ? channel : undefined;

  const bar = (
    <View style={{ width: '100%', maxWidth: wide ? undefined : COLUMN + t.rem * 2.3, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: t.rem * 4, paddingHorizontal: t.rem * 1.15 }}>
      <RoundButton label="Back" icon="back" onPress={back} />
      <RoundButton label="Settings" text="Aa" onPress={openSettings} />
    </View>
  );
  const tabs = <TabBar current="spaces" onTab={(tab) => nav.reset({ name: 'tabs', tab })} />;

  if (!space) {
    return (
      <Screen edges={['top', 'left', 'right']} header={bar} bottom={tabs}>
        <T>This space isn't open to your age group.</T>
        <Button kind="secondary" label="See every space" onPress={() => nav.reset({ name: 'tabs', tab: 'spaces' })} />
      </Screen>
    );
  }

  const research = read(articles).find((a) => a.games);
  const page = current === 'games' ? <GameList onResearch={research && shows('articles') ? () => nav.push({ name: 'article', id: research.id }) : undefined} /> : current === 'courses' ? <Courses space={space} grid /> : current === 'articles' ? <Articles space={space} /> : current === 'opportunities' ? <Opportunities /> : current === 'library' ? <ScamLibrary /> : current === 'community' ? <Community space={space} /> : <Latest space={space} onChannel={(ch) => go(space.id, ch)} />;
  const intro = (
    <View style={{ gap: 6 }}>
      {current ? <Kicker>{space.name}</Kicker> : null}
      <T size="2xl" w={700} lh={1.2} header fit={room}>
        {current ? channels[current].name : space.name}
      </T>
      <T size="md" color={t.muted} lh={1.5}>
        {current === 'community' ? space.community : current ? channels[current].blurb : space.blurb}
      </T>
    </View>
  );
  const rail = <SpaceRail wide={wide} open={open} current={space.id} onSpace={(to) => go(to)} />;
  const channelRow = <ChannelList wide={wide} channels={list} current={current} onChannel={(ch) => go(space.id, ch)} />;

  if (wide) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: t.ground }} edges={['top', 'left', 'right']}>
        {bar}
        <View style={{ flex: 1, flexDirection: 'row', width: '100%', maxWidth: 1180, alignSelf: 'center' }}>
          <ScrollView style={{ flexGrow: 0, width: t.rem * 7 }} contentContainerStyle={{ paddingVertical: t.rem }}>
            {rail}
          </ScrollView>
          <View style={{ width: t.rem * 11.5, borderRightWidth: 1, borderRightColor: t.line, padding: t.rem * 0.7 }}>{channelRow}</View>
          <View style={{ flex: 1 }}>
            <Screen key={`${space.id}/${current}`} edges={[]}>
              {intro}
              {page}
            </Screen>
          </View>
        </View>
        {tabs}
      </SafeAreaView>
    );
  }
  return (
    <Screen key={`${space.id}/${current}`} edges={['top', 'left', 'right']} header={bar} bottom={tabs}>
      <View style={{ marginTop: -t.rem * 0.9, gap: t.rem * 0.6 }}>
        {rail}
        {channelRow}
      </View>
      {intro}
      {page}
    </Screen>
  );
}

/** Keeps the chosen item of a sideways row in view. */
function useCentre() {
  const row = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const size = useRef(0);
  const item = useRef<{ x: number; w: number } | null>(null);
  const centre = useCallback(() => {
    if (item.current && size.current) row.current?.scrollTo({ x: Math.max(0, item.current.x + item.current.w / 2 - size.current / 2), animated: false });
  }, []);
  return {
    row,
    onRow: (w: number) => ((size.current = w), centre()),
    onItem: (x: number, w: number) => ((item.current = { x, w }), centre()),
  };
}

function SpaceRail({ wide, open, current, onSpace }: { wide: boolean; open: Space[]; current: SpaceId; onSpace: (id: SpaceId) => void }) {
  const t = useTheme();
  const { row, onRow, onItem } = useCentre();
  const d = t.rem * 2.75;
  const tile = useTileWidth();
  const items = open.map((space) => {
    const on = space.id === current;
    return (
      <Pressable
        key={space.id}
        accessibilityRole="button"
        accessibilityLabel={`${space.name} space`}
        accessibilityState={{ selected: on }}
        aria-current={on ? 'true' : undefined}
        onPress={() => onSpace(space.id)}
        onLayout={on ? (e) => onItem(e.nativeEvent.layout.x, e.nativeEvent.layout.width) : undefined}
        style={{ ...(wide ? { width: '100%' as const } : { minWidth: tile, paddingHorizontal: t.rem * 0.25 * t.scale }), alignItems: 'center', gap: 5 }}
      >
        <View style={{ width: d + 10, height: d + 10, borderRadius: 19, borderWidth: 2, borderColor: on ? t.accent : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
          <Tile svg={space.icon} colour={space.colour} />
        </View>
        <T size="xs" lh={1.25} align="center" w={on ? 700 : 400} color={on ? t.ink : t.muted}>
          {space.name}
        </T>
      </Pressable>
    );
  });
  if (wide) return <View style={{ gap: t.rem }}>{items}</View>;
  return (
    <ScrollView ref={row} horizontal showsHorizontalScrollIndicator={false} onLayout={(e) => onRow(e.nativeEvent.layout.width)} style={{ marginHorizontal: -t.rem * 1.15 }} contentContainerStyle={{ gap: 8, paddingHorizontal: t.rem * 1.15 }}>
      {items}
    </ScrollView>
  );
}

function ChannelList({ wide, channels: list, current, onChannel }: { wide: boolean; channels: ChannelId[]; current?: ChannelId; onChannel: (id?: ChannelId) => void }) {
  const t = useTheme();
  const { row, onRow, onItem } = useCentre();
  const all: { id?: ChannelId; name: string; svg: string }[] = [{ name: 'Latest', svg: '<path d="M5 6.5h14M5 12h14M5 17.5h9"/>' }, ...list.map((id) => ({ id, name: channels[id].name, svg: channels[id].icon }))];
  const items = all.map((item) => {
    const on = item.id === current;
    return (
      <Pressable
        key={item.name}
        accessibilityRole="button"
        accessibilityLabel={item.name}
        accessibilityState={{ selected: on }}
        aria-current={on ? 'page' : undefined}
        onPress={() => onChannel(item.id)}
        onLayout={on ? (e) => onItem(e.nativeEvent.layout.x, e.nativeEvent.layout.width) : undefined}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 46, paddingHorizontal: t.rem * 0.8, borderRadius: wide ? 12 : 999, backgroundColor: on ? t.surface2 : 'transparent' }}
      >
        <Icon svg={item.svg} size={t.rem * 1.2} color={on ? t.accent : t.muted} width={1.8} />
        <T size="sm" w={600} lh={1.3} color={on ? t.ink : t.muted}>
          {item.name}
        </T>
      </Pressable>
    );
  });
  if (wide) return <View style={{ gap: 4 }}>{items}</View>;
  return (
    <ScrollView
      ref={row}
      horizontal
      showsHorizontalScrollIndicator={false}
      onLayout={(e) => onRow(e.nativeEvent.layout.width)}
      style={{ marginHorizontal: -t.rem * 1.15, borderBottomWidth: 1, borderBottomColor: t.line }}
      contentContainerStyle={{ gap: 6, paddingHorizontal: t.rem * 1.15, paddingBottom: 6 }}
    >
      {items}
    </ScrollView>
  );
}

function Latest({ space, onChannel }: { space: Space; onChannel: (id: ChannelId) => void }) {
  const { age, channelsOf, read } = useSpaces();
  const list = channelsOf(space);
  const soon = useOpportunities(age).slice(0, 3);
  const reads = read(articlesIn(space.id));
  return (
    <>
      {list.includes('opportunities') && soon.length ? (
        <Group title="Deadlines">
          {soon.map((item) => (
            <OpportunityCard key={item.id} item={item} />
          ))}
          <Button kind="secondary" label="See every opportunity" onPress={() => onChannel('opportunities')} />
        </Group>
      ) : null}
      {list.includes('games') ? <MixCard /> : null}
      <Courses space={space} />
      {list.includes('library') ? <Feature title="Library" text={`${scams.length} scams, in plain words. Search for the one you were sent.`} icon={channels.library.icon} colour={space.colour} onPress={() => onChannel('library')} /> : null}
      {list.includes('articles') && reads.length ? (
        <Group title="Articles">
          {reads.slice(0, 3).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
          {reads.length > 3 ? <Button kind="secondary" label="See every article" onPress={() => onChannel('articles')} /> : null}
        </Group>
      ) : null}
      {list.includes('community') ? <Feature title="Community" text={space.community ?? ''} icon={channels.community.icon} colour={space.colour} onPress={() => onChannel('community')} /> : null}
      <Footer />
    </>
  );
}

function Courses({ space, grid }: { space: Space; grid?: boolean }) {
  const t = useTheme();
  const nav = useNav();
  const library = useLibrary();
  const states = useCourseStates();
  const [inner, setInner] = useState(0);
  const books = space.sets.map((id) => catalogue.courses.find((c) => c.id === id)).filter((c) => c !== undefined).filter((c) => library.shows(c));
  if (books.length === 0) return grid ? <T color={t.muted}>There are no courses here for you yet.</T> : null;
  const book = (course: (typeof books)[number], w?: number) => <Book key={course.id} course={course} state={states.get(course.id)} width={w} onOpen={course.live ? () => nav.push({ name: 'course', id: course.id }) : undefined} />;
  if (grid) {
    const gap = t.rem * 0.9;
    const { width } = columnsIn(inner, gap, t.rem * 6.8, t.scale);
    return (
      <>
        <View onLayout={(e) => setInner(e.nativeEvent.layout.width)} style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: gap, rowGap: t.rem * 1.1 }}>
          {inner ? books.map((course) => book(course, width)) : null}
        </View>
        <Footer />
      </>
    );
  }
  return (
    <Group title="Courses">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -t.rem * 1.15 }} contentContainerStyle={{ gap: t.rem * 0.9, paddingHorizontal: t.rem * 1.15, paddingVertical: 7 }}>
        {books.map((course) => book(course))}
      </ScrollView>
    </Group>
  );
}

function Articles({ space }: { space: Space }) {
  const { read } = useSpaces();
  return (
    <>
      {read(articlesIn(space.id)).map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
      <Footer />
    </>
  );
}

// ---------------------------------------------------------------- opportunities

function Opportunities() {
  const t = useTheme();
  const nav = useNav();
  const { age, shows } = useSpaces();
  const all = useOpportunities(age);
  const [kind, setKind] = useState<Kind | null>(null);
  const kinds = (Object.keys(KINDS) as Kind[]).filter((k) => all.some((o) => o.kind === k));
  const shown = kind ? all.filter((o) => o.kind === kind) : all;
  const checkedOn = all.map((o) => o.checked).sort()[0];
  return (
    <>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Pill label="Everything" on={kind === null} onPress={() => setKind(null)} />
        {kinds.map((k) => (
          <Pill key={k} label={KINDS[k]} on={kind === k} onPress={() => setKind(k)} />
        ))}
      </View>
      <T size="sm" color={t.muted}>
        {shown.length} {shown.length === 1 ? 'opportunity' : 'opportunities'}, the nearest deadline first
      </T>
      {shown.map((item) => (
        <OpportunityCard key={item.id} item={item} />
      ))}
      {shown.length === 0 ? <T color={t.muted}>Nothing open here for your age group today. Try another kind, or the places below.</T> : null}
      <Group title="More">
        {finders.map((finder) => (
          <LinkRow key={finder.name} name={finder.name} url={finder.url} text={finder.text} />
        ))}
      </Group>
      <Group title="About">
        <T reading>
          We read each one on the organisation's own page, and link straight to it. We also search LinkedIn, and leave out anything we find there. That means we looked, not that it can never appear there.
        </T>
        <T reading>
          Details can change after we check, so read their page before you apply.{checkedOn ? ` All of these were checked on or after ${longDate(checkedOn)}.` : ''} Good Call is not paid to list anything.
        </T>
        <T reading>A real employer never asks you to pay to get a job.</T>
        {shows('articles') ? <TextButton label="Check if a job is real" onPress={() => nav.push({ name: 'article', id: 'is-this-job-real' })} /> : null}
      </Group>
      <Footer />
    </>
  );
}

// ---------------------------------------------------------------- the scam library

const normal = (text: string) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ');
const searchable = new Map(scams.map((s) => [s.id, normal([s.name, s.also ?? '', SCAM_GROUPS[s.group], s.how, ...s.signs, s.act].join(' '))]));

function ScamLibrary() {
  const t = useTheme();
  const nav = useNav();
  const library = useLibrary();
  const [query, setQuery] = useState('');
  const [reader, setReader] = useState<ScamReader | null>(null);
  const terms = normal(query).split(' ').filter(Boolean);
  // The groups start folded; searching, or choosing a reader, opens those with a match.
  const [opened, setOpened] = useState<ScamGroup[]>([]);
  const finding = terms.length > 0 || reader !== null;
  const shown = scams.filter((s) => terms.every((term) => searchable.get(s.id)!.includes(term)) && (!reader || s.readers.includes(reader)));
  return (
    <>
      <Feature urgent title="Has it just happened?" text="Call your bank on 159 now, then follow these steps." onPress={() => nav.push({ name: 'article', id: 'first-hour-after-a-scam' })} />
      <View style={{ justifyContent: 'center' }}>
        <View style={{ position: 'absolute', left: t.rem, zIndex: 1 }} pointerEvents="none">
          <Icon name="explore" size={t.rem * 1.2} color={t.muted} />
        </View>
        <TextInput
          accessibilityLabel="Search the scam library"
          value={query}
          onChangeText={setQuery}
          placeholder="Try parcel or crypto"
          placeholderTextColor={t.muted}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          clearButtonMode="while-editing"
          allowFontScaling={false}
          style={[
            t.font(400),
            { minHeight: Math.max(48, t.rem * 3.3), paddingLeft: t.rem * 2.9, paddingRight: t.rem, borderRadius: 999, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, color: t.ink, fontSize: grown(t.size('base'), t.scale) },
          ]}
        />
      </View>
      {/* While searching, the results come straight after the search box. A chosen reader stays on show. */}
      {!terms.length || reader ? (
        <View style={{ gap: 8 }}>
          <T size="sm" w={600}>
            For
          </T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            <Pill label="Everyone" on={reader === null} onPress={() => setReader(null)} />
            {(Object.keys(SCAM_READERS) as ScamReader[]).map((id) => (
              <Pill key={id} label={SCAM_READERS[id]} on={reader === id} onPress={() => setReader(id)} />
            ))}
          </View>
        </View>
      ) : null}
      <T size="sm" color={t.muted}>
        {shown.length} {shown.length === 1 ? 'scam' : 'scams'}
      </T>
      {(Object.keys(SCAM_GROUPS) as ScamGroup[]).map((group) => {
        const items = shown.filter((s) => s.group === group);
        return items.length ? (
          <Fold key={group} title={SCAM_GROUPS[group]} count={items.length} open={finding || opened.includes(group)} onToggle={() => setOpened((all) => (all.includes(group) ? all.filter((g) => g !== group) : [...all, group]))}>
            {items.map((scam) => (
              <ScamEntry key={scam.id} scam={scam} />
            ))}
          </Fold>
        ) : null;
      })}
      {shown.length === 0 ? (
        <View style={{ padding: t.rem * 1.2, borderRadius: 16, backgroundColor: t.surface, borderWidth: 1, borderStyle: 'dashed', borderColor: t.line, gap: 4 }}>
          <T color={t.muted} align="center">
            Nothing matches that. It can still be a scam: if someone wants money, a code or a secret, stop and check another way.
          </T>
          <TextButton
            label="Show every scam"
            align="center"
            onPress={() => {
              setQuery('');
              setReader(null);
            }}
          />
        </View>
      ) : null}
      <Group title="About">
        <T reading>
          It covers the scams against people named in the official lists we checked on {longDate(SCAMS_CHECKED)}, starting with Report Fraud's A to Z. New ones appear all the time, so no list is ever complete. The story changes; the tricks underneath rarely do.
        </T>
        {library.byId('scams') ? <TextButton label="Practise spotting the tricks in the course" onPress={() => nav.push({ name: 'course', id: 'scams' })} /> : null}
      </Group>
      <Footer />
    </>
  );
}

function ScamEntry({ scam }: { scam: Scam }) {
  const t = useTheme();
  return (
    <Disclosure summary={scam.name}>
      {scam.also ? (
        <T size="sm" color={t.muted}>
          Also called: {scam.also}
        </T>
      ) : null}
      <T reading>{scam.how}</T>
      <T size="sm" w={700} color={t.accent} header>
        Signs
      </T>
      <Bullets items={scam.signs} />
      <T size="sm" w={700} color={t.accent} header>
        What to do
      </T>
      <T reading>{scam.act}</T>
      <LinkRow name={`Source: ${scamSources[scam.source].name}`} url={scamSources[scam.source].url} />
    </Disclosure>
  );
}

// ---------------------------------------------------------------- the community

function Community({ space }: { space: Space }) {
  const t = useTheme();
  const [text, setText] = useState('');
  const [result, setResult] = useState<FilterResult | null>(null);
  const tel = (label: string, number: string) => (
    <T link w={700} color={t.okay.ink} onPress={() => Linking.openURL(`tel:${number}`).catch(() => undefined)} style={{ textDecorationLine: 'underline' }}>
      {/* A number stays on one line. */}
      {label.replace(/ /g, '\u00a0')}
    </T>
  );
  const warn = { gap: 6, padding: t.rem, borderRadius: 18, borderWidth: 1, borderColor: t.okay.line, backgroundColor: t.okay.bg } as const;
  const questions = starters[space.id] ?? [];
  return (
    <>
      <View style={warn}>
        <T w={700} color={t.okay.ink}>
          Not open yet
        </T>
        <T size="sm" color={t.okay.ink} lh={1.55}>
          It will open when there are people to read every post before it appears. Until then, here are the rules, and you can try the filter that will check each post. What you type below stays on this screen.
        </T>
      </View>
      <Group title="Filter">
        {questions.length ? (
          <View style={{ gap: 6 }}>
            <T size="sm" color={t.muted}>
              Something to start with
            </T>
            <Bullets items={questions} />
          </View>
        ) : null}
        <T w={700}>Your words</T>
        <TextInput
          accessibilityLabel="Your words"
          accessibilityHint="Words only. No names, links or contact details."
          value={text}
          onChangeText={(value) => {
            setText(value);
            // After the first try, the list keeps up as things are put right.
            setResult((r) => (r ? (r.ok ? null : checkPost(value)) : null));
          }}
          multiline
          maxLength={MAX_POST + 200}
          placeholder={'Say "my son" or "my manager", not their name'}
          placeholderTextColor={t.muted}
          allowFontScaling={false}
          style={[t.font(400), { minHeight: t.rem * 8, padding: t.rem * 0.9, borderRadius: 16, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, color: t.ink, fontSize: grown(t.size('base'), t.scale), textAlignVertical: 'top' }]}
        />
        <T size="sm" color={t.muted}>
          Words only. No names, links or contact details.
        </T>
        {result && result.problems.length ? (
          <View accessibilityLiveRegion="polite" style={{ gap: 8, padding: t.rem * 0.9, borderRadius: 14, borderWidth: 1, borderColor: t.risky.line, backgroundColor: t.risky.bg }}>
            {result.problems.map((p) => (
              <T key={`${p.kind}${p.found}`} size="sm" color={t.risky.ink} lh={1.5}>
                {p.found ? (
                  <T size="sm" w={700} color={t.risky.ink}>
                    “{p.found}”{' '}
                  </T>
                ) : null}
                {p.message}
              </T>
            ))}
          </View>
        ) : null}
        {result?.needsHelp ? (
          <View accessibilityLiveRegion="polite" style={warn}>
            <T w={700} color={t.okay.ink}>
              Are you or someone else in danger?
            </T>
            <T color={t.okay.ink}>
              If anyone is in danger now, call {tel('999', '999')}. Samaritans are free on {tel('116 123', '116123')}, day or night.
            </T>
            <T color={t.okay.ink}>
              For abuse at home, the National Domestic Abuse Helpline is free on {tel('0808 2000 247', '08082000247')}. Worried about a child? Call the NSPCC on {tel('0808 800 5000', '08088005000')}.
            </T>
          </View>
        ) : null}
        <Button label="Check my words" onPress={() => setResult(checkPost(text))} />
        {result?.ok ? (
          <View accessibilityLiveRegion="polite" style={{ padding: t.rem * 0.9, borderRadius: 14, borderWidth: 1, borderColor: t.best.line, backgroundColor: t.best.bg }}>
            <T size="sm" w={600} color={t.best.ink}>
              The filter found nothing to change. When the community opens, a person would read this next.
            </T>
          </View>
        ) : null}
      </Group>
      <Group title="Rules">
        <TermList items={rules} />
      </Group>
      <Group title="Moderation">
        <TermList items={care} />
      </Group>
      <Footer />
    </>
  );
}

function TermList({ items }: { items: { title: string; text: string }[] }) {
  const t = useTheme();
  return (
    <View style={cardList(t)}>
      {items.map((item, i) => (
        <View key={item.title} style={{ gap: 3, paddingVertical: t.rem * 0.8, borderTopWidth: i ? 1 : 0, borderTopColor: t.line }}>
          <T w={700} lh={1.4}>
            {item.title}
          </T>
          <T size="sm" color={t.muted} lh={1.55}>
            {item.text}
          </T>
        </View>
      ))}
    </View>
  );
}

// ---------------------------------------------------------------- an article

export function ArticleScreen({ id }: { id: string }) {
  const t = useTheme();
  const nav = useNav();
  const openSettings = useOpenSettings();
  const library = useLibrary();
  const status = useVoiceStatus();
  const { open, read, shows } = useSpaces();
  const article = read(articles).find((a) => a.id === id);
  const space = article ? (open.find((s) => s.id === article.spaces[0]) ?? open.find((s) => article.spaces.includes(s.id))) : undefined;
  const bar = (
    <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: t.rem * 4, paddingHorizontal: t.rem * 1.15 }}>
      <RoundButton label="Back" icon="back" onPress={() => (nav.canGoBack ? nav.back() : nav.reset({ name: 'tabs', tab: 'spaces' }))} />
      <RoundButton label="Settings" text="Aa" onPress={openSettings} />
    </View>
  );
  if (!article) {
    return (
      <Screen header={bar}>
        <T>This article isn't open to your age group.</T>
      </Screen>
    );
  }
  const course = article.course ? library.byId(article.course)?.course : undefined;
  const more = space && shows('articles') ? read(articlesIn(space.id)).filter((a) => a.id !== article.id).slice(0, 2) : [];

  function listen() {
    if (!article) return;
    if (status !== 'idle') return stopSpeaking();
    const end = (text: string) => (/[.!?"]$/.test(text) ? text : `${text}.`);
    const text = [
      article.title,
      article.summary,
      ...article.parts.flatMap((p) => [p.heading, ...(p.text ?? []), ...(p.list ?? []), ...(p.dos ? ['Try this', ...p.dos] : []), ...(p.donts ? ['Avoid this', ...p.donts] : [])]),
    ].map(end);
    // Articles have no recorded clips, so this is always the device's own voice.
    void speak([{ clips: null, text }], 'device');
  }

  return (
    <Screen header={bar}>
      <View style={{ gap: t.rem * 0.7 }}>
        {space ? <Kicker>{space.name}</Kicker> : null}
        <T size="2xl" w={700} lh={1.2} header>
          {article.title}
        </T>
        <T size="sm" color={t.muted}>
          {minutesToRead(article)} min read. Facts checked on {longDate(article.checked)}.
        </T>
        <View style={{ flexDirection: 'row' }}>
          <Button kind="secondary" label={status === 'idle' ? 'Listen' : 'Stop'} onPress={listen} />
        </View>
      </View>
      <View style={{ padding: t.rem, borderRadius: 18, backgroundColor: t.accentSoft }}>
        <T size="md" w={600} lh={1.5}>
          {article.summary}
        </T>
      </View>
      {article.parts.map((part) => (
        <View key={part.heading} style={{ gap: t.rem * 0.7, marginTop: t.rem * 0.3 }}>
          <T size="lg" w={700} lh={1.25} header>
            {part.heading}
          </T>
          {part.text?.map((text) => (
            <T key={text} reading>
              {text}
            </T>
          ))}
          {part.list ? <Bullets items={part.list} /> : null}
          {part.dos ? <DoList title="Try this" mark="✓" items={part.dos} tone={t.best} /> : null}
          {part.donts ? <DoList title="Avoid this" mark="×" items={part.donts} tone={t.risky} /> : null}
        </View>
      ))}
      <Group title="Sources">
        <View>
          {article.sources.map((source) => (
            <LinkRow key={source.url} name={source.name} url={source.url} />
          ))}
        </View>
        <T size="sm" color={t.muted}>
          Written in our own words from the sources above. It is general information, not advice about your situation.
        </T>
      </Group>
      {article.games && shows('games') && open.some((s) => s.id === 'work') ? <Feature title="Play the games" text="Eight kinds of practice, with every answer explained." onPress={() => nav.push({ name: 'space', id: 'work', channel: 'games' })} /> : null}
      {course ? <Feature title="Course" text={course.name} onPress={() => nav.push({ name: 'course', id: course.id })} /> : null}
      {more.length && space ? (
        <Group title={`More in ${space.name}`}>
          {more.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </Group>
      ) : null}
      <Footer />
    </Screen>
  );
}

function DoList({ title, mark, items, tone }: { title: string; mark: string; items: string[]; tone: { bg: string; ink: string; line: string } }) {
  const t = useTheme();
  return (
    <View style={{ gap: 8, padding: t.rem, borderRadius: 18, borderWidth: 1, borderColor: tone.line, backgroundColor: tone.bg }}>
      <T w={700} color={tone.ink} header>
        {title}
      </T>
      {items.map((item) => (
        <View key={item} style={{ flexDirection: 'row', gap: 10 }}>
          <T w={800} color={tone.ink} importantForAccessibility="no">
            {mark}
          </T>
          <T color={tone.ink} lh={1.5} style={{ flex: 1 }}>
            {item}
          </T>
        </View>
      ))}
    </View>
  );
}
