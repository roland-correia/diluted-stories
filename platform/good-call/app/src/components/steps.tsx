// The reader's steps, as on the website (components/StepIntro, StepLearn, StepWords,
// StepRecap and StepWrap.astro, and scripts/habits.ts for the plan): each module's
// intro, its lesson as cards to tap, its key words, what was learned, and a habit to
// plan at the end.

import { grown } from '../../../client/src/text-scale';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, Easing, Pressable, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';
import type { Call, LessonSection, ModuleFull, SceneArt } from '../content-types';
import { updateMe, useRecord } from '../learner';
import { mix, useTheme } from '../theme';
import { Button, T, TextButton } from '../ui';
import { addToCalendar } from '../files';
import { dayKey, tomorrowEvening } from '../website';
import { Icon } from './art';
import { Scene } from './Scene';
import { openLink, WEBSITE } from './shell';

const marks: Record<Call, string> = { best: '✓', okay: '~', risky: '!' };
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
export const ease = Easing.bezier(0.22, 1, 0.36, 1);

/** Pops in, once, as the step appears (not with reduced motion). */
export function Pop({ children, delay = 0, from = 0.4 }: { children: ReactNode; delay?: number; from?: number }) {
  const t = useTheme();
  const v = useRef(new Animated.Value(t.reduced ? 1 : 0)).current;
  useEffect(() => {
    if (!t.reduced) Animated.timing(v, { toValue: 1, duration: 450, delay, easing: Easing.out(Easing.back(1.6)), useNativeDriver: true }).start();
  }, [t.reduced, v, delay]);
  return <Animated.View style={{ opacity: v, transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [from, 1] }) }] }}>{children}</Animated.View>;
}

/** Rises in as it appears. */
export function Rise({ children, delay = 0, distance = 10, style }: { children: ReactNode; delay?: number; distance?: number; style?: StyleProp<ViewStyle> }) {
  const t = useTheme();
  const v = useRef(new Animated.Value(t.reduced ? 1 : 0)).current;
  useEffect(() => {
    if (!t.reduced) Animated.timing(v, { toValue: 1, duration: 600, delay, easing: ease, useNativeDriver: true }).start();
  }, [t.reduced, v, delay]);
  return <Animated.View style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [distance, 0] }) }] }]}>{children}</Animated.View>;
}

export function StepHeading({ children, display }: { children: ReactNode; display?: boolean }) {
  return (
    <Rise>
      <T size={display ? '2xl' : 'xl'} w={800} lh={display ? 1.06 : 1.15} header style={{ letterSpacing: display ? -0.8 : -0.3 }}>
        {children}
      </T>
    </Rise>
  );
}

/** A round mark for how a question went: ✓, ~ or !, or a dashed circle if it isn't answered. */
export function CallMark({ call, size = 34 }: { call?: Call; size?: number }) {
  const t = useTheme();
  const c = call ? t[call] : null;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: c ? c.bg : 'transparent',
        borderWidth: c ? 0 : 2,
        borderStyle: 'dashed',
        borderColor: t.line,
      }}
    >
      {call ? (
        <T size="sm" w={800} lh={1} color={c!.ink}>
          {marks[call]}
        </T>
      ) : null}
    </View>
  );
}

// ---------------------------------------------------------------- intro

