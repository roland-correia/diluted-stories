// Home, as on the website: the learner and today's goal, "Did you try it?" for a habit
// they planned, the module to carry on with, and the spaces to choose from.

import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { client } from '../api';
import { Banner, Bar, bannerOf, ownBanner, Stage, trackOn } from '../components/banners';
import { Group, SpaceCard } from '../components/cards';
import { backgroundColour } from '../components/Character';
import { LibraryNotice } from '../components/LibraryNotice';
import { Footer } from '../components/shell';
import { dueCheckIn, updateMe, useRecord, type Plan } from '../learner';
import { useLibrary } from '../library';
import { useNav } from '../nav';
import { describe, greeting, toContinue, useFacts, useModuleStates } from '../progress';
import { useSession } from '../session';
import { useSpaces } from '../spaces';
import { useTheme } from '../theme';
import { Button, Notice, T, TextButton, useRoom } from '../ui';
import { DAILY_GOAL, dayKey, pictureOf, POINTS, type SetId } from '../website';

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function Home() {
  const t = useTheme();
  const nav = useNav();
  const { profile, coach } = useSession();
  const library = useLibrary();
  const record = useRecord();
  const { open } = useSpaces();
  const states = useModuleStates();
  const waiting = useWaiting(profile?.mode === 'pupil', record.progress);
  const pick = toContinue([...states.values()].filter((s) => library.byKey(s.key)?.open), record.me.lastModule);

  return (
    <>
      {profile?.mode === 'staff' ? (
        <View style={{ gap: 10 }}>
          <Notice>Preview: what pupils see. Your answers here aren't saved.</Notice>
          <Button kind="secondary" label="Back to classes" onPress={() => nav.reset({ name: 'staff-home' })} />
        </View>
      ) : null}
      {waiting > 0 ? <Notice>Some answers are saved on this device. They'll be sent when you're back online.</Notice> : null}

      <Hello />
      <CheckIn />

      {pick ? <Continue moduleKey={pick.key} /> : null}

      {coach ? <Button kind="secondary" label="Ask the coach" onPress={() => nav.push({ name: 'coach' })} /> : null}

      <Group title="Spaces">
        <LibraryNotice />
        {open.map((space) => (
          <SpaceCard key={space.id} space={space} />
        ))}
        {open.length === 0 && library.status === 'ready' ? <T color={t.muted}>There is nothing here for your age group yet.</T> : null}
      </Group>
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

/** "Good morning", "Sam", with today's goal under it, on the learner's own colour beside their character. */
function Hello() {
  const t = useTheme();
  const nav = useNav();
  const room = useRoom();
  const record = useRecord();
  const { streak } = useFacts();
  const { open } = useSpaces();
  const { character } = record.me;
  const name = character.name.trim();
  const today = record.stats.counts[dayKey()] ?? 0;
  const line = (today >= DAILY_GOAL ? `${today} today` : `${today} of ${DAILY_GOAL} today`) + (streak > 1 ? ` · ${streak} days in a row` : '');
  const colours = ownBanner(backgroundColour(character.background));
  const { ink } = colours;
  const size = Math.min(t.rem * 9, room * 0.46);
  const padding = t.rem * 1.15;
  const words = t.scale > 1.3 ? room - padding * 2 : room - padding - size * 0.92;
  return (
    <Stage colours={colours} face={character.cast} size={size} ring={false}>
      <View style={{ width: padding + words, minHeight: t.rem * 9.2, justifyContent: 'center', gap: 2, paddingLeft: padding, paddingVertical: t.rem }}>
        <View accessible accessibilityRole="header" accessibilityLabel={name ? `${greeting()}, ${name}` : greeting()}>
          <T size={name ? 'base' : 'xl'} w={name ? 600 : 800} lh={1.3} color={ink}>
            {greeting()}
          </T>
          {name ? (
            <T size="2xl" w={800} lh={1.15} color={ink} fit={words} style={{ letterSpacing: -0.4 }}>
              {name}
            </T>
          ) : null}
        </View>
        {t.settings.rewards === 'show' && open.length > 0 ? (
          <Pressable accessibilityRole="button" accessibilityLabel={line} onPress={() => nav.reset({ name: 'tabs', tab: 'profile', focus: 'stats' })} hitSlop={{ top: 4, bottom: 4 }} style={{ gap: 5, marginTop: t.rem * 0.5, minHeight: 40, justifyContent: 'center' }}>
            <Bar value={today / DAILY_GOAL} colour={ink === '#ffffff' ? ink : '#0a7a57'} track={ink === '#ffffff' ? trackOn(ink) : 'rgba(255, 255, 255, 0.75)'} width={t.rem * 8} />
            <T size="sm" w={600} color={ink} lh={1.35} style={{ fontVariant: ['tabular-nums'] }}>
              {line}
            </T>
          </Pressable>
        ) : null}
      </View>
    </Stage>
  );
}

function Continue({ moduleKey }: { moduleKey: string }) {
  const nav = useNav();
  const module = useLibrary().byKey(moduleKey);
  const state = useModuleStates().get(moduleKey);
  if (!module || !state) return null;
  return (
    <Banner small colours={bannerOf(module.space)} {...pictureOf(module.group as SetId)} kicker="Continue" title={module.name} value={state.answered / state.total} note={describe(state)} onPress={() => nav.push({ name: 'reader', id: module.key })} />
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
