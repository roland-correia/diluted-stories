// Keeps a sign-in in the phone's secure storage (the iPhone's Keychain, Android's
// Keystore) and everything else in the app's ordinary storage. Written without React
// Native so the tests can run it; app/src/storage.ts gives it the real two.
//
// - A sign-in saved by an earlier version of the app moves across the first time it is
//   read, so nobody has to sign in again.
// - If the phone's secure storage won't take a sign-in, ordinary storage keeps it, and
//   the next read tries to move it again. Losing it would sign a pupil out in class.
// - The iPhone keeps the Keychain when an app is deleted. A sign-in left by an earlier
//   install is removed the first time a new one opens, so deleting the app signs out.

import type { KeyValue } from './sync.ts';

const INSTALLED_KEY = 'gc-installed';

export function secureStorage({ plain, secure, keys }: { plain: KeyValue; secure: KeyValue; keys: readonly string[] }): KeyValue {
  const secret = new Set(keys);
  // One thing at a time, so moving a sign-in across can't undo one being saved.
  let queue: Promise<unknown> = Promise.resolve();
  const inTurn = <T>(run: () => Promise<T>): Promise<T> => {
    const mine = queue.then(run, run);
    queue = mine.catch(() => undefined);
    return mine;
  };

  let checked = false;
  /** Once each time the app opens, before the first sign-in is read or saved. */
  async function firstOpen() {
    if (checked) return;
    if (!(await plain.getItem(INSTALLED_KEY))) {
      for (const key of keys) await secure.removeItem(key).catch(() => undefined);
      await plain.setItem(INSTALLED_KEY, '1');
    }
    checked = true;
  }

  /** Saves in secure storage, or in ordinary storage if it can't. Only one of the two ever holds it. */
  async function save(key: string, value: string) {
    try {
      await secure.setItem(key, value);
    } catch {
      await plain.setItem(key, value);
      return;
    }
    await plain.removeItem(key);
  }

  return {
    getItem: (key) => {
      if (!secret.has(key)) return plain.getItem(key);
      return inTurn(async () => {
        await firstOpen();
        // Ordinary storage first: anything there is from an earlier version, or newer than what secure storage has.
        const waiting = await plain.getItem(key);
        if (waiting !== null) {
          await save(key, waiting);
          return waiting;
        }
        return secure.getItem(key);
      });
    },
    setItem: (key, value) => {
      if (!secret.has(key)) return plain.setItem(key, value);
      return inTurn(async () => {
        await firstOpen();
        await save(key, value);
      });
    },
    removeItem: (key) => {
      if (!secret.has(key)) return plain.removeItem(key);
      return inTurn(async () => {
        await firstOpen();
        await plain.removeItem(key);
        await secure.removeItem(key);
      });
    },
  };
}
