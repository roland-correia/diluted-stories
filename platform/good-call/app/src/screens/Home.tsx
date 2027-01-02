// Home, as on the website: the learner, out in a view of the sky at their time of day, with
// today's goal; the module to carry on with; a recap, once three questions are ready to come
// back; "Did you try it?" for a habit they planned; what is on this week; the spaces to choose from; and something picked for them.

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { Circle, Svg, SvgXml } from 'react-native-svg';
import { client } from '../api';
import { Icon, Tile } from '../components/art';
import { Banner, Bar, bannerOf, Drawing, GREEN, PickTile } from '../components/banners';
import { Group, SpaceCard } from '../components/cards';
import { artOf } from '../components/Character';
import { LibraryNotice } from '../components/LibraryNotice';
import { Footer } from '../components/shell';
import { dueCheckIn, updateMe, useRecord, type Plan } from '../learner';
import { useLibrary } from '../library';
import { useNav } from '../nav';
import { useOpportunities } from '../opportunities';
import { describe, toContinue, useFacts, useModuleStates } from '../progress';
import { useSession } from '../session';
import { useSpaces } from '../spaces';
import { hue, mix, useTheme } from '../theme';
import { Beside, Button, Notice, spoken, T, TextButton, useRoom } from '../ui';
import { art, articlePick, articles, challengeText, chosen, DAILY_GOAL, dayKey, featured, gamePick, greeting, iconOf, KIND_LOOK, minutesToRead, moduleIcon, openingPick, POINTS, RECAP_ICON, recapWords, skies, skyArt, skyAt, spaceOf, SUN_BOX, sunArt, VIEW_BOX, weekKey, type GameId, type WeekCard } from '../website';
import { useDue } from './Recap';

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function Home() {
  const t = useTheme();
  const nav = useNav();
  const { profile, coach } = useSession();
  const library = useLibrary();
  const record = useRecord();
  const { open, main } = useSpaces();
  const states = useModuleStates();
  const waiting = useWaiting(profile?.mode === 'pupil', record.progress);
  const pick = toContinue([...states.values()].filter((s) => library.byKey(s.key)?.open), record.me.lastModule);

  return (
    <>
      <Hello />
      {profile?.mode === 'staff' ? (
        <View style={{ gap: 10 }}>
          <Notice>Preview: what pupils see. Your answers here aren't saved.</Notice>
          <Button kind="secondary" label="Back to classes" onPress={() => nav.reset({ name: 'staff-home' })} />
        </View>
      ) : null}
      {waiting > 0 ? <Notice>Some answers are saved on this device. They'll be sent when you're back online.</Notice> : null}

      {pick ? <Continue moduleKey={pick.key} /> : null}
      <RecapCard />
      <CheckIn />
      <Week />

      {coach ? <Button kind="secondary" label="Ask the coach" onPress={() => nav.push({ name: 'coach' })} /> : null}

      <Group title="Spaces">
        <LibraryNotice />
        {main.map((space) => (
          <SpaceCard key={space.id} space={space} />
        ))}
        {open.filter((space) => space.apart).map((space) => (
          <Pressable key={space.id} accessibilityRole="link" accessibilityLabel={`Raising a child? ${space.name}`} onPress={() => nav.push({ name: 'space', id: space.id })} style={{ minHeight: 48, justifyContent: 'center' }}>
            <T color={t.muted} align="center">
              Raising a child?{' '}
              <T w={600} color={t.accent} style={{ textDecorationLine: 'underline' }}>
                {space.name}
              </T>
            </T>
          </Pressable>
        ))}
        {open.length === 0 && library.status === 'ready' ? <T color={t.muted}>There is nothing here for your age group yet.</T> : null}
      </Group>
      <Picks />
      <Footer />
    </>
  );
}

