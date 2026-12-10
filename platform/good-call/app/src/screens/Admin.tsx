import { useCallback, useEffect, useState } from 'react';
import { Share, Text, View } from 'react-native';
import { Body, Button, Card, Choice, Field, Heading, Notice, Reveal, Screen, Status, Small, TextButton, Title, Toggle } from '../ui';
import { get, messageFor, send, type Me, type Profile } from '../api';
import { useTheme } from '../theme';

interface OrgDashboard {
  classes: number;
  activeClasses: number;
  students: number;
  hiddenCourses: string[];
  ageBand: '13+' | '16+' | 'adult';
  dsl: { name: string; confirmed: boolean } | null;
  coachEnabled: boolean;
  perStudentDetail: boolean;
  sessionLimitMinutes: number;
  org: { id: string; name: string };
  courses: { id: string; name: string; minAge: number }[];
}

interface StaffMember {
  id: string;
  name: string;
  email: string | null;
  role: 'teacher' | 'admin';
  isDsl: boolean;
}

interface Invite {
  id: string;
  role: 'teacher' | 'admin';
  expiresAt: string;
}

interface AuditEntry {
  actor: string | null;
  action: string;
  at: string;
}

const actions: Record<string, string> = {
  'school-registered': 'registered the school',
  'staff-joined': 'joined',
  'invite-created': 'made an invitation',
  'invite-cancelled': 'cancelled an invitation',
  'staff-changed': 'changed a member of staff',
  'staff-removed': 'removed a member of staff',
  'reset-code-created': 'made a password reset code',
  'password-reset': 'reset their password',
  'password-changed': 'changed their password',
  'dsl-confirmed': 'confirmed the safeguarding lead role',
  'class-created': 'made a class',
  'class-renamed': 'renamed a class',
  'class-deleted': 'deleted a class',
  'class-code-changed': 'made a new class code',
  'episode-released': 'opened an episode',
  'course-opened': 'opened a whole course',
  'withdrawal-changed': "changed a pupil's withdrawal",
  'pupil-removed': 'removed a pupil',
  'settings-changed': 'changed settings',
  'course-visibility': 'changed which courses show',
  'flag-acknowledged': 'acknowledged a safeguarding flag',
  'school-exported': "downloaded the school's data",
  'coach-paused': 'had the coach paused, after misusing it',
};

const roles = [
  { value: 'teacher', label: 'Teacher' },
  { value: 'admin', label: 'Admin' },
] as const;

const bands = [
  { value: '13+', label: '13 and over' },
  { value: '16+', label: '16 and over' },
  { value: 'adult', label: 'Adults' },
] as const;

const schoolAge = { '13+': 13, '16+': 16, adult: 18 } as const;
const bandLabel = { '13+': '13 and over', '16+': '16 and over', adult: 'adults' } as const;

const limits = [
  { value: '10', label: '10 minutes' },
  { value: '15', label: '15 minutes' },
  { value: '20', label: '20 minutes' },
  { value: '30', label: '30 minutes' },
];

