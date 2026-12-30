// The colourful pieces, as on the website (styles/banners.css): a banner for each space
// and each group of modules, the tiles on Search, and the learner's own card. Each is one
// flat colour with a large circle and a ring behind, and someone standing at the right.
//
// The people are decoration, so with larger text they make way for the words.

import { memo, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Animated, Easing, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { useTheme } from '../theme';
import { spoken, T, useRoom } from '../ui';
import { spaceOf, type SpaceId } from '../website';
import { Icon } from './art';
import { artOf } from './Character';

export interface BannerColours {
  back: string;
  ink: string;
  light: string;
  deep: string;
}

export const bannerOf = (space: SpaceId): BannerColours => spaceOf(space).banner;

/** Dark or white, whichever reads better on a colour. */
function inkOn(colour: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(colour.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2 ? '#14201b' : '#ffffff';
}

/** The learner's own background colour, as a banner. */
export function ownBanner(back: string): BannerColours {
  const ink = inkOn(back);
  return ink === '#ffffff' ? { back, ink, light: '#1f5a3f', deep: '#00311c' } : { back, ink, light: 'rgba(255, 255, 255, 0.5)', deep: 'rgba(20, 32, 27, 0.08)' };
}

/** Someone from the waist up, standing on the bottom edge. */
const Standing = memo(function Standing({ face, size }: { face: string; size: number }) {
  return <SvgXml xml={`<svg viewBox="0 0 200 200">${artOf(face)}</svg>`} width={size} height={size} />;
});

/** The colour, its shapes and who is on it. What goes on top is `children`. */
export function Stage({
  colours,
  face,
  icon,
  size,
  radius = 26,
  centred,
  ring = true,
  style,
  children,
}: {
  colours: BannerColours;
  face?: string;
  icon?: string;
  /** How big the person is. */
  size: number;
  radius?: number;
  /** In the middle, rather than at the right. The eyes are then on the middle line. */
  centred?: boolean;
  ring?: boolean;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}) {
  const t = useTheme();
  const { back, ink, light, deep } = colours;
  // The words may reach over the circle once text is larger: then it is the darker shade under white, which reads better.
  const circle = t.scale > 1.2 && ink === '#ffffff' ? deep : light;
  const people = t.scale <= 1.3;
  const d = size * 1.12;
  return (
    <View style={[{ overflow: 'hidden', borderRadius: radius, backgroundColor: back }, style]}>
      <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', inset: 0 }}>
        <View style={[{ position: 'absolute', bottom: -d * 0.3, width: d, height: d, borderRadius: d / 2, backgroundColor: circle }, centred ? { left: '50%', marginLeft: -d / 2 } : { right: -d * 0.14 }]} />
        {ring ? <View style={{ position: 'absolute', left: centred ? '12%' : '47%', top: -size * 0.24, width: size * 0.46, height: size * 0.46, borderRadius: size, borderWidth: size * 0.075, borderColor: deep }} /> : null}
        {people && face ? (
          // The eyes are at 87.4 of 200 across, so a centred person moves over by the difference.
          <View style={[{ position: 'absolute', bottom: -1 }, centred ? { left: '50%', marginLeft: -size * 0.437 } : { right: -size * 0.02 }]}>
            <Standing face={face} size={size} />
          </View>
        ) : null}
        {people && icon && !face ? <Icon svg={icon} size={size * 0.62} color={ink} width={1.5} style={{ position: 'absolute', right: size * 0.16, bottom: size * 0.12 }} /> : null}
      </View>
      {children}
    </View>
  );
}

/** How wide the words on a banner can be, beside someone this size. */
function useWords(size: number, padding: number): number {
  const t = useTheme();
  const room = useRoom();
  return t.scale > 1.3 ? room - padding * 2 : room - padding - size * 0.95;
}

/** A thin bar for how far something has got. */
export function Bar({ value, colour, track, width }: { value: number; colour: string; track: string; width?: number }) {
  return (
    <View style={{ height: 8, width: width ?? '100%', maxWidth: '100%', borderRadius: 4, overflow: 'hidden', backgroundColor: track }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={{ height: 8, minWidth: value > 0 ? 8 : 0, width: `${Math.round(Math.min(1, value) * 100)}%`, borderRadius: 4, backgroundColor: colour }} />
    </View>
  );
}

/** What a bar is drawn on, on a banner. */
export const trackOn = (ink: string) => (ink === '#ffffff' ? 'rgba(255, 255, 255, 0.32)' : 'rgba(20, 32, 27, 0.18)');

/** A wide banner that opens something: a space on Home, the module to carry on with, a surprise. */
export function Banner({
  colours,
  face,
  icon,
  kicker,
  title,
  text,
  note,
  value,
  small,
  hint,
  onPress,
}: {
  colours: BannerColours;
  face?: string;
  icon?: string;
  kicker?: string;
  title: string;
  text?: string;
  /** How far they are, in words. */
  note?: string;
  /** The same as a bar, from 0 to 1. */
  value?: number;
  small?: boolean;
  hint?: string;
  onPress: () => void;
}) {
  const t = useTheme();
  const room = useRoom();
  const size = Math.min(t.rem * (small ? 6.6 : 7.8), room * 0.42);
  const padding = t.rem * 1.15;
  const words = useWords(size, padding);
  const { ink } = colours;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spoken(kicker, title, text, note)}
      accessibilityHint={hint}
      onPress={onPress}
      style={({ pressed }) => ({ borderRadius: 26, opacity: pressed ? 0.92 : 1, transform: [{ scale: pressed && !t.reduced ? 0.98 : 1 }] })}
    >
      <Stage colours={colours} face={face} icon={icon} size={size}>
        <View style={{ width: padding + words, minHeight: t.rem * (small ? 6 : 8.2), justifyContent: 'center', gap: 4, paddingLeft: padding, paddingVertical: t.rem }}>
          {kicker ? (
            <T size="sm" w={600} lh={1.3} color={ink}>
              {kicker}
            </T>
          ) : null}
          <T size="xl" w={800} lh={1.15} color={ink} fit={words} style={{ letterSpacing: -0.3 }}>
            {title}
          </T>
          {text ? (
            <T size="sm" lh={1.4} color={ink}>
              {text}
            </T>
          ) : null}
          {value !== undefined ? (
            <View style={{ marginTop: 5 }}>
              <Bar value={value} colour={ink} track={trackOn(ink)} width={t.rem * 8.5} />
            </View>
          ) : null}
          {note ? (
            <T size="sm" w={600} lh={1.4} color={ink}>
              {note}
            </T>
          ) : null}
        </View>
      </Stage>
    </Pressable>
  );
}

/** The top of a card: a group of modules, with who stands for it. */
export function BannerTop({ colours, face, icon, title, text }: { colours: BannerColours; face?: string; icon?: string; title: string; text: string }) {
  const t = useTheme();
  const room = useRoom();
  const size = Math.min(t.rem * 5.9, room * 0.36);
  const padding = t.rem * 1.1;
  const words = useWords(size, padding);
  return (
    <Stage colours={colours} face={face} icon={icon} size={size} radius={0}>
      <View style={{ width: padding + words, minHeight: t.rem * 5.4, justifyContent: 'center', gap: 2, paddingLeft: padding, paddingVertical: t.rem * 0.8 }}>
        <T size="xl" w={800} lh={1.15} header color={colours.ink} fit={words} style={{ letterSpacing: -0.3 }}>
          {title}
        </T>
        <T size="sm" w={600} lh={1.4} color={colours.ink}>
          {text}
        </T>
      </View>
    </Stage>
  );
}

/** The top of a page, on a colour: a finished module, the start and end of a game, Journey. Read out as one heading. */
export function Hero({ colours, face, icon, kicker, title, text, celebrate }: { colours: BannerColours; face?: string; icon?: string; kicker?: string; title: string; text?: string; celebrate?: boolean }) {
  const t = useTheme();
  const room = useRoom();
  const size = Math.min(t.rem * 8.4, room * 0.44);
  const padding = t.rem * 1.15;
  const words = useWords(size, padding);
  return (
    <Stage colours={colours} face={face} icon={icon} size={size}>
      <View accessible accessibilityRole="header" accessibilityLabel={spoken(kicker, title, text)} style={{ width: padding + words, minHeight: t.rem * 9.2, justifyContent: 'center', gap: 5, paddingLeft: padding, paddingVertical: t.rem }}>
        {kicker ? (
          <T size="sm" w={600} lh={1.3} color={colours.ink}>
            {kicker}
          </T>
        ) : null}
        <T size="2xl" w={800} lh={1.12} color={colours.ink} fit={words} style={{ letterSpacing: -0.4 }}>
          {title}
        </T>
        {text ? (
          <T size="sm" w={500} lh={1.45} color={colours.ink}>
            {text}
          </T>
        ) : null}
      </View>
      {celebrate ? <Confetti height={t.rem * 12} /> : null}
    </Stage>
  );
}

/** One of the tiles on Search. */
export function WallTile({ colours, face, icon, name, width, hint, onPress }: { colours: BannerColours; face?: string; icon?: string; name: string; width: number; hint?: string; onPress: () => void }) {
  const t = useTheme();
  const padding = t.rem * 0.9;
  const large = t.scale > 1.3;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      accessibilityHint={hint}
      onPress={onPress}
      style={({ pressed }) => ({ width, borderRadius: 20, opacity: pressed ? 0.92 : 1, transform: [{ scale: pressed && !t.reduced ? 0.97 : 1 }] })}
    >
      <Stage colours={colours} face={face} icon={icon} size={Math.min(t.rem * 5.1, width * 0.66)} radius={20} ring={false}>
        <View style={{ minHeight: large ? t.rem * 4 : t.rem * 7.1, paddingHorizontal: padding, paddingVertical: t.rem * 0.8, justifyContent: large ? 'center' : 'flex-start' }}>
          <T size="md" w={700} lh={1.2} color={colours.ink} fit={width - padding * 2}>
            {name}
          </T>
        </View>
      </Stage>
    </Pressable>
  );
}

