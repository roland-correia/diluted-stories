import { useState } from 'react';
import { Body, Button, Choice, Field, Notice, Screen, Small, TextButton, Title } from '../ui';
import { client, get, messageFor, saveProfile, staffProfile, type Me, type Profile } from '../api';

type Path = 'sign-in' | 'invite' | 'register' | 'reset';

const paths: { value: Path; label: string }[] = [
  { value: 'sign-in', label: 'Sign in' },
  { value: 'invite', label: 'I have an invitation' },
  { value: 'register', label: 'Register a school' },
  { value: 'reset', label: 'I have a reset code' },
];

const orgTypes = [
  { value: 'school', label: 'School' },
  { value: 'college', label: 'College' },
  { value: 'ngo', label: 'Charity or youth group' },
];

const ageBands = [
  { value: '13+', label: '13 and over' },
  { value: '16+', label: '16 and over' },
  { value: 'adult', label: 'Adults' },
];

export function StaffStart({ onBack, onReady }: { onBack: () => void; onReady: (p: Profile) => void }) {
  const [path, setPath] = useState<Path>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [orgType, setOrgType] = useState('school');
  const [ageBand, setAgeBand] = useState('13+');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const needs: Record<Path, string[]> = {
    'sign-in': [email, password],
    invite: [code, name, email, password],
    register: [schoolName, name, email, password],
    reset: [code, password],
  };

  async function go() {
    if (needs[path].some((v) => !v.trim())) return setError('Fill in every field.');
    if (path !== 'sign-in' && password.length < 10) return setError('Use a password of at least 10 characters.');
    setBusy(true);
    setError('');
    try {
      if (path === 'sign-in') await client.signIn('/v1/auth/email', { email, password });
      if (path === 'invite') await client.signIn('/v1/auth/invite', { code, name, email, password });
      if (path === 'register') await client.signIn('/v1/schools', { schoolName, type: orgType, ageBand, name, email, password });
      if (path === 'reset') await client.signIn('/v1/auth/reset', { code, password });
      const me = await get<Me>('/v1/me');
      if (!me.memberships.some((m) => m.role !== 'student')) {
        await client.signOut();
        return setError('This account is for a pupil. Pupils join with their class code.');
      }
      const profile = staffProfile(me);
      await saveProfile(profile);
      onReady(profile);
    } catch (e) {
      setError(messageFor(e, "Couldn't connect. Check your connection and try again."));
    } finally {
      setBusy(false);
    }
  }

  const choose = (p: Path) => {
    setPath(p);
    setError('');
  };

  const action = { 'sign-in': 'Sign in', invite: 'Join my school', register: 'Register', reset: 'Set my password' }[path];

  return (
    <Screen>
      <TextButton label="‹ Back" onPress={onBack} />
      <Title>For schools</Title>
      <Body muted>Teachers and school staff sign in here. Pupils join with the code their teacher gives them.</Body>
      <Choice label="What would you like to do?" options={paths} value={path} onChange={choose} />

      {path === 'register' ? (
        <>
          <Field label="School or organisation name" value={schoolName} onChangeText={setSchoolName} maxLength={100} autoComplete="organization" />
          <Choice label="What kind?" options={orgTypes} value={orgType} onChange={setOrgType} />
          <Choice label="Who will use it?" options={ageBands} value={ageBand} onChange={setAgeBand} />
          <Small>You'll be the school's first admin. You can invite other staff once you're in.</Small>
        </>
      ) : null}

      {path === 'invite' || path === 'reset' ? (
        <Field
          label={path === 'invite' ? 'Invitation code' : 'Reset code'}
          value={code}
          onChangeText={(v) => setCode(v.toUpperCase())}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={20}
          placeholder="For example, ABCDE-23456"
        />
      ) : null}

      {path === 'invite' || path === 'register' ? (
        <Field label="Your name, as pupils and staff will see it" value={name} onChangeText={setName} maxLength={60} autoComplete="name" placeholder="For example, Ms Khan" />
      ) : null}

      {path !== 'reset' ? (
        <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" autoComplete="email" textContentType="username" maxLength={120} />
      ) : null}

      <Field
        label={path === 'sign-in' ? 'Password' : 'New password'}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete={path === 'sign-in' ? 'current-password' : 'new-password'}
        // Not "newPassword": dismissing iOS's "Use Strong Password" sheet
        // leaves the field showing the password in plain text.
        textContentType="password"
        maxLength={200}
        onSubmit={() => !busy && go()}
      />
      {path !== 'sign-in' ? <Small>At least 10 characters. A few words together is easy to remember and hard to guess.</Small> : null}
      {path === 'sign-in' ? <Small>Forgotten your password? Ask your school's admin for a reset code.</Small> : null}

      <Button label={busy ? 'Please wait…' : action} onPress={go} disabled={busy} />
      {error ? <Notice role="alert">{error}</Notice> : null}
    </Screen>
  );
}
