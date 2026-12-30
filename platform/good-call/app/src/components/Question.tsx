// One scenario as a question, as on the website (components/QuizCard.astro, Chat.astro
// and scripts/scenario.ts): where it happens (an illustrated scene with the learner's
// character, or the conversation on a phone screen), the situation, the choices, and
// the reason for each.
//
// The first answer is the one that counts. There is no timer, but a short pause to
// think: "Make the call" waits a few seconds when the question first shows, and a call
// made very quickly after that gets a gentle "Take a moment" first. A second tap makes
// the call. After it, the reason for the answer opens, headed by the verdict and the
// points it earned; the good call's reason opens too; the rest are one tap away; and
// the key takeaway appears underneath.

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable, View } from 'react-native';
import { client } from '../api';
import type { Call, ChatSpec, Scenario, SceneArt } from '../content-types';
import { recordAnswer, useRecord } from '../learner';
import { useSession } from '../session';
import { calls, useTheme } from '../theme';
import { Button, Reveal, T, TextButton } from '../ui';
import { POINTS } from '../website';
import type { CharacterHandle } from './Character';
import { Scene } from './Scene';
import { Pop, Rise } from './steps';

export const THINK_MS = 3000;
const TOO_FAST_MS = 2000;

export interface QuestionHandle {
  /** The reader's big button: makes the call (or says why it can't yet). */
  submit: () => void;
}

export interface QuestionStatus {
  thinking: boolean;
  nudged: boolean;
}

export const Question = forwardRef<
  QuestionHandle,
  {
    scenario: Scenario;
    label: string;
    scene?: SceneArt;
    cast: string;
    /** Every reason shown ("Compare the other answers"). */
    allOpen: boolean;
    onOpenAll: () => void;
    onStatus: (status: QuestionStatus) => void;
    onCall: (call: Call) => void;
    canSkip: boolean;
    onSkip: () => void;
  }
