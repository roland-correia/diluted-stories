// A module's reader, as on the website (pages/spaces/[space]/[group]/[module].astro and
// scripts/deck.ts): short steps, one screen at a time.
//
// - A module runs: its first screen, its lesson cards, its questions, then how it went,
//   what to remember and a habit to plan. Only what is written for this person's age.
// - One big button at the bottom says what happens next. Back is beside it, Listen on the
//   other side, and "Skip for now" under each question (three a visit).
// - Swipe left and right to move, or use the arrow keys on a keyboard.
// - It opens where the learner left off, at the first unanswered question.
// - A short break is offered every 15 or 25 minutes, only if asked for under Aa, and
//   never in the middle of a question.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, PanResponder, Platform, Pressable, View, useWindowDimensions, type ScrollViewInstance } from 'react-native';
import { Question, type QuestionHandle } from '../components/Question';
import { HelpList, PointsChip, RoundButton, Sheet, useOpenSettings } from '../components/shell';
import { ease, planFor, StepFinish, StepIntro, StepLearn } from '../components/steps';
import type { Call, GroupFile, LessonSection, ModuleFull, Scenario, Speech } from '../content-types';
import { clearAnswers, getRecord, updateMe, useRecord } from '../learner';
import { groupFile, groupOf, useLibrary, type LibraryModule } from '../library';
import { useNav } from '../nav';
import { useFacts, useModuleStates } from '../progress';
import { useSession } from '../session';
import { useTheme } from '../theme';
import { Button, COLUMN, Notice, Screen, T, useRoom } from '../ui';
import { speak, stopSpeaking, useVoiceStatus } from '../voice';
import { POINTS, spaceOf, suits } from '../website';

type Step =
  | { kind: 'intro'; key: string }
  | { kind: 'learn'; key: string; section: LessonSection; say?: Speech }
  | { kind: 'question'; key: string; scenario: Scenario }
  | { kind: 'finish'; key: string };

/** "Skip for now": at most three skips a visit, so questions are answered rather than passed over. */
const MAX_SKIPS = 3;
let skipsUsed = 0;

const TIPS = ['Stand up and stretch for a minute.', 'Look at something far away for 20 seconds.', 'Have a drink of water.', 'Step outside, or open a window, for a minute.'];

function stepsOf(module: LibraryModule, full: ModuleFull, file: GroupFile, age: number): Step[] {
  return [
    { kind: 'intro', key: 'intro' },
    ...full.sections.flatMap((section, i): Step[] => (suits({ minAge: section.minAge ?? 0, maxAge: section.maxAge }, age) ? [{ kind: 'learn', key: `learn-${i}`, section, say: full.say.learn[i] }] : [])),
    ...module.ids.map((id): Step => ({ kind: 'question', key: id, scenario: file.scenarios[id] })),
    { kind: 'finish', key: 'finish' },
  ];
}