export function StepIntro({ module, scene, cast, first, help, onHelp }: { module: ModuleFull; scene?: SceneArt; cast: string; first: boolean; help: boolean; onHelp: () => void }) {
  const t = useTheme();
  const [big, ...rest] = module.lead;
  const questions = module.ids.length;
  return (
    <View style={{ gap: t.rem * 0.85 }}>
      <Scene art={scene} cast={cast} size="tall" />
      <T size="sm" w={700} color={t.accent} style={{ letterSpacing: 0.6 }}>
        New module
      </T>
      <StepHeading display>{module.name}</StepHeading>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }} accessibilityLabel={`This module: ${questions} ${questions === 1 ? 'question' : 'questions'}, ${module.minutes} minutes`} accessible>
        <Fact icon="check" text={`${questions} ${questions === 1 ? 'question' : 'questions'}`} />
        <Fact icon="clock" text={`${module.minutes} min`} />
      </View>
      {big ? (
        <T size="lg" w={600} lh={1.4} reading>
          {big}
        </T>
      ) : null}
      {rest.map((line) => (
        <T key={line} color={t.muted} reading>
          {line}
        </T>
      ))}
      {first ? (
        <View style={{ gap: 9 }} accessibilityLabel="How it works">
          {[
            ['No timer.', ' Take as long as you like.'],
            ['Your first answer counts.', ' Pick what you would really do.'],
            ['Every answer is explained,', ' whichever you choose.'],
          ].map(([b, rest2]) => (
            <View key={b} style={{ paddingVertical: 11, paddingHorizontal: 15, borderRadius: 14, backgroundColor: t.accentSoft }}>
              <T size="sm" lh={1.45}>
                <T size="sm" w={700} lh={1.45} color={t.accent}>
                  {b}
                </T>
                {rest2}
              </T>
            </View>
          ))}
        </View>
      ) : null}
      {help ? (
        <T size="sm" color={t.muted}>
          Hard topic?{' '}
          <T size="sm" w={700} link onPress={onHelp} style={{ textDecorationLine: 'underline' }}>
            Find support any time
          </T>
        </T>
      ) : null}
    </View>
  );
}

function Fact({ icon, text }: { icon: 'check' | 'clock'; text: string }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 5, paddingLeft: 10, paddingRight: 13, borderRadius: 999, backgroundColor: t.surface2 }}>
      <Icon name={icon} size={t.rem} color={t.accent} width={2.4} />
      <T size="sm" w={700} lh={1.2}>
        {text}
      </T>
    </View>
  );
}

// ---------------------------------------------------------------- lesson cards

/** A card that flips over when tapped, from what you notice to what it means. */
export function FlipCard({ front, frontLabel, back, backLabel, prompt = 'Tap to flip', minHeight, big, fill }: { front: string; frontLabel?: string; back: string; backLabel?: string; prompt?: string; minHeight: number; big?: boolean; fill?: boolean }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  const turn = useRef(new Animated.Value(1)).current;
  const toggle = () => {
    setOpen(!open);
    if (!t.reduced) {
      turn.setValue(0);
      Animated.timing(turn, { toValue: 1, duration: 450, easing: ease, useNativeDriver: true }).start();
    }
  };
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      aria-expanded={open}
      accessibilityLabel={open ? `${backLabel ? `${backLabel}: ` : ''}${back}. Tap to turn back.` : `${frontLabel ? `${frontLabel}: ` : ''}${front}. ${prompt}.`}
      onPress={toggle}
      style={({ pressed }) => [fill ? { flexGrow: 1 } : { flexGrow: 1, flexBasis: t.rem * (big ? 9.5 : 8.5) }, { transform: [{ scale: pressed && !t.reduced ? 0.97 : 1 }] }]}
    >
      <Animated.View
        style={{
          flex: 1,
          minHeight,
          gap: 6,
          paddingVertical: t.rem * 0.8,
          paddingHorizontal: t.rem * 0.85,
          borderRadius: 16,
          borderWidth: 2,
          borderColor: open ? t.accent : t.line,
          backgroundColor: open ? t.accentSoft : big ? mix(t.accentSoft, 30, t.ground) : t.ground,
          opacity: turn.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] }),
          transform: [{ perspective: 800 }, { rotateY: turn.interpolate({ inputRange: [0, 1], outputRange: ['-90deg', '0deg'] }) }],
        }}
      >
        {open ? (
          <>
            {backLabel ? (
              <T size="xs" w={700} color={t.muted} style={{ letterSpacing: 0.3 }}>
                {backLabel}
              </T>
            ) : null}
            <T size={big ? 'sm' : 'base'} w={600} lh={1.35}>
              {back}
            </T>
          </>
        ) : (
          <>
            {frontLabel ? (
              <T size="xs" w={700} color={t.muted} style={{ letterSpacing: 0.3 }}>
                {frontLabel}
              </T>
            ) : null}
            <T size={big ? 'md' : 'base'} w={big ? 800 : 700} lh={big ? 1.2 : 1.3}>
              {front}
            </T>
            <T size="xs" w={600} color={t.accent} style={{ marginTop: 'auto' }}>
              {prompt}
            </T>
          </>
        )}
      </Animated.View>
    </Pressable>
  );
}