// ---------------------------------------------------------------- celebration

const PIECES = 26;
const confettiColours = ['#ffc845', '#5fddb0', '#dd5a86', '#4a78e6', '#ffffff', '#8660de'];

/** Paper falling once over whatever it is placed in. Nothing falls with reduced motion. */
export function Confetti({ height }: { height: number }) {
  const t = useTheme();
  const fall = useRef(new Animated.Value(0)).current;
  const pieces = useMemo(
    () =>
      Array.from({ length: PIECES }, (_, i) => ({
        // Spread out evenly, then nudged, so it never clumps.
        left: (i * 100) / PIECES + Math.random() * 4,
        start: Math.random() * 0.35,
        turn: 180 + Math.random() * 540,
        drift: Math.random() * 40 - 20,
        w: 6 + Math.random() * 5,
        round: i % 3 === 0,
        colour: confettiColours[i % confettiColours.length],
      })),
    [],
  );
  useEffect(() => {
    if (t.reduced) return;
    const run = Animated.timing(fall, { toValue: 1, duration: 2600, easing: Easing.linear, useNativeDriver: true });
    run.start();
    return () => run.stop();
  }, [t.reduced, fall]);
  if (t.reduced) return null;
  return (
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {pieces.map((p, i) => {
        const range = [p.start, Math.min(1, p.start + 0.65)];
        const at = (from: number, to: number) => fall.interpolate({ inputRange: range, outputRange: [from, to], extrapolate: 'clamp' });
        return (
          <Animated.View
            key={i}
            style={{
              position: 'absolute',
              top: 0,
              left: `${p.left}%`,
              width: p.w,
              height: p.round ? p.w : p.w * 1.7,
              borderRadius: p.round ? p.w : 2,
              backgroundColor: p.colour,
              transform: [{ translateY: at(-24, height + 24) }, { translateX: at(0, p.drift) }, { rotate: fall.interpolate({ inputRange: range, outputRange: ['0deg', `${p.turn}deg`], extrapolate: 'clamp' }) }],
            }}
          />
        );
      })}
    </View>
  );
}
