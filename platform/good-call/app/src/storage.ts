// Where the app keeps things on this device: a sign-in in the phone's secure storage,
// and everything else in the app's own. The web version has no secure storage, so a
// sign-in there stays in the browser's.

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { secureStorage } from '../../client/src/secure-storage';
import { SIGN_IN_KEYS, type KeyValue } from '../../client/src/sync';

// Readable once the phone has been unlocked after starting, and never copied to another
// phone or a backup.
const options: SecureStore.SecureStoreOptions = { keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY };

const secure: KeyValue = {
  getItem: (key) => SecureStore.getItemAsync(key, options),
  setItem: (key, value) => SecureStore.setItemAsync(key, value, options),
  removeItem: (key) => SecureStore.deleteItemAsync(key, options),
};

export const storage: KeyValue = Platform.OS === 'web' ? AsyncStorage : secureStorage({ plain: AsyncStorage, secure, keys: SIGN_IN_KEYS });
