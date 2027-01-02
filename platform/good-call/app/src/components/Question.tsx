// One scenario as a question, as on the website (components/QuizCard.astro, Chat.astro
// and scripts/scenario.ts): where it happens (an illustrated scene with the learner's
// character, or the conversation on a phone screen), the situation, the choices, and
// the reason for each.
//
// The first answer is the one that counts. There is no timer, but a short pause to
// think: "Make the call" waits a few seconds when the question first shows. After the
// call, the reason for the answer opens, headed by the verdict and the points it earned;
// the good call's reason opens too; the rest are one tap away; and the key takeaway
// appears underneath.
//
// In a recap (screens/Recap.tsx) the question comes back: it is asked afresh, with its
// answers in a new order, its call is kept apart from the first one, and there are no points.

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable, View } from 'react-native';
import { client } from '../api';
import type { Call, ChatSpec, Scenario } from '../content-types';
import { recordAnswer, useRecord, type Answer } from '../learner';
import { useSession } from '../session';
import { calls, useTheme } from '../theme';
import { Button, Inset, T, TextButton, useRoom } from '../ui';
import { POINTS, recapWords } from '../website';
import { Scene } from './Scene';
import { Pop, Rise } from './steps';

export const THINK_MS = 3000;

export interface QuestionHandle {
  /** The reader's big button: makes the call (or says why it can't yet). */
  submit: () => void;
}

