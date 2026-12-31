// The colourful pieces, as on the website (styles/banners.css): a banner for each space
// and each group of modules, the tiles on Home and Search, and the learner's own card. Each
// is one flat colour with a large circle and a ring behind, and a drawing at the right.
//
// The drawings are decoration, so with larger text they make way for the words.

import { memo, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Animated, Easing, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { useTheme } from '../theme';
import { spoken, T, useRoom } from '../ui';
import { bannerOf, GREEN, ownBanner, type BannerColours } from '../website';
import { Icon } from './art';
import { artOf } from './Character';

export { bannerOf, GREEN, ownBanner, type BannerColours };

/** A drawing, 200 by 200. As in its own file, a shape with no fill given has none. */
export const Drawing = memo(function Drawing({ art, size }: { art: string; size: number }) {
  return <SvgXml xml={`<svg viewBox="0 0 200 200"><g fill="none">${art}</g></svg>`} width={size} height={size} />;
});

/** The colour, its shapes and who is on it. What goes on top is `children`. */
export function Stage({
  colours,
  me,
  art,
  icon,
  size,
  radius = 26,
  centred,
  ring = true,
  style,
  children,
}: {
  colours: BannerColours;
  /** The learner's own character, standing on the bottom edge. */
  me?: string;
  /** A drawing of a thing (space-art.ts, group-art.ts). */
  art?: string;
  /** A line icon. */
  icon?: string;
  /** How big the drawing is. */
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
  // With the largest text the words need all the room, so the drawing goes. With no words, as on Profile, it stays.
  const drawn = t.scale <= 1.3 || !children;
  const person = me ? artOf(me) : undefined;
  const d = size * 1.12;
  return (
    <View style={[{ overflow: 'hidden', borderRadius: radius, backgroundColor: back }, style]}>
      <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', inset: 0 }}>
        <View style={[{ position: 'absolute', bottom: -d * 0.3, width: d, height: d, borderRadius: d / 2, backgroundColor: circle }, centred ? { left: '50%', marginLeft: -d / 2 } : { right: -d * 0.14 }]} />
        {ring ? <View style={{ position: 'absolute', left: centred ? '12%' : '47%', top: -size * 0.24, width: size * 0.46, height: size * 0.46, borderRadius: size, borderWidth: size * 0.075, borderColor: deep }} /> : null}
        {drawn && person ? (
          // The eyes are at 87.4 of 200 across, so a centred person moves over by the difference.
          <View style={[{ position: 'absolute', bottom: -1 }, centred ? { left: '50%', marginLeft: -size * 0.437 } : { right: -size * 0.02 }]}>
            <Drawing art={person} size={size} />
          </View>
        ) : null}
        {drawn && art ? (
          <View style={{ position: 'absolute', right: size * 0.07, bottom: size * 0.08 }}>
            <Drawing art={art} size={size * 0.88} />
          </View>
        ) : null}
        {drawn && icon ? <Icon svg={icon} size={size * 0.62} color={ink} width={1.5} style={{ position: 'absolute', right: size * 0.16, bottom: size * 0.12 }} /> : null}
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

/** A wide banner that opens something: a space on Home, the mix of games. */
export function Banner({
  colours,
  art,
  icon,
  kicker,
  title,
  text,
  note,
  small,
  onPress,
}: {
  colours: BannerColours;
  art?: string;
  icon?: string;
  /** What kind of thing it is, above its name. */
  kicker?: string;
  title: string;
  text?: string;
  /** How far they are, in words. */
  note?: string;
  small?: boolean;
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
      onPress={onPress}
      style={({ pressed }) => ({ borderRadius: 26, opacity: pressed ? 0.92 : 1, transform: [{ scale: pressed && !t.reduced ? 0.98 : 1 }] })}
    >
      <Stage colours={colours} art={art} icon={icon} size={size}>
        <View style={{ width: padding + words, minHeight: t.rem * (small ? 6 : 8.2), justifyContent: 'center', gap: 4, paddingLeft: padding, paddingVertical: t.rem }}>
          {kicker ? (
            <T size="sm" w={600} lh={1.4} color={ink}>
              {kicker}
            </T>
          ) : null}
          <T size="xl" w={800} lh={1.15} color={ink} fit={words} close>
            {title}
          </T>
          {text ? (
            <T size="sm" lh={1.4} color={ink}>
              {text}
            </T>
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

/** The top of a card: a group of modules, with its picture. */
export function BannerTop({ colours, art, title, text }: { colours: BannerColours; art: string; title: string; text: string }) {
  const t = useTheme();
  const room = useRoom();
  const size = Math.min(t.rem * 5.9, room * 0.36);
  const padding = t.rem * 1.1;
  const words = useWords(size, padding);
  return (
    <Stage colours={colours} art={art} size={size} radius={0}>
      <View style={{ width: padding + words, minHeight: t.rem * 5.4, justifyContent: 'center', gap: 2, paddingLeft: padding, paddingVertical: t.rem * 0.8 }}>
        <T size="xl" w={800} lh={1.15} header color={colours.ink} fit={words} close>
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
export function Hero({ colours, me, art, icon, kicker, title, text, celebrate }: { colours: BannerColours; me?: string; art?: string; icon?: string; kicker?: string; title: string; text?: string; celebrate?: boolean }) {
  const t = useTheme();
  const room = useRoom();
  const size = Math.min(t.rem * 8.4, room * 0.44);
  const padding = t.rem * 1.15;
  const words = useWords(size, padding);
  return (
    <Stage colours={colours} me={me} art={art} icon={icon} size={size}>
      <View accessible accessibilityRole="header" accessibilityLabel={spoken(kicker, title, text)} style={{ width: padding + words, minHeight: t.rem * 9.2, justifyContent: 'center', gap: 5, paddingLeft: padding, paddingVertical: t.rem }}>
        {kicker ? (
          <T size="sm" w={600} lh={1.3} color={colours.ink}>
            {kicker}
          </T>
        ) : null}
        <T size="2xl" w={800} lh={1.12} color={colours.ink} fit={words} close>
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

/** A topic on Search: its name, what is inside and its drawing. */
export function TopicTile({ colours, art, name, text, width, onPress }: { colours: BannerColours; art: string; name: string; text: string; width: number; onPress: () => void }) {
  const t = useTheme();
  const large = t.scale > 1.3;
  const size = Math.min(t.rem * 4.5, width * 0.5);
  const inside = width - t.rem * 1.7;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spoken(name, text)}
      onPress={onPress}
      style={({ pressed }) => ({ width, borderRadius: 20, opacity: pressed ? 0.92 : 1, transform: [{ scale: pressed && !t.reduced ? 0.97 : 1 }] })}
    >
      <Stage colours={colours} art={art} size={size} radius={20} ring={false} style={{ flexGrow: 1 }}>
        {/* The words stop above the drawing, however long they run. */}
        <View style={{ gap: 2, paddingLeft: t.rem * 0.9, paddingRight: t.rem * 0.8, paddingTop: t.rem * 0.8, paddingBottom: large ? t.rem * 0.8 : size }}>
          <T size="md" w={700} lh={1.2} color={colours.ink} fit={inside}>
            {name}
          </T>
          <T size="sm" lh={1.35} color={colours.ink} fit={inside}>
            {text}
          </T>
        </View>
      </Stage>
    </Pressable>
  );
}

/** A square tile on Home, for something picked for you: its name, a few words and a drawing. */
export function PickTile({ colours, art, name, text, width, hint, onPress }: { colours: BannerColours; art: string; name: string; text: string; width: number; hint?: string; onPress: () => void }) {
  const t = useTheme();
  const padding = t.rem * 0.95;
  const large = t.scale > 1.3;
  // The words stop above the drawing, however long they run.
  const size = Math.min(t.rem * 5.6, width * 0.56);
  // On one line where there is room for it.
  const shown = width > t.rem * 8.5 ? name.replaceAll(' ', '\u00a0') : name;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spoken(name, text)}
      accessibilityHint={hint}
      onPress={onPress}
      style={({ pressed }) => ({ width, borderRadius: 24, opacity: pressed ? 0.92 : 1, transform: [{ scale: pressed && !t.reduced ? 0.97 : 1 }] })}
    >
      <Stage colours={colours} art={art} size={size} radius={24} ring={false} style={{ flexGrow: 1 }}>
        <View style={{ paddingLeft: padding, paddingRight: t.rem * 0.85, paddingTop: t.rem * 0.9, paddingBottom: large ? t.rem * 0.9 : size + t.rem * 0.4, gap: 2 }}>
          <T size="lg" w={800} lh={1.2} color={colours.ink} fit={width - t.rem * 1.8} close>
            {shown}
          </T>
          <T size="sm" lh={1.4} color={colours.ink} fit={width - t.rem * 1.8}>
            {text}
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
