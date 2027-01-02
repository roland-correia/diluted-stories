// The reader's steps, as on the website (components/ModuleIntro, StepLearn and
// ModuleFinish.astro, and scripts/habits.ts for the plan): a module's first screen, its
// lesson as cards to tap, and its last screen, with a habit to plan.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, Easing, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';
import type { Call, LessonSection, ModuleFull, Scenario } from '../content-types';
import { updateMe, useRecord } from '../learner';
import { groupOf, type LibraryModule } from '../library';
import { calls, mix, useTheme } from '../theme';
import { Button, Inset, Kicker, T, TextButton, useRoom } from '../ui';
import { addToCalendar } from '../files';
import { dayKey, pictureOf, spaceOf, tomorrowEvening } from '../website';
import { Icon } from './art';
import { bannerOf, Hero } from './banners';
import { Scene } from './Scene';
import { Chevron, Disclosure, openLink, Ticks, useToast, WEBSITE } from './shell';

/** How long a module takes, in minutes, as the website works it out (src/lib/scenarios.ts). */
const minutesFor = (questions: number) => Math.max(2, Math.round(questions * 0.75) + 1);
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
    if (!t.reduced) Animated.timing(v, { toValue: 1, duration: 350, delay, easing: ease, useNativeDriver: true }).start();
  }, [t.reduced, v, delay]);
  return <Animated.View style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [distance, 0] }) }] }]}>{children}</Animated.View>;
}

export function StepHeading({ children, display }: { children: ReactNode; display?: boolean }) {
  return (
    <T size={display ? '2xl' : 'xl'} w={700} lh={1.2} header style={{ letterSpacing: display ? -0.5 : -0.2 }}>
      {children}
    </T>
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
          {calls[call].mark}
        </T>
      ) : null}
    </View>
  );
}

// ---------------------------------------------------------------- the first screen

/** `first` until the very first answer: how answers work, said once. */
export function StepIntro({ module, full, scene, cast, first }: { module: LibraryModule; full: ModuleFull; scene?: string; cast: string; first: boolean }) {
  const t = useTheme();
  const [big, ...rest] = full.lead;
  const questions = module.ids.length;
  return (
    <View style={{ gap: t.rem * 0.9 }}>
      <Scene art={scene} cast={cast} />
      <View style={{ gap: t.rem * 0.25 }}>
        <Kicker>{groupOf(module.group).name}</Kicker>
        <StepHeading display>{module.name}</StepHeading>
        <T size="sm" color={t.muted}>
          {questions} {questions === 1 ? 'question' : 'questions'} · {minutesFor(questions)} min
        </T>
      </View>
      <T size="lg" w={500} lh={1.5} reading>
        {big}
      </T>
      {rest.map((line) => (
        <T key={line} color={t.muted} reading>
          {line}
        </T>
      ))}
      {first ? (
        <T color={t.muted} reading>
          Your first answer counts. Every answer is explained.
        </T>
      ) : null}
      <Disclosure summary="Key words">
        {full.words.map((word) => (
          <View key={word.term} accessible accessibilityLabel={`${word.term}: ${word.meaning}`}>
            <T w={700}>{word.term}</T>
            <T color={t.muted} reading>
              {word.meaning}
            </T>
          </View>
        ))}
      </Disclosure>
    </View>
  );
}

// ---------------------------------------------------------------- lesson cards

