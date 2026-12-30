// Home, as on the website: the learner and today's goal, "Did you try it?" for a habit
// they planned, the module to carry on with, and the spaces to choose from.

import { useEffect, useState } from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { client } from '../api';
import { Ring } from '../components/art';
import { Group, SpaceCard, SpaceTile } from '../components/cards';
import { Portrait } from '../components/Character';
import { LibraryNotice } from '../components/LibraryNotice';
import { Footer } from '../components/shell';
import { dueCheckIn, updateMe, useRecord, type Plan } from '../learner';
import { useLibrary } from '../library';
import { useNav } from '../nav';
import { describe, greeting, toContinue, useFacts, useModuleStates } from '../progress';
import { useSession } from '../session';
import { useSpaces } from '../spaces';
import { hue, useTheme } from '../theme';
import { Button, Notice, T, TextButton } from '../ui';
import { DAILY_GOAL, dayKey, POINTS, spaceOf } from '../website';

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

      {pick ? (
        <Group title="Continue">
          <Continue moduleKey={pick.key} />
        </Group>
      ) : null}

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

/** "Good morning", "Sam", with today's goal under it. */
function Hello() {
  const t = useTheme();
  const nav = useNav();
  const record = useRecord();
  const { streak } = useFacts();
  const { open } = useSpaces();
  const { width } = useWindowDimensions();
  const small = width <= 352;
  const name = record.me.character.name.trim();
  const today = record.stats.counts[dayKey()] ?? 0;
  const line = (today >= DAILY_GOAL ? `${today} today` : `${today} of ${DAILY_GOAL} today`) + (streak > 1 ? ` · ${streak} days in a row` : '');
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.rem }}>
      <Portrait character={record.me.character} size={t.rem * (small ? 4.25 : 5)} />
      <View style={{ flex: 1, alignItems: 'flex-start', gap: 4 }}>
        <View accessible accessibilityRole="header" accessibilityLabel={name ? `${greeting()}, ${name}` : greeting()}>
          <T w={600} color={t.muted} lh={1.3}>
            {greeting()}
          </T>
          {name ? (
            <T size={small ? 'lg' : 'xl'} w={700} lh={1.2}>
              {name}
            </T>
          ) : null}
        </View>
        {t.settings.rewards === 'show' && open.length > 0 ? (
          <Pressable accessibilityRole="button" accessibilityLabel={line} onPress={() => nav.reset({ name: 'tabs', tab: 'profile', focus: 'stats' })} hitSlop={{ top: 4, bottom: 4 }} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 36 }}>
            <Ring value={today / DAILY_GOAL} size={t.rem * 1.35} />
            <T size="sm" w={600} color={t.muted} lh={1.3} style={{ flexShrink: 1, fontVariant: ['tabular-nums'] }}>
              {line}
            </T>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

function Continue({ moduleKey }: { moduleKey: string }) {
  const t = useTheme();
  const nav = useNav();
  const module = useLibrary().byKey(moduleKey);
  const state = useModuleStates().get(moduleKey);
  if (!module || !state) return null;
  const space = spaceOf(module.space);
  const where = `${space.name}. ${describe(state)}`;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${module.name}. ${where}`}
      onPress={() => nav.push({ name: 'reader', id: module.key })}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: t.rem * 0.9, paddingVertical: t.rem * 0.9, paddingHorizontal: t.rem, borderRadius: 24, borderWidth: 1, borderColor: pressed ? hue(t, space.id).c : t.line, backgroundColor: t.surface })}
    >
      <SpaceTile space={space} />
      <View style={{ flex: 1, gap: 2 }}>
        <T size="md" w={700} lh={1.3}>
          {module.name}
        </T>
        <T size="sm" color={t.muted} lh={1.4}>
          {where}
        </T>
      </View>
      <Ring value={state.answered / state.total} color={hue(t, space.id).c} />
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
