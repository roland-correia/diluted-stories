// The website's colours (apps/good-call/src/styles/global.css), light and dark.

import { useColorScheme } from 'react-native';

const light = {
  ground: '#f4f1e8',
  surface: '#ffffff',
  ink: '#0d1a12',
  muted: '#46564c',
  line: '#d3d8ca',
  accent: '#005c4c',
  accentInk: '#ffffff',
  best: { bg: '#e1f3e8', ink: '#0f4a2c', line: '#8fcba6' },
  okay: { bg: '#fff1d6', ink: '#6b3f00', line: '#e4c87f' },
  risky: { bg: '#fde8e4', ink: '#7a1d12', line: '#e6a79e' },
};

const dark: typeof light = {
  ground: '#08100b',
  surface: '#111c15',
  ink: '#eef3ec',
  muted: '#a9b8ad',
  line: '#263a2d',
  accent: '#58c9a8',
  accentInk: '#04140f',
  best: { bg: '#12301f', ink: '#a3e2bb', line: '#245c3d' },
  okay: { bg: '#2a2110', ink: '#f3c77a', line: '#57431c' },
  risky: { bg: '#371714', ink: '#f6b5ac', line: '#6d2c25' },
};

export type Theme = typeof light;

export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}

export const calls = {
  best: { label: 'Good call', mark: '✓' },
  okay: { label: 'Could be better', mark: '~' },
  risky: { label: 'Not the best call', mark: '!' },
} as const;
