// The first screen: the mark draws itself, then three ways in. Learning on your own asks
// your name and date of birth and then has you choose your character, as the website's
// opening screen does; all of it stays on this device. Someone under 13 is told that it isn't for them yet, and who they can talk to.

import { useState } from 'react';
import { View } from 'react-native';
import { DrawnMark } from '../components/Opening';
import { client, saveProfile, type Profile } from '../api';
import { isWaiting, startWaiting, withAge } from '../age';
import { BirthFields, birthOf, noBirth } from '../components/Birth';
import { openLink, WEBSITE } from '../components/shell';
import { LinkRow } from '../components/cards';
import { getRecord, updateMe } from '../learner';
import { useNav } from '../nav';
import { useSession } from '../session';
import { useTheme } from '../theme';
import { Button, Field, Notice, Screen, T, TextButton } from '../ui';
import { ageFrom, birthError, TAGLINE, YOUNGEST, type KeptAge } from '../website';
import { Choose } from './Choose';

export function Start() {
  const t = useTheme();
  const nav = useNav();
  const session = useSession();
  const [step, setStep] = useState<'choose' | 'free' | 'character' | 'young'>('choose');
  const [name, setName] = useState(getRecord().me.character.name);
  const [birth, setBirth] = useState(noBirth);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [age, setAge] = useState<KeptAge>();

  async function next() {
    const trimmed = name.trim();
    if (!trimmed) return setError('Type your first name or a nickname.');
    const born = birthOf(birth);
    if (!born) return setError(birthError(birth));
    const from = ageFrom(born);
    if (!from) {
      // Too young for the free version. Another date can't be tried until tomorrow.
      await startWaiting();
      setBirth(noBirth);
      setStep('young');
      return;
    }
    setAge(from);
    setStep('character');
  }

  async function begin(cast: string) {
    if (!age) return setStep('free');
    setBusy(true);
    // Anything left from an earlier sign-in on this device goes first.
    await client.signOut().catch(() => undefined);
    const profile = withAge({ mode: 'trial' } as Profile, age);
    await saveProfile(profile);
    await session.ready(profile);
    updateMe((me) => ({ ...me, character: { ...me.character, name: name.trim(), cast } }));
  }

  // A key for each step, so the next one opens at its top.
  if (step === 'young') {
    return (
      <Screen key="young">
        <View style={{ flex: 1, justifyContent: 'center', gap: t.rem * 1.1, paddingVertical: t.rem }}>
          <DrawnMark small />
          <T size="xl" w={700} lh={1.2} align="center" header>
            You can start at {YOUNGEST}
          </T>
          <View style={{ padding: t.rem, borderRadius: 18, backgroundColor: t.accentSoft }}>
            <T>Want to talk to someone, about anything? Childline is free to call, for children and young people.</T>
            <LinkRow name="Childline: 0800 1111" url="https://www.childline.org.uk/" />
          </View>
          <T size="sm" color={t.muted} align="center">
            Wrong date? You can try again tomorrow.
          </T>
          <Button kind="secondary" label="Back" onPress={() => setStep('choose')} />
        </View>
      </Screen>
    );
  }

  if (step === 'character') return <Choose key="character" busy={busy} onDone={begin} />;

  if (step === 'free') {
    return (
      <Screen key="free">
        <View style={{ flex: 1, justifyContent: 'center', gap: t.rem * 1.1, paddingVertical: t.rem }}>
          <DrawnMark small />
          <T size="xl" w={700} lh={1.2} align="center" header>
            What should we call you?
          </T>
          <Field
            label="Name"
            placeholder="First name or nickname"
            value={name}
            onChangeText={(value) => {
              setName(value);
              setError('');
            }}
            returnKeyType="done"
            maxLength={20}
            autoCapitalize="words"
            autoComplete="given-name"
            textContentType="givenName"
            autoCorrect={false}
          />
          <BirthFields value={birth} onChange={(value) => (setBirth(value), setError(''))} note="To show what suits your age" onSubmit={next} />
          {error ? <Notice role="alert">{error}</Notice> : null}
          <Button label="Next" onPress={next} />
          <T size="sm" color={t.muted} align="center">
            Everything stays on this device.{' '}
            <T size="sm" color={t.muted} link style={{ textDecorationLine: 'underline' }} onPress={() => openLink(`${WEBSITE}/privacy/`)}>
              Privacy
            </T>
          </T>
          <TextButton label="Back" onPress={() => setStep('choose')} align="center" />
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center', gap: t.rem * 1.1, paddingVertical: t.rem }}>
        <DrawnMark />
        <T size="md" color={t.muted} align="center">
          {TAGLINE}
        </T>
        <View style={{ gap: 12, marginTop: t.rem }}>
          <Button label="Start" onPress={async () => setStep((await isWaiting()) ? 'young' : 'free')} hint="Free, with no account. Everything stays on this device." />
          <Button label="Join my class" kind="secondary" onPress={() => nav.reset({ name: 'join' })} hint="Uses the code from your teacher" />
          <TextButton label="Staff" onPress={() => nav.reset({ name: 'staff-start' })} hint="Sign in, join your school, or register a school" align="center" />
        </View>
      </View>
    </Screen>
  );
}
