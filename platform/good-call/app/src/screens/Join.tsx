import { useState } from 'react';
import { View } from 'react-native';
import { Mark } from '../components/art';
import { BirthFields, birthOf, noBirth } from '../components/Birth';
import { client, messageFor, saveProfile, type AgeBand, type Profile } from '../api';
import { getRecord, updateMe } from '../learner';
import { useNav } from '../nav';
import { useSession } from '../session';
import { useTheme } from '../theme';
import { Body, Button, Field, Notice, Screen, TextButton, Title } from '../ui';
import { ageFrom, birthError } from '../website';

/** The group a class is told, from a date of birth. The oldest a pupil can be is 16 to 17: a class code never makes an adult. */
function bandOf(born: Date): AgeBand {
  const age = ageFrom(born)?.age;
  return age === 'adult' ? '16to17' : (age ?? 'under13');
}

const messages: Record<string, string> = {
  unknown_class_code: "That code doesn't match a class. Check it with your teacher.",
  class_code_changed: 'Your teacher has made a new code for this class. Ask them for the new one.',
  invalid_field: 'Check the code, your name and your date of birth.',
};

/** Joining a class for the first time, or coming back to an account with a code from the teacher. */
export function Join() {
  const [returning, setReturning] = useState(false);
  return returning ? <Return onBack={() => setReturning(false)} /> : <JoinClass onReturn={() => setReturning(true)} />;
}

function Return({ onBack }: { onBack: () => void }) {
  const t = useTheme();
  const nav = useNav();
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
      if (nameCharacter(me.displayName)) nav.push({ name: 'choose' });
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
      <Body muted>Ask your teacher for a return code.</Body>
      <Field label="Return code" value={code} onChangeText={(v) => setCode(v.toUpperCase())} autoCapitalize="characters" autoCorrect={false} maxLength={20} onSubmit={() => !busy && comeBack()} />
      {error ? <Notice role="alert">{error}</Notice> : null}
      <Button label={busy ? 'Opening…' : 'Open my account'} onPress={comeBack} disabled={busy} />
      <TextButton label="Back" onPress={onBack} />
      <View style={{ height: t.rem }} />
    </Screen>
  );
}

/** The class's own record: Good Call talks to them by their first name. True the first time on this device, when they choose a character next. */
function nameCharacter(name: string): boolean {
  if (getRecord().me.character.name) return false;
  updateMe((me) => ({ ...me, character: { ...me.character, name: name.trim().split(/\s+/)[0].slice(0, 20) } }));
  return true;
}

function JoinClass({ onReturn }: { onReturn: () => void }) {
  const t = useTheme();
  const nav = useNav();
  const session = useSession();
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [birth, setBirth] = useState(noBirth);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function join() {
    if (!code.trim() || !name.trim()) return setError('Fill in the code and your name.');
    const born = birthOf(birth);
    if (!born) return setError(birthError(birth));
    const band = bandOf(born);
    setBusy(true);
    setError('');
    try {
      await client.joinClass(code.trim(), name.trim(), band);
      const profile: Profile = { mode: 'pupil', ageBand: band, name: name.trim() };
      await saveProfile(profile);
      await session.ready(profile);
      if (nameCharacter(name)) nav.push({ name: 'choose' });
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
      <Field label="Class code" hint="Six letters and numbers, from your teacher" value={code} onChangeText={(v) => setCode(v.toUpperCase())} autoCapitalize="characters" autoCorrect={false} maxLength={12} />
      <Field label="First name and initial" value={name} onChangeText={setName} placeholder="For example, Sam K" autoCorrect={false} maxLength={30} />
      <BirthFields value={birth} onChange={(value) => (setBirth(value), setError(''))} note="Your school sees your age group, not the date" />
      {error ? <Notice role="alert">{error}</Notice> : null}
      <Button label={busy ? 'Joining…' : 'Join'} onPress={join} disabled={busy} />
      <TextButton label="I've joined before" hint="Open your account again with a code from your teacher" onPress={onReturn} />
      <TextButton label="Back" onPress={() => (nav.canGoBack ? nav.back() : nav.reset({ name: 'start' }))} />
      <View style={{ height: t.rem }} />
    </Screen>
  );
}
