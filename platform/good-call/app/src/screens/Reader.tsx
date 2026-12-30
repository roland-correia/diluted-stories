// A course's reader, as on the website (pages/practice/[set]/index.astro and
// scripts/deck.ts): short steps, one screen at a time.
//
// - Each module runs: intro, its lesson cards, key words, its questions, what you
//   learned, then a wrap-up with a habit to plan. After the last module, a summary.
// - One big button at the bottom says what happens next: "Let's go", "Next", "Try it",
//   "Make the call", "Continue", "Next module", "My results". Back is beside it,
//   Listen on the other side, and "Skip for now" under each question (three a visit).
// - Swipe left and right to move, or use the arrow keys on a keyboard.
// - It opens where the learner left off: the next unanswered question, or the intro
//   of the next module they haven't started.
// - The bar at the top has a segment per module, filling as its questions are
//   answered; the current module's is wider.
// - A short break is offered between modules (or every 15 or 25 minutes, or never, as
//   chosen in the reading settings), never in the middle of a question.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Modal, PanResponder, Platform, Pressable, View, useWindowDimensions, type ScrollViewInstance } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { useFacts } from '../components/books';
import { Coin, Icon, Ring } from '../components/art';
import { Question, type QuestionHandle, type QuestionStatus } from '../components/Question';
import { Disclosure, Footer, HelpList, openLink, RoundButton, Sheet, Ticks, useOpenSettings, WEBSITE } from '../components/shell';
import { CallMark, Pop, StepIntro, StepLearn, StepRecap, StepWords, StepWrap, planFor } from '../components/steps';
import { catalogue } from '../content';
import type { Call, CourseFile, ModuleFull, Scenario } from '../content-types';
import { addToCalendar } from '../files';
import { clearAnswers, getRecord, updateMe, useRecord } from '../learner';
import { courseFile, useLibrary, type LibraryCourse } from '../library';
import { useNav } from '../nav';
import { useSession } from '../session';
import { calls, useTheme } from '../theme';
import { Button, COLUMN, Notice, Screen, T, TextButton } from '../ui';
import { speak, stopSpeaking, useVoiceStatus } from '../voice';
import { DAILY_GOAL, dayKey, nextMoments, POINTS } from '../website';

type Step =
  | { kind: 'intro'; key: string; module: ModuleFull; first: boolean }
  | { kind: 'learn'; key: string; module: ModuleFull; index: number }
  | { kind: 'words'; key: string; module: ModuleFull }
  | { kind: 'question'; key: string; module: ModuleFull; scenario: Scenario }
  | { kind: 'recap'; key: string; module: ModuleFull }
  | { kind: 'wrap'; key: string; module: ModuleFull }
  | { kind: 'done'; key: 'done'; module?: undefined };

/** "Skip for now": at most three skips a visit, so questions are answered rather than passed over. */
const MAX_SKIPS = 3;
let skipsUsed = 0;

const tips = ['Stand up and stretch for a minute.', 'Look at something far away for 20 seconds.', 'Have a drink of water.', 'Step outside, or open a window, for a minute.'];

function stepsOf(entry: LibraryCourse, file: CourseFile): Step[] {
  const open = entry.modules.filter((m) => m.open);
  return [
    ...open.flatMap((m, i): Step[] => {
      const module = file.modules.find((x) => x.id === m.id);
      if (!module) return [];
      return [
        { kind: 'intro', key: `intro-${m.id}`, module, first: i === 0 },
        ...module.sections.map((_, index): Step => ({ kind: 'learn', key: `learn-${m.id}-${index + 1}`, module, index })),
        ...(module.words.length ? [{ kind: 'words', key: `words-${m.id}`, module } as Step] : []),
        ...module.ids.filter((id) => file.scenarios[id]).map((id): Step => ({ kind: 'question', key: file.scenarios[id].slug, module, scenario: file.scenarios[id] })),
        ...(module.learned.length || module.fact ? [{ kind: 'recap', key: `recap-${m.id}`, module } as Step] : []),
        ...(module.habit ? [{ kind: 'wrap', key: `wrap-${m.id}`, module } as Step] : []),
      ];
    }),
    { kind: 'done', key: 'done' },
  ];
}