>(function Question({ scenario, label, scene, cast, allOpen, onOpenAll, onStatus, onCall, canSkip, onSkip }, ref) {
  const t = useTheme();
  const { profile } = useSession();
  const record = useRecord();
  const saved = record.progress[scenario.id];
  const [picked, setPicked] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const [slow, setSlow] = useState(false);
  const [fresh, setFresh] = useState(false);
  const readyAt = useRef(Infinity);
  const shownAt = useRef(Date.now());
  const nudged = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const sceneRef = useRef<CharacterHandle>(null);
  const shake = useRef(new Animated.Value(0)).current;
  const status = useRef(onStatus);
  status.current = onStatus;
  const name = record.me.character.name.trim();
  const question = name && scenario.question.endsWith('?') ? `${scenario.question.slice(0, -1)}, ${name}?` : scenario.question;

  // The pause to think starts when the question first shows.
  useEffect(() => {
    if (saved) return;
    shownAt.current = Date.now();
    readyAt.current = Date.now() + THINK_MS;
    status.current({ thinking: true, nudged: false });
    timer.current = setTimeout(() => status.current({ thinking: false, nudged: nudged.current }), THINK_MS);
    return () => clearTimeout(timer.current);
    // Once per question.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenario.id]);

  function submit() {
    if (saved) return;
    if (picked === null) {
      setHint(true);
      setSlow(false);
      if (!t.reduced) {
        shake.setValue(0);
        Animated.timing(shake, { toValue: 1, duration: 240, easing: Easing.linear, useNativeDriver: true }).start();
      }
      AccessibilityInfo.announceForAccessibility('Pick the answer closest to what you would do.');
      return;
    }
    const now = Date.now();
    if (now < readyAt.current) return;
    if (!nudged.current && now - readyAt.current < TOO_FAST_MS) {
      nudged.current = true;
      setSlow(true);
      status.current({ thinking: false, nudged: true });
      return;
    }
    const option = scenario.options[picked];
    const call = option.call;
    if (!recordAnswer(scenario.id, { call, choice: picked })) return;
    if (profile?.mode === 'pupil') client.answer(scenario.id, picked, now - shownAt.current).catch(() => undefined);
    setFresh(true);
    setSlow(false);
    setHint(false);
    status.current({ thinking: false, nudged: false });
    AccessibilityInfo.announceForAccessibility(`${calls[call].label}.${t.settings.rewards === 'show' ? ` ${POINTS[call]} points.` : ''}`);
    // The learner's character reacts: a cheer for a good call, a nod for the others.
    if (!t.reduced) sceneRef.current?.play(call === 'best' ? 'cheer' : 'nod', 1600);
    onCall(call);
  }
  useImperativeHandle(ref, () => ({ submit }));

  const locked = Boolean(saved);
  const chosen = saved?.choice;
  const isOpen = (i: number) => locked && (allOpen || i === chosen || scenario.options[i].call === 'best' || chosen === undefined || chosen < 0);
  const everyOpen = scenario.order.every((i) => isOpen(i));

  return (
    <View style={{ gap: t.rem * 1.15 }}>
      <View style={{ gap: 6 }}>
        <T size="sm" w={700} color={t.accent} style={{ letterSpacing: 0.6 }}>
          {label}
        </T>
        <Rise>
          <T size="xl" w={700} lh={1.2} header style={{ letterSpacing: -0.3 }}>
            {scenario.title}
          </T>
        </Rise>
      </View>
      {scenario.chat ? <Chat chat={scenario.chat} /> : <Scene ref={sceneRef} art={scene} cast={cast} />}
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
        {scenario.order.map((i) => {
          const option = scenario.options[i];
          const selected = locked ? chosen === i : picked === i;
          const open = isOpen(i);
          const dim = locked && !selected && !open;
          const c = t[option.call];
          return (
            <View
              key={i}
              style={{ borderRadius: 18, borderWidth: 2, borderColor: selected ? t.accent : t.line, backgroundColor: t.ground, overflow: 'hidden', opacity: dim ? 0.6 : 1 }}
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
                <View
                  style={{
                    width: t.rem * 1.35,
                    height: t.rem * 1.35,
                    marginTop: 2,
                    borderRadius: t.rem,
                    borderWidth: 2,
                    borderColor: selected ? t.accent : t.muted,
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: locked && !selected ? 0.5 : 1,
                  }}
                >
                  {selected ? <View style={{ width: t.rem * 0.7, height: t.rem * 0.7, borderRadius: t.rem, backgroundColor: t.accent }} /> : null}
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <T w={selected ? 600 : 400} reading>
                    {option.text}
                  </T>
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
                      {selected && t.settings.rewards === 'show' ? (
                        <View style={{ marginLeft: 'auto' }}>
                          <Pop from={fresh ? 0.4 : 1} delay={350}>
                            <View style={{ paddingVertical: 2, paddingHorizontal: 11, borderRadius: 999, backgroundColor: t.goldSoft }}>
                              <T size="sm" w={800} color={t.gold}>
                                +{POINTS[option.call]} points
                              </T>
                            </View>
                          </Pop>
                        </View>
                      ) : null}
                    </View>
                    <T color={c.ink} reading>
                      {option.why}
                    </T>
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
      {slow && !locked ? (
        <Reveal>
          <T w={700} color={t.accent}>
            Take a moment: have you read them all? Tap again when you're sure.
          </T>
        </Reveal>
      ) : null}
      {locked && !everyOpen ? <Button kind="secondary" label="Compare the other answers" onPress={onOpenAll} /> : null}
      {locked ? (
        <Rise delay={100}>
          <View style={{ gap: 7, paddingVertical: t.rem, paddingHorizontal: t.rem * 1.1, borderRadius: 18, backgroundColor: t.surface2 }}>
            <T size="sm" w={800} color={t.accent} header style={{ letterSpacing: 0.6 }}>
              Key takeaway
            </T>
            <Highlight fresh={fresh}>{scenario.principle}</Highlight>
          </View>
        </Rise>
      ) : null}
      {!locked && canSkip ? <TextButton label="Skip for now" onPress={onSkip} align="center" muted /> : null}
    </View>
  );
});

/** The takeaway, highlighted as if with a pen. */
function Highlight({ children, fresh }: { children: string; fresh: boolean }) {
  const t = useTheme();
  const sweep = useRef(new Animated.Value(fresh && !t.reduced ? 0 : 1)).current;
  useEffect(() => {
    if (fresh && !t.reduced) Animated.timing(sweep, { toValue: 1, duration: 1100, delay: 400, easing: Easing.bezier(0.22, 1, 0.36, 1), useNativeDriver: false }).start();
  }, [fresh, t.reduced, sweep]);
  const pen = t.scheme === 'dark' ? 'rgba(226, 192, 104, 0.3)' : 'rgba(125, 93, 14, 0.22)';
  return (
    <Animated.View style={{ alignSelf: 'flex-start' }}>
      <Animated.View
        style={{
          position: 'absolute',
          left: -2,
          right: -2,
          bottom: 3,
          height: '40%',
          backgroundColor: pen,
          borderRadius: 2,
          transform: [{ scaleX: sweep }],
          transformOrigin: 'left',
        }}
      />
      <T size="md" w={600} lh={1.5} reading>
        {children}
      </T>
    </Animated.View>
  );
}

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
  const app = apps[chat.app];
  const dark = t.scheme === 'dark';
  const theirs = dark ? '#233029' : app.theirs;
  const theirsInk = dark ? '#eef3ec' : '#16202a';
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
      style={{ alignSelf: 'center', width: '100%', maxWidth: t.rem * 24, gap: 11, paddingTop: 10, paddingHorizontal: 12, paddingBottom: 16, borderRadius: 28, backgroundColor: t.ground, borderWidth: 1, borderColor: t.line }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 9, paddingHorizontal: 11, borderRadius: 20, backgroundColor: head }}>
        <View style={{ width: t.rem * 2.3, height: t.rem * 2.3, borderRadius: t.rem * 2, backgroundColor: app.mine, alignItems: 'center', justifyContent: 'center' }}>
          <T max={1.2} size="sm" w={800} lh={1} color={app.mineInk}>
            {initials}
          </T>
        </View>
        <View style={{ flex: 1 }}>
          <T w={700} lh={1.2} color={headInk}>
            {chat.with}
          </T>
          <T size="xs" w={600} color={headInk} style={{ opacity: 0.75 }}>
            {chat.status ?? app.name}
          </T>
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
                <T size="xs" w={700} color={t.muted} align="center" style={{ alignSelf: 'center', maxWidth: '92%', paddingVertical: 3 }}>
                  {m.text}
                </T>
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
                </View>
              )}
            </Pop>
          );
        })}
      </View>
    </View>
  );
}
