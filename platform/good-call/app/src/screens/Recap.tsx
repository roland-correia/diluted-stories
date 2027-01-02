// A recap, as on the website (pages/recap/ and scripts/recap.ts): three questions from
// modules that are ready to come back, one screen at a time, then how they went beside last
// time. What comes back and when is the website's own code (apps/good-call/src/lib/recap.ts).
//
// The first answer to each stays as it is. In a class, today's answer is sent as a later one,
// which a school's results never count as the first.

import { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, View, type ScrollViewInstance } from 'react-native';
import { Hero, ownBanner } from '../components/banners';
import { Group } from '../components/cards';
import { backgroundColour } from '../components/Character';
import { Question, type QuestionHandle } from '../components/Question';
import { ReadingFoot, ReadingTop } from '../components/reading';
import { HelpList } from '../components/shell';
import { ease } from '../components/steps';
import type { Call, Scenario, Speech } from '../content-types';
import { getRecord, recordAgain, useRecord } from '../learner';
import { groupFile, groupOf, useLibrary } from '../library';
import { useNav } from '../nav';
import { useSession } from '../session';
import { calls, useTheme } from '../theme';
import { Button, Notice, Screen, T } from '../ui';
import { speak, stopSpeaking, useVoiceStatus } from '../voice';
import { dayKey, recapEnd, recapOf, recapOrder, recapWords, type Due } from '../website';

interface Item {
  due: Due;
  scenario: Scenario;
  scene?: string;
  order: number[];
}

/** What is ready to come back today, from the modules this person can open. */
export function useDue(): Due[] {
  const { modules } = useLibrary();
  const { progress, recaps } = useRecord();
  return useMemo(() => recapOf(modules.filter((m) => m.open).map(({ key, ids }) => ({ key, ids })), progress, recaps, dayKey()), [modules, progress, recaps]);
}

export function Recap() {
  const library = useLibrary();
  const nav = useNav();
  const due = useDue();
  // The three are chosen once: answering one changes what is due.
  const [items, setItems] = useState<Item[]>();
  useEffect(() => {
    if (items || library.status === 'loading') return;
    setItems(
      due.flatMap((one): Item[] => {
        const file = groupFile(one.module.split('/')[0]);
        const scenario = file?.scenarios[one.id];
        return scenario ? [{ due: one, scenario, scene: scenario.scene ? file!.scenes[scenario.scene] : undefined, order: recapOrder(one.id, scenario.order, dayKey()) }] : [];
      }),
    );
  }, [items, library.status, due]);
  const home = () => nav.reset({ name: 'tabs', tab: 'home' });

  if (items?.length) return <Run items={items} onHome={home} />;
  return (
    <Screen header={<ReadingTop reached={0} onClose={home} />}>
      {items ? (
        <View style={{ gap: 18, paddingTop: 20 }}>
          <T size="2xl" w={800} lh={1.15} header>
            {recapWords.empty.title}
          </T>
          <T reading>{recapWords.empty.text}</T>
          <Button label="Home" onPress={home} />
        </View>
      ) : (
        <Notice>Loading…</Notice>
      )}
    </Screen>
  );
}

