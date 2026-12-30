// The website's drawn pieces: the Good Call mark and wordmark, the line icons, and a
// helper for gentle looping movement that stays still when the device asks for
// reduced motion.

import { useEffect, useRef } from 'react';
import { Animated, Easing, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { SvgXml } from 'react-native-svg';
import { brand, useTheme } from '../theme';
import { T } from '../ui';

// ---------------------------------------------------------------- movement

/** How long a movement plays before it settles, in ms. */
const PLAYS_FOR = 20_000;

/**
 * A value that runs 0 → 1 → 0, over `ms` there and back, or `ms` each way with
 * `alternate`. After about 20 seconds it settles at 0 until the screen is next opened:
 * a phone redraws its whole screen for even the smallest movement, which would drain
 * the battery of one left open. Stays at 0 with reduced motion.
 */
export function useLoop(ms: number, { delay = 0, alternate = false }: { delay?: number; alternate?: boolean } = {}) {
  const t = useTheme();
  const value = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (t.reduced) {
      value.setValue(0);
      return;
    }
    const half = alternate ? ms : ms / 2;
    const easing = Easing.inOut(Easing.ease);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(value, { toValue: 1, duration: half, easing, useNativeDriver: true }),
        Animated.timing(value, { toValue: 0, duration: half, easing, useNativeDriver: true }),
      ]),
      { iterations: Math.max(1, Math.round(PLAYS_FOR / (half * 2))) },
    );
    const timer = setTimeout(() => loop.start(), delay);
    return () => {
      clearTimeout(timer);
      loop.stop();
    };
  }, [t.reduced, ms, delay, alternate, value]);
  return value;
}

// ---------------------------------------------------------------- the mark

export const BUBBLE = 'M18 10 H46 A10 10 0 0 1 56 20 V36 A10 10 0 0 1 46 46 H28 L18 55 V46 A10 10 0 0 1 8 36 V20 A10 10 0 0 1 18 10 Z';
export const TICK = 'M21 28.5 L28.5 36 L43 21';
/** The lengths of the two paths, for drawing them on. */
export const BUBBLE_LENGTH = 164;
export const TICK_LENGTH = 32;

/** The speech bubble with a tick, in the accent colour. */
export function Mark({ size = 28, color }: { size?: number; color?: string }) {
  const t = useTheme();
  const c = color ?? t.accent;
  return (
    <View style={{ width: size, height: size }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" pointerEvents="none">
      <Svg width={size} height={size} viewBox="0 0 64 64">
        <Path d={BUBBLE} fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
        <Path d={TICK} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

/** "Good Call", with the mark: Good light, Call bold. The name alone goes to screen readers. */
export function Wordmark({ compact }: { compact?: boolean }) {
  const t = useTheme();
  const size = compact ? t.rem * 1.0 : t.rem * 1.3;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: compact ? 7 : 9 }} accessible accessibilityLabel="Good Call">
      <Mark size={compact ? 24 : 28} />
      <T size="base" w={300} lh={1} style={{ fontSize: size, lineHeight: size * 1.15 }}>
        Good{' '}
        <T size="base" w={700} lh={1} style={{ fontSize: size, lineHeight: size * 1.15 }}>
          Call
        </T>
      </T>
    </View>
  );
}

