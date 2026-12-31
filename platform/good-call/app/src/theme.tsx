// The website's look (apps/good-call/src/styles/global.css), and the reading settings
// that change it ("Aa"): text size, spacing, alignment, background, read-aloud voice
// and breaks. Saved on this device under gc-settings, with the same values the website
// saves, so the two read the same.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform, useColorScheme, useWindowDimensions } from 'react-native';
import { textScale, textSize } from '../../client/src/text-scale';
import { isSection, spaceOf, type SpaceId } from './website';

const ANDROID = Platform.OS === 'android';

/** The text size chosen in the phone's settings. In a browser it's the browser's own, which React Native for the web leaves out. */
export function useTextScale(): number {
  const { fontScale } = useWindowDimensions();
  return textScale(Platform.OS === 'web' ? parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 : fontScale);
}

// ---------------------------------------------------------------- colours

const light = {
  ground: '#f6f7f4',
  surface: '#ffffff',
  surface2: '#e9ede8',
  ink: '#14201b',
  muted: '#52605a',
  line: '#dce2dc',
  accent: '#0a7a57',
  accentInk: '#ffffff',
  gold: '#7a5800',
  goldSoft: '#f7ebc8',
  best: { bg: '#e2f4ea', ink: '#0d4a30', line: '#8fcdaa' },
  okay: { bg: '#fff2d9', ink: '#6b3f00', line: '#e6cb88' },
  risky: { bg: '#fdeae6', ink: '#7a1d12', line: '#e8ada4' },
};

type Palette = typeof light;

const dark: Palette = {
  ground: '#0f1413',
  surface: '#181e1d',
  surface2: '#222a28',
  ink: '#f2f5f3',
  muted: '#a7b3ae',
  line: '#2e3836',
  accent: '#5fddb0',
  accentInk: '#06231a',
  gold: '#f2c94c',
  goldSoft: '#332a10',
  best: { bg: '#14301f', ink: '#a3e6c1', line: '#2a6446' },
  okay: { bg: '#2d2410', ink: '#f5cc80', line: '#5c481e' },
  risky: { bg: '#3a1916', ink: '#f8b9b0', line: '#71312a' },
};

/** Cream: always light, on warm paper. */
const cream: Palette = { ...light, ground: '#f8f1e1', surface: '#fffcf3', surface2: '#efe6cf', ink: '#1d1b16', muted: '#575140', line: '#ddd3b9' };

/** Soft: always light, on a cool grey that glares less than white. */
const soft: Palette = { ...light, ground: '#edf2f3', surface: '#fbfdfd', surface2: '#dfe8ea', line: '#ccd8db' };

/** `a` mixed into `b`, as CSS's color-mix(in srgb, a pct%, b). Both as #rrggbb. */
export function mix(a: string, pct: number, b: string): string {
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [x, y] = [rgb(a), rgb(b)];
  return `#${x.map((v, i) => Math.round(v * (pct / 100) + y[i] * (1 - pct / 100)).toString(16).padStart(2, '0')).join('')}`;
}

// ---------------------------------------------------------------- reading settings

export interface ReadingSettings {
  size: 'sm' | 'md' | 'lg';
  space: 'normal' | 'roomy';
  align: 'left' | 'justify';
  bg: 'auto' | 'soft' | 'cream' | 'dark';
  voice: 'natural' | 'device';
  /** Minutes between offers of a break. */
  breaks: 'off' | '15' | '25';
  /** Still stops movement, as the device's own reduced motion setting does. */
  motion: 'gentle' | 'still';
  /** Points, streaks, the daily goal and achievements: shown or hidden. They are counted either way. */
  rewards: 'show' | 'hide';
  /** Sections switched off under "Sections": their ids, with spaces between, as the website saves them. */
  off: string;
}

const allowed: { [K in Exclude<keyof ReadingSettings, 'off'>]: ReadingSettings[K][] } = {
  size: ['sm', 'md', 'lg'],
  space: ['normal', 'roomy'],
  align: ['left', 'justify'],
  bg: ['auto', 'soft', 'cream', 'dark'],
  voice: ['natural', 'device'],
  breaks: ['off', '15', '25'],
  motion: ['gentle', 'still'],
  rewards: ['show', 'hide'],
};

export const defaultSettings: ReadingSettings = { size: 'md', space: 'normal', align: 'left', bg: 'auto', voice: 'natural', breaks: 'off', motion: 'gentle', rewards: 'show', off: '' };

export const SETTINGS_KEY = 'gc-settings';

/** Only values the website also allows, so a bad or old save falls back to the default. */
export function cleanSettings(saved: unknown): ReadingSettings {
  const out = { ...defaultSettings };
  if (saved && typeof saved === 'object') {
    for (const key of Object.keys(allowed) as (keyof typeof allowed)[]) {
      const value = (saved as Record<string, unknown>)[key];
      if ((allowed[key] as unknown[]).includes(value)) (out as Record<string, unknown>)[key] = value;
    }
    out.off = String((saved as Record<string, unknown>).off ?? '').split(' ').filter(isSection).join(' ');
  }
  return out;
}

// ---------------------------------------------------------------- the theme

