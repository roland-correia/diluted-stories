// The first screen: the mark draws itself, then three ways in. Learning for free asks
// what to call you (as the website's opening screen does) and your age, so you only
// see courses written for you; both stay on this device.

import { useState } from 'react';
import { View } from 'react-native';
import { DrawnMark } from '../components/Opening';
import { catalogue } from '../content';
import { client, saveProfile, type AgeBand, type Profile } from '../api';
import { getRecord, updateMe } from '../learner';
import { useNav } from '../nav';
import { useSession } from '../session';
import { useTheme } from '../theme';
import { Button, Choice, Field, Notice, Screen, T, TextButton } from '../ui';
import { freeBands } from '../library';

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
    if (!trimmed) return setError('Tell us what to call you: your first name or a nickname.');
    if (!band) return setError('Choose your age, so you only see what is written for you.');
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
          <T size="lg" w={700} lh={1.2} align="center" header>
            What should we call you?
          </T>
          <T size="sm" color={t.muted} align="center">
            Your first name or a nickname. It is how Good Call will talk to you, and it stays on this device.
          </T>
          <Field
            label="Your name"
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
          <T size="sm" color={t.muted}>
            Under 13? Join with the class code from your teacher.
          </T>
          {error ? <Notice role="alert">{error}</Notice> : null}
          <Button label={busy ? 'Starting…' : "Let's begin"} onPress={begin} disabled={busy} />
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
          {catalogue.site.tagline}
        </T>
        <View style={{ gap: 12, marginTop: t.rem }}>
          <Button label="Start learning" onPress={() => setStep('free')} hint="Free, with no account. Everything stays on this device." />
          <Button label="Join my class" kind="secondary" onPress={() => nav.reset({ name: 'join' })} hint="Uses the code from your teacher" />
          <TextButton label="Teachers and school staff" onPress={() => nav.reset({ name: 'staff-start' })} hint="Sign in, join your school, or register a school" align="center" />
        </View>
      </View>
    </Screen>
  );
}