export function Reader({ id }: { id: string }) {
  const library = useLibrary();
  const nav = useNav();
  const module = library.byKey(id);
  const file = useMemo(() => groupFile(id.split('/')[0]), [id]);
  const full = module && file?.modules[module.id];
  if (!module?.open || !file || !full) {
    return (
      <Screen>
        <View style={{ flexDirection: 'row' }}>
          <RoundButton label="Close" icon="close" onPress={() => (nav.canGoBack ? nav.back() : nav.reset({ name: 'tabs', tab: 'home' }))} />
        </View>
        {library.status === 'loading' ? <Notice>Loading…</Notice> : <Notice role="alert">This module isn't open to you yet.</Notice>}
      </Screen>
    );
  }
  return <Deck key={id} module={module} file={file} full={full} />;
}

function Deck({ module, file, full }: { module: LibraryModule; file: GroupFile; full: ModuleFull }) {
  const t = useTheme();
  const nav = useNav();
  const { profile } = useSession();
  const { age, byKey, groupsIn } = useLibrary();
  const record = useRecord();
  const facts = useFacts();
  const states = useModuleStates();
  const openSettings = useOpenSettings();
  const voice = useVoiceStatus();
  const { width } = useWindowDimensions();
  const group = groupOf(module.group);
  const space = spaceOf(module.space);
  const steps = useMemo(() => stepsOf(module, full, file, age), [module, full, file, age]);
  const questions = useMemo(() => module.ids.map((id) => file.scenarios[id]), [module, file]);
  const learned = useMemo(() => full.learned.filter((lesson) => lesson.ages.includes(age)), [full, age]);
  const last = steps.length - 1;
  const isAnswered = (id: string) => Boolean(record.progress[id]);
  const complete = module.ids.every(isAnswered);

  // ---------------------------------------------------------------- where to open
  // The first unanswered question; the first screen if nothing here has been answered; else the last screen.
  const [index, setIndex] = useState(() => {
    const { progress } = getRecord();
    if (!module.ids.some((id) => progress[id])) return 0;
    const first = module.ids.find((id) => !progress[id]);
    return first ? steps.findIndex((s) => s.key === first) : last;
  });
  const current = steps[Math.min(index, last)];

  // This is now the module to carry on with, on Home.
  useEffect(() => {
    updateMe((me) => (me.lastModule === module.key ? me : { ...me, lastModule: module.key }));
  }, [module.key]);

  // ---------------------------------------------------------------- moving
  const scroll = useRef<ScrollViewInstance>(null);
  const enter = useRef(new Animated.Value(1)).current;
  const drag = useRef(new Animated.Value(0)).current;
  const direction = useRef<-1 | 1>(1);
  const [thinking, setThinking] = useState(false);
  const [allOpen, setAllOpen] = useState<string[]>([]);
  const question = useRef<QuestionHandle>(null);
  const indexRef = useRef(index);
  indexRef.current = index;

  const show = useCallback(
    (target: number, dir: -1 | 1) => {
      const next = Math.max(0, Math.min(steps.length - 1, target));
      if (next === indexRef.current) return;
      stopSpeaking();
      direction.current = dir;
      setThinking(false);
      setIndex(next);
      scroll.current?.scrollTo({ y: 0, animated: false });
      if (!t.reduced) {
        enter.setValue(0);
        Animated.timing(enter, { toValue: 1, duration: 280, easing: ease, useNativeDriver: true }).start();
      }
    },
    [steps, t.reduced, enter],
  );
  const goNext = useCallback(() => show(indexRef.current + 1, 1), [show]);
  const goPrev = useCallback(() => show(indexRef.current - 1, -1), [show]);
  const goTo = (id: string) => show(steps.findIndex((s) => s.key === id), -1);

  // Screen readers hear which step they are on.
  useEffect(() => {
    const heading = current.kind === 'learn' ? current.section.heading : current.kind === 'question' ? current.scenario.title : module.name;
    AccessibilityInfo.isScreenReaderEnabled()
      .then((on) => on && AccessibilityInfo.announceForAccessibility(heading))
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // ---------------------------------------------------------------- breaks
  const breaks = useRef({ taken: 0, last: Date.now() });
  const [breakOpen, setBreakOpen] = useState(false);
  function takeBreak(): boolean {
    const minutes = Number(t.settings.breaks);
    if (!minutes || Date.now() - breaks.current.last < minutes * 60_000) return false;
    breaks.current = { taken: breaks.current.taken + 1, last: Date.now() };
    setBreakOpen(true);
    return true;
  }

  // ---------------------------------------------------------------- a call
  const [fly, setFly] = useState<{ n: number; key: number } | null>(null);
  const flyV = useRef(new Animated.Value(0)).current;
  /** Whether anything has been answered on this visit: paper falls at the end only then. */
  const [answeredNow, setAnsweredNow] = useState(false);
  const onCall = useCallback(
    (call: Call) => {
      setAnsweredNow(true);
      stopSpeaking();
      if (t.reduced) return;
      setFly({ n: POINTS[call], key: Date.now() });
      flyV.setValue(0);
      Animated.timing(flyV, { toValue: 1, duration: 1100, easing: ease, useNativeDriver: true }).start(() => setFly(null));
    },
    [t.reduced, flyV],
  );

  // ---------------------------------------------------------------- the big button
  const answered = current.kind === 'question' && isAnswered(current.scenario.id);
  const waiting = current.kind === 'question' && !answered && thinking;

  const backToSpace = () => nav.open({ name: 'space', id: space.id, group: groupsIn(space.id).length > 1 ? group.id : undefined });
  const close = () => (nav.canGoBack ? nav.back() : backToSpace());

  /** What comes after the last screen: what is left here, the space's next unfinished module, or the way back. */
  const following = useMemo(() => {
    const siblings = [...states.values()].filter((s) => s.space === module.space && byKey(s.key)?.open);
    const here = siblings.findIndex((s) => s.key === module.key);
    const next = [...siblings.slice(here + 1), ...siblings.slice(0, here)].find((s) => !s.complete);
    return next && byKey(next.key);
  }, [states, byKey, module]);

  let label: string;
  if (current.kind === 'intro') label = "Let's go";
  else if (current.kind === 'learn') label = steps[index + 1].kind === 'question' ? 'Try it' : 'Next';
  else if (current.kind === 'question') label = answered ? 'Continue' : waiting ? 'Take a moment' : 'Make the call';
  else label = !complete ? 'Answer the rest' : following ? `Next: ${following.name}` : `Back to ${space.name}`;

  const pressNext = () => {
    if (current.kind === 'question' && !answered) question.current?.submit();
    else if (current.kind === 'finish') {
      if (!complete) goTo(module.ids.find((id) => !isAnswered(id))!);
      else if (following) nav.replace({ name: 'reader', id: following.key });
      else backToSpace();
    } else if (!takeBreak()) goNext();
  };

  // Arrow keys on a keyboard (the web).
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const doc = (globalThis as any).document;
    const onKey = (e: any) => {
      const target = e.target as { closest?: (s: string) => unknown } | null;
      if (target?.closest?.('input, textarea, select, [contenteditable], [role="radiogroup"], [role="dialog"]')) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    doc?.addEventListener('keydown', onKey);
    return () => doc?.removeEventListener('keydown', onKey);
  }, [goNext, goPrev]);

  // Swiping: a mostly sideways drag moves the step with the finger; past 70 points it turns.
  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponderCapture: (_e, g) => Math.abs(g.dx) > 12 && Math.abs(g.dx) > Math.abs(g.dy) * 1.2,
        onPanResponderMove: (_e, g) => {
          const atEnd = (g.dx < 0 && indexRef.current === last) || (g.dx > 0 && indexRef.current === 0);
          drag.setValue(atEnd ? g.dx * 0.25 : g.dx);
        },
        onPanResponderRelease: (_e, g) => {
          if (g.dx <= -70 && indexRef.current < last) {
            drag.setValue(0);
            goNext();
          } else if (g.dx >= 70 && indexRef.current > 0) {
            drag.setValue(0);
            goPrev();
          } else if (t.reduced) drag.setValue(0);
          else Animated.timing(drag, { toValue: 0, duration: 260, easing: ease, useNativeDriver: true }).start();
        },
        onPanResponderTerminate: () => drag.setValue(0),
      }),
    [last, drag, goNext, goPrev, t.reduced],
  );

  // ---------------------------------------------------------------- listen
  function scripts(): (Speech | undefined)[] {
    if (current.kind === 'intro') return [full.say.intro];
    if (current.kind === 'learn') return [current.say];
    if (current.kind === 'finish') {
      const { finish } = full.say;
      return [complete ? finish.complete : finish.partial, ...learned.map((lesson) => lesson.say), finish.habit, planFor(module.key, record.me.plans) ? finish.planned : finish.plan];
    }
    const s = current.scenario;
    const saved = record.progress[s.id];
    if (!saved) return [s.say.base, s.say.options];
    const best = s.options.findIndex((o) => o.call === 'best');
    const others = allOpen.includes(s.id) ? s.order.filter((i) => i !== saved.choice && i !== best).map((i) => s.say.other[i]) : [];
    return [s.say.base, s.say.chosen[saved.choice], ...(best === saved.choice ? [] : [s.say.good]), ...others, s.say.takeaway];
  }
  const listen = () => (voice === 'idle' ? speak(scripts(), t.settings.voice) : stopSpeaking());
  useEffect(() => stopSpeaking, []);

  // ---------------------------------------------------------------- drawing
  const narrow = width < 360;
  const room = useRoom();
  const round = narrow ? 48 : Math.max(52, t.rem * 3.2);
  // What the main button's words have between Back and Listen.
  const words = room - (round + (narrow ? 7 : 11)) * 2 - 24;
  const cast = record.me.character.cast;
  const reached = Math.round(((index + 1) / steps.length) * 100);

  const header = (
    <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center', paddingHorizontal: t.rem * 1.15 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: narrow ? 7 : 11, minHeight: t.rem * 4 }}>
        <RoundButton label={`Close, and go back to ${space.name}`} icon="close" onPress={close} />
        <View accessible accessibilityRole="progressbar" accessibilityLabel="Progress" accessibilityValue={{ min: 0, max: 100, now: reached }} style={{ flex: 1, height: t.rem * 0.5, borderRadius: 99, backgroundColor: t.surface2, overflow: 'hidden' }}>
          <View style={{ width: `${reached}%`, height: '100%', borderRadius: 99, backgroundColor: t.accent }} />
        </View>
        <View>
          <PointsChip points={facts.points} onPress={() => nav.reset({ name: 'tabs', tab: 'profile', focus: 'stats' })} />
          {fly && t.settings.rewards === 'show' ? (
            <Animated.View
              key={fly.key}
              pointerEvents="none"
              style={{
                position: 'absolute',
                right: 9,
                top: 0,
                opacity: flyV.interpolate({ inputRange: [0, 0.25, 1], outputRange: [0, 1, 0] }),
                transform: [{ translateY: flyV.interpolate({ inputRange: [0, 0.25, 1], outputRange: [t.rem * 2.2, t.rem * 1.4, -t.rem * 0.4] }) }],
              }}
            >
              <T size="sm" w={800} color={t.gold}>
                +{fly.n}
              </T>
            </Animated.View>
          ) : null}
        </View>
        <RoundButton label="Settings" text="Aa" onPress={openSettings} />
      </View>
    </View>
  );

  const bottom = (
    <View style={{ paddingHorizontal: t.rem * 1.15, paddingVertical: 10, backgroundColor: t.ground, borderTopWidth: 1, borderTopColor: t.line }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: narrow ? 7 : 11, width: '100%', maxWidth: COLUMN, alignSelf: 'center' }}>
        <RoundButton label="Back" icon="back" onPress={goPrev} disabled={index === 0} size={round} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label}
          accessibilityState={{ disabled: waiting }}
          aria-disabled={waiting}
          onPress={pressNext}
          style={({ pressed }) => ({ flex: 1, minWidth: 0, minHeight: round, borderRadius: 18, backgroundColor: t.accent, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 5, opacity: waiting ? 0.6 : 1, transform: [{ scale: pressed && !waiting && !t.reduced ? 0.98 : 1 }] })}
        >
          <T w={700} lh={1.2} color={t.accentInk} align="center" fit={words}>
            {label}
          </T>
        </Pressable>
        <RoundButton label={voice === 'idle' ? 'Listen' : 'Stop listening'} icon={voice === 'idle' ? 'play' : 'stop'} pressed={voice !== 'idle'} onPress={listen} size={round} pulse={voice === 'preparing'} />
      </View>
    </View>
  );

  return (
    <>
      <Screen header={header} bottom={bottom} scrollRef={scroll}>
        {profile?.mode === 'staff' ? <Notice>Preview. Your answers here aren't saved.</Notice> : null}
        <View {...pan.panHandlers}>
          <Animated.View style={{ opacity: enter, transform: [{ translateX: Animated.add(drag, enter.interpolate({ inputRange: [0, 1], outputRange: [direction.current * 28, 0] })) }] }}>
            {current.kind === 'intro' ? (
              <StepIntro module={module} full={full} scene={file.scenes[full.scene]} cast={cast} first={Object.keys(record.progress).length === 0} />
            ) : current.kind === 'learn' ? (
              <StepLearn key={current.key} section={current.section} />
            ) : current.kind === 'question' ? (
              <Question
                key={current.key}
                ref={question}
                scenario={current.scenario}
                scene={current.scenario.scene ? file.scenes[current.scenario.scene] : undefined}
                cast={cast}
                allOpen={allOpen.includes(current.scenario.id)}
                onOpenAll={() => setAllOpen([...allOpen, current.scenario.id])}
                onThinking={setThinking}
                onCall={onCall}
                canSkip={skipsUsed < MAX_SKIPS}
                onSkip={() => {
                  skipsUsed += 1;
                  goNext();
                }}
              />
            ) : (
              <StepFinish
                module={module}
                full={full}
                questions={questions}
                learned={learned.map((lesson) => lesson.text)}
                celebrate={answeredNow}
                onGoto={goTo}
                onSpace={complete && !following ? undefined : backToSpace}
                // A class keeps the first answers, so only someone learning on their own can clear them.
                onRestart={
                  profile?.mode === 'pupil'
                    ? undefined
                    : () => {
                        clearAnswers(module.ids);
                        setAllOpen([]);
                        show(0, -1);
                      }
                }
              />
            )}
          </Animated.View>
        </View>
        {group.help ? (
          <View style={{ marginTop: t.rem }}>
            <HelpList help={group.help} />
          </View>
        ) : null}
      </Screen>
      <Sheet open={breakOpen} onClose={() => setBreakOpen(false)} title="Time for a break">
        <T reading>{TIPS[(breaks.current.taken + TIPS.length - 1) % TIPS.length]}</T>
        <View style={{ gap: 10 }}>
          <Button
            label="Keep going"
            onPress={() => {
              setBreakOpen(false);
              goNext();
            }}
          />
          <Button
            kind="secondary"
            label="Stop here"
            onPress={() => {
              setBreakOpen(false);
              close();
            }}
          />
        </View>
      </Sheet>
    </>
  );
}