const when = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const whenExactly = (iso: string) => new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export function Admin({ profile, onBack, onSchoolDeleted }: { profile: Profile; onBack: () => void; onSchoolDeleted: () => void }) {
  const t = useTheme();
  const orgId = profile.orgId!;
  const [dash, setDash] = useState<OrgDashboard | null>(null);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [invites, setInvites] = useState<Invite[]>([]);
  const [audit, setAudit] = useState<AuditEntry[]>([]);
  const [myId, setMyId] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);
  const [inviteRole, setInviteRole] = useState<'teacher' | 'admin'>('teacher');
  // A code just made, shown where it was asked for: 'invite', or the person's id for a reset code.
  const [newCode, setNewCode] = useState<{ for: string; label: string; code: string; until: string; inviteId?: string } | null>(null);
  const [deleteName, setDeleteName] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const load = useCallback(async () => {
    setError('');
    try {
      const [d, s, i, a, me] = await Promise.all([
        get<OrgDashboard>(`/v1/dashboards/org?org=${orgId}`),
        get<{ staff: StaffMember[] }>(`/v1/orgs/${orgId}/staff`),
        get<{ invites: Invite[] }>(`/v1/orgs/${orgId}/invites`),
        get<{ entries: AuditEntry[] }>(`/v1/orgs/${orgId}/audit-log`),
        get<Me>('/v1/me'),
      ]);
      setDash(d);
      setStaff(s.staff);
      setInvites(i.invites);
      // Newest first, from the API.
      setAudit(a.entries.slice(0, 25));
      setMyId(me.user.id);
    } catch (e) {
      setError(messageFor(e, "Couldn't load the school. Try again."));
    }
  }, [orgId]);

  useEffect(() => {
    load();
  }, [load]);

  async function act(change: () => Promise<unknown>, done: string): Promise<boolean> {
    setBusy(true);
    setMessage('');
    try {
      await change();
      await load();
      setMessage(done);
      return true;
    } catch (e) {
      setMessage(messageFor(e));
      return false;
    } finally {
      setBusy(false);
    }
  }

  const settings = (body: object, done: string) => act(() => send('PATCH', `/v1/orgs/${orgId}/settings`, body), done);
  const changeStaff = (id: string, body: object, done: string) => act(() => send('PATCH', `/v1/orgs/${orgId}/staff/${id}`, body), done);

  async function invite() {
    setNewCode(null);
    const made: { value?: { id: string; code: string; expiresAt: string } } = {};
    const ok = await act(async () => (made.value = await send('POST', `/v1/orgs/${orgId}/invites`, { role: inviteRole })), '');
    if (ok && made.value) setNewCode({ for: 'invite', label: `Invitation for a new ${inviteRole === 'admin' ? 'admin' : 'teacher'}`, code: made.value.code, until: made.value.expiresAt, inviteId: made.value.id });
  }

  async function resetCode(person: StaffMember) {
    setNewCode(null);
    const made: { value?: { code: string; expiresAt: string } } = {};
    const ok = await act(async () => (made.value = await send('POST', `/v1/orgs/${orgId}/staff/${person.id}/reset`)), '');
    if (ok && made.value) setNewCode({ for: person.id, label: `Password reset code for ${person.name}`, code: made.value.code, until: made.value.expiresAt });
  }

  async function exportData() {
    setMessage('');
    try {
      const data = await get(`/v1/orgs/${orgId}/export`);
      await Share.share({ title: `${dash?.org.name ?? 'School'} data`, message: JSON.stringify(data, null, 2) });
    } catch (e) {
      setMessage(messageFor(e, "Couldn't get the school's data. Try again."));
    }
  }

  async function deleteSchool() {
    setBusy(true);
    setMessage('');
    try {
      await send('DELETE', `/v1/orgs/${orgId}`, { confirmName: deleteName });
      onSchoolDeleted();
    } catch (e) {
      setBusy(false);
      setMessage(messageFor(e));
    }
  }

  const codeCard = (where: string) =>
    newCode?.for === where ? (
      <Reveal>
        <Card>
          <Small strong>{newCode.label}</Small>
          <Text selectable accessibilityLabel={newCode.code.split('').join(' ')} style={{ color: t.ink, fontSize: 26, fontWeight: '800', letterSpacing: 2, textAlign: 'center' }}>
            {newCode.code}
          </Text>
          <Small>Works once, until {when(newCode.until)}. Give it to them in person or by a message only they see. It won't be shown again.</Small>
          <Button label="Share the code" kind="secondary" onPress={() => Share.share({ message: `Your Good Call code: ${newCode.code}` }).catch(() => undefined)} />
          <TextButton label="Done" onPress={() => setNewCode(null)} />
        </Card>
      </Reveal>
    ) : null;

  if (!dash) {
    return (
      <Screen>
        <TextButton label="‹ Classes" onPress={onBack} />
        {error ? (
          <>
            <Notice role="alert">{error}</Notice>
            <Button label="Try again" kind="secondary" onPress={load} />
          </>
        ) : (
          <Body muted>Loading…</Body>
        )}
      </Screen>
    );
  }


  return (
    <Screen footer={message ? <Status message={message} onDismiss={() => setMessage('')} /> : undefined}>
      <TextButton label="‹ Classes" onPress={onBack} />
      <Title>Run the school</Title>
      <Body muted>{dash.org.name}</Body>

      <Card>
        <Small strong>
          {dash.students} {dash.students === 1 ? 'pupil' : 'pupils'} in {dash.classes} {dash.classes === 1 ? 'class' : 'classes'}
        </Small>
        <Small>
          {dash.activeClasses} {dash.activeClasses === 1 ? 'class has' : 'classes have'} started
        </Small>
      </Card>

      <Heading>Staff</Heading>
      {staff.map((s) => {
        const me = s.id === myId;
        return (
          <Card key={s.id}>
            <Text style={{ color: t.ink, fontSize: 18, fontWeight: '700' }}>
              {s.name}
              {me ? ' (you)' : ''}
            </Text>
            <Small>
              {s.role === 'admin' ? 'Admin' : 'Teacher'}
              {s.isDsl ? ` · Safeguarding lead${dash.dsl?.confirmed ? '' : ', not confirmed yet'}` : ''}
            </Small>
            {s.email ? <Small>{s.email}</Small> : null}
            {open === s.id ? (
              <Reveal>
                <Choice label="Role" options={[...roles]} value={s.role} onChange={(role) => !busy && role !== s.role && changeStaff(s.id, { role }, `${s.name} is now ${role === 'admin' ? 'an admin' : 'a teacher'}.`)} />
                {s.isDsl ? null : (
                  <Button
                    label={me ? 'Make me the safeguarding lead' : 'Make them the safeguarding lead'}
                    kind="secondary"
                    disabled={busy}
                    hint={me ? 'You confirm it under Safeguarding. The coach stays off until you do.' : 'They confirm it themselves. The coach stays off until they do.'}
                    onPress={() => changeStaff(s.id, { isDsl: true }, me ? "You're the safeguarding lead. Confirm it under Safeguarding." : `${s.name} is the safeguarding lead. They need to confirm it in the app.`)}
                  />
                )}
                {s.email && !me ? <Button label="Make a password reset code" kind="secondary" disabled={busy} onPress={() => resetCode(s)} /> : null}
                {codeCard(s.id)}
                {me ? null : removing === s.id ? (
                  <Reveal>
                    <Notice role="alert">This closes {s.name}'s account. Their classes stay, for you to manage.</Notice>
                    <Button label={`Remove ${s.name}`} kind="danger" disabled={busy} onPress={() => act(() => send('DELETE', `/v1/orgs/${orgId}/staff/${s.id}`), `${s.name} was removed.`)} />
                    <Button label="Keep them" kind="secondary" onPress={() => setRemoving(null)} />
                  </Reveal>
                ) : (
                  <TextButton label="Remove from the school" danger onPress={() => setRemoving(s.id)} />
                )}
                <TextButton label="Close" onPress={() => setOpen(null)} />
              </Reveal>
            ) : (
              <TextButton label="Manage" onPress={() => { setOpen(s.id); setRemoving(null); }} />
            )}
          </Card>
        );
      })}

      <Heading>Invite staff</Heading>
      <Choice label="Invite them as" options={[...roles]} value={inviteRole} onChange={setInviteRole} />
      <Button label="Make an invitation code" kind="secondary" onPress={invite} disabled={busy} />
      {codeCard('invite')}
      {invites.length ? <Small strong>Waiting to be used</Small> : null}
      {invites.map((i) => (
        <View key={i.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <View style={{ flex: 1, minWidth: 160 }}>
            <Small>
              {i.role === 'admin' ? 'Admin' : 'Teacher'} invitation, until {when(i.expiresAt)}
            </Small>
          </View>
          <TextButton
            label="Cancel it"
            danger
            disabled={busy}
            onPress={() =>
              act(() => send('DELETE', `/v1/orgs/${orgId}/invites/${i.id}`), 'Invitation cancelled.').then((ok) => {
                // A cancelled code no longer works, so stop showing it.
                if (ok) setNewCode((shown) => (shown?.inviteId === i.id ? null : shown));
              })
            }
          />
        </View>
      ))}

      <Heading>Safeguarding lead</Heading>
      {dash.dsl ? (
        <Body>
          {dash.dsl.name}
          {dash.dsl.confirmed ? ' has confirmed the role.' : " hasn't confirmed the role yet."}
        </Body>
      ) : (
        <Body muted>No one yet. Choose one from your staff above. Only they see safeguarding flags.</Body>
      )}

      <Heading>Settings</Heading>
      <Choice label="Who uses Good Call here?" options={[...bands]} value={dash.ageBand} onChange={(ageBand) => !busy && ageBand !== dash.ageBand && settings({ ageBand }, 'Saved.')} />
      <Toggle
        label="Show each pupil's answers to their teacher"
        hint="Off: teachers see the class together, once enough have answered."
        value={dash.perStudentDetail}
        disabled={busy}
        onChange={(v) => settings({ perStudentDetail: v }, 'Saved.')}
      />
      <Toggle
        label="The coach"
        hint={dash.dsl?.confirmed ? 'An AI that answers questions about the course. Off unless you switch it on.' : 'Needs a confirmed safeguarding lead first.'}
        value={dash.coachEnabled}
        disabled={busy || (!dash.dsl?.confirmed && !dash.coachEnabled)}
        onChange={(v) => settings({ coachEnabled: v }, v ? 'The coach is on.' : 'The coach is off.')}
      />
      {dash.coachEnabled ? (
        <Choice
          label="A coach session lasts up to"
          options={limits}
          value={String(dash.sessionLimitMinutes)}
          onChange={(v) => !busy && Number(v) !== dash.sessionLimitMinutes && settings({ sessionLimitMinutes: Number(v) }, 'Saved.')}
        />
      ) : null}

      <Heading>Courses</Heading>
      <Body muted>Switch off a course to hide it from everyone in the school.</Body>
      {dash.courses
        .filter((c) => c.minAge <= schoolAge[dash.ageBand])
        .map((c) => {
          const shown = !dash.hiddenCourses.includes(c.id);
          return (
            <Toggle
              key={c.id}
              label={c.name}
              hint={`From age ${c.minAge}`}
              value={shown}
              disabled={busy}
              onChange={(v) => {
                const hidden = v ? dash.hiddenCourses.filter((id) => id !== c.id) : [...dash.hiddenCourses, c.id];
                act(() => send('PATCH', `/v1/orgs/${orgId}/course-visibility`, { hidden }), v ? `${c.name} is shown.` : `${c.name} is hidden.`);
              }}
            />
          );
        })}
      {/* Courses for older people than the school's setting are never shown, whatever a switch would say. */}
      {dash.courses.some((c) => c.minAge > schoolAge[dash.ageBand]) ? (
        <Card>
          <Small strong>Not shown while the school is set to {bandLabel[dash.ageBand]}</Small>
          <Small>
            {dash.courses
              .filter((c) => c.minAge > schoolAge[dash.ageBand])
              .map((c) => `${c.name} (from ${c.minAge})`)
              .join(', ')}
          </Small>
        </Card>
      ) : null}

      <Heading>Recent activity</Heading>
      {audit.length === 0 ? <Body muted>Nothing yet.</Body> : null}
      {audit.map((e, i) => (
        <Small key={`${e.at}-${i}`}>
          {whenExactly(e.at)}: {e.actor ?? 'Someone who has left'} {actions[e.action] ?? e.action.replace(/-/g, ' ')}
        </Small>
      ))}

      <Heading>The school's data</Heading>
      <Button label="Download the school's data" kind="secondary" onPress={exportData} />
      {confirmDelete ? (
        <Reveal>
          <Notice role="alert">
            This deletes {dash.org.name}: every class, every pupil's and every member of staff's account, and all their answers, for good. It can't be undone.
          </Notice>
          <Field label={`Type "${dash.org.name}" to confirm`} value={deleteName} onChangeText={setDeleteName} autoCorrect={false} autoCapitalize="none" />
          <Button label="Delete the school" kind="danger" onPress={deleteSchool} disabled={busy || deleteName.trim() !== dash.org.name} />
          <Button label="Keep the school" kind="secondary" onPress={() => { setConfirmDelete(false); setDeleteName(''); }} />
        </Reveal>
      ) : (
        <Button label="Delete the school" kind="secondary" onPress={() => setConfirmDelete(true)} />
      )}
    </Screen>
  );
}