/** A card that flips over when tapped, from what you notice to what it means. */
function FlipCard({ front, frontLabel, back, backLabel }: { front: string; frontLabel: string; back: string; backLabel: string }) {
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
      accessibilityLabel={open ? `${backLabel}: ${back}` : `${frontLabel}: ${front}`}
      accessibilityHint={open ? 'Turns it back' : 'Flips the card'}
      onPress={toggle}
      style={({ pressed }) => ({ flexGrow: 1, flexShrink: 1, flexBasis: t.rem * 8.5 * Math.max(1, t.scale), transform: [{ scale: pressed && !t.reduced ? 0.97 : 1 }] })}
    >
      <Animated.View
        style={{
          flex: 1,
          minHeight: t.rem * 6.2,
          gap: 6,
          paddingVertical: t.rem * 0.8,
          paddingHorizontal: t.rem * 0.85,
          borderRadius: 18,
          borderWidth: 1,
          borderColor: open ? t.accent : t.line,
          backgroundColor: open ? t.accentSoft : t.surface,
          opacity: turn.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] }),
          transform: [{ perspective: 800 }, { rotateY: turn.interpolate({ inputRange: [0, 1], outputRange: ['-90deg', '0deg'] }) }],
        }}
      >
        <Inset less={t.rem * 1.7 + 2}>
          <T size="xs" w={700} color={t.muted}>
            {open ? backLabel : frontLabel}
          </T>
          <T w={open ? 500 : 700} lh={1.35}>
            {open ? back : front}
          </T>
          {open ? null : (
            <T size="xs" w={600} color={t.accent} style={{ marginTop: 'auto' }}>
              Tap to flip
            </T>
          )}
        </Inset>
      </Animated.View>
    </Pressable>
  );
}

/** A card that opens to show more. */
export function OpenCard({ title, children, label }: { title: string; children: ReactNode; label: string }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <View style={{ borderRadius: 18, borderWidth: 1, borderColor: open ? t.accent : t.line, backgroundColor: t.surface }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        accessibilityLabel={open ? label : title}
        onPress={() => setOpen(!open)}
        style={{ minHeight: t.rem * 3.3, paddingVertical: 11, paddingHorizontal: t.rem * 0.9, flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        {/* What is left beside the arrow. */}
        <Inset less={t.rem * 1.8 + 31}>
          <T w={700} lh={1.3} style={{ flex: 1 }}>
            {title}
          </T>
        </Inset>
        <Chevron open={open} />
      </Pressable>
      {open ? (
        <View style={{ paddingHorizontal: t.rem * 0.9, paddingBottom: t.rem * 0.9, gap: 10 }}>
          <Inset less={t.rem * 1.8 + 2}>{children}</Inset>
        </View>
      ) : null}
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
      style={{ flexDirection: 'row', gap: 13, alignItems: 'flex-start', paddingVertical: 13, paddingHorizontal: t.rem * 0.9, borderRadius: 18, borderWidth: 1, borderColor: on ? t.accent : t.line, backgroundColor: on ? t.accentSoft : t.surface }}
    >
      <View style={{ width: 23, height: 23, marginTop: 2, borderRadius: 5, borderWidth: 2, borderColor: on ? t.accent : t.muted, backgroundColor: on ? t.accent : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        {on ? <Icon name="check" size={16} color={t.accentInk} width={3} /> : null}
      </View>
      <Inset less={t.rem * 1.8 + 38}>
        <T lh={1.4} style={{ flex: 1 }}>
          {text}
        </T>
      </Inset>
    </Pressable>
  );
}

/** A picture beside its name and what it means. It has its own colours, so its ground is light in both modes. */
export function PictureRow({ art, term, text }: { art: string; term: string; text: string }) {
  const t = useTheme();
  const picture = pictureOf(art);
  const size = t.rem * 5.5;
  return (
    <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: t.rem * 19 * Math.max(1, t.scale), maxWidth: '100%', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: t.rem * 0.9, rowGap: 7, padding: 10, borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface }}>
      <View accessible role="img" aria-label={`Picture: ${picture.looks}`} style={{ width: size, height: size, padding: 5, borderRadius: 14, backgroundColor: '#eef3f5' }}>
        <SvgXml xml={picture.svg} width="100%" height="100%" />
      </View>
      <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: t.rem * 9 * Math.max(1, t.scale), gap: 2 }}>
        {/* On a short line, the words are under the picture. */}
        <Inset less={22}>
          <T w={700}>{term}</T>
          <T reading>{text}</T>
        </Inset>
      </View>
    </View>
  );
}

