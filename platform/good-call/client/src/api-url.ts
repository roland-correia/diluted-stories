// Which API an app build talks to. While developing, the default is the local
// server. A release build has no default and must use HTTPS, so a build made
// without the setting fails on opening instead of quietly calling localhost.

export function apiUrl(setting: string | undefined, dev: boolean): string {
  if (setting) {
    if (!dev && !setting.startsWith('https://')) {
      throw new Error('EXPO_PUBLIC_API_URL must start with https:// in a release build.');
    }
    return setting;
  }
  if (dev) return 'http://localhost:8787';
  throw new Error('EXPO_PUBLIC_API_URL is not set. Set it for this build profile before building.');
}