/** A pupil's answers saved offline, waiting to be sent. */
function useWaiting(pupil: boolean, progress: unknown): number {
  const [waiting, setWaiting] = useState(0);
  useEffect(() => {
    if (!pupil) return;
    let live = true;
    const check = () =>
      client
        .pending()
        .then((p) => live && setWaiting(p.length))
        .catch(() => undefined);
    check();
    const timer = setInterval(check, 10000);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, [pupil, progress]);
  return pupil ? waiting : 0;
}

/**
 * "Good morning", "Sam" and today's goal, with the learner standing in the view. It runs from
 * edge to edge and joins the bar at the top (Tabs.tsx), so it is nothing like the cards below.
 */
function Hello() {
  const t = useTheme();
  const nav = useNav();
  const room = useRoom();
  const { width } = useWindowDimensions();
  const record = useRecord();
  const { streak } = useFacts();
  const { open } = useSpaces();
  const { character } = record.me;
  const name = character.name.trim();
  const today = record.stats.counts[dayKey()] ?? 0;
  const line = (today >= DAILY_GOAL ? `${today} today` : `${today} of ${DAILY_GOAL} today`) + (streak > 1 ? `\n${streak} days in a row` : '');
  const sky = skyAt();
  const { back, ink, bar, track } = skies[sky];
  const view = useMemo(() => `<svg viewBox="${VIEW_BOX}" preserveAspectRatio="xMaxYMax slice">${skyArt(sky)}</svg>`, [sky]);
  const sun = useMemo(() => `<svg viewBox="${SUN_BOX}">${sunArt(sky)}</svg>`, [sky]);
  const side = (width - room) / 2;
  const size = Math.min(t.rem * 10.5, room * 0.5);
  // With the largest text, the words need all of it.
  const alone = t.scale > 1.3;
  const words = alone ? room : room - size * 0.84;
  // Tall enough for the whole sun and its glow.
  const tall = Math.max(t.rem * 14, alone ? 0 : size * 1.5);
  return (
    <View style={{ marginHorizontal: -side, marginTop: -t.rem * 1.1, minHeight: tall, justifyContent: 'center', overflow: 'hidden', borderBottomLeftRadius: t.rem * 2.2, borderBottomRightRadius: t.rem * 2.2, backgroundColor: back }}>
      <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', inset: 0 }}>
        {alone ? null : (
          <View style={{ position: 'absolute', right: side - t.rem * 0.8 - size * 0.17, bottom: size * 0.14 }}>
            <SvgXml xml={sun} width={size * 1.34} height={size * 1.34} />
          </View>
        )}
        <SvgXml xml={view} width="100%" height="100%" />
        {alone ? null : (
          <View style={{ position: 'absolute', right: side - t.rem * 0.8, bottom: -1 }}>
            <Drawing art={artOf(character.cast)} size={size} />
          </View>
        )}
      </View>
      <View style={{ width: side + words, paddingLeft: side, paddingTop: t.rem * 0.5, paddingBottom: t.rem * 2.6, gap: 2 }}>
        <View accessible accessibilityRole="header" accessibilityLabel={name ? `${greeting()}, ${name}` : greeting()}>
          <T size={name ? 'base' : 'xl'} w={name ? 600 : 800} lh={1.35} color={ink}>
            {greeting()}
          </T>
          {name ? (
            <T size="3xl" w={800} lh={1.12} color={ink} fit={words} close>
              {name}
            </T>
          ) : null}
        </View>
        {t.settings.rewards === 'show' && open.length > 0 ? (
          <Pressable accessibilityRole="button" accessibilityLabel={line.replace('\n', ', ')} onPress={() => nav.reset({ name: 'tabs', tab: 'profile', focus: 'stats' })} hitSlop={{ top: 4, bottom: 4 }} style={{ gap: 5, marginTop: t.rem * 0.5, minHeight: 40, justifyContent: 'center' }}>
            <Bar value={today / DAILY_GOAL} colour={bar} track={track} width={t.rem * 8} />
            <T size="sm" w={600} color={ink} lh={1.35} style={{ fontVariant: ['tabular-nums'] }}>
              {line}
            </T>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

/** A way in that is plain, with an outline, so it is never mistaken for a space. */
function WayIn({ colour, ink, kicker, title, note, picture, onPress }: { colour: string; ink: string; kicker: string; title: string; note: string; picture: ReactNode; onPress: () => void }) {
  const t = useTheme();
  const size = t.rem * 3.7;
  // On the smallest phones with larger text, the name needs the arrow's room.
  const arrow = useRoom() > t.rem * Math.max(1, t.scale) * 14;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spoken(kicker, title, note)}
      onPress={onPress}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: t.rem * 0.95, minHeight: t.rem * 5.2, paddingVertical: t.rem * 0.8, paddingHorizontal: t.rem * 0.9, borderRadius: 24, borderWidth: 2, borderColor: colour, backgroundColor: pressed ? mix(colour, 8, t.surface) : t.surface, transform: [{ scale: pressed && !t.reduced ? 0.985 : 1 }] })}
    >
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {picture}
      </View>
      <View style={{ flex: 1 }}>
        <T size="sm" lh={1.4} color={t.muted}>
          {kicker}
        </T>
        <T size="lg" w={700} lh={1.25}>
          {title}
        </T>
        <T size="sm" lh={1.4} color={t.muted}>
          {note}
        </T>
      </View>
      {arrow ? (
        <View style={{ width: t.rem * 2.75, height: t.rem * 2.75, borderRadius: t.rem * 1.4, alignItems: 'center', justifyContent: 'center', backgroundColor: colour }}>
          <Icon name="next" size={t.rem * 1.3} color={ink} width={2.6} />
        </View>
      ) : null}
    </Pressable>
  );
}

