import { useCallback, useEffect, useState } from 'react';
import { Share, Text, View } from 'react-native';
import { Body, Button, Card, Field, Heading, Notice, Reveal, Screen, Status, Small, TextButton, Title, Toggle } from '../ui';
import { get, messageFor, send } from '../api';
import { useTheme } from '../theme';
import { StaffBar } from '../components/shell';

interface Pupil {
  id: string;
  name: string;
  started: boolean;
  withdrawnFromSexEducation: boolean;
}

/** A group of modules, as the server sends it. */
interface ModuleGroup {
  id: string;
  name: string;
  modules: { id: string; name: string; sexEducation: boolean }[];
}

interface Release {
  courseId: string;
  moduleId: string;
  releaseAt: string;
}

interface ClassData {
  class: { id: string; name: string; code: string; teacher: string | null };
  students: Pupil[];
  releases: Release[];
  courses: ModuleGroup[];
  now: string;
}

interface Results {
  students: number;
  notStarted: string[];
  /** How questions went the first time, and when they came back in a recap: shares of good calls. */
  cameBack: { first: number; now: number } | null;
  episodes: { course: string; module: string; name: string; completed: number }[];
  scenarios: { scenarioId: string; title: string; answered: number; goodCallRate: number | null; mostChosenWeaker: string | null }[];
  perStudent?: { name: string; answers: Record<string, 'best' | 'okay' | 'risky'> }[];
}

/** Class results show only once this many pupils have answered, so no one can be singled out. */
const MIN_GROUP = 5;

