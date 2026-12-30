// The website's look (apps/good-call/src/styles/global.css), and the reading settings
// that change it ("Aa"): text size, spacing, alignment, background, read-aloud voice
// and breaks. Saved on this device under gc-settings, with the same values the website
// saves, so the two read the same.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform, useColorScheme, useWindowDimensions } from 'react-native';
import { textScale, textSize } from '../../client/src/text-scale';
import { isSection } from './website';

const ANDROID = Platform.OS === 'android';

// ---------------------------------------------------------------- colours

const light = {
  ground: '#f4f1e8',
  surface: '#ffffff',
  surface2: '#ebe7da',
  ink: '#0d1a12',
  muted: '#46564c',
  line: '#d3d8ca',
  accent: '#005c4c',
  accentInk: '#ffffff',
  blue: '#2b5f88',
  gold: '#75560b',
  goldSoft: '#f3e6bf',
  glow: 'rgba(0, 92, 76, 0.16)',
  best: { bg: '#e1f3e8', ink: '#0f4a2c', line: '#8fcba6' },
  okay: { bg: '#fff1d6', ink: '#6b3f00', line: '#e4c87f' },
  risky: { bg: '#fde8e4', ink: '#7a1d12', line: '#e6a79e' },
};

type Palette = typeof light;

const dark: Palette = {
  ground: '#08100b',
  surface: '#111c15',
  surface2: '#19271f',
  ink: '#eef3ec',
  muted: '#a9b8ad',
  line: '#263a2d',
  accent: '#58c9a8',
  accentInk: '#04140f',
  blue: '#8fb8e3',
  gold: '#e2c068',
  goldSoft: '#2c2410',
  glow: 'rgba(0, 66, 37, 0.55)',
  best: { bg: '#12301f', ink: '#a3e2bb', line: '#245c3d' },
  okay: { bg: '#2a2110', ink: '#f3c77a', line: '#57431c' },
  risky: { bg: '#371714', ink: '#f6b5ac', line: '#6d2c25' },
};

/** Cream: always light, on warm paper. */
const cream: Palette = { ...light, ground: '#f7f0df', surface: '#fffbf0', surface2: '#efe5cc', ink: '#1d1b16', muted: '#4a4636', line: '#dbd1b5' };
/** Soft: always light, on a calm blue-grey. */
const soft: Palette = { ...light, ground: '#edf2f3', surface: '#fbfdfd', surface2: '#dfe8ea', line: '#ccd8db' };

/** `a` mixed into `b`, as CSS's color-mix(in srgb, a pct%, b). Both as #rrggbb. */
export function mix(a: string, pct: number, b: string): string {
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [x, y] = [rgb(a), rgb(b)];
  return `#${x.map((v, i) => Math.round(v * (pct / 100) + y[i] * (1 - pct / 100)).toString(16).padStart(2, '0')).join('')}`;
}

/** The brand's greens, the same in every background. */
export const brand = { brg4: '#050602', brg: '#004225', alpine: '#005c4c' };

// ---------------------------------------------------------------- reading settings

export interface ReadingSettings {
  size: 'sm' | 'md' | 'lg';
  space: 'normal' | 'roomy';
  align: 'left' | 'justify';
  bg: 'auto' | 'soft' | 'cream' | 'dark';
  voice: 'natural' | 'device';
  breaks: 'module' | '15' | '25' | 'off';
  /** Still stops movement, as the device's own reduced motion setting does. */
  motion: 'gentle' | 'still';
  /** Points, streaks, the daily goal and achievements: shown or hidden. They are counted either way. */
  rewards: 'show' | 'hide';
  /** Sections switched off under "What you see": their ids, with spaces between, as the website saves them. */
  off: string;
}

const allowed: { [K in Exclude<keyof ReadingSettings, 'off'>]: ReadingSettings[K][] } = {
  size: ['sm', 'md', 'lg'],
  space: ['normal', 'roomy'],
  align: ['left', 'justify'],
  bg: ['auto', 'soft', 'cream', 'dark'],
  voice: ['natural', 'device'],
  breaks: ['module', '15', '25', 'off'],
  motion: ['gentle', 'still'],
  rewards: ['show', 'hide'],
};

export const defaultSettings: ReadingSettings = { size: 'md', space: 'normal', align: 'left', bg: 'auto', voice: 'natural', breaks: 'module', motion: 'gentle', rewards: 'show', off: '' };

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
  const phoneScale = textScale(useWindowDimensions().fontScale);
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
      accentSoft: mix(palette.accent, 14, palette.ground),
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
    accentSoft: mix(light.accent, 14, light.ground),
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

export const calls = {
  best: { label: 'Good call', mark: '✓' },
  okay: { label: 'Could be better', mark: '~' },
  risky: { label: 'Not the best call', mark: '!' },
} as const;
