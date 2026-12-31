// Choosing a character at the start, as on the website's opening screen: for the free
// version after a name and a date of birth, and for a pupil once they have joined. Nobody is
// picked for them. It can be changed on Profile at any time.

import { useState } from 'react';
import { View } from 'react-native';
import { Faces } from '../components/Character';
import { useTheme } from '../theme';
import { Button, Notice, Screen, T } from '../ui';

export function Choose({ busy, onDone }: { busy?: boolean; onDone: (cast: string) => void }) {
  const t = useTheme();
  const [cast, setCast] = useState<string>();
  const [error, setError] = useState('');
  return (
    <Screen
      footer={
        <>
          {error ? <Notice role="alert">{error}</Notice> : null}
          <Button label={busy ? 'Starting…' : 'Start'} disabled={busy} onPress={() => (cast ? onDone(cast) : setError('Tap the one you like.'))} />
        </>
      }
    >
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: t.rem * 1.1 }}>
        <T size="xl" w={700} lh={1.2} align="center" header>
          Choose your character
        </T>
        <Faces cast={cast} onChange={(id) => (setCast(id), setError(''))} />
      </View>
    </Screen>
  );
}