export function ClassDetail({ classId, onBack }: { classId: string; onBack: () => void }) {
  const t = useTheme();
  const [data, setData] = useState<ClassData | null>(null);
  const [results, setResults] = useState<Results | null>(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState('');
  const [removing, setRemoving] = useState<string | null>(null);
  /** The return code just made, and who it is for. Shown once: only its hash is kept. */
  const [returning, setReturning] = useState<{ id: string; code: string; expiresAt: string } | null>(null);
  const [confirmCode, setConfirmCode] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setError('');
    try {
      const [d, r] = await Promise.all([get<ClassData>(`/v1/classes/${classId}`), get<Results>(`/v1/classes/${classId}/results`)]);
      setData(d);
      setResults(r);
      setName(d.class.name);
    } catch (e) {
      setError(messageFor(e, "Couldn't load this class. Try again."));
    }
  }, [classId]);

  useEffect(() => {
    load();
  }, [load]);

  /** Runs a change, then reloads, and says what happened. True if it worked. */
  async function act(change: () => Promise<unknown>, done: string, reload = true): Promise<boolean> {
    setBusy(true);
    setMessage('');
    try {
      await change();
      if (reload) await load();
      setMessage(done);
      return true;
    } catch (e) {
      setMessage(messageFor(e));
      return false;
    } finally {
      setBusy(false);
    }
  }

  if (error && !data) {
    return (
      <Screen>
        <TextButton label="‹ Classes" onPress={onBack} />
        <Notice role="alert">{error}</Notice>
        <Button label="Try again" kind="secondary" onPress={load} />
      </Screen>
    );
  }
  if (!data) {
    return (
      <Screen>
        <Body muted>Loading…</Body>
      </Screen>
    );
  }

  const { class: cls, students } = data;
  const makeReturnCode = (p: Pupil) =>
    act(async () => {
      const made = await send<{ code: string; expiresAt: string }>('POST', `/v1/classes/${classId}/students/${p.id}/return-code`);
      setReturning({ id: p.id, ...made });
    }, `Return code made for ${p.name}.`, false);
  const saveName = () => act(() => send('PATCH', `/v1/classes/${classId}`, { name: name.trim() }), 'Renamed.').then((ok) => ok && setRenaming(false));

  return (
    <Screen header={<StaffBar />} footer={message ? <Status message={message} onDismiss={() => setMessage('')} /> : undefined}>
      <TextButton label="‹ Classes" onPress={onBack} />
      {renaming ? (
        <>
          <Field label="Class name" value={name} onChangeText={setName} maxLength={60} onSubmit={() => !busy && name.trim() && saveName()} />
          <Button label="Save the name" onPress={saveName} disabled={busy || !name.trim()} />
          <Button label="Cancel" kind="secondary" onPress={() => { setName(cls.name); setRenaming(false); }} />
        </>
      ) : (
        <>
          <Title>{cls.name}</Title>
          {cls.teacher ? <Body muted>{cls.teacher}</Body> : null}
          <TextButton label="Rename the class" onPress={() => setRenaming(true)} />
        </>
      )}

      <Heading>Code</Heading>
      <Card>
        <Text allowFontScaling={false} accessibilityLabel={`Class code ${cls.code.split('').join(' ')}`} selectable style={{ ...t.font(800), color: t.ink, ...t.text(34), letterSpacing: 4, textAlign: 'center' }}>
          {cls.code}
        </Text>
        <Small>Pupils join in the app with this code, their first name and initial, and their age.</Small>
      </Card>
      <Button
        label="Share the code"
        kind="secondary"
        onPress={() => Share.share({ message: `Join our Good Call class in the app with the code ${cls.code}` }).catch(() => undefined)}
      />
      {confirmCode ? (
        <Reveal>
          <Notice role="alert">The old code stops working at once. Pupils already in the class stay in it.</Notice>
          <Button label="Make a new code" onPress={() => act(() => send('POST', `/v1/classes/${classId}/codes`), 'New code made.').then((ok) => ok && setConfirmCode(false))} disabled={busy} />
          <Button label="Keep this code" kind="secondary" onPress={() => setConfirmCode(false)} />
        </Reveal>
      ) : (
        <TextButton label="Make a new code" onPress={() => setConfirmCode(true)} hint="If the code has been shared with someone outside the class" />
      )}

      <Heading>Pupils</Heading>
      {students.length === 0 ? <Body muted>No one has joined yet.</Body> : null}
      {students.map((p) => (
        <Card key={p.id}>
          <Text allowFontScaling={false} style={{ ...t.font(700), color: t.ink, ...t.text(18) }}>{p.name}</Text>
          <Small>{p.started ? 'Started' : 'Not started yet'}</Small>
          <Toggle
            label="Withdrawn from sex education"
            hint="At a parent's request. Hides those modules from this pupil."
            value={p.withdrawnFromSexEducation}
            disabled={busy}
            onChange={(v) => act(() => send('PATCH', `/v1/classes/${classId}/students/${p.id}`, { withdrawnFromSexEducation: v }), v ? `${p.name} won't see sex education modules.` : `${p.name} will see every module.`)}
          />
          {returning?.id === p.id ? (
            <Reveal>
              <Text allowFontScaling={false} accessibilityLabel={`Return code for ${p.name}: ${returning.code.split('').join(' ')}`} selectable style={{ ...t.font(800), color: t.ink, ...t.text(24), letterSpacing: 2, textAlign: 'center' }}>
                {returning.code}
              </Text>
              <Small>
                Give this to {p.name} only: it opens their account. In the app they tap Join my class, then I've joined before. It works once, until{' '}
                {new Date(returning.expiresAt).toLocaleString('en-GB', { weekday: 'long', hour: '2-digit', minute: '2-digit' })}, and signs out any other device they were using.
              </Small>
              <TextButton label="Done" onPress={() => setReturning(null)} />
            </Reveal>
          ) : (
            <TextButton label="Make a return code" hint={`Lets ${p.name} back into their account on a new phone, or after signing out`} onPress={() => makeReturnCode(p)} disabled={busy} />
          )}
          {removing === p.id ? (
            <>
              <Notice role="alert">This deletes {p.name}'s account and answers for good.</Notice>
              <Button label={`Remove ${p.name}`} kind="danger" onPress={() => act(() => send('DELETE', `/v1/classes/${classId}/students/${p.id}`), `${p.name} was removed.`).then((ok) => ok && setRemoving(null))} disabled={busy} />
              <Button label="Keep them" kind="secondary" onPress={() => setRemoving(null)} />
            </>
          ) : (
            <TextButton label="Remove from the class" danger onPress={() => setRemoving(p.id)} disabled={busy} />
          )}
        </Card>
      ))}

      <Heading>Results</Heading>
      <ResultsView results={results} />

      <Heading>Modules</Heading>
      <Body muted>Every module is open, unless you open a group one module at a time.</Body>
      {data.courses.map((group) => (
        <GroupReleases
          key={group.id}
          group={group}
          releases={data.releases.filter((r) => r.courseId === group.id)}
          now={data.now}
          busy={busy}
          onOpen={(moduleId) => act(() => send('POST', `/v1/classes/${classId}/releases`, { courseId: group.id, moduleId, releaseAt: new Date().toISOString() }), 'Opened.')}
          onOpenAll={() => act(() => send('DELETE', `/v1/classes/${classId}/releases?course=${encodeURIComponent(group.id)}`), `Every module in ${group.name} is open.`)}
        />
      ))}

      <Heading>Delete the class</Heading>
      {confirmDelete ? (
        <Reveal>
          <Notice role="alert">This deletes the class and every pupil's account and answers in it, for good.</Notice>
          <Button label="Delete the class" kind="danger" onPress={() => act(() => send('DELETE', `/v1/classes/${classId}`), '', false).then((ok) => ok && onBack())} disabled={busy} />
          <Button label="Keep the class" kind="secondary" onPress={() => setConfirmDelete(false)} />
        </Reveal>
      ) : (
        <Button label="Delete the class" kind="secondary" onPress={() => setConfirmDelete(true)} />
      )}
    </Screen>
  );
}

