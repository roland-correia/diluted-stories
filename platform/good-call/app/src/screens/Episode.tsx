import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, Text, View } from 'react-native';
import { Body, Button, Card, Heading, Notice, Screen, Title } from '../ui';
import { ApiError, client, get, type CatalogueCourse, type CatalogueModule, type Episode as EpisodeData, type Profile } from '../api';
import { calls, useTheme } from '../theme';

/** As on the website: a short pause to read every answer before the call can be made. */
const THINK_MS = 3000;
/**
 * "Next" takes the place of "Make the call", so the second tap of a quick double tap
 * would skip the reasons unread. It waits this long after they appear.
 */
const NEXT_AFTER_MS = 800;

export function Episode({
  profile,
  course,
  module,
  coach,
  onDone,
  onCoach,
}: {
  profile: Profile;
  course: CatalogueCourse;
  module: CatalogueModule;
  /** The school has the coach switched on. */
  coach?: boolean;
  onDone: () => void;
  onCoach: () => void;
}) {
  const t = useTheme();
  const [episode, setEpisode] = useState<EpisodeData | null>(null);
  const [error, setError] = useState('');
  const [at, setAt] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [thinking, setThinking] = useState(true);
  const [shownAt, setShownAt] = useState(Date.now());
  const revealedAt = useRef(0);

  useEffect(() => {
    const path =
      profile.mode === 'trial'
        ? `/v1/public/episodes/${encodeURIComponent(course.id)}/${encodeURIComponent(module.id)}?ageBand=${profile.ageBand}`
        : `/v1/episodes/${encodeURIComponent(course.id)}/${encodeURIComponent(module.id)}`;
    get<EpisodeData>(path)
      .then(setEpisode)
      .catch((e) => setError(e instanceof ApiError && e.code === 'offline' ? "You're offline. Connect to open this episode." : "Couldn't open this episode."));
  }, [course.id, module.id, profile]);

  // Each new question starts with the pause.
  useEffect(() => {
    if (!episode) return;
    setThinking(true);
    setShownAt(Date.now());
    const timer = setTimeout(() => setThinking(false), THINK_MS);
    return () => clearTimeout(timer);
  }, [episode, at]);

  if (error) {
    return (
      <Screen>
        <Notice role="alert">{error}</Notice>
        <Button label="Back to courses" onPress={onDone} />
      </Screen>
    );
  }
  if (!episode) {
    return (
      <Screen>
        <Body muted>Opening…</Body>
      </Screen>
    );
  }

  // The recap, after the last question.
  if (at >= episode.scenarios.length) {
    return (
      <Screen footer={<Button label="Back to courses" onPress={onDone} />}>
        <Title>{module.name}: done</Title>
        {coach ? <Button label="Ask the coach about this episode" kind="secondary" onPress={onCoach} /> : null}
        {episode.module.words.length ? <Heading>Key words</Heading> : null}
        {episode.module.words.map((w) => (
          <Card key={w.term}>
            <Text style={{ color: t.ink, fontSize: 17, fontWeight: '700' }}>{w.term}</Text>
            <Text style={{ color: t.ink, fontSize: 16, lineHeight: 23 }}>{w.meaning}</Text>
          </Card>
        ))}
        {episode.module.learned.length ? <Heading>What you learned</Heading> : null}
        {episode.module.learned.map((l) => (
          <Body key={l.text}>{l.text}</Body>
        ))}
      </Screen>
    );
  }

  const scenario = episode.scenarios[at];
  const options = scenario.order.map((i) => scenario.options.find((o) => o.index === i)!).filter(Boolean);
  const picked = options.find((o) => o.index === chosen);

  function makeCall() {
    // Once only: a second tap mustn't save the answer twice.
    if (!picked || thinking || revealed) return;
    setRevealed(true);
    revealedAt.current = Date.now();
    AccessibilityInfo.announceForAccessibility(calls[picked.call].label);
    // Pupils' answers are kept, and sent when there is a connection. A trial's stay on this screen.
    if (profile.mode === 'pupil') client.answer(scenario.id, picked.index, Date.now() - shownAt).catch(() => undefined);
  }

  function next() {
    if (Date.now() - revealedAt.current < NEXT_AFTER_MS) return;
    setChosen(null);
    setRevealed(false);
    setAt(at + 1);
  }

  const last = at === episode.scenarios.length - 1;
  const footer = revealed ? (
    <Button label={last ? 'See the recap' : 'Next'} onPress={next} />
  ) : (
    <Button
      label={thinking ? 'Take a moment' : chosen === null ? 'Choose an answer' : 'Make the call'}
      onPress={makeCall}
      disabled={thinking || chosen === null}
      hint={thinking ? 'Read every answer first' : undefined}
    />
  );

  return (
    <Screen key={scenario.id} footer={footer}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <Pressable accessibilityRole="button" accessibilityHint="Your answers so far are kept" onPress={onDone} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Text style={{ color: t.accent, fontSize: 16, fontWeight: '700' }}>‹ Courses</Text>
        </Pressable>
        <Text style={{ color: t.muted, fontSize: 15, fontWeight: '600', flexShrink: 1, textAlign: 'right' }}>{module.name}</Text>
      </View>
      <Title>{scenario.title}</Title>
      <Body>{scenario.situation}</Body>
      <Heading>{scenario.question}</Heading>
      <View accessibilityRole="radiogroup" accessibilityLabel={scenario.question} style={{ gap: 10 }}>
        {options.map((o) => {
          const mine = o.index === chosen;
          const tone = revealed ? t[o.call] : undefined;
          return (
            <Pressable
              key={o.index}
              accessibilityRole="radio"
              accessibilityLabel={revealed ? `${o.text} ${calls[o.call].label}${mine ? ', your answer' : ''}. ${o.why}` : o.text}
              accessibilityState={{ checked: mine, disabled: revealed }}
              aria-checked={mine}
              aria-disabled={revealed}
              disabled={revealed}
              onPress={revealed ? undefined : () => setChosen(o.index)}
              style={{
                borderRadius: 14,
                padding: 14,
                gap: 6,
                borderWidth: mine ? 2 : 1,
                borderColor: mine ? t.accent : tone?.line ?? t.line,
                backgroundColor: tone?.bg ?? t.surface,
              }}
            >
              <Text style={{ color: t.ink, fontSize: 17, lineHeight: 24 }}>{o.text}</Text>
              {revealed ? (
                <>
                  <Text style={{ color: tone!.ink, fontSize: 15, fontWeight: '700' }}>
                    {calls[o.call].mark} {calls[o.call].label}
                    {mine ? ' · Your answer' : ''}
                  </Text>
                  <Text style={{ color: t.ink, fontSize: 16, lineHeight: 23 }}>{o.why}</Text>
                </>
              ) : null}
            </Pressable>
          );
        })}
      </View>
      {revealed ? (
        <Card>
          <Text style={{ color: t.muted, fontSize: 15, fontWeight: '700' }}>Takeaway</Text>
          <Body>{scenario.principle}</Body>
        </Card>
      ) : null}
    </Screen>
  );
}