/** The website's type scale, in rem. */
export const scale = { xs: 0.75, sm: 0.875, base: 1, md: 1.125, lg: 1.25, xl: 1.5, '2xl': 1.875, '3xl': 2.25 } as const;
export type Size = keyof typeof scale;
export type Weight = 300 | 400 | 500 | 600 | 700 | 800;

const families: Record<Weight, string> = {
  300: 'Lexend_300Light',
  400: 'Lexend_400Regular',
  500: 'Lexend_500Medium',
  600: 'Lexend_600SemiBold',
  700: 'Lexend_700Bold',
  800: 'Lexend_800ExtraBold',
};

export interface Theme extends Palette {
  scheme: 'light' | 'dark';
  /** The accent, faintly, on the background: for chosen options and soft highlights. */
  accentSoft: string;
  settings: ReadingSettings;
  /** One rem, in points: 18 by default, as on the website (16 smaller, 21 larger). */
  rem: number;
  /** Line height, as a multiple of the font size. */
  lh: number;
  /** Letter spacing, in em. */
  ls: number;
  /** True when the device asks for reduced motion, or Still is chosen under Aa: then nothing moves. */
  reduced: boolean;
  /** True once Lexend has loaded; until then the system font stands in. */
  fonts: boolean;
  /** How much the phone's own text size setting enlarges text: 1 normally, 2 at most. */
  scale: number;
  size: (s: Size) => number;
  /** Letters `px` points high at the default reading size, grown to suit the reader, and their line. */
  text: (px: number, lineHeight?: number) => { fontSize: number; lineHeight: number };
  font: (w: Weight) => { fontFamily?: string; fontWeight?: '300' | '400' | '500' | '600' | '700' | '800' };
}

interface ThemeState {
  theme: Theme;
  settings: ReadingSettings;
  setSetting: <K extends keyof ReadingSettings>(key: K, value: ReadingSettings[K]) => void;
}

const ThemeContext = createContext<ThemeState | null>(null);

export function ThemeProvider({ children, fonts }: { children: ReactNode; fonts: boolean }) {
  const system = useColorScheme();
  const phoneScale = useTextScale();
  const [settings, setSettings] = useState<ReadingSettings>(defaultSettings);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(SETTINGS_KEY)
      .then((raw) => setSettings(cleanSettings(raw ? JSON.parse(raw) : null)))
      .catch(() => undefined);
    AccessibilityInfo.isReduceMotionEnabled()
      .then(setReduced)
      .catch(() => undefined);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => sub.remove();
  }, []);

  const setSetting = useCallback(<K extends keyof ReadingSettings>(key: K, value: ReadingSettings[K]) => {
    setSettings((current) => {
      const next = { ...current, [key]: value };
      AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next)).catch(() => undefined);
      return next;
    });
  }, []);

  const theme = useMemo<Theme>(() => {
    const isDark = settings.bg === 'dark' || (settings.bg === 'auto' && system === 'dark');
    const palette = settings.bg === 'cream' ? cream : settings.bg === 'soft' ? soft : isDark ? dark : light;
    const rem = settings.size === 'sm' ? 16 : settings.size === 'lg' ? 21 : 18;
    return {
      ...palette,
      scheme: isDark ? 'dark' : 'light',
      accentSoft: mix(palette.accent, 12, palette.ground),
      settings,
      rem,
      lh: settings.space === 'roomy' ? 2 : 1.65,
      ls: settings.space === 'roomy' ? 0.05 : 0.01,
      reduced: reduced || settings.motion === 'still',
      fonts,
      scale: phoneScale,
      text: (px, lineHeight = 1.3) => textSize((px * rem) / 16, lineHeight, phoneScale, ANDROID),
      size: (s) => Math.round(scale[s] * rem * 10) / 10,
      font: (w) => (fonts ? { fontFamily: families[w] } : { fontWeight: String(w) as '400' }),
    };
  }, [settings, system, reduced, fonts, phoneScale]);

  const value = useMemo(() => ({ theme, settings, setSetting }), [theme, settings, setSetting]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** The current look. Outside the provider (in tests), the default light theme. */
export function useTheme(): Theme {
  const state = useContext(ThemeContext);
  if (state) return state.theme;
  return {
    ...light,
    scheme: 'light',
    accentSoft: mix(light.accent, 12, light.ground),
    settings: defaultSettings,
    rem: 18,
    lh: 1.65,
    ls: 0.01,
    reduced: true,
    fonts: false,
    scale: 1,
    text: (px, lineHeight = 1.3) => textSize((px * 18) / 16, lineHeight, 1, ANDROID),
    size: (s) => scale[s] * 18,
    font: (w) => ({ fontWeight: String(w) as '400' }),
  };
}

export function useSettings() {
  const state = useContext(ThemeContext);
  if (!state) throw new Error('useSettings needs the ThemeProvider');
  return { settings: state.settings, setSetting: state.setSetting };
}

/** A space's colour on the current background, and what reads on top of it. Without a space, the accent. */
export function hue(t: Theme, space?: SpaceId): { c: string; ink: string } {
  if (!space) return { c: t.accent, ink: t.accentInk };
  return { c: spaceOf(space).colour[t.scheme], ink: t.scheme === 'dark' ? '#10171a' : '#ffffff' };
}

export const calls = {
  best: { label: 'Good call', mark: '✓' },
  okay: { label: 'Could be better', mark: '~' },
  risky: { label: 'Not the best call', mark: '!' },
} as const;
