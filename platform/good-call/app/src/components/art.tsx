// The website's drawn pieces: the Good Call mark and wordmark, the line icons, and a
// helper for gentle looping movement that stays still when the device asks for
// reduced motion.

import { useEffect, useRef } from 'react';
import { Animated, Easing, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Path, SvgXml } from 'react-native-svg';
import { useTheme } from '../theme';
import { T } from '../ui';
import { BUBBLE, MARK_BOX, MARK_STROKE, TICK } from '../website';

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

/** A speech bubble whose tick breaks out of it: the bubble in the text colour, the tick in the accent. */
export function Mark({ size = 28, ink }: { size?: number; ink?: string }) {
  const t = useTheme();
  const line = { fill: 'none', strokeWidth: MARK_STROKE, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <View style={{ width: size, height: size }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" pointerEvents="none">
      <Svg width={size} height={size} viewBox={`0 0 ${MARK_BOX} ${MARK_BOX}`}>
        <Path d={BUBBLE} stroke={ink ?? t.ink} {...line} />
        <Path d={TICK} stroke={ink ? (ink === '#ffffff' ? '#5fddb0' : '#0a7a57') : t.accent} {...line} />
      </Svg>
    </View>
  );
}

/** "Good Call", with the mark. The name alone goes to screen readers. */
export function Wordmark({ compact, ink }: { compact?: boolean; ink?: string }) {
  const t = useTheme();
  const size = compact ? t.rem : t.rem * 1.25;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: compact ? 7 : 9 }} accessible accessibilityLabel="Good Call">
      <Mark size={compact ? 26 : 30} ink={ink} />
      <T w={700} lh={1} color={ink} style={{ fontSize: size, lineHeight: size * 1.3, letterSpacing: -0.3 }}>
        Good Call
      </T>
    </View>
  );
}

// ---------------------------------------------------------------- icons

/** The website's line icons, each drawn on a 24 x 24 grid. */
export const icons = {
  home: '<path d="M4 11.5L12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
  search: '<circle cx="11" cy="11" r="6.2"/><path d="M15.6 15.6L20 20"/>',
  profile: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c0-4 3.2-6.5 7-6.5s7 2.5 7 6.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  stop: '<path d="M8 6v12M16 6v12"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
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

/** The points star, as in the website's chips. */
export function Star({ size = 20 }: { size?: number }) {
  const t = useTheme();
  return (
    <View style={{ width: size, height: size }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" pointerEvents="none">
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"
        fill={t.goldSoft}
        stroke={t.gold}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
    </View>
  );
}

/** A small circle that fills as a module is answered, then becomes a tick. */
export function Ring({ value, size, color }: { value: number; size?: number; color?: string }) {
  const t = useTheme();
  const d = size ?? t.rem * 1.75;
  const c = color ?? t.accent;
  const r = 18;
  const length = 2 * Math.PI * r;
  if (value >= 1) {
    return (
      <View style={{ width: d, height: d, borderRadius: d / 2, backgroundColor: c, alignItems: 'center', justifyContent: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Icon name="check" size={d * 0.62} color={t.surface} width={3.4} />
      </View>
    );
  }
  return (
    <View style={{ width: d, height: d }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" pointerEvents="none">
      <Svg width={d} height={d} viewBox="0 0 44 44" style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={22} cy={22} r={r} fill="none" stroke={t.line} strokeWidth={5} />
        {value > 0 ? <Circle cx={22} cy={22} r={r} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${length} ${length}`} strokeDashoffset={length * (1 - value)} /> : null}
      </Svg>
    </View>
  );
}

/** A solid tile with a line icon: a space, or a game. */
export function Tile({ svg, color, ink, size }: { svg: string; color: string; ink: string; size?: number }) {
  const t = useTheme();
  const d = size ?? t.rem * 3.25;
  return (
    <View style={{ width: d, height: d, borderRadius: Math.min(18, d * 0.34), backgroundColor: color, alignItems: 'center', justifyContent: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Icon svg={svg} size={d * 0.52} color={ink} width={1.9} />
    </View>
  );
}