export function Reader({ id, step: named }: { id: string; step?: string }) {
  const library = useLibrary();
  const entry = library.byId(id);
  const file = useMemo(() => courseFile(id), [id]);
  const nav = useNav();
  if (!entry || !file) {
    return (
      <Screen>
        <View style={{ flexDirection: 'row' }}>
          <RoundButton label="Close" icon="close" onPress={nav.back} />
        </View>
        {library.status === 'loading' ? <Notice>Loading the course…</Notice> : <Notice role="alert">This course isn't available to you.</Notice>}
      </Screen>
    );
  }
  return <Deck entry={entry} file={file} named={named} />;
}

function Deck({ entry, file, named }: { entry: LibraryCourse; file: CourseFile; named?: string }) {
  const t = useTheme();
  const nav = useNav();
  const { profile } = useSession();
  const library = useLibrary();
  const record = useRecord();
  const facts = useFacts();
  const openSettings = useOpenSettings();
  const voice = useVoiceStatus();
  const { width } = useWindowDimensions();
  const course = entry.course;
  const steps = useMemo(() => stepsOf(entry, file), [entry, file]);
  const questions = steps.filter((s): s is Extract<Step, { kind: 'question' }> => s.kind === 'question');
  const ids = questions.map((q) => q.scenario.id);
  const modules = steps.filter((s) => s.kind === 'intro').map((s) => s.module!);

  // ---------------------------------------------------------------- where to open
  const [index, setIndex] = useState(() => {
    if (named) {
      const i = steps.findIndex((s) => s.key === named);
      if (i > -1) return i;
    }
    const progress = getRecord().progress;
    const first = questions.find((q) => !progress[q.scenario.id]);
    if (!first) return steps.length - 1;
    const started = questions.some((q) => q.module.id === first.module.id && progress[q.scenario.id]);
    if (!started) {
      const intro = steps.findIndex((s) => s.kind === 'intro' && s.module.id === first.module.id);
      if (intro > -1) return intro;
    }
    return steps.indexOf(first);
  });
  const current = steps[index];
  const onDone = current.kind === 'done';

  // This is now the course to continue from on Home.
  useEffect(() => {
    updateMe((me) => (me.lastCourse === course.id ? me : { ...me, lastCourse: course.id }));
  }, [course.id]);

  // ---------------------------------------------------------------- moving
  const scroll = useRef<ScrollViewInstance>(null);
  const enter = useRef(new Animated.Value(1)).current;
  const drag = useRef(new Animated.Value(0)).current;
  const direction = useRef<-1 | 0 | 1>(0);
  const segPop = useRef(new Animated.Value(0)).current;
  const [status, setStatus] = useState<QuestionStatus>({ thinking: false, nudged: false });
  const [allOpen, setAllOpen] = useState<Set<string>>(new Set());
  const question = useRef<QuestionHandle>(null);
  const indexRef = useRef(index);
  indexRef.current = index;

  const show = useCallback(
    (target: number, dir: -1 | 0 | 1) => {
      const next = Math.max(0, Math.min(steps.length - 1, target));
      if (next === indexRef.current) return;
      stopSpeaking();
      const from = steps[indexRef.current];
      direction.current = dir;
      setStatus({ thinking: false, nudged: false });
      setIndex(next);
      scroll.current?.scrollTo({ y: 0, animated: false });
      if (!t.reduced && dir !== 0) {
        enter.setValue(0);
        Animated.timing(enter, { toValue: 1, duration: 320, easing: Easing.bezier(0.22, 1, 0.36, 1), useNativeDriver: true }).start();
        if (steps[next].module?.id !== from.module?.id) {
          segPop.setValue(0);
          Animated.timing(segPop, { toValue: 1, duration: 600, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
        }
      }
    },
    [steps, t.reduced, enter, segPop],
  );
  const goNext = useCallback(() => show(indexRef.current + 1, 1), [show]);
  const goPrev = useCallback(() => show(indexRef.current - 1, -1), [show]);

  // Screen readers hear where they are on each new step.
  useEffect(() => {
    AccessibilityInfo.isScreenReaderEnabled()
      .then((on) => on && AccessibilityInfo.announceForAccessibility(onDone ? course.name : `${current.module?.name}. ${whereLabel()}`))
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // ---------------------------------------------------------------- breaks
  const sitting = useRef({ calls: 0, breaks: 0, lastBreak: Date.now() });
  const [breakOpen, setBreakOpen] = useState(false);
  function breakDue(): boolean {
    const setting = t.settings.breaks;
    if (setting === 'off' || sitting.current.calls === 0) return false;
    if (setting === 'module') {
      const following = steps[index + 1];
      return current.kind === 'wrap' && Boolean(following) && following.kind === 'intro';
    }
    const minutes = Number(setting);
    const answered = current.kind !== 'question' || Boolean(record.progress[current.scenario.id]);
    return answered && Date.now() - sitting.current.lastBreak >= minutes * 60_000;
  }

  // ---------------------------------------------------------------- a call
  const [fly, setFly] = useState<{ n: number; key: number } | null>(null);
  const flyV = useRef(new Animated.Value(0)).current;
  const bump = useRef(new Animated.Value(0)).current;
  const onCall = useCallback(
    (call: Call) => {
      stopSpeaking();
      sitting.current.calls += 1;
      if (t.reduced) return;
      setFly({ n: POINTS[call], key: Date.now() });
      flyV.setValue(0);
      Animated.timing(flyV, { toValue: 1, duration: 1100, easing: Easing.bezier(0.22, 1, 0.36, 1), useNativeDriver: true }).start(() => setFly(null));
      bump.setValue(0);
      Animated.sequence([Animated.delay(350), Animated.timing(bump, { toValue: 1, duration: 450, easing: Easing.out(Easing.quad), useNativeDriver: true })]).start();
    },
    [t.reduced, flyV, bump],
  );

  // ---------------------------------------------------------------- the big button
  const answered = current.kind === 'question' && Boolean(record.progress[current.scenario.id]);
  const following = steps[index + 1];
  let label: string;
  if (current.kind === 'intro') label = "Let's go";
  else if (current.kind === 'learn' || current.kind === 'words') label = following?.kind === 'question' ? 'Try it' : 'Next';
  else if (current.kind === 'recap') label = 'Next';
  else if (current.kind === 'question') label = answered ? 'Continue' : status.thinking ? 'Take a moment' : status.nudged ? 'Sure? Tap again' : 'Make the call';
  else label = following?.kind === 'done' ? 'My results' : 'Next module';
  const calling = current.kind === 'question' && !answered;

  const pressNext = () => {
    if (calling) {
      question.current?.submit();
      return;
    }
    if (breakDue()) {
      sitting.current.breaks += 1;
      sitting.current.lastBreak = Date.now();
      setBreakOpen(true);
      return;
    }
    goNext();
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
          const atEnd = (g.dx < 0 && indexRef.current === steps.length - 1) || (g.dx > 0 && indexRef.current === 0);
          drag.setValue(atEnd ? g.dx * 0.25 : g.dx);
        },
        onPanResponderRelease: (_e, g) => {
          const settle = () => Animated.timing(drag, { toValue: 0, duration: 260, easing: Easing.bezier(0.22, 1, 0.36, 1), useNativeDriver: true }).start();
          if (g.dx <= -70 && indexRef.current < steps.length - 1) {
            drag.setValue(0);
            goNext();
          } else if (g.dx >= 70 && indexRef.current > 0) {
            drag.setValue(0);
            goPrev();
          } else if (t.reduced) drag.setValue(0);
          else settle();
        },
        onPanResponderTerminate: () => drag.setValue(0),
      }),
    [steps.length, drag, goNext, goPrev, t.reduced],
  );

  // ---------------------------------------------------------------- listen
  function scripts() {
    if (current.kind === 'done') return [complete ? file.done.complete : file.done.progress];
    const m = current.module.say;
    if (current.kind === 'intro') return [m.intro];
    if (current.kind === 'learn') return [m.learn[current.index]];
    if (current.kind === 'words') return [m.words];
    if (current.kind === 'recap') return [m.recap];
    if (current.kind === 'wrap') {
      const done = current.module.ids.every((q) => record.progress[q]);
      const planned = Boolean(planFor(`${course.id}/${current.module.id}`, record.me.plans));
      return [done ? m.wrap?.complete : m.wrap?.partial, planned ? m.wrap?.planned : m.wrap?.plan];
    }
    const s = current.scenario;
    const saved = record.progress[s.id];
    if (!saved) return [s.say.base, s.say.options];
    const best = s.options.findIndex((o) => o.call === 'best');
    const out = [s.say.base, s.say.chosen[saved.choice]];
    if (best !== saved.choice) out.push(s.say.good);
    if (allOpen.has(s.id)) s.order.forEach((i) => i !== saved.choice && i !== best && out.push(s.say.other[i]));
    out.push(s.say.takeaway);
    return out;
  }
  const listen = () => (voice === 'idle' ? speak(scripts(), t.settings.voice) : stopSpeaking());
  useEffect(() => stopSpeaking, []);

  // ---------------------------------------------------------------- the summary
  const answers = ids.map((q) => record.progress[q]);
  const answeredCount = answers.filter(Boolean).length;
  const good = answers.filter((a) => a?.call === 'best').length;
  const complete = ids.length > 0 && answeredCount === ids.length;

  function whereLabel() {
    if (onDone) return '';
    const inModule = questions.filter((q) => q.module.id === current.module!.id);
    return current.kind === 'intro'
      ? 'Intro'
      : current.kind === 'learn'
        ? 'Learn'
        : current.kind === 'words'
          ? 'Key words'
          : current.kind === 'recap'
            ? 'Recap'
            : current.kind === 'wrap'
              ? 'Wrap-up'
              : `${inModule.findIndex((q) => q.key === current.key) + 1} of ${inModule.length}`;
  }

  const [helpOpen, setHelpOpen] = useState(false);
  const close = () => (nav.canGoBack ? nav.back() : nav.replace({ name: 'course', id: course.id }));
  const gotoQuestion = (scenarioId: string) => {
    const i = steps.findIndex((s) => s.kind === 'question' && s.scenario.id === scenarioId);
    if (i > -1) show(i, -1);
  };
  const preview = profile?.mode === 'staff';
  const narrow = width < 360;
  const round = narrow ? 48 : Math.max(52, t.rem * 3.4);

  const header = (
    <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center', paddingHorizontal: t.rem * 1.15, paddingTop: 10, paddingBottom: 9, gap: 6, backgroundColor: t.ground, borderBottomWidth: 1, borderBottomColor: t.line }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: narrow ? 6 : 9 }}>
        <RoundButton label={`Close, and go back to ${course.name}`} icon="close" onPress={close} />
        <View style={{ flex: 1, flexDirection: 'row', gap: 4, minWidth: 0 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {modules.map((m) => {
            const done = m.ids.filter((q) => record.progress[q]).length;
            const isCurrent = !onDone && current.module?.id === m.id;
            const full = done === m.ids.length;
            return (
              <Animated.View
                key={m.id}
                style={{
                  flexGrow: isCurrent ? 3 : 1,
                  flexBasis: 0,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: t.line,
                  overflow: 'hidden',
                  transform: isCurrent ? [{ scaleY: segPop.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 2.2, 1] }) }] : [],
                }}
              >
                <View style={{ width: `${(done / Math.max(1, m.ids.length)) * 100}%`, height: '100%', borderRadius: 999, backgroundColor: full ? t.gold : isCurrent ? t.accent : t.accent }} />
              </Animated.View>
            );
          })}
        </View>
        {t.settings.rewards === 'show' ? (
        <Animated.View
          accessible
          accessibilityLabel={`${facts.points} points`}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 5,
            minHeight: 40,
            paddingHorizontal: narrow ? 8 : 11,
            borderRadius: 999,
            backgroundColor: t.surface,
            borderWidth: 1,
            borderColor: t.line,
            transform: [{ scale: bump.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.18, 1] }) }],
          }}
        >
          <Coin size={18} />
          <T size="sm" w={700} max={1.4} color={t.gold} style={{ fontVariant: ['tabular-nums'] }}>
            {facts.points}
          </T>
          {fly ? (
            <Animated.View
              key={fly.key}
              pointerEvents="none"
              style={{
                position: 'absolute',
                right: 7,
                top: 0,
                opacity: flyV.interpolate({ inputRange: [0, 0.25, 1], outputRange: [0, 1, 0] }),
                transform: [
                  { translateY: flyV.interpolate({ inputRange: [0, 0.25, 1], outputRange: [t.rem * 2.2, t.rem * 1.4, -t.rem * 0.6] }) },
                  { scale: flyV.interpolate({ inputRange: [0, 0.25, 1], outputRange: [0.6, 1.15, 1] }) },
                ],
              }}
            >
              <T size="sm" w={800} color={t.gold}>
                +{fly.n}
              </T>
            </Animated.View>
          ) : null}
        </Animated.View>
        ) : null}
        <RoundButton label="Reading settings" text="Aa" onPress={openSettings} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, minHeight: t.size('sm') * 1.4 }}>
        <T size="sm" w={700} color={t.accent} lines={1} style={{ flexShrink: 1 }}>
          {onDone ? (complete ? 'Course complete' : 'Your progress') : current.module?.name}
        </T>
        <T size="sm" w={600} color={t.muted} style={{ fontVariant: ['tabular-nums'] }}>
          {whereLabel()}
        </T>
      </View>
    </View>
  );

  const bottom = onDone ? null : (
    <View style={{ paddingHorizontal: t.rem * 1.15, paddingTop: 10, paddingBottom: 10, backgroundColor: t.ground }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: narrow ? 7 : 10, width: '100%', maxWidth: COLUMN, alignSelf: 'center' }}>
        <RoundButton label="Back" icon="back" onPress={goPrev} disabled={index === 0} size={round} />
        <GoButton label={label} onPress={pressNext} calling={calling} waiting={calling && status.thinking} nudge={answered} height={round} />
        <RoundButton
          label={voice === 'preparing' ? 'Getting ready to read. Tap to stop.' : voice === 'speaking' ? 'Stop listening' : 'Listen to this step'}
          icon={voice === 'idle' ? 'play' : 'stop'}
          pressed={voice !== 'idle'}
          onPress={listen}
          size={round}
          tone="blue"
          pulse={voice === 'preparing'}
        />
      </View>
    </View>
  );

  const tint = (
    <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 420 }}>
    <Svg width="100%" height={420}>
      <Defs>
        {/* Fades to nothing at the sides and the bottom of its own box, so no edge shows. */}
        <RadialGradient id="tint" cx="50%" cy="0%" rx="50%" ry="100%">
          <Stop offset="0" stopColor={course.cover.from} stopOpacity={0.16} />
          <Stop offset="1" stopColor={course.cover.from} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#tint)" />
    </Svg>
    </View>
  );

  const cardStyle = {
    gap: t.rem * 1.1,
    backgroundColor: t.surface,
    borderWidth: 1,
    borderColor: t.line,
    borderRadius: 26,
    paddingTop: t.rem * 1.1,
    paddingHorizontal: t.rem * 0.95,
    paddingBottom: t.rem * 1.4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 18 },
    elevation: 2,
  } as const;

  return (
    <>
      <Screen header={header} bottom={bottom} scrollRef={scroll} edges={['top', 'left', 'right', 'bottom']}>
        {tint}
        {preview ? <Notice>You're previewing this course. Your answers here aren't saved.</Notice> : null}
        <View {...pan.panHandlers}>
          <Animated.View
            style={[
              cardStyle,
              {
                opacity: enter,
                transform: [
                  { translateX: Animated.add(drag, enter.interpolate({ inputRange: [0, 1], outputRange: [direction.current * 36, 0] })) },
                  { rotate: drag.interpolate({ inputRange: [-300, 300], outputRange: ['-3.6deg', '3.6deg'] }) },
                ],
              },
            ]}
          >
            {current.kind === 'intro' ? (
              <StepIntro
                key={current.key}
                module={current.module}
                scene={file.scenes[current.module.scene]}
                cast={record.me.character.cast}
                first={current.first}
                help={Boolean(course.help) && course.group !== 'work'}
                onHelp={() => setHelpOpen(true)}
              />
            ) : current.kind === 'learn' ? (
              <StepLearn key={current.key} section={current.module.sections[current.index]} />
            ) : current.kind === 'words' ? (
              <StepWords key={current.key} module={current.module} />
            ) : current.kind === 'recap' ? (
              <StepRecap key={current.key} module={current.module} onGoto={gotoQuestion} />
            ) : current.kind === 'wrap' ? (
              <StepWrap key={current.key} courseId={course.id} module={current.module} cues={file.cues} />
            ) : current.kind === 'question' ? (
              <Question
                key={current.key}
                ref={question}
                scenario={current.scenario}
                label={current.scenario.topic}
                scene={current.scenario.scene ? file.scenes[current.scenario.scene] : undefined}
                cast={record.me.character.cast}
                allOpen={allOpen.has(current.scenario.id)}
                onOpenAll={() => setAllOpen(new Set(allOpen).add(current.scenario.id))}
                onStatus={setStatus}
                onCall={onCall}
                canSkip={skipsUsed < MAX_SKIPS}
                onSkip={() => {
                  skipsUsed += 1;
                  goNext();
                }}
              />
            ) : (
              <Done
                entry={entry}
                steps={steps}
                ids={ids}
                answered={answeredCount}
                good={good}
                complete={complete}
                onGoto={gotoQuestion}
                onResume={() => {
                  const first = questions.find((q) => !record.progress[q.scenario.id]);
                  if (first) show(steps.indexOf(first), -1);
                }}
                onReset={() => {
                  clearAnswers(entry.ids);
                  setAllOpen(new Set());
                  show(0, -1);
                }}
                onNext={(next) => nav.replace({ name: 'course', id: next })}
                onBack={close}
                canReset={profile?.mode !== 'pupil'}
                nextCourse={nextOnShelf(library.courses, course.id)}
              />
            )}
          </Animated.View>
        </View>
        {course.help ? <HelpList help={course.help} /> : null}
        <Footer />
      </Screen>

      <BreakDialog
        open={breakOpen}
        breaks={sitting.current.breaks}
        setting={t.settings.breaks}
        courseId={course.id}
        onGo={() => {
          setBreakOpen(false);
          goNext();
        }}
        onClose={() => setBreakOpen(false)}
        onStop={() => {
          setBreakOpen(false);
          close();
        }}
      />
      {course.help ? (
        <Sheet open={helpOpen} onClose={() => setHelpOpen(false)} title={course.help.summary}>
          <T reading>{course.help.lead}</T>
          {course.help.services.map((s) => (
            <View key={s.name} style={{ gap: 2 }}>
              <T w={600} color={t.accent} link onPress={() => openLink(s.url)} style={{ textDecorationLine: 'underline' }}>
                {s.name}
              </T>
              <T size="sm" color={t.muted}>
                {s.detail}
              </T>
            </View>
          ))}
          <Button kind="secondary" label="Close" onPress={() => setHelpOpen(false)} />
        </Sheet>
      ) : null}
    </>
  );
}