/** Whether someone in `text` has this name: "You are meeting Sam. What is the best call, Sam?" would confuse. */
const mentions = (text: string, name: string) => {
  const plain = name.toLowerCase();
  return text
    .toLowerCase()
    .split(/[^\p{L}'-]+/u)
    .some((word) => word === plain || word === `${plain}'s`);
};

/** The question, asked by name where that reads well (the website's scripts/names.ts). */
export function askedBy(scenario: Scenario, name: string): string {
  const { question } = scenario;
  if (!name || !question.endsWith('?')) return question;
  const said = [scenario.title, ...scenario.situation, ...(scenario.chat ? [scenario.chat.with, ...scenario.chat.messages.flatMap((m) => [m.from, m.text])] : []), ...scenario.options.map((o) => o.text)];
  return mentions(said.join(' '), name) ? question : `${question.slice(0, -1)}, ${name}?`;
}

export const Question = forwardRef<
  QuestionHandle,
  {
    scenario: Scenario;
    scene?: string;
    cast: string;
    /** Every reason shown ("Compare the other answers"). */
    allOpen: boolean;
    onOpenAll: () => void;
    /** True during the pause to think. */
    onThinking: (thinking: boolean) => void;
    onCall: (call: Call) => void;
    canSkip: boolean;
    onSkip: () => void;
    /** Set in a recap: the order of its answers, how it went last time, and what to do with today's call. */
    recap?: { order: number[]; last: Call; onAnswer: (answer: Answer) => void };
  }
>(function Question({ scenario, scene, cast, allOpen, onOpenAll, onThinking, onCall, canSkip, onSkip, recap }, ref) {
  const t = useTheme();
  const { profile } = useSession();
  const record = useRecord();
  const [again, setAgain] = useState<Answer>();
  const saved = recap ? again : record.progress[scenario.id];
  const order = recap?.order ?? scenario.order;
  const points = t.settings.rewards === 'show' && !recap;
  const [picked, setPicked] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const [fresh, setFresh] = useState(false);
  const readyAt = useRef(Infinity);
  const shownAt = useRef(Date.now());
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const shake = useRef(new Animated.Value(0)).current;
  const thinking = useRef(onThinking);
  thinking.current = onThinking;
  const question = askedBy(scenario, record.me.character.name.trim());

  // The pause to think starts when the question first shows.
  useEffect(() => {
    if (saved) return;
    shownAt.current = Date.now();
    readyAt.current = Date.now() + THINK_MS;
    thinking.current(true);
    timer.current = setTimeout(() => thinking.current(false), THINK_MS);
    return () => clearTimeout(timer.current);
    // Once per question.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenario.id]);

  function submit() {
    if (saved) return;
    if (picked === null) {
      setHint(true);
      if (!t.reduced) {
        shake.setValue(0);
        Animated.timing(shake, { toValue: 1, duration: 240, easing: Easing.linear, useNativeDriver: true }).start();
      }
      AccessibilityInfo.announceForAccessibility('Pick the answer closest to what you would do.');
      return;
    }
    const now = Date.now();
    if (now < readyAt.current) return;
    const option = scenario.options[picked];
    const call = option.call;
    if (recap) {
      setAgain({ call, choice: picked });
      recap.onAnswer({ call, choice: picked });
    } else if (!recordAnswer(scenario.id, { call, choice: picked })) return;
    if (profile?.mode === 'pupil') client.answer(scenario.id, picked, now - shownAt.current).catch(() => undefined);
    setFresh(true);
    setHint(false);
    thinking.current(false);
    AccessibilityInfo.announceForAccessibility(`${calls[call].label}.${points ? ` ${POINTS[call]} points.` : ''}`);
    onCall(call);
  }
  useImperativeHandle(ref, () => ({ submit }));

  const locked = Boolean(saved);
  const chosen = saved?.choice;
  const isOpen = (i: number) => locked && (allOpen || i === chosen || scenario.options[i].call === 'best' || chosen === undefined || chosen < 0);
  const everyOpen = order.every((i) => isOpen(i));

  return (
    <View style={{ gap: t.rem * 1.15 }}>
      <T size="xl" w={700} lh={1.2} header style={{ letterSpacing: -0.2 }}>
        {scenario.title}
      </T>
      {scenario.chat ? <Chat chat={scenario.chat} /> : <Scene art={scene} cast={cast} />}
      <View style={{ gap: t.rem }}>
        {scenario.situation.map((p) => (
          <T key={p} reading>
            {p}
          </T>
        ))}
      </View>
      <View style={{ gap: t.rem * 0.65 }} accessibilityRole="radiogroup" accessibilityLabel={question}>
        <T size="lg" w={700} lh={1.25}>
          {question}
        </T>
        {order.map((i) => {
          const option = scenario.options[i];
          const selected = locked ? chosen === i : picked === i;
          const open = isOpen(i);
          const dim = locked && !selected && !open;
          const c = t[option.call];
          return (
            <View
              key={i}
              style={{ borderRadius: 18, borderWidth: 2, borderColor: selected ? t.accent : t.line, backgroundColor: t.surface, overflow: 'hidden', opacity: dim ? 0.6 : 1 }}
            >
              <Pressable
                accessibilityRole="radio"
                accessibilityState={{ checked: selected, disabled: locked }}
                aria-checked={selected}
                disabled={locked}
                onPress={() => {
                  setPicked(i);
                  setHint(false);
                }}
                style={({ pressed }) => ({
                  flexDirection: 'row',
                  gap: 13,
                  alignItems: 'flex-start',
                  paddingVertical: t.rem * 0.95,
                  paddingHorizontal: t.rem,
                  minHeight: t.rem * 3.4,
                  backgroundColor: selected ? t.accentSoft : 'transparent',
                  transform: [{ scale: pressed && !locked && !t.reduced ? 0.985 : 1 }],
                })}
              >
                {locked ? null : (
                  <View style={{ width: t.rem * 1.35, height: t.rem * 1.35, marginTop: 2, borderRadius: t.rem, borderWidth: 2, borderColor: selected ? t.accent : t.muted, alignItems: 'center', justifyContent: 'center' }}>
                    {selected ? <View style={{ width: t.rem * 0.7, height: t.rem * 0.7, borderRadius: t.rem, backgroundColor: t.accent }} /> : null}
                  </View>
                )}
                <View style={{ flex: 1, gap: 4 }}>
                  <Inset less={t.rem * (locked ? 2 : 3.35) + (locked ? 4 : 17)}>
                    <T w={selected ? 600 : 400} reading>
                      {option.text}
                    </T>
                  </Inset>
                  {locked && selected ? (
                    <T size="sm" w={800} color={t.accent}>
                      Your call
                    </T>
                  ) : null}
                </View>
              </Pressable>
              {open ? (
                <Rise distance={-6}>
                  <View style={{ gap: 6, paddingTop: t.rem * 0.9, paddingHorizontal: t.rem, paddingBottom: t.rem, borderTopWidth: 2, borderTopColor: c.line, backgroundColor: c.bg }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 9 }}>
                      <Pop from={fresh && selected ? 0.4 : 1}>
                        <View style={{ width: t.rem * 1.75, height: t.rem * 1.75, borderRadius: t.rem, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center' }}>
                          <T size="sm" w={800} lh={1} color={c.bg}>
                            {calls[option.call].mark}
                          </T>
                        </View>
                      </Pop>
                      <T size={selected ? 'md' : 'base'} w={800} color={c.ink} lh={1.25}>
                        {calls[option.call].label}
                      </T>
                      {selected && points ? (
                        <View style={{ marginLeft: 'auto' }}>
                          <Pop from={fresh ? 0.4 : 1} delay={350}>
                            <View style={{ paddingVertical: 2, paddingHorizontal: 11, borderRadius: 999, backgroundColor: t.goldSoft }}>
                              <T size="sm" w={800} color={t.gold}>
                                +{POINTS[option.call]}
                              </T>
                            </View>
                          </Pop>
                        </View>
                      ) : null}
                    </View>
                    <Inset less={t.rem * 2 + 4}>
                      <T color={c.ink} reading>
                        {option.why}
                      </T>
                    </Inset>
                  </View>
                </Rise>
              ) : null}
            </View>
          );
        })}
      </View>
      {hint && !locked ? (
        <Animated.View style={{ transform: [{ translateX: shake.interpolate({ inputRange: [0, 0.33, 0.66, 1], outputRange: [0, -4, 4, 0] }) }] }}>
          <T w={700} color={t.accent}>
            Pick the answer closest to what you would do.
          </T>
        </Animated.View>
      ) : null}
      {locked && !everyOpen ? <Button kind="secondary" label="Compare the other answers" onPress={onOpenAll} /> : null}
      {locked && recap ? (
        <T size="sm" color={t.muted}>
          {recapWords.last}: {calls[recap.last].label.toLowerCase()}
        </T>
      ) : null}
      {locked ? (
        <Rise delay={100}>
          <View style={{ gap: 7, paddingVertical: t.rem, paddingHorizontal: t.rem * 1.1, borderRadius: 18, backgroundColor: t.surface2 }}>
            <Inset less={t.rem * 2.2}>
              <T size="sm" w={700} color={t.muted} header>
                Key takeaway
              </T>
              <T size="md" w={500} lh={1.55} reading>
                {scenario.principle}
              </T>
            </Inset>
          </View>
        </Rise>
      ) : null}
      {!locked && canSkip ? <TextButton label="Skip for now" onPress={onSkip} align="center" muted /> : null}
    </View>
  );
});

// ---------------------------------------------------------------- a conversation on a phone screen

const apps = {
  text: { name: 'Messages', mine: '#2f6690', mineInk: '#fff', theirs: '#e7ebee', head: null as string | null },
  group: { name: 'Group chat', mine: '#2f7d5a', mineInk: '#fff', theirs: '#e7ebee', head: null as string | null },
  snap: { name: 'Disappearing messages', mine: '#d9b40f', mineInk: '#1c1503', theirs: '#e7ebee', head: '#fff5b8' as string | null },
  dating: { name: 'Dating app match', mine: '#ad3a5e', mineInk: '#fff', theirs: '#f6e6eb', head: '#fde3ea' as string | null },
  dm: { name: 'Direct messages', mine: '#6b5ba8', mineInk: '#fff', theirs: '#ece9f6', head: '#ece9f6' as string | null },
};

export function Chat({ chat }: { chat: ChatSpec }) {
  const t = useTheme();
  const room = useRoom();
  const app = apps[chat.app];
  const dark = t.scheme === 'dark';
  const theirs = dark ? '#2a3331' : app.theirs;
  const theirsInk = dark ? '#f2f5f3' : '#16202a';
  const head = dark || !app.head ? t.surface2 : app.head;
  const headInk = dark || !app.head ? t.ink : '#16202a';
  const initials = chat.with
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <View
      accessibilityLabel={`${app.name} with ${chat.with}`}
      style={{ alignSelf: 'center', width: '100%', maxWidth: t.rem * 24, gap: 11, paddingTop: 10, paddingHorizontal: 12, paddingBottom: 16, borderRadius: 28, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 9, paddingHorizontal: 11, borderRadius: 20, backgroundColor: head }}>
        <View style={{ width: t.rem * 2.3, height: t.rem * 2.3, borderRadius: t.rem * 2, backgroundColor: app.mine, alignItems: 'center', justifyContent: 'center' }}>
          <T max={1.2} size="sm" w={800} lh={1} color={app.mineInk}>
            {initials}
          </T>
        </View>
        <View style={{ flex: 1 }}>
          <Inset less={t.rem * 2.3 + 59}>
            <T w={700} lh={1.2} color={headInk}>
              {chat.with}
            </T>
            <T size="xs" w={600} color={headInk} style={{ opacity: 0.75 }}>
              {chat.status ?? app.name}
            </T>
          </Inset>
        </View>
      </View>
      <View style={{ gap: 7, paddingHorizontal: 3 }}>
        {chat.messages.map((m, i) => {
          const mine = m.from === 'me';
          const system = m.from === 'system';
          const who = mine ? 'You' : system ? '' : m.from === 'them' ? chat.with : m.from;
          return (
            <Pop key={i} delay={i * 180} from={0.92}>
              {system ? (
                <Inset less={(room - 32) * 0.08 + 32}>
                  <T size="xs" w={700} color={t.muted} align="center" style={{ alignSelf: 'center', maxWidth: '92%', paddingVertical: 3 }}>
                    {m.text}
                  </T>
                </Inset>
              ) : (
                <View
                  accessible
                  accessibilityLabel={`${who}: ${m.text}${m.time ? `, ${m.time}` : ''}`}
                  style={{
                    alignSelf: mine ? 'flex-end' : 'flex-start',
                    maxWidth: '82%',
                    paddingVertical: 9,
                    paddingHorizontal: 14,
                    borderRadius: 18,
                    borderBottomLeftRadius: mine ? 18 : 6,
                    borderBottomRightRadius: mine ? 6 : 18,
                    backgroundColor: mine ? app.mine : theirs,
                  }}
                >
                  <Inset less={(room - 32) * 0.18 + 60}>
                    {!mine && m.from !== 'them' ? (
                      <T size="xs" w={800} color={theirsInk} style={{ opacity: 0.8 }}>
                        {m.from}
                      </T>
                    ) : null}
                    <T lh={1.4} color={mine ? app.mineInk : theirsInk}>
                      {m.text}
                    </T>
                    {m.time ? (
                      <T size="xs" color={mine ? app.mineInk : theirsInk} align="right" style={{ opacity: 0.7 }}>
                        {m.time}
                      </T>
                    ) : null}
                  </Inset>
                </View>
              )}
            </Pop>
          );
        })}
      </View>
    </View>
  );
}