/** The way back into a module, with a ring for how far they are. */
function Continue({ moduleKey }: { moduleKey: string }) {
  const t = useTheme();
  const nav = useNav();
  const module = useLibrary().byKey(moduleKey);
  const state = useModuleStates().get(moduleKey);
  if (!module || !state) return null;
  const { c, ink } = hue(t, module.space);
  const size = t.rem * 3.7;
  const round = 2 * Math.PI * 19.5;
  return (
    <WayIn
      colour={c}
      ink={ink}
      kicker="Continue"
      title={module.name}
      note={describe(state)}
      onPress={() => nav.push({ name: 'reader', id: module.key })}
      picture={
        <>
          <Svg width={size} height={size} viewBox="0 0 44 44" style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
            <Circle cx={22} cy={22} r={19.5} fill="none" stroke={t.surface2} strokeWidth={5} />
            <Circle cx={22} cy={22} r={19.5} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeDasharray={[(round * state.answered) / state.total, round]} />
          </Svg>
          <Icon svg={moduleIcon(module.group, module.id)} size={t.rem * 1.7} color={c} width={1.8} />
        </>
      }
    />
  );
}

/** Three questions from before, once they are ready to come back. */
function RecapCard() {
  const t = useTheme();
  const nav = useNav();
  if (useDue().length === 0) return null;
  return <WayIn colour={t.accent} ink={t.accentInk} kicker={recapWords.name} title={recapWords.ask} note={recapWords.length} onPress={() => nav.push({ name: 'recap' })} picture={<Icon svg={RECAP_ICON} size={t.rem * 2} color={t.accent} width={1.8} />} />;
}

/** Something picked for them, for anyone who came without a plan. */
function Picks() {
  const t = useTheme();
  const nav = useNav();
  const room = useRoom();
  const { modules } = useLibrary();
  const { mixes: games } = useSpaces();
  const states = useModuleStates();
  const mixed = useRecord().games.mixes.includes(dayKey());
  const ready = modules.filter((m) => m.open && !spaceOf(m.space).apart);
  if (ready.length === 0 && !games) return null;
  const gap = t.rem * 0.75;
  const both = ready.length > 0 && games && t.scale <= 1.3;
  const width = both ? Math.floor((room - gap) / 2) : room;

  /** Any module that isn't finished; once they all are, any of them. */
  function surprise() {
    const fresh = ready.filter((m) => !states.get(m.key)?.complete);
    const from = fresh.length ? fresh : ready;
    nav.push({ name: 'reader', id: from[Math.floor(Math.random() * from.length)].key });
  }

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
      {ready.length ? <PickTile colours={GREEN} art={art.surprise} name="Surprise me" text="Any module" width={width} onPress={surprise} /> : null}
      {games ? <PickTile colours={bannerOf('work')} art={art.mix} name="Mix" text={mixed ? 'Done for today' : 'Five on work, money and business'} width={width} onPress={() => nav.push({ name: 'game', id: 'mix' })} /> : null}
    </View>
  );
}

