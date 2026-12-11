import { useState } from 'react';
import { Body, Button, Choice, Field, Notice, Screen, Title } from '../ui';
import { client, messageFor, saveProfile, type AgeBand, type Profile } from '../api';

const bands: { value: AgeBand; label: string }[] = [
  { value: 'under13', label: 'Under 13' },
  { value: '13to15', label: '13 to 15' },
  { value: '16to17', label: '16 or 17' },
];

const messages: Record<string, string> = {
  unknown_class_code: "That code doesn't match a class. Check it with your teacher.",
  invalid_field: 'Check the code, your name and your age.',
};

export function Join({ onBack, onReady }: { onBack: () => void; onReady: (p: Profile) => void }) {
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [band, setBand] = useState<AgeBand | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function join() {
    if (!code.trim() || !name.trim() || !band) return setError('Fill in the code, your name and your age.');
    setBusy(true);
    setError('');
    try {
      await client.joinClass(code.trim(), name.trim(), band);
      const profile: Profile = { mode: 'pupil', ageBand: band, name: name.trim() };
      await saveProfile(profile);
      onReady(profile);
    } catch (e) {
      const code = e instanceof Error ? e.message : '';
      setError(messages[code] ?? messageFor(e, "Couldn't connect. Check your connection and try again."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen>
      <Title>Join your class</Title>
      <Body muted>Your teacher has a code of six letters and numbers. Use your first name and the first letter of your surname only.</Body>
      <Field label="Class code" value={code} onChangeText={(v) => setCode(v.toUpperCase())} autoCapitalize="characters" autoCorrect={false} maxLength={12} />
      <Field label="First name and initial" value={name} onChangeText={setName} placeholder="For example, Sam K" autoCorrect={false} maxLength={30} />
      <Choice label="How old are you?" options={bands} value={band} onChange={setBand} />
      <Button label={busy ? 'Joining…' : 'Join'} onPress={join} disabled={busy} />
      <Button label="Back" kind="secondary" onPress={onBack} />
      {error ? <Notice role="alert">{error}</Notice> : null}
    </Screen>
  );
}
