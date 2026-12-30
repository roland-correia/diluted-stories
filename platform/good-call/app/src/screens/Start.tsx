// The first screen: the mark draws itself, then three ways in. Learning on your own asks
// your name and age, as the website's opening screen does; both stay on this device.

import { useState } from 'react';
import { View } from 'react-native';
import { DrawnMark } from '../components/Opening';
import { client, saveProfile, type AgeBand, type Profile } from '../api';
import { getRecord, updateMe } from '../learner';
import { useNav } from '../nav';
import { useSession } from '../session';
import { useTheme } from '../theme';
import { Button, Choice, Field, Notice, Screen, T, TextButton } from '../ui';
import { freeBands } from '../library';
import { TAGLINE } from '../website';

export function Start() {
  const t = useTheme();
  const nav = useNav();
  const session = useSession();
  const [step, setStep] = useState<'choose' | 'free'>('choose');
  const [name, setName] = useState(getRecord().me.character.name);
  const [band, setBand] = useState<AgeBand | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function begin() {
    const trimmed = name.trim();
    if (!trimmed) return setError('Type your first name or a nickname.');
    if (!band) return setError('Choose your age group.');
    setBusy(true);
    setError('');
    // Anything left from an earlier sign-in on this device goes first.
    await client.signOut().catch(() => undefined);
    const profile: Profile = { mode: 'trial', ageBand: band };
    await saveProfile(profile);
    await session.ready(profile);
    updateMe((me) => ({ ...me, character: { ...me.character, name: trimmed } }));
  }

  if (step === 'free') {
    return (
      <Screen>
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
            onSubmit={begin}
            returnKeyType="go"
            maxLength={20}
            autoCapitalize="words"
            autoComplete="given-name"
            textContentType="givenName"
            autoCorrect={false}
          />
          <Choice label="How old are you?" options={freeBands} value={band} onChange={(value) => (setBand(value), setError(''))} />
          {error ? <Notice role="alert">{error}</Notice> : null}
          <Button label={busy ? 'Starting…' : 'Start'} onPress={begin} disabled={busy} />
          <T size="sm" color={t.muted} align="center">
            For ages 13 and over. Your answers stay on this device.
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
          <Button label="Start" onPress={() => setStep('free')} hint="Free, with no account. Everything stays on this device." />
          <Button label="Join my class" kind="secondary" onPress={() => nav.reset({ name: 'join' })} hint="Uses the code from your teacher" />
          <TextButton label="Staff" onPress={() => nav.reset({ name: 'staff-start' })} hint="Sign in, join your school, or register a school" align="center" />
        </View>
      </View>
    </Screen>
  );
}