/** The floating brand button in the tab bar: dark green, with a mint tick. */
export function BrandMark({ current }: { current?: boolean }) {
  const t = useTheme();
  const float = useLoop(3400);
  const y = float.interpolate({ inputRange: [0, 1], outputRange: [0, -4] });
  return (
    <Animated.View
      style={{
        width: t.rem * 2.6,
        height: t.rem * 2.6,
        borderRadius: 14,
        overflow: 'hidden',
        transform: [{ translateY: y }],
        borderWidth: 3,
        borderColor: current ? t.accent : 'rgba(0, 92, 76, 0.3)',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Svg style={{ position: 'absolute', top: -3, left: -3 }} width={t.rem * 2.6} height={t.rem * 2.6} viewBox="0 0 100 100" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="brandBg" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={brand.alpine} />
            <Stop offset="1" stopColor={brand.brg} />
          </LinearGradient>
        </Defs>
        <Path d="M0 0H100V100H0Z" fill="url(#brandBg)" />
      </Svg>
      <View style={{ position: 'relative', zIndex: 1 }}>
        <Svg width={t.rem * 1.7} height={t.rem * 1.7} viewBox="0 0 64 64">
          <Path d={BUBBLE} fill="#062018" />
          <Path d={TICK} fill="none" stroke="#8ff0d2" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      </View>
    </Animated.View>
  );
}

// ---------------------------------------------------------------- icons

/** The website's line icons, each drawn on a 24 x 24 grid. */
export const icons = {
  home: '<path d="M4 11.5L12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
  explore: '<circle cx="11" cy="11" r="6.2"/><path d="M15.6 15.6L20 20"/>',
  spaces:
    '<rect x="4" y="4.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4.5" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><path d="M16.75 13.6v6.3M13.6 16.75h6.3"/>',
  profile: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c0-4 3.2-6.5 7-6.5s7 2.5 7 6.5"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.6 1.2 2.6 2.3 2.8C10.8 8.6 11.4 5.6 12 3z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  stop: '<path d="M8 6v12M16 6v12"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  bookmark: '<path d="M6.5 4h11v16l-5.5-4-5.5 4z"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  external: '<path d="M14 5h5v5M19 5l-8 8M17 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 4 18.5v-10A1.5 1.5 0 0 1 5.5 7H10"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
} as const;

export type IconName = keyof typeof icons;

/** A line icon. `svg` takes any inside of a 24 x 24 icon (the achievements' pictures, say). */
export function Icon({
  name,
  svg,
  size = 22,
  color,
  width = 2,
  fill = 'none',
  style,
}: {
  name?: IconName;
  svg?: string;
  size?: number;
  color?: string;
  width?: number;
  fill?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const t = useTheme();
  const c = color ?? t.ink;
  const inner = (svg ?? (name ? icons[name] : '')).replace(/currentColor/g, c);
  const xml = `<svg viewBox="0 0 24 24"><g fill="${fill}" stroke="${c}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
  return (
    <View style={[{ width: size, height: size }, style]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" pointerEvents="none">
      <SvgXml xml={xml} width={size} height={size} />
    </View>
  );
}

/** The points coin, as in the website's chips. */
export function Coin({ size = 20 }: { size?: number }) {
  const t = useTheme();
  return (
    <View style={{ width: size, height: size }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" pointerEvents="none">
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={8} fill={t.goldSoft} stroke={t.gold} strokeWidth={1.8} />
      <Path
        d="M12 8v8M9.5 10.2c0-1.2 1.1-2 2.5-2s2.5.8 2.5 1.9c0 2.6-5 1.5-5 4 0 1.1 1.1 1.9 2.5 1.9s2.5-.8 2.5-2"
        fill="none"
        stroke={t.gold}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
    </View>
  );
}

/** A ring that fills to `value` (0 to 1), with something in the middle. */
export function Ring({ value, size = 44, color, track, children, width = 4 }: { value: number; size?: number; color?: string; track?: string; children?: React.ReactNode; width?: number }) {
  const t = useTheme();
  const r = 18;
  const length = 2 * Math.PI * r;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 44 44" style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={22} cy={22} r={r} fill="none" stroke={track ?? t.line} strokeWidth={width} />
        {value > 0 ? (
          <Circle
            cx={22}
            cy={22}
            r={r}
            fill="none"
            stroke={color ?? t.accent}
            strokeWidth={width}
            strokeLinecap="round"
            strokeDasharray={`${length} ${length}`}
            strokeDashoffset={length * (1 - Math.min(1, value))}
          />
        ) : null}
      </Svg>
      {children}
    </View>
  );
}
