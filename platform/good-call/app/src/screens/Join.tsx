import { useState } from 'react';
import { View } from 'react-native';
import { Mark } from '../components/art';
import { client, messageFor, saveProfile, type AgeBand, type Profile } from '../api';
import { getRecord, updateMe } from '../learner';
import { useNav } from '../nav';
import { useSession } from '../session';
import { useTheme } from '../theme';
import { Body, Button, Choice, Field, Notice, Screen, TextButton, Title } from '../ui';

const bands: { value: AgeBand; label: string }[] = [
  { value: 'under13', label: 'Under 13' },
  { value: '13to15', label: '13 to 15' },
  { value: '16to17', label: '16 or 17' },
];

const messages: Record<string, string> = {
  unknown_class_code: "That code doesn't match a class. Check it with your teacher.",
  class_code_changed: 'Your teacher has made a new code for this class. Ask them for the new one.',
  invalid_field: 'Check the code, your name and your age.',
};

/** Joining a class for the first time, or coming back to an account with a code from the teacher. */
export function Join() {
  const [returning, setReturning] = useState(false);
  return returning ? <Return onBack={() => setReturning(false)} /> : <JoinClass onReturn={() => setReturning(true)} />;
}

function Return({ onBack }: { onBack: () => void }) {
  const t = useTheme();
  const session = useSession();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function comeBack() {
    if (!code.trim()) return setError('Fill in your return code.');
    setBusy(true);
    setError('');
    try {
      const me = await client.signIn('/v1/auth/return', { code: code.trim() });
      const profile: Profile = { mode: 'pupil', ageBand: me.ageBand, name: me.displayName };
      await saveProfile(profile);
      await session.ready(profile);
      nameCharacter(me.displayName);
    } catch (e) {
      setError(messageFor(e, "Couldn't connect. Check your connection and try again."));
      setBusy(false);
    }
  }

  return (
    <Screen>
      <View style={{ alignItems: 'flex-start' }}>
        <Mark size={40} />
      </View>
      <Title>Welcome back</Title>
      <Body muted>Ask your teacher for a return code. It opens the account you had before, with your answers.</Body>
      <Field label="Return code" value={code} onChangeText={(v) => setCode(v.toUpperCase())} autoCapitalize="characters" autoCorrect={false} maxLength={20} onSubmit={() => !busy && comeBack()} />
      {error ? <Notice role="alert">{error}</Notice> : null}
      <Button label={busy ? 'Opening…' : 'Open my account'} onPress={comeBack} disabled={busy} />
      <TextButton label="Back" onPress={onBack} />
      <View style={{ height: t.rem }} />
    </Screen>
  );
}

/** The class's own record: Good Call talks to them by their first name. */
function nameCharacter(name: string) {
  if (!getRecord().me.character.name) updateMe((me) => ({ ...me, character: { ...me.character, name: name.trim().split(/\s+/)[0].slice(0, 20) } }));
}

function JoinClass({ onReturn }: { onReturn: () => void }) {
  const t = useTheme();
  const nav = useNav();
  const session = useSession();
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
      await session.ready(profile);
      nameCharacter(name);
    } catch (e) {
      const c = e instanceof Error ? e.message : '';
      setError(messages[c] ?? messageFor(e, "Couldn't connect. Check your connection and try again."));
      setBusy(false);
    }
  }

  return (
    <Screen>
      <View style={{ alignItems: 'flex-start' }}>
        <Mark size={40} />
      </View>
      <Title>Join your class</Title>
      <Body muted>Your teacher has a code of six letters and numbers. Use your first name and the first letter of your surname only.</Body>
      <Field label="Class code" value={code} onChangeText={(v) => setCode(v.toUpperCase())} autoCapitalize="characters" autoCorrect={false} maxLength={12} />
      <Field label="First name and initial" value={name} onChangeText={setName} placeholder="For example, Sam K" autoCorrect={false} maxLength={30} />
      <Choice label="How old are you?" options={bands} value={band} onChange={setBand} />
      {error ? <Notice role="alert">{error}</Notice> : null}
      <Button label={busy ? 'Joining…' : 'Join'} onPress={join} disabled={busy} />
      <TextButton label="I've joined before" hint="Open your account again with a code from your teacher" onPress={onReturn} />
      <TextButton label="Back" onPress={() => (nav.canGoBack ? nav.back() : nav.reset({ name: 'start' }))} />
      <View style={{ height: t.rem }} />
    </Screen>
  );
}
