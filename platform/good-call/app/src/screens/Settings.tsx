import { useState } from 'react';
import { Body, Button, Field, Heading, Notice, Reveal, Screen, Small, Status, Title } from '../ui';
import { client, clearProfile, messageFor, type Profile } from '../api';
import { saveText, today } from '../files';

export function Settings({ profile, onBack, onSignedOut }: { profile: Profile; onBack: () => void; onSignedOut: () => void }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  /** Answers still on this phone, not yet sent to the class: lost if a pupil signs out now. */
  const [unsent, setUnsent] = useState(0);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [current, setCurrent] = useState('');
  const [password, setPassword] = useState('');

  async function leave() {
    setBusy(true);
    await client.signOut();
    await clearProfile();
    onSignedOut();
  }

  /** Before a pupil confirms signing out: sends what it can, and counts what is still waiting. */
  async function askToLeave() {
    setConfirmDelete(false);
    setConfirmLeave(true);
    const result = await client.flush().catch(() => null);
    setUnsent(result ? result.waiting : (await client.pending()).length);
  }

  async function exportData() {
    setMessage('');
    try {
      const res = await client.request('GET', '/v1/me/export');
      if (res.status !== 200) throw new Error();
      await saveText(`good-call-my-data-${today()}.json`, JSON.stringify(res.data, null, 2), 'application/json');
    } catch {
      setMessage("Couldn't get your data. Check your connection and try again.");
    }
  }

  async function deleteAccount() {
    setBusy(true);
    setMessage('');
    try {
      const res = await client.request('DELETE', '/v1/me');
      if (res.status !== 204) throw new Error(res.data?.error ?? 'failed');
      await client.forget();
      await clearProfile();
      onSignedOut();
    } catch (e) {
      setBusy(false);
      setMessage(messageFor(e, "Couldn't delete your account. Check your connection and try again."));
    }
  }

  async function changePassword() {
    if (password.length < 10) return setMessage('Use a new password of at least 10 characters.');
    setBusy(true);
    setMessage('');
    try {
      const res = await client.request('PATCH', '/v1/me/password', { current, password });
      if (res.status !== 200) throw new Error(res.data?.error ?? 'failed');
      // This device stays signed in; every other one is signed out.
      await client.setSession(res.data.token, res.data.refreshToken);
      setCurrent('');
      setPassword('');
      setMessage('Password changed. Any other devices signed in as you have been signed out.');
    } catch (e) {
      const wrong = e instanceof Error && e.message === 'invalid_credentials';
      setMessage(wrong ? "That isn't your current password. Check it and try again." : messageFor(e, "Couldn't change your password. Try again."));
    } finally {
      setBusy(false);
    }
  }

  const deletion = confirmDelete ? (
    <Reveal>
      <Notice role="alert">
        {profile.mode === 'staff'
          ? "This deletes your account for good. Your classes stay with the school, for an admin to manage. It can't be undone."
          : "This deletes your account and your answers for good. It can't be undone."}
      </Notice>
      <Button label="Delete my account" kind="danger" onPress={deleteAccount} disabled={busy} />
      <Button label="Keep my account" kind="secondary" onPress={() => setConfirmDelete(false)} />
    </Reveal>
  ) : (
    <Button label="Delete my account" kind="secondary" onPress={() => { setConfirmLeave(false); setConfirmDelete(true); }} />
  );

  return (
    <Screen
      footer={
        <>
          {message ? <Status message={message} onDismiss={() => setMessage('')} /> : null}
          <Button label="Back" kind="secondary" onPress={onBack} />
        </>
      }
    >
      <Title>Settings</Title>
      {profile.mode === 'trial' ? (
        <>
          <Body>You're trying Good Call. Nothing about you is saved, and your answers stay on this screen.</Body>
          <Button label="Leave the trial" kind="secondary" onPress={leave} disabled={busy} />
        </>
      ) : profile.mode === 'staff' ? (
        <>
          <Body>
            Signed in as {profile.name}
            {profile.orgName ? `, ${profile.orgName}` : ''}.
          </Body>
          <Heading>Change your password</Heading>
          <Field label="Current password" value={current} onChangeText={setCurrent} secureTextEntry autoCapitalize="none" autoComplete="current-password" textContentType="password" />
          <Field label="New password" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" autoComplete="new-password" textContentType="password" onSubmit={() => !busy && current && password && changePassword()} />
          <Small>At least 10 characters.</Small>
          <Button label="Change my password" kind="secondary" onPress={changePassword} disabled={busy || !current || !password} />
          <Heading>Your account</Heading>
          <Button label="Sign out" kind="secondary" onPress={leave} disabled={busy} />
          {deletion}
        </>
      ) : (
        <>
          <Body>Signed in as {profile.name}.</Body>
          <Heading>Your data</Heading>
          <Body muted>Your teacher can see whether you've started, and how many in your class have finished each episode. Your own answers are only shown to them as part of the whole class, unless your school has chosen otherwise.</Body>
          <Button label="Download my data" kind="secondary" onPress={exportData} />
          {/* A pupil has no password, so signing out can't be undone. */}
          {confirmLeave ? (
            <Reveal>
              {unsent > 0 ? (
                <Notice role="alert">
                  {unsent === 1 ? "1 answer hasn't" : `${unsent} answers haven't`} reached your class yet. If you sign out now,{' '}
                  {unsent === 1 ? 'it will' : 'they will'} be lost. Connect to the internet and come back here first: {unsent === 1 ? 'it' : 'they'} will be sent.
                </Notice>
              ) : null}
              <Notice role="alert">You can't sign back in to this account. To use Good Call again, you'd join with your class code and start again from the beginning.</Notice>
              <Button label="Sign out" kind="danger" onPress={leave} disabled={busy} />
              <Button label="Stay signed in" kind="secondary" onPress={() => setConfirmLeave(false)} />
            </Reveal>
          ) : (
            <Button label="Sign out" kind="secondary" onPress={askToLeave} />
          )}
          {deletion}
        </>
      )}
    </Screen>
  );
}