/** A card that opens to show more, with a plus that turns to a cross. */
function OpenCard({ title, children, label }: { title: string; children: ReactNode; label: string }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <View style={{ borderRadius: 16, borderWidth: 2, borderColor: open ? t.accent : t.line, backgroundColor: open ? mix(t.accentSoft, 60, t.ground) : t.ground }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        accessibilityLabel={open ? label : title}
        onPress={() => setOpen(!open)}
        style={{ minHeight: t.rem * 3.3, paddingVertical: 11, paddingHorizontal: t.rem * 0.9, flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        <T w={700} lh={1.3} style={{ flex: 1 }}>
          {title}
        </T>
        <View style={{ width: 29, height: 29, borderRadius: 15, backgroundColor: t.surface2, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: open ? '45deg' : '0deg' }] }}>
          <T w={800} lh={1} color={t.accent}>
            +
          </T>
        </View>
      </Pressable>
      {open ? <View style={{ paddingHorizontal: t.rem * 0.9, paddingBottom: t.rem * 0.9, gap: 10 }}>{children}</View> : null}
    </View>
  );
}

function SelfCheck({ text }: { text: string }) {
  const t = useTheme();
  const [on, setOn] = useState(false);
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      aria-checked={on}
      onPress={() => setOn(!on)}
      style={{ flexDirection: 'row', gap: 13, alignItems: 'flex-start', paddingVertical: 13, paddingHorizontal: t.rem * 0.9, borderRadius: 14, borderWidth: 2, borderColor: on ? t.accent : t.line, backgroundColor: on ? t.accentSoft : t.ground }}
    >
      <View style={{ width: 23, height: 23, marginTop: 2, borderRadius: 5, borderWidth: 2, borderColor: on ? t.accent : t.muted, backgroundColor: on ? t.accent : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        {on ? <Icon name="check" size={16} color={t.accentInk} width={3} /> : null}
      </View>
      <T lh={1.4} style={{ flex: 1 }}>
        {text}
      </T>
    </Pressable>
  );
}

export function StepLearn({ section }: { section: LessonSection }) {
  const t = useTheme();
  const table = section.table;
  const twoColumn = table && table.head.length === 2;
  const quotes = section.items && !section.ordered && section.items.every((item) => /^["“]/.test(item));
  const selfCheck = section.items && section.ordered;
  return (
    <View style={{ gap: t.rem * 0.85 }}>
      <StepHeading>{section.heading}</StepHeading>
      {section.text ? (
        <T size="md" lh={1.5} reading>
          {section.text}
        </T>
      ) : null}
      {table && twoColumn ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {table.rows.map(([front, back]) => (
            <FlipCard key={front} front={front} frontLabel={table.head[0]} back={back} backLabel={table.head[1]} minHeight={t.rem * 6.2} />
          ))}
        </View>
      ) : null}
      {table && !twoColumn ? (
        <View style={{ gap: 10 }}>
          {table.rows.map(([first, ...rest]) => (
            <OpenCard key={first} title={first} label={`${first}. ${rest.map((cell, i) => `${table.head[i + 1]}: ${cell}`).join('. ')}`}>
              {rest.map((cell, i) => (
                <View key={i} style={{ gap: 2 }}>
                  <T size="xs" w={700} color={t.muted}>
                    {table.head[i + 1]}
                  </T>
                  <T reading>{cell}</T>
                </View>
              ))}
            </OpenCard>
          ))}
        </View>
      ) : null}
      {section.points ? (
        <View style={{ gap: 10 }}>
          {section.points.map((point) => (
            <OpenCard key={point.term} title={point.term} label={`${point.term}. ${point.text}`}>
              <T reading>{point.text}</T>
            </OpenCard>
          ))}
        </View>
      ) : null}
      {quotes ? (
        <View style={{ gap: 10 }}>
          {section.items!.map((item, i) => {
            const even = i % 2 === 1;
            return (
              <Pop key={item} delay={i * 120} from={0.92}>
                <View
                  style={{
                    alignSelf: even ? 'flex-end' : 'flex-start',
                    maxWidth: '88%',
                    paddingVertical: 12,
                    paddingHorizontal: 17,
                    borderRadius: 20,
                    borderBottomLeftRadius: even ? 20 : 6,
                    borderBottomRightRadius: even ? 6 : 20,
                    backgroundColor: even ? t.surface2 : t.accent,
                  }}
                >
                  <T w={600} lh={1.4} color={even ? t.ink : t.accentInk}>
                    {item.replace(/^["“]|["”]$/g, '')}
                  </T>
                </View>
              </Pop>
            );
          })}
        </View>
      ) : null}
      {selfCheck ? (
        <View style={{ gap: 9 }}>
          {section.items!.map((item) => (
            <SelfCheck key={item} text={item} />
          ))}
        </View>
      ) : null}
      {section.items && !quotes && !selfCheck ? (
        <View style={{ gap: 10 }}>
          {section.items.map((item) => (
            <View key={item} style={{ flexDirection: 'row', gap: 11 }}>
              <T w={800} color={t.accent}>
                ✓
              </T>
              <T reading style={{ flex: 1 }}>
                {item}
              </T>
            </View>
          ))}
        </View>
      ) : null}
      {section.after ? (
        <View style={{ paddingVertical: 13, paddingHorizontal: t.rem * 0.9, borderRadius: 14, backgroundColor: t.surface2 }}>
          <T w={600} reading>
            {section.after}
          </T>
        </View>
      ) : null}
    </View>
  );
}

// ---------------------------------------------------------------- key words

export function StepWords({ module }: { module: ModuleFull }) {
  const t = useTheme();
  return (
    <View style={{ gap: t.rem * 0.85 }}>
      <T size="sm" w={700} color={t.accent} style={{ letterSpacing: 0.6 }}>
        Key words
      </T>
      <StepHeading>{module.name}</StepHeading>
      <T size="md" lh={1.5}>
        Say what each one means, then tap to check.
      </T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {module.words.map((word, i) => (
          <Rise key={word.term} delay={i * 60} distance={8} style={{ flexGrow: 1, flexBasis: t.rem * 9.5 }}>
            <FlipCard front={word.term} back={word.meaning} backLabel={word.term} prompt="Tap to check" minHeight={t.rem * 4.6} big fill />
          </Rise>
        ))}
      </View>
    </View>
  );
}

// ---------------------------------------------------------------- what you learned

export function StepRecap({ module, onGoto }: { module: ModuleFull; onGoto: (scenarioId: string) => void }) {
  const t = useTheme();
  const { progress } = useRecord();
  return (
    <View style={{ gap: t.rem * 0.85 }}>
      <T size="sm" w={700} color={t.accent} style={{ letterSpacing: 0.6 }}>
        What you learned
      </T>
      <StepHeading>{module.name}</StepHeading>
      <View style={{ gap: 10 }}>
        {module.learned.map((lesson, i) => (
          <Rise key={lesson.id} delay={i * 70} distance={8}>
            <View style={{ flexDirection: 'row', gap: 13, alignItems: 'flex-start', paddingVertical: t.rem * 0.85, paddingHorizontal: t.rem * 0.95, borderRadius: 16, borderWidth: 2, borderColor: t.line, backgroundColor: t.ground }}>
              <CallMark call={progress[lesson.id]?.call} />
              <View style={{ flex: 1, gap: 4 }}>
                <Pressable accessibilityRole="link" accessibilityLabel={`From ${lesson.title}. Go back to it`} onPress={() => onGoto(lesson.id)} style={{ alignSelf: 'flex-start', minHeight: 28, justifyContent: 'center' }}>
                  <T size="xs" w={700} color={t.muted}>
                    From{' '}
                    <T size="xs" w={800} color={t.accent}>
                      {lesson.title}
                    </T>
                  </T>
                </Pressable>
                <T w={600} lh={1.4} reading>
                  {lesson.text}
                </T>
              </View>
            </View>
          </Rise>
        ))}
      </View>
      {module.fact ? (
        <View accessibilityLabel="Did you know?" style={{ gap: 5, paddingVertical: t.rem * 0.85, paddingHorizontal: t.rem * 0.95, borderRadius: 16, borderWidth: 2, borderStyle: 'dashed', borderColor: t.line }}>
          <T size="xs" w={800} color={t.accent}>
            Did you know?
          </T>
          <T lh={1.45} reading>
            {module.fact.text}
          </T>
          <Pressable accessibilityRole="link" accessibilityLabel={`Source: ${module.fact.source.name}, opens in your browser`} onPress={() => openLink(module.fact!.source.url)} style={{ minHeight: 32, justifyContent: 'center' }}>
            <T size="xs" color={t.muted} style={{ textDecorationLine: 'underline' }}>
              Source: {module.fact.source.name}
            </T>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

// ---------------------------------------------------------------- wrap-up and the habit

/** The learner's plan for a module, if they have made one. */
export const planFor = <P extends { key: string }>(key: string, plans: P[]): P | undefined => [...plans].reverse().find((plan) => plan.key === key);

export function StepWrap({ courseId, module, cues }: { courseId: string; module: ModuleFull; cues: string[] }) {
  const t = useTheme();
  const { progress, me } = useRecord();
  const key = `${courseId}/${module.id}`;
  const habit = module.habit!;
  const answers = module.ids.map((id) => progress[id]);
  const answered = answers.filter(Boolean).length;
  const good = answers.filter((a) => a?.call === 'best').length;
  const plan = planFor(key, me.plans);
  const [replanning, setReplanning] = useState(false);
  const [cue, setCue] = useState<string>(cues[0] ?? '');
  const [own, setOwn] = useState(false);
  const [ownText, setOwnText] = useState('');
  const [needOwn, setNeedOwn] = useState(false);
  const [reminded, setReminded] = useState(false);
  const showPlan = Boolean(plan) && !replanning;

  function commit() {
    const chosen = (own ? ownText : cue).trim();
    if (!chosen) {
      setOwn(true);
      setNeedOwn(true);
      return;
    }
    updateMe((m) => {
      // A new plan for the same module replaces an open one, and only the 30 most recent are kept.
      const plans = m.plans.filter((p) => !(p.key === key && !p.status));
      plans.push({ key, name: habit.name, cue: chosen, made: dayKey() });
      return { ...m, plans: plans.slice(-30) };
    });
    setReplanning(false);
    setNeedOwn(false);
  }

  async function remind() {
    if (!plan) return;
    const ok = await addToCalendar({
      title: `Try: ${plan.name}`,
      start: tomorrowEvening(),
      minutes: 10,
      description: `${capital(plan.cue)}, I'll try this: ${habit.text}`,
      url: `${WEBSITE}/practice/${courseId}/`,
    });
    if (ok) setReminded(true);
  }

  return (
    <View style={{ gap: t.rem * 0.9 }}>
      <T size="sm" w={700} color={t.accent} style={{ letterSpacing: 0.6 }}>
        {answered === module.ids.length ? 'Module complete' : 'Module wrap-up'}
      </T>
      <StepHeading>{module.name}</StepHeading>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {answers.map((a, i) => (
          <Pop key={module.ids[i]} delay={i * 60}>
            <CallMark call={a?.call} size={t.rem * 2.2} />
          </Pop>
        ))}
      </View>
      <T w={600} color={t.muted}>
        {answered === 0
          ? 'No calls made in this module yet.'
          : `${good} good ${good === 1 ? 'call' : 'calls'} out of ${module.ids.length}${answered < module.ids.length ? `, with ${module.ids.length - answered} still to answer` : ''}.`}
      </T>
      <View style={{ gap: 11, paddingTop: t.rem, paddingHorizontal: t.rem, paddingBottom: t.rem * 1.1, borderRadius: 20, backgroundColor: t.accentSoft, borderWidth: 2, borderColor: mix(t.accent, 35, t.ground) }}>
        <T size="sm" w={700} color={t.accent} style={{ letterSpacing: 0.6 }}>
          Try this
        </T>
        <T size="lg" w={800} lh={1.2} header>
          {habit.name}
        </T>
        <T reading>{habit.text}</T>
        {showPlan && plan ? (
          <View style={{ gap: 11, marginTop: 5 }}>
            <View style={{ flexDirection: 'row', gap: 11, alignItems: 'flex-start' }}>
              <Pop>
                <View style={{ width: 29, height: 29, borderRadius: 15, backgroundColor: t.accent, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="check" size={18} color={t.accentInk} width={3} />
                </View>
              </Pop>
              <T w={600} style={{ flex: 1 }}>
                <T w={700}>{capital(plan.cue)}</T>, I'll try this. We'll ask how it went next time.
              </T>
            </View>
            <Button kind="secondary" label={reminded ? 'Added to your calendar' : 'Add a reminder to my calendar'} onPress={remind} />
            <TextButton label="Change the plan" onPress={() => setReplanning(true)} align="center" />
          </View>
        ) : (
          <View style={{ gap: 14, marginTop: 5 }}>
            <T w={600}>When will you try it?</T>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} accessibilityRole="radiogroup">
              {cues.map((c) => (
                <CueChip
                  key={c}
                  label={c}
                  on={!own && cue === c}
                  onPress={() => {
                    setOwn(false);
                    setCue(c);
                  }}
                />
              ))}
              <CueChip label="Another time" on={own} onPress={() => setOwn(true)} />
            </View>
            {own ? (
              <View style={{ gap: 6 }}>
                <T size="sm" w={600}>
                  When?
                </T>
                <TextInput
                  accessibilityLabel="When will you try it?"
                  value={ownText}
                  onChangeText={setOwnText}
                  maxLength={80}
                  autoFocus={needOwn || own}
                  placeholder="For example: when I get home on Friday"
                  placeholderTextColor={t.muted}
                  returnKeyType="done"
                  onSubmitEditing={commit}
                  allowFontScaling={false}
                  style={[t.font(400), { minHeight: 52, paddingHorizontal: 15, borderRadius: 12, borderWidth: 2, borderColor: needOwn ? t.risky.line : t.line, backgroundColor: t.surface, color: t.ink, fontSize: grown(t.size('base'), t.scale) }]}
                />
              </View>
            ) : null}
            <Button label="I'll try it" onPress={commit} />
          </View>
        )}
      </View>
    </View>
  );
}

function CueChip({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: on }}
      aria-checked={on}
      onPress={onPress}
      style={{ minHeight: 44, justifyContent: 'center', paddingVertical: 6, paddingHorizontal: 16, borderRadius: 999, borderWidth: 2, borderColor: on ? t.accent : t.line, backgroundColor: on ? t.accent : t.surface }}
    >
      <T size="sm" w={600} lh={1.3} color={on ? t.accentInk : t.ink}>
        {label}
      </T>
    </Pressable>
  );
}