/** The week's challenge, then an article, a game and an opportunity. They change every Monday. */
function Week() {
  const nav = useNav();
  const { age, open, shows, channelsOf, read, gamesOf } = useSpaces();
  const done = useRecord().games.challenges[weekKey()];
  const openings = useOpportunities(age);
  const work = open.find((s) => s.id === 'work');
  const { challenge, cards } = useMemo(
    () =>
      chosen(
        {
          articles: shows('articles') ? read(articles).filter((a) => featured(a) && a.spaces.some((id) => open.some((s) => s.id === id))).map((a) => articlePick(a, minutesToRead(a), iconOf(a.icon))) : [],
          games: open.flatMap((space) => gamesOf(space.id).map((game) => gamePick(game, space))),
          openings: work && channelsOf(work).includes('opportunities') ? openings.map((o) => openingPick(o, KIND_LOOK[o.kind].colour, iconOf(KIND_LOOK[o.kind].icon))) : [],
        },
        age,
      ),
    [age, open, shows, channelsOf, read, gamesOf, openings, work],
  );
  if (!challenge && cards.length === 0) return null;
  const go = (card: WeekCard) =>
    card.section === 'articles'
      ? nav.push({ name: 'article', id: card.id })
      : card.section === 'games'
        ? nav.push({ name: 'game', id: card.id as GameId })
        : nav.push({ name: 'space', id: 'work', channel: 'opportunities', opening: card.id });
  return (
    <Group title="This week">
      {challenge ? <Banner colours={bannerOf(challenge.hue)} art={art.challenge} kicker="Challenge" title={challenge.name} text={challengeText(done)} onPress={() => nav.push({ name: 'game', id: 'challenge' })} /> : null}
      {cards.map((card) => (
        <Pick key={card.section} card={card} onPress={() => go(card)} />
      ))}
    </Group>
  );
}

function Pick({ card, onPress }: { card: WeekCard; onPress: () => void }) {
  const t = useTheme();
  const { back, ink } = bannerOf(card.hue);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spoken(card.kind, card.title, card.note)}
      onPress={onPress}
      style={({ pressed }) => ({ justifyContent: 'center', minHeight: t.rem * 5.6, paddingVertical: t.rem * 0.8, paddingHorizontal: t.rem * 0.9, borderRadius: 20, borderWidth: 1, borderColor: pressed ? back : t.line, backgroundColor: t.surface })}
    >
      <Beside gap={t.rem * 0.9} inset={t.rem * 1.8 + 2} space={2} picture={<Tile svg={card.icon} color={back} ink={ink} size={t.rem * 3} />}>
        <T size="sm" w={700} lh={1.4} color={hue(t, card.hue).c}>
          {card.kind}
        </T>
        <T w={700} lh={1.35}>
          {card.title}
        </T>
        <T size="sm" lh={1.4} color={t.muted}>
          {card.note}
        </T>
      </Beside>
    </Pressable>
  );
}

/** "Did you try it?": a habit planned at the end of a module, asked about from the next day. */
function CheckIn() {
  const t = useTheme();
  const record = useRecord();
  // Once answered, the card stays to say thanks, even though the plan is no longer due.
  const [answered, setAnswered] = useState<{ plan: Plan; thanks: string } | null>(null);
  const plan = answered?.plan ?? dueCheckIn(record.me.plans);
  if (!plan) return null;

  function answer(status: 'done' | 'skipped' | 'later') {
    if (!plan) return;
    updateMe((me) => ({
      ...me,
      plans: me.plans.map((p) => (p.key === plan.key && p.made === plan.made && !p.status ? (status === 'later' ? { ...p, snoozed: dayKey() } : { ...p, status }) : p)),
    }));
    const points = t.settings.rewards === 'show' ? ` +${POINTS.followThrough} points.` : '';
    setAnswered({ plan, thanks: status === 'done' ? `Brilliant.${points}` : status === 'later' ? "No problem. We'll ask again tomorrow." : 'Fair enough.' });
  }

  return (
    <View style={{ gap: t.rem * 0.5, padding: t.rem * 1.1, borderRadius: 24, backgroundColor: t.accentSoft }}>
      <T w={700} lh={1.3} header>
        Did you try it?
      </T>
      <T size="lg" w={600} lh={1.3}>
        {plan.name}
      </T>
      <T size="sm" color={t.muted}>
        {capital(plan.cue)}
      </T>
      {answered ? (
        <T w={600} accessibilityLabel={answered.thanks}>
          {answered.thanks}
        </T>
      ) : (
        <View style={{ gap: 4, marginTop: 7 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            <Button label="I did it" onPress={() => answer('done')} style={{ flexGrow: 1, flexBasis: t.rem * 8 }} />
            <Button label="Not yet" kind="secondary" onPress={() => answer('later')} style={{ flexGrow: 1, flexBasis: t.rem * 8 }} />
          </View>
          <TextButton label="Not for me" muted onPress={() => answer('skipped')} />
        </View>
      )}
    </View>
  );
}
