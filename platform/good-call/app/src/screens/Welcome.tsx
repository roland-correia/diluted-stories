import { useState } from 'react';
import { Body, Button, Choice, Notice, Screen, TextButton, Title } from '../ui';
import { client, messageFor, saveProfile, type AgeBand, type Profile } from '../api';

const trialBands: { value: AgeBand; label: string }[] = [
  { value: '13to15', label: '13 to 15' },
  { value: '16to17', label: '16 or 17' },
  { value: 'adult', label: '18 or over' },
];

export function Welcome({ onJoin, onStaff, onReady }: { onJoin: () => void; onStaff: () => void; onReady: (p: Profile) => void }) {
  const [band, setBand] = useState<AgeBand | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function tryIt() {
    if (!band) return setError('Choose your age first, so you only see what is written for you.');
    setBusy(true);
    setError('');
    try {
      // No account and no sign-in: the trial reads the same public content as everyone
      // its age, and its answers stay on this device. Anything left from an earlier
      // sign-in on this device goes first.
      await client.signOut();
      const profile: Profile = { mode: 'trial', ageBand: band };
      await saveProfile(profile);
      onReady(profile);
    } catch (e) {
      setError(messageFor(e, "Couldn't start. Try again."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen>
      <Title>Good Call</Title>
      <Body>Practise the call before it counts.</Body>
      <Button label="Join my class" onPress={onJoin} hint="Uses the code from your teacher" />
      <Body muted>Or try it first. No account, and nothing about you is saved.</Body>
      <Choice label="How old are you?" options={trialBands} value={band} onChange={setBand} />
      <Button label={busy ? 'Starting…' : 'Try it'} kind="secondary" onPress={tryIt} disabled={busy} />
      {error ? <Notice role="alert">{error}</Notice> : null}
      <TextButton label="Teachers and school staff" onPress={onStaff} hint="Sign in, join your school, or register a school" />
    </Screen>
  );
}