function ResultsView({ results }: { results: Results | null }) {
  const t = useTheme();
  if (!results) return <Body muted>Loading…</Body>;
  if (results.students === 0) return <Body muted>Results appear once pupils start.</Body>;
  return (
    <>
      {results.notStarted.length ? <Small>Not started yet: {results.notStarted.join(', ')}</Small> : <Small>Everyone has started.</Small>}
      {results.cameBack ? (
        <Card>
          <Text allowFontScaling={false} style={{ ...t.font(700), color: t.ink, ...t.text(17) }}>When questions came back</Text>
          <Small strong>{Math.round(results.cameBack.now * 100)}% good calls</Small>
          <Small>{Math.round(results.cameBack.first * 100)}% the first time</Small>
        </Card>
      ) : null}
      {results.episodes.map((e) => (
        <Card key={`${e.course}/${e.module}`}>
          <Text allowFontScaling={false} style={{ ...t.font(700), color: t.ink, ...t.text(17) }}>{e.name}</Text>
          <Small>
            {e.completed} of {results.students} finished
          </Small>
        </Card>
      ))}
      {results.scenarios.map((s) => (
        <Card key={s.scenarioId}>
          <Text allowFontScaling={false} style={{ ...t.font(700), color: t.ink, ...t.text(17) }}>{s.title}</Text>
          {s.goodCallRate === null ? (
            <Small>Shown once {MIN_GROUP} pupils have answered, so no one can be singled out.</Small>
          ) : (
            <>
              <Small strong>{Math.round(s.goodCallRate * 100)}% made the good call</Small>
              {s.mostChosenWeaker ? <Small>Most chosen other answer: {s.mostChosenWeaker}</Small> : null}
            </>
          )}
        </Card>
      ))}
      {results.perStudent ? (
        <>
          <Small strong>Each pupil (your school has turned this on)</Small>
          {results.perStudent.map((p, i) => {
            const calls = Object.values(p.answers);
            const good = calls.filter((c) => c === 'best').length;
            return (
              <Small key={i}>
                {p.name}: {good} good {good === 1 ? 'call' : 'calls'} out of {calls.length}
              </Small>
            );
          })}
        </>
      ) : null}
    </>
  );
}

function GroupReleases({
  group,
  releases,
  now,
  busy,
  onOpen,
  onOpenAll,
}: {
  group: ModuleGroup;
  releases: Release[];
  now: string;
  busy: boolean;
  onOpen: (moduleId: string) => void;
  onOpenAll: () => void;
}) {
  const t = useTheme();
  const held = releases.length > 0;
  const status = (moduleId: string) => {
    if (!held) return 'Open';
    const r = releases.find((x) => x.moduleId === moduleId);
    if (!r) return 'Held back';
    if (r.releaseAt <= now) return 'Open';
    return `Opens ${new Date(r.releaseAt).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}`;
  };
  return (
    <Card>
      <Text allowFontScaling={false} style={{ ...t.font(700), color: t.ink, ...t.text(18) }}>{group.name}</Text>
      <Small>{held ? 'Opened one at a time.' : 'Every module is open.'}</Small>
      {group.modules.map((m) => {
        const s = status(m.id);
        return (
          <View key={m.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap', paddingVertical: 4 }}>
            <View style={{ flex: 1, minWidth: 160 }}>
              <Text allowFontScaling={false} style={{ ...t.font(600), color: t.ink, ...t.text(16) }}>{m.name}</Text>
              <Small>
                {s}
                {m.sexEducation ? ' · Sex education' : ''}
              </Small>
            </View>
            {s !== 'Open' ? <TextButton label="Open now" onPress={() => onOpen(m.id)} disabled={busy} /> : null}
          </View>
        );
      })}
      {held ? (
        <Button label="Open every module" kind="secondary" onPress={onOpenAll} disabled={busy} />
      ) : group.modules[0] ? (
        <Button label="Open one at a time" kind="secondary" onPress={() => onOpen(group.modules[0].id)} disabled={busy} hint="Opens the first, and holds back the rest until you open them" />
      ) : null}
    </Card>
  );
}
