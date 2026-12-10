// Metro, Expo's bundler. Also watches ../client, where the sync client lives, so
// the app and the server's tests share one copy of it.
const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.watchFolders = [...(config.watchFolders ?? []), path.resolve(__dirname, '../client')];

module.exports = config;
