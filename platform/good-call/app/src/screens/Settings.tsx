import { useState } from 'react';
import { Share } from 'react-native';
import { Body, Button, Heading, Notice, Screen, Title } from '../ui';
import { client, clearProfile, type Profile } from '../api';

export function Settings({ profile, onBack, onSignedOut }: { profile: Profile; onBack: () => void; onSignedOut: () => void }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function leave() {
    setBusy(true);
    await client.signOut();
    await clearProfile();
    onSignedOut();
  }

  async function exportData() {
    setMessage('');
    try {
      const res = await client.request('GET', '/v1/me/export');
      if (res.status !== 200) throw new Error();
      await Share.share({ title: 'My Good Call data', message: JSON.stringify(res.data, null, 2) });
    } catch {
      setMessage("Couldn't get your data. Check your connection and try again.");
    }
  }

  async function deleteAccount() {
    setBusy(true);
    setMessage('');
    try {
      const res = await client.request('DELETE', '/v1/me');
      if (res.status !== 204) throw new Error();
      await client.signOut();
      await clearProfile();
      onSignedOut();
    } catch {
      setBusy(false);
      setMessage("Couldn't delete your account. Check your connection and try again.");
    }
  }

  return (
    <Screen footer={<Button label="Back" kind="secondary" onPress={onBack} />}>
      <Title>Settings</Title>
      {profile.mode === 'trial' ? (
        <>
          <Body>You're trying Good Call. Nothing about you is saved, and your answers stay on this screen.</Body>
          <Button label="Leave the trial" kind="secondary" onPress={leave} disabled={busy} />
        </>
      ) : (
        <>
          <Body>Signed in as {profile.name}.</Body>
          <Heading>Your data</Heading>
          <Body muted>Your teacher can see whether you've started, and how many in your class have finished each episode. Your own answers are only shown to them as part of the whole class, unless your school has chosen otherwise.</Body>
          <Button label="Download my data" kind="secondary" onPress={exportData} />
          <Button label="Sign out" kind="secondary" onPress={leave} disabled={busy} />
          {confirmDelete ? (
            <>
              <Notice role="alert">This deletes your account and your answers for good. It can't be undone.</Notice>
              <Button label="Delete my account" onPress={deleteAccount} disabled={busy} />
              <Button label="Keep my account" kind="secondary" onPress={() => setConfirmDelete(false)} />
            </>
          ) : (
            <Button label="Delete my account" kind="secondary" onPress={() => setConfirmDelete(true)} />
          )}
        </>
      )}
      {message ? <Notice role="alert">{message}</Notice> : null}
    </Screen>
  );
}