/** The next course on the same shelf, if there is one. */
function nextOnShelf(courses: LibraryCourse[], id: string) {
  const here = courses.find((c) => c.course.id === id);
  if (!here) return undefined;
  const shelf = courses.filter((c) => c.course.group === here.course.group);
  return shelf[shelf.indexOf(here) + 1]?.course;
}

/** The reader's big button: green to move on, gold when it makes the call. */
function GoButton({ label, onPress, calling, waiting, nudge, height }: { label: string; onPress: () => void; calling: boolean; waiting: boolean; nudge: boolean; height: number }) {
  const t = useTheme();
  const { width } = useWindowDimensions();
  const bg = calling ? '#e2c068' : t.accent;
  const ink = calling ? '#1c1503' : t.accentInk;
  const shadow = calling ? '#a8862f' : t.scheme === 'dark' ? '#2d7a64' : '#003a30';
  const showArrow = !calling && width >= 375 && t.settings.size !== 'lg';
  const arrow = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!nudge || t.reduced) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(1540),
        Animated.timing(arrow, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.timing(arrow, { toValue: -0.25, duration: 220, useNativeDriver: true }),
        Animated.timing(arrow, { toValue: 0, duration: 220, useNativeDriver: true }),
      ]),
      { iterations: 2 },
    );
    loop.start();
    return () => loop.stop();
  }, [nudge, t.reduced, arrow]);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: waiting }}
      aria-disabled={waiting}
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        minWidth: 0,
        minHeight: height,
        borderRadius: 999,
        backgroundColor: bg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
        paddingHorizontal: 16,
        opacity: waiting ? 0.65 : 1,
        borderBottomWidth: pressed && !waiting ? 1 : 4,
        borderBottomColor: shadow,
        transform: [{ translateY: pressed && !waiting ? 3 : 0 }],
      })}
    >
      <T w={800} lh={1.15} color={ink} align="center" style={{ flexShrink: 1 }}>
        {label}
      </T>
      {showArrow ? (
        <Animated.View style={{ transform: [{ translateX: arrow.interpolate({ inputRange: [-1, 1], outputRange: [-4, 4] }) }] }}>
          <Icon name="next" size={20} color={ink} width={2.6} />
        </Animated.View>
      ) : null}
    </Pressable>
  );
}