function Run({ items, onHome }: { items: Item[]; onHome: () => void }) {
  const t = useTheme();
  const nav = useNav();
  const { profile } = useSession();
  const { byKey } = useLibrary();
  const { character } = useRecord().me;
  const voice = useVoiceStatus();
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<{ last: Call; now: Call; choice: number }[]>([]);
  const [thinking, setThinking] = useState(false);
  const [allOpen, setAllOpen] = useState(false);
  const question = useRef<QuestionHandle>(null);
  const scroll = useRef<ScrollViewInstance>(null);
  const enter = useRef(new Animated.Value(1)).current;
  useEffect(() => stopSpeaking, []);

  const atEnd = index === items.length;
  const item = items[index] as Item | undefined;
  const answered = results.length > index;
  const waiting = !atEnd && !answered && thinking;
  const end = useMemo(() => recapEnd(results), [results]);
  const reached = Math.round((Math.min(results.length, items.length) / items.length) * 100);

  // Screen readers hear what has come on.
  useEffect(() => {
    AccessibilityInfo.isScreenReaderEnabled()
      .then((on) => on && AccessibilityInfo.announceForAccessibility(atEnd ? `${end.title}. ${end.text}` : items[index].scenario.title))
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  function next() {
    if (atEnd) return onHome();
    if (!answered) return question.current?.submit();
    stopSpeaking();
    setThinking(false);
    setAllOpen(false);
    setIndex(index + 1);
    scroll.current?.scrollTo({ y: 0, animated: false });
    if (t.reduced) return;
    enter.setValue(0);
    Animated.timing(enter, { toValue: 1, duration: 280, easing: ease, useNativeDriver: true }).start();
  }

  function listen() {
    if (voice !== 'idle') return stopSpeaking();
    void speak(item ? scriptOf(item, results[index]?.choice, allOpen) : [plain(`${end.title}. ${end.text}`)], t.settings.voice);
  }

  const group = item && groupOf(item.due.module.split('/')[0]);
  const over = [...new Set(items.filter((_, i) => results[i] && results[i].now !== 'best').map(({ due }) => due.module))].flatMap((key) => byKey(key) ?? []);
  return (
    <Screen
      header={<ReadingTop reached={reached} onClose={() => (nav.canGoBack ? nav.back() : onHome())} />}
      bottom={<ReadingFoot label={atEnd ? 'Home' : answered ? 'Continue' : waiting ? 'Take a moment' : 'Make the call'} waiting={waiting} onNext={next} onListen={listen} />}
      scrollRef={scroll}
    >
      {profile?.mode === 'staff' ? <Notice>Preview. Your answers here aren't saved.</Notice> : null}
      <Animated.View style={{ opacity: enter, transform: [{ translateX: enter.interpolate({ inputRange: [0, 1], outputRange: [28, 0] }) }] }}>
        {item ? (
          <Question
            key={item.due.id}
            ref={question}
            scenario={item.scenario}
            scene={item.scene}
            cast={character.cast}
            allOpen={allOpen}
            onOpenAll={() => setAllOpen(true)}
            onThinking={setThinking}
            onCall={stopSpeaking}
            canSkip={false}
            onSkip={() => undefined}
            recap={{
              order: item.order,
              last: item.due.last,
              onAnswer: ({ call, choice }) => {
                recordAgain(item.due.id, item.due.last, call, index === items.length - 1);
                setResults([...results, { last: item.due.last, now: call, choice }]);
              },
            }}
          />
        ) : (
          <View style={{ gap: t.rem * 1.1 }}>
            <Hero celebrate={over.length === 0} colours={ownBanner(backgroundColour(character.background))} me={character.cast} title={end.title} text={end.text} />
            <Notice>{t.settings.rewards === 'hide' ? recapWords.done : `${recapWords.done} ${recapWords.earned}`}</Notice>
            {over.length ? (
              <Group title="To go over">
                {over.map((module) => {
                  const { name } = groupOf(module.group);
                  return <Button key={module.key} kind="secondary" label={module.name === name ? name : `${name}: ${module.name}`} onPress={() => nav.replace({ name: 'reader', id: module.key })} />;
                })}
              </Group>
            ) : null}
          </View>
        )}
      </Animated.View>
      {group?.help ? (
        <View style={{ marginTop: t.rem }}>
          <HelpList help={group.help} />
        </View>
      ) : null}
    </Screen>
  );
}

const plain = (...text: string[]): Speech => ({ clips: null, text });

/** What Listen reads. The recorded voice has the answers in their usual order and the points, so the device's own reads these. */
function scriptOf({ scenario, order, due }: Item, choice: number | undefined, allOpen: boolean): Speech[] {
  if (choice === undefined) return [scenario.say.base, plain(...order.map((i) => scenario.options[i].text))];
  const best = scenario.options.findIndex((o) => o.call === 'best');
  const said = (i: number) => `${calls[scenario.options[i].call].label}. ${scenario.options[i].why}`;
  return [
    plain(`You chose: ${scenario.options[choice].text}`, said(choice)),
    ...(best === choice ? [] : [plain(`${scenario.options[best].text}`, said(best))]),
    ...(allOpen ? order.filter((i) => i !== choice && i !== best).map((i) => plain(scenario.options[i].text, said(i))) : []),
    plain(`${recapWords.last}: ${calls[due.last].label.toLowerCase()}.`),
    scenario.say.takeaway,
  ];
}
