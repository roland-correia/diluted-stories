// What a list of modules says while they are on their way, or when they can't be
// fetched, so it never looks empty without a reason.

import { View } from 'react-native';
import { useLibrary } from '../library';
import { Button, Notice } from '../ui';

export function LibraryNotice() {
  const library = useLibrary();
  const empty = library.modules.length === 0;
  if (library.status === 'loading') return empty ? <Notice>Loading…</Notice> : null;
  // Offline with an earlier copy, everything still works.
  if (library.status === 'error' || (library.status === 'offline' && empty)) {
    return (
      <View style={{ gap: 10 }}>
        <Notice role="alert">{library.status === 'offline' ? "You're offline. Connect to load your modules." : "Your modules couldn't be loaded."}</Notice>
        <Button kind="secondary" label="Try again" onPress={library.reload} />
      </View>
    );
  }
  if (library.missing > 0) return <Notice>Your school has more for you. Update the app to see it.</Notice>;
  return null;
}