export function StepLearn({ section }: { section: LessonSection }) {
  const t = useTheme();
  const room = useRoom();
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
            <FlipCard key={front} front={front} frontLabel={table.head[0]} back={back} backLabel={table.head[1]} />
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
      {section.pictures ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>
          {section.pictures.map(({ art, term, text }) => (
            <PictureRow key={art + term} art={art} term={term} text={text} />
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
                  <Inset less={room * 0.12 + 34}>
                    <T w={600} lh={1.4} color={even ? t.ink : t.accentInk}>
                      {item.replace(/^["“]|["”]$/g, '')}
                    </T>
                  </Inset>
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
        <Ticks items={section.items} plain={section.mark === 'dot'} never={section.mark === 'no'} />
      ) : null}
      {section.after ? (
        <View style={{ paddingVertical: 13, paddingHorizontal: t.rem * 0.9, borderRadius: 18, backgroundColor: t.surface2 }}>
          <Inset less={t.rem * 1.8}>
            <T w={500} reading>
              {section.after}
            </T>
          </Inset>
        </View>
      ) : null}
    </View>
  );
}

// ---------------------------------------------------------------- the last screen

/** The learner's plan for a module, if they have made one. */
export const planFor = <P extends { key: string }>(key: string, plans: P[]): P | undefined => [...plans].reverse().find((plan) => plan.key === key);

export function StepFinish({
  module,
  full,
  questions,
  learned,
  celebrate,
  onGoto,
  onRestart,
  onSpace,
}: {
  module: LibraryModule;
  full: ModuleFull;
  questions: Scenario[];
  /** What to remember, for this person's age. */
  learned: string[];
  /** Something was answered on this visit. */
  celebrate: boolean;
  onGoto: (question: string) => void;
  /** Clears this module's answers. Left out where they can't be. */
  onRestart?: () => void;
  /** Back to the space; left out when the big button already goes there. */
  onSpace?: () => void;
}) {
  const t = useTheme();
  const { progress, me } = useRecord();
  const answers = questions.map((q) => progress[q.id]);
  const answered = answers.filter(Boolean).length;
  const left = questions.length - answered;
  const good = answers.filter((a) => a?.call === 'best').length;
  const { fact } = full;
  return (
    <View style={{ gap: t.rem * 1.25 }}>
      <View style={{ gap: t.rem * 0.6 }}>
        {left === 0 ? (
          <Hero celebrate={celebrate} colours={bannerOf(module.space)} me={me.character.cast} kicker="Module complete" title={module.name} text={`${good} good ${good === 1 ? 'call' : 'calls'} out of ${questions.length}`} />
        ) : (
          <>
            <Kicker>Not finished yet</Kicker>
            <StepHeading display>{module.name}</StepHeading>
            <T color={t.muted}>
              {left} {left === 1 ? 'question' : 'questions'} left
            </T>
          </>
        )}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.rem * 0.45 }}>
          {questions.map((q, i) => (
            <Pressable key={q.id} accessibilityRole="button" accessibilityLabel={`${q.title}: ${answers[i] ? calls[answers[i].call].label : 'not answered'}`} onPress={() => onGoto(q.id)} hitSlop={3}>
              <CallMark call={answers[i]?.call} size={Math.max(40, t.rem * 2.3)} />
            </Pressable>
          ))}
        </View>
      </View>
      {learned.length ? (
        <View style={{ gap: t.rem * 0.6 }}>
          <T w={700} lh={1.3} header>
            Remember
          </T>
          <Ticks items={learned} />
        </View>
      ) : null}
      {fact ? (
        <View style={{ gap: 6, paddingVertical: t.rem, paddingHorizontal: t.rem * 1.1, borderRadius: 18, backgroundColor: t.surface2 }}>
          <Inset less={t.rem * 2.2}>
            <T reading>{fact.text}</T>
            <Pressable accessibilityRole="link" accessibilityLabel={`${fact.source.name}, opens in your browser`} onPress={() => openLink(fact.source.url)} hitSlop={8} style={{ minHeight: 28, justifyContent: 'center' }}>
              <T size="xs" color={t.muted} style={{ textDecorationLine: 'underline' }}>
                {fact.source.name}
              </T>
            </Pressable>
          </Inset>
        </View>
      ) : null}
      <HabitCard moduleKey={module.key} full={full} />
      <View style={{ alignItems: 'center' }}>
        {onSpace ? <TextButton label={`Back to ${spaceOf(module.space).name}`} onPress={onSpace} align="center" muted /> : null}
        {answered > 0 && onRestart ? <TextButton label="Start again" hint="Clears your answers in this module" onPress={onRestart} align="center" muted /> : null}
      </View>
    </View>
  );
}

