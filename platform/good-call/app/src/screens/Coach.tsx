import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Text, View } from 'react-native';
import { Body, Button, Card, Field, Notice, Reveal, Screen, Small, TextButton, Title } from '../ui';
import { messageFor, send, type Profile } from '../api';
import { useTheme } from '../theme';

interface Reply {
  messageId?: string;
  status: 'answered' | 'help' | 'refused' | 'out-of-scope' | 'paused' | 'unavailable';
  reply: string;
  label: 'AI';
}

interface Turn {
  question: string;
  answer?: Reply;
  reported?: boolean;
}

const HELP_LINE = 'Need to talk to someone? Childline is free and confidential: 0800 1111. In danger, call 999.';

export function Coach({ profile, course, onBack }: { profile: Profile; course?: { courseId: string; moduleId: string; name: string }; onBack: () => void }) {
  const t = useTheme();
  const [token, setToken] = useState<string | null>(null);
  const [prompts, setPrompts] = useState<Record<string, string>>({});
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [stopped, setStopped] = useState(false);
  const started = useRef(false);
  // Under-13s choose from fixed questions, so none of their own words are sent.
  const tapOnly = profile.ageBand === 'under13';

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    send<{ sessionToken: string; prompts: Record<string, string> }>('POST', '/v1/coach/sessions', course ? { courseId: course.courseId, moduleId: course.moduleId } : {})
      .then((s) => {
        setToken(s.sessionToken);
        setPrompts(s.prompts);
      })
      .catch((e) => setError(messageFor(e, "The coach isn't available right now.")));
  }, [course]);

  async function ask(question: string, body: object) {
    if (!token || busy || stopped) return;
    setBusy(true);
    setError('');
    setTurns((list) => [...list, { question }]);
    try {
      const answer = await send<Reply>('POST', `/v1/coach/sessions/${token}/messages`, body);
      setTurns((list) => list.map((turn, i) => (i === list.length - 1 ? { ...turn, answer } : turn)));
      AccessibilityInfo.announceForAccessibility(`AI: ${answer.reply}`);
      if (answer.status === 'help' || answer.status === 'paused') setStopped(true);
      setText('');
    } catch (e) {
      setTurns((list) => list.slice(0, -1));
      setError(messageFor(e, "Couldn't reach the coach. Try again."));
    } finally {
      setBusy(false);
    }
  }

  async function report(index: number) {
    const id = turns[index].answer?.messageId;
    if (!id) return;
    try {
      await send('POST', `/v1/coach/messages/${id}/report`, { reason: 'reported in the app' });
      setTurns((list) => list.map((turn, i) => (i === index ? { ...turn, reported: true } : turn)));
    } catch (e) {
      setError(messageFor(e, "Couldn't send the report. Try again."));
    }
  }

  return (
    <Screen
      footer={
        !tapOnly && token && !stopped ? (
          <View style={{ gap: 8 }}>
            <Field label="Your question" value={text} onChangeText={setText} maxLength={500} placeholder="Ask about the course" returnKeyType="send" onSubmit={() => !busy && text.trim() && ask(text.trim(), { text: text.trim() })} />
            <Button label={busy ? 'Asking…' : 'Ask'} onPress={() => ask(text.trim(), { text: text.trim() })} disabled={busy || !text.trim()} />
          </View>
        ) : undefined
      }
    >
      <TextButton label="‹ Back" onPress={onBack} />
      <Title>Ask the coach</Title>
      {course ? <Body muted>About {course.name}</Body> : null}
      <Notice>The coach is an AI, not a person. It can get things wrong. Don't tell it your full name, where you live, or anything private.</Notice>
      {error ? <Notice role="alert">{error}</Notice> : null}

      {turns.map((turn, i) => (
        <Reveal key={i}>
          <View style={{ gap: 8 }}>
            <Card>
              <Small strong>You asked</Small>
              <Body>{turn.question}</Body>
            </Card>
            {turn.answer ? (
              <Reveal>
                <Card tone={turn.answer.status === 'help' ? t.okay : undefined}>
                  <Small strong>AI</Small>
                  <Body>{turn.answer.reply}</Body>
                  {turn.answer.messageId ? (
                    turn.reported ? (
                      <Small>Thanks. This reply has been reported.</Small>
                    ) : (
                      <TextButton label="Report this reply" onPress={() => report(i)} hint="If it was wrong, unkind or made you uncomfortable" />
                    )
                  ) : null}
                </Card>
              </Reveal>
            ) : (
              <Small>Thinking…</Small>
            )}
          </View>
        </Reveal>
      ))}

      {token && !stopped ? (
        <>
          <Small strong>{tapOnly ? 'Choose a question' : 'Choose a question, or type your own below'}</Small>
          {Object.entries(prompts).map(([id, question]) => (
            <Button key={id} label={question} kind="secondary" onPress={() => ask(question, { promptId: id })} disabled={busy} />
          ))}
        </>
      ) : null}
      {stopped ? <Body muted>The coach has stopped for now. Talk to a teacher or another adult you trust.</Body> : null}
      <Text style={{ ...t.font(400), color: t.muted, fontSize: (15 * t.rem) / 16, lineHeight: (21 * t.rem) / 16 }}>{HELP_LINE}</Text>
    </Screen>
  );
}
