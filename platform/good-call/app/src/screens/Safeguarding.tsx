import { useCallback, useEffect, useState } from 'react';
import { Text } from 'react-native';
import { Body, Button, Card, Heading, Notice, Screen, Status, Small, TextButton, Title } from '../ui';
import { get, messageFor, send, type Me, type Profile } from '../api';
import { useTheme } from '../theme';
import { StaffBar } from '../components/shell';

interface Flag {
  id: string;
  category: string;
  status: 'new' | 'acknowledged';
  createdAt: string;
  pupil: { name: string; classes: string[] } | null;
  message: string | null;
}

const categories: Record<string, string> = {
  'self-harm': 'May be at risk of harming themselves',
  abuse: 'May be being hurt or abused',
  exploitation: 'May be being exploited or blackmailed',
};

const when = (iso: string) => new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export function Safeguarding({ profile, onBack }: { profile: Profile; onBack: () => void }) {
  const t = useTheme();
  const orgId = profile.orgId!;
  const [toConfirm, setToConfirm] = useState(false);
  const [coach, setCoach] = useState(false);
  const [flags, setFlags] = useState<Flag[] | null>(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setError('');
    try {
      const me = await get<Me>('/v1/me');
      setToConfirm(Boolean(me.org?.dslToConfirm));
      setCoach(Boolean(me.org?.coachAvailable));
      setFlags((await get<{ flags: Flag[] }>(`/v1/orgs/${orgId}/flags`)).flags.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    } catch (e) {
      setError(messageFor(e, "Couldn't load safeguarding flags. Try again."));
    }
  }, [orgId]);

  useEffect(() => {
    load();
  }, [load]);

  async function act(change: () => Promise<unknown>, done: string) {
    setBusy(true);
    setMessage('');
    try {
      await change();
      await load();
      setMessage(done);
    } catch (e) {
      setMessage(messageFor(e));
    } finally {
      setBusy(false);
    }
  }

  const waiting = flags?.filter((f) => f.status === 'new') ?? [];
  const seen = flags?.filter((f) => f.status !== 'new') ?? [];

  return (
    <Screen header={<StaffBar />} footer={message ? <Status message={message} onDismiss={() => setMessage('')} /> : undefined}>
      <TextButton label="‹ Classes" onPress={onBack} />
      <Title>Safeguarding</Title>
      {error ? (
        <>
          <Notice role="alert">{error}</Notice>
          <Button label="Try again" kind="secondary" onPress={load} />
        </>
      ) : null}

      {toConfirm ? (
        <Card>
          <Heading>Confirm your role</Heading>
          <Body>You've been named as your school's designated safeguarding lead for Good Call.</Body>
          {coach ? (
            <>
              <Body>
                If a pupil writes something to the coach that suggests they may be at risk, the coach stops, shows them how to get help, and a flag appears here for
                you. Only you see flags.
              </Body>
              <Body muted>The coach stays off until you confirm.</Body>
            </>
          ) : (
            <Body>
              Good Call's study coach is off for now. When it's on, if a pupil writes something to it that suggests they may be at risk, it stops, shows them how to get
              help, and a flag appears here for you. Only you see flags.
            </Body>
          )}
          <Button
            label="I'm the safeguarding lead"
            onPress={() => act(() => send('POST', `/v1/orgs/${orgId}/dsl/confirm`), coach ? 'Confirmed. An admin can now switch the coach on in Run the school.' : 'Confirmed.')}
            disabled={busy}
          />
        </Card>
      ) : null}

      <Body muted>Act on flags under your school's safeguarding policy, as you would anything else a pupil tells you. Names in the message are removed before it is kept.</Body>

      <Heading>New</Heading>
      {!flags && !error ? <Body muted>Loading…</Body> : null}
      {flags && waiting.length === 0 ? <Body muted>Nothing new.</Body> : null}
      {waiting.map((f) => (
        <Card key={f.id} tone={t.risky}>
          <FlagBody flag={f} />
          <Button label="Acknowledge" onPress={() => act(() => send('PATCH', `/v1/flags/${f.id}`, { status: 'acknowledged' }), 'Acknowledged.')} disabled={busy} hint="Records that you've seen it and are acting on it" />
        </Card>
      ))}

      {seen.length ? <Heading>Acknowledged</Heading> : null}
      {seen.map((f) => (
        <Card key={f.id}>
          <FlagBody flag={f} />
        </Card>
      ))}
    </Screen>
  );
}

function FlagBody({ flag }: { flag: Flag }) {
  const t = useTheme();
  return (
    <>
      <Text style={{ ...t.font(700), color: t.ink, fontSize: (18 * t.rem) / 16 }}>{flag.pupil ? flag.pupil.name : 'A pupil who has since left'}</Text>
      <Small>
        {when(flag.createdAt)}
        {flag.pupil?.classes.length ? ` · ${flag.pupil.classes.join(', ')}` : ''} · {categories[flag.category] ?? flag.category}
      </Small>
      {flag.message ? <Text style={{ ...t.font(400), color: t.ink, fontSize: (16 * t.rem) / 16, lineHeight: (23 * t.rem) / 16 }}>"{flag.message}"</Text> : null}
    </>
  );
}