/** One habit to try, planned as "When ..., I will ...". Home asks how it went. */
function HabitCard({ moduleKey, full }: { moduleKey: string; full: ModuleFull }) {
  const t = useTheme();
  const toast = useToast();
  const { me } = useRecord();
  const { habit, cues } = full;
  const plan = planFor(moduleKey, me.plans);
  const [replanning, setReplanning] = useState(false);
  const [cue, setCue] = useState<string>(cues[0]);

  function commit() {
    updateMe((m) => {
      // A new plan for the same module replaces an open one, and only the 30 most recent are kept.
      const plans = m.plans.filter((p) => !(p.key === moduleKey && !p.status));
      plans.push({ key: moduleKey, name: habit.name, cue, made: dayKey() });
      return { ...m, plans: plans.slice(-30) };
    });
    setReplanning(false);
  }

  async function remind() {
    if (!plan) return;
    await addToCalendar({ title: `Try: ${plan.name}`, start: tomorrowEvening(), minutes: 10, description: `${capital(plan.cue)}, I'll try this: ${habit.text}`, url: `${WEBSITE}/` }).catch(() => toast("That didn't work", 'Try again in a moment.'));
  }

  return (
    <View style={{ gap: t.rem * 0.6, padding: t.rem * 1.1, borderRadius: 24, backgroundColor: t.accentSoft }}>
      <Inset less={t.rem * 2.2}>
        <Kicker>Try this</Kicker>
        <T size="lg" w={700} lh={1.25} header>
          {habit.name}
        </T>
        <T reading>{habit.text}</T>
        {plan && !replanning ? (
          <View style={{ gap: t.rem * 0.6, marginTop: 6 }}>
            <View style={{ flexDirection: 'row', gap: 11, alignItems: 'flex-start' }}>
              <View style={{ width: 27, height: 27, borderRadius: 14, backgroundColor: t.accent, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="check" size={17} color={t.accentInk} width={3} />
              </View>
              <Inset less={38}>
                <T w={600} style={{ flex: 1 }}>
                  {capital(plan.cue)}
                </T>
              </Inset>
            </View>
            <Button kind="secondary" label="Add to calendar" onPress={remind} />
            <TextButton label="Change" onPress={() => setReplanning(true)} align="center" />
          </View>
        ) : (
          <View style={{ gap: t.rem * 0.8, marginTop: 6 }}>
            <View style={{ gap: 9 }} accessibilityRole="radiogroup" accessibilityLabel="When will you try it?">
              <T w={600}>When will you try it?</T>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {cues.map((c) => (
                  <CueChip key={c} label={c} on={cue === c} onPress={() => setCue(c)} />
                ))}
              </View>
            </View>
            <Button kind="secondary" label="I'll try it" onPress={commit} />
          </View>
        )}
      </Inset>
    </View>
  );
}

function CueChip({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked: on }}
      aria-checked={on}
      onPress={onPress}
      style={{ maxWidth: '100%', minHeight: 48, justifyContent: 'center', paddingVertical: 6, paddingHorizontal: 16, borderRadius: 24, borderWidth: 1, borderColor: on ? t.ink : t.line, backgroundColor: on ? t.ink : t.surface }}
    >
      <Inset less={34}>
        <T size="sm" w={600} lh={1.3} color={on ? t.ground : t.ink}>
          {label}
        </T>
      </Inset>
    </Pressable>
  );
}
