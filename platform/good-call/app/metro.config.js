// Metro, Expo's bundler. Also watches ../client, where the sync client lives, so
// the app and the server's tests share one copy of it, and the website's own source
// (apps/good-call/src), so the app runs the website's rules for points, streaks,
// achievements and calendar reminders from the same files, not a copy.
const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.watchFolders = [...(config.watchFolders ?? []), path.resolve(__dirname, '../client'), path.resolve(__dirname, '../../../apps/good-call/src')];

module.exports = config;