// ---------------------------------------------------------------- the summary

function Done({
  entry,
  ids,
  answered,
  good,
  complete,
  onGoto,
  onResume,
  onReset,
  onNext,
  onBack,
  canReset,
  nextCourse,
}: {
  entry: LibraryCourse;
  steps: Step[];
  ids: string[];
  answered: number;
  good: number;
  complete: boolean;
  onGoto: (id: string) => void;
  onResume: () => void;
  onReset: () => void;
  onNext: (id: string) => void;
  onBack: () => void;
  canReset: boolean;
  nextCourse?: { id: string; name: string };
}) {
  const t = useTheme();
  const record = useRecord();
  const file = courseFile(entry.course.id)!;
  const course = entry.course;
  const points = ids.reduce((sum, q) => sum + (record.progress[q] ? POINTS[record.progress[q].call] : 0), 0) + (complete ? POINTS.courseComplete : 0);
  const unlock = course.unlock && catalogue.cast[course.unlock.id] ? course.unlock : null;
  const left = ids.length - answered;
  const ring = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (complete && !t.reduced) Animated.timing(ring, { toValue: 1, duration: 900, delay: 150, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
  }, [complete, t.reduced, ring]);
  return (
    <View style={{ gap: t.rem, alignItems: 'stretch' }}>
      {complete ? (
        <View style={{ alignSelf: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Pop>
            <View style={{ width: t.rem * 4.5, height: t.rem * 4.5, borderRadius: t.rem * 3, backgroundColor: t.accent, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={t.rem * 2.3} color={t.accentInk} width={2.6} />
            </View>
          </Pop>
          {t.reduced ? null : (
            <Animated.View
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: t.rem * 3,
                borderWidth: 3,
                borderColor: t.accent,
                opacity: ring.interpolate({ inputRange: [0, 1], outputRange: [0.8, 0] }),
                transform: [{ scale: ring.interpolate({ inputRange: [0, 1], outputRange: [1, 1.8] }) }],
              }}
            />
          )}
        </View>
      ) : null}
      <T size="sm" w={700} color={t.accent} align="center" style={{ letterSpacing: 0.6 }}>
        {complete ? 'Course complete' : 'Your progress'}
      </T>
      <T size="xl" w={700} lh={1.2} align="center" header>
        {course.name}
      </T>
      <T size="md" w={600} align="center">
        {complete
          ? `You made ${good} good ${good === 1 ? 'call' : 'calls'} out of ${ids.length}.`
          : `${answered} of ${ids.length} answered. ${left} ${left === 1 ? 'question is' : 'questions are'} waiting for you.`}
      </T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
        {t.settings.rewards === 'show' ? <Reward text={`${points} ${points === 1 ? 'point' : 'points'} earned`} /> : null}
        {unlock && complete ? <Reward text={`Unlocked: ${unlock.name}, to play as`} /> : null}
      </View>
      {!complete ? <Button label="Pick up where you left off" onPress={onResume} /> : null}
      {nextCourse ? <Button kind={complete ? 'primary' : 'secondary'} label={`Next course: ${nextCourse.name}`} onPress={() => onNext(nextCourse.id)} /> : null}
      <Disclosure summary="Your answers">
        {entry.modules
          .filter((m) => m.open)
          .map((m) => (
            <View key={m.id} style={{ gap: 8 }}>
              <T size="md" w={700} header style={{ marginTop: 6 }}>
                {m.name}
              </T>
              {m.ids
                .filter((q) => file.scenarios[q])
                .map((q) => {
                  const a = record.progress[q];
                  return (
                    <Pressable
                      key={q}
                      accessibilityRole="button"
                      accessibilityLabel={`${file.scenarios[q].title}. ${a ? `Your call: ${calls[a.call].label}` : 'Not answered yet'}`}
                      onPress={() => onGoto(q)}
                      style={({ pressed }) => ({ flexDirection: 'row', gap: 13, alignItems: 'center', paddingVertical: 12, paddingHorizontal: t.rem * 0.9, minHeight: t.rem * 3.4, borderRadius: 14, borderWidth: 1, borderColor: pressed ? t.accent : t.line, backgroundColor: t.surface })}
                    >
                      <CallMark call={a?.call} size={t.rem * 1.9} />
                      <View style={{ flex: 1 }}>
                        <T w={700} lh={1.3}>
                          {file.scenarios[q].title}
                        </T>
                        <T size="sm" color={t.muted}>
                          {a ? `Your call: ${calls[a.call].label}` : 'Not answered yet'}
                        </T>
                      </View>
                    </Pressable>
                  );
                })}
            </View>
          ))}
      </Disclosure>
      <Disclosure summary={course.group === 'work' ? 'What employers look for' : 'Key principles'}>
        <Ticks items={course.rules} />
      </Disclosure>
      <Button kind="secondary" label="Back to the course" onPress={onBack} />
      {canReset ? <TextButton label="Clear my answers and start again" onPress={onReset} align="center" /> : null}
    </View>
  );
}

function Reward({ text }: { text: string }) {
  const t = useTheme();
  return (
    <View style={{ paddingVertical: 6, paddingHorizontal: 14, borderRadius: 999, backgroundColor: t.goldSoft }}>
      <T size="sm" w={700} color={t.gold}>
        {text}
      </T>
    </View>
  );
}

// ---------------------------------------------------------------- a break

function BreakDialog({ open, breaks, setting, courseId, onGo, onClose, onStop }: { open: boolean; breaks: number; setting: string; courseId: string; onGo: () => void; onClose: () => void; onStop: () => void }) {
  const t = useTheme();
  const record = useRecord();
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (open) setAdded(false);
  }, [open]);
  const today = record.stats.counts[dayKey()] ?? 0;
  const reached = today >= DAILY_GOAL;
  const title = reached && today < DAILY_GOAL + 5 ? 'Daily goal done' : setting === 'module' ? 'Module done' : 'Time for a break';
  // A different suggestion each break, starting from a different one each day. `breaks` has already counted this one.
  const tip = tips[(Number(dayKey().replace(/\D/g, '')) + breaks - 1 + tips.length) % tips.length];
  const text = reached ? `That's ${today} today. ${tip} Then keep going, or come back later.` : `${tip} Then keep going, or come back later.`;
  const moments = useMemo(() => (open ? nextMoments() : []), [open]);
  return (
    <Modal visible={open} transparent animationType={t.reduced ? 'none' : 'fade'} onRequestClose={onClose} statusBarTranslucent>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(5, 6, 2, 0.55)' }} />
        <View accessibilityViewIsModal style={{ width: '100%', maxWidth: t.rem * 24, gap: t.rem * 0.85, paddingTop: t.rem * 1.5, paddingHorizontal: t.rem * 1.25, paddingBottom: t.rem * 1.25, borderRadius: 26, borderWidth: 1, borderColor: t.line, backgroundColor: t.ground }}>
          <Pop>
            <View style={{ alignSelf: 'center' }}>
              <Ring value={today / DAILY_GOAL} size={t.rem * 5.5} width={5}>
                <T size="xl" w={800}>
                  {today}
                </T>
              </Ring>
            </View>
          </Pop>
          <T size="xl" w={700} lh={1.2} align="center" header>
            {title}
          </T>
          <T color={t.muted} align="center">
            {text}
          </T>
          <Button label="Keep going" onPress={onGo} />
          <Disclosure summary="Plan my next five minutes">
            {moments.map((m) => (
              <Button
                key={m.label}
                kind="secondary"
                label={m.label}
                onPress={async () => {
                  const ok = await addToCalendar({
                    title: 'Good Call: five minutes',
                    start: m.start,
                    minutes: 5,
                    description: 'Five questions, then you are done. Pick up where you left off.',
                    url: `${WEBSITE}/practice/${courseId}/`,
                  });
                  if (ok) setAdded(true);
                }}
              />
            ))}
            {added ? (
              <T size="sm" color={t.muted}>
                Added. Your calendar will remind you.
              </T>
            ) : null}
          </Disclosure>
          <Button kind="secondary" label="Stop here for now" onPress={onStop} />
        </View>
      </View>
    </Modal>
  );
}
