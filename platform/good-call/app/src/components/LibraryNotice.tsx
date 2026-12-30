// What a screen of courses says while they are on their way, or when they can't be
// fetched, so it never looks empty without a reason.

import { View } from 'react-native';
import { useLibrary } from '../library';
import { Button, Notice } from '../ui';

export function LibraryNotice() {
  const library = useLibrary();
  const empty = library.courses.length === 0;
  if (library.status === 'loading') return empty ? <Notice>Loading your courses…</Notice> : null;
  // Offline with an earlier copy of the courses, everything still works.
  if (library.status === 'error' || (library.status === 'offline' && empty)) {
    return (
      <View style={{ gap: 10 }}>
        <Notice role="alert">{library.status === 'offline' ? "You're offline. Connect to load your courses." : "Couldn't load your courses. Try again."}</Notice>
        <Button kind="secondary" label="Try again" onPress={library.reload} />
      </View>
    );
  }
  return null;
}
