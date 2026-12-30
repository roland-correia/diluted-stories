import { useCallback, useEffect, useRef, useState } from 'react';
import { Text } from 'react-native';
import { Body, Button, Card, Field, Heading, Notice, Screen, Small, Title } from '../ui';
import { get, messageFor, saveProfile, send, staffProfile, type Me, type Profile } from '../api';
import { useTheme } from '../theme';
import { StaffBar } from '../components/shell';
import { greeting } from '../components/books';

export interface ClassSummary {
  id: string;
  name: string;
  code: string;
  teacher: string | null;
  mine: boolean;
  students: number;
}

export function StaffHome({
  profile,
  onProfile,
  onClass,
  onPreview,
  onAdmin,
  onSafeguarding,
  onSettings,
}: {
  profile: Profile;
  onProfile: (p: Profile) => void;
  onClass: (id: string) => void;
  onPreview: () => void;
  onAdmin: () => void;
  onSafeguarding: () => void;
  onSettings: () => void;
}) {
  const t = useTheme();
  const [classes, setClasses] = useState<ClassSummary[] | null>(null);
  const [dslToConfirm, setDslToConfirm] = useState(false);
  const [coachAvailable, setCoachAvailable] = useState(false);
  const [newFlags, setNewFlags] = useState(0);
  const [newName, setNewName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  // The latest profile, without reloading every time it changes.
  const latest = useRef({ profile, onProfile });
  latest.current = { profile, onProfile };

  const load = useCallback(async () => {
    setError('');
    try {
      // Roles can change (an admin may have made this person the safeguarding lead).
      const me = await get<Me>('/v1/me');
      const fresh = staffProfile(me);
      if (JSON.stringify(fresh) !== JSON.stringify(latest.current.profile)) {
        await saveProfile(fresh);
        latest.current.onProfile(fresh);
      }
      setDslToConfirm(Boolean(me.org?.dslToConfirm));
      setCoachAvailable(Boolean(me.org?.coachAvailable));
      // The lead sees new concerns here, without having to open Safeguarding to check.
      if (fresh.isDsl && fresh.orgId) {
        const { flags } = await get<{ flags: { status: string }[] }>(`/v1/orgs/${fresh.orgId}/flags`);
        setNewFlags(flags.filter((f) => f.status === 'new').length);
      } else setNewFlags(0);
      setClasses((await get<{ classes: ClassSummary[] }>('/v1/classes')).classes);
    } catch (e) {
      setError(messageFor(e, "Couldn't load your classes. Try again."));
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function create() {
    if (!newName.trim()) return setError('Give the class a name first.');
    setBusy(true);
    setError('');
    try {
      const { class: cls } = await send<{ class: { id: string } }>('POST', '/v1/classes', { orgId: profile.orgId, name: newName.trim() });
      setNewName('');
      onClass(cls.id);
    } catch (e) {
      setError(messageFor(e));
    } finally {
      setBusy(false);
    }
  }

  const isAdmin = profile.role === 'admin';

  return (
    <Screen header={<StaffBar />} footer={<Button label="Settings" kind="secondary" onPress={onSettings} />}>
      <Title>{profile.name ? `${greeting()}, ${profile.name}` : 'Your classes'}</Title>
      {profile.orgName ? <Body muted>{profile.orgName}</Body> : null}

      {dslToConfirm ? (
        <Notice role="alert">{`You've been named as the designated safeguarding lead. ${coachAvailable ? 'Confirm the role so the school can use the coach.' : 'Confirm the role under Safeguarding.'}`}</Notice>
      ) : null}
      {newFlags ? (
        <Notice role="alert">{newFlags === 1 ? 'A pupil may need help. One new safeguarding flag is waiting for you.' : `Pupils may need help. ${newFlags} new safeguarding flags are waiting for you.`}</Notice>
      ) : null}
      {profile.isDsl ? <Button label="Safeguarding" kind={dslToConfirm || newFlags ? 'primary' : 'secondary'} onPress={onSafeguarding} /> : null}
      {isAdmin ? <Button label="Run the school" kind="secondary" onPress={onAdmin} hint="Staff, settings, courses and data" /> : null}

      {error ? (
        <>
          <Notice role="alert">{error}</Notice>
          <Button label="Try again" kind="secondary" onPress={load} />
        </>
      ) : null}

      <Heading>{isAdmin ? 'Classes' : 'Your classes'}</Heading>
      {!classes && !error ? <Body muted>Loading…</Body> : null}
      {classes && classes.length === 0 ? <Body muted>No classes yet. Make one below, then give its pupils the code.</Body> : null}
      {classes?.map((c) => (
        <Card key={c.id} onPress={() => onClass(c.id)} label={`${c.name}. ${pupils(c.students)}. Code ${c.code.split('').join(' ')}.`}>
          <Text allowFontScaling={false} style={{ ...t.font(700), color: t.ink, ...t.text(18) }}>{c.name}</Text>
          <Small>
            {pupils(c.students)} · Code {c.code}
            {isAdmin && !c.mine && c.teacher ? ` · ${c.teacher}` : ''}
          </Small>
        </Card>
      ))}

      <Heading>New class</Heading>
      <Field label="Class name" value={newName} onChangeText={setNewName} maxLength={60} placeholder="For example, Year 9 PSHE" onSubmit={() => !busy && create()} />
      <Button label={busy ? 'Making it…' : 'Make the class'} kind="secondary" onPress={create} disabled={busy} />

      <Heading>The courses</Heading>
      <Body muted>Try any episode as your pupils see it. Your answers aren't saved.</Body>
      <Button label="Preview the courses" kind="secondary" onPress={onPreview} />
    </Screen>
  );
}

const pupils = (n: number) => (n === 1 ? '1 pupil' : `${n} pupils`);
