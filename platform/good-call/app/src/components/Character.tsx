// The learner's painted character, as the website draws them (apps/good-call/src/scripts/
// cast-art.ts): 120 x 222 units with the feet at y 214, every pose layered and one shown.
// They breathe, blink every few seconds and react (wave, cheer, laugh, think, nod).
// With reduced motion they stand still; a reaction just changes the pose.

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Animated, Easing, Image, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { catalogue } from '../content';
import { pictures } from '../content/pictures';
import { useTheme } from '../theme';
import { backgrounds, bonusBackgrounds, DEFAULT_CAST, type Character as CharacterData } from '../website';

export type Move = 'wave' | 'cheer' | 'laugh' | 'think' | 'nod' | 'jump' | 'dance';

/** Which painted pose each move shows, best first (the website's SHOWS). A move with none keeps the idle pose. */
const SHOWS: Record<Move, string[]> = {
  wave: ['wave'],
  jump: ['cheer', 'laugh'],
  dance: ['cheer', 'laugh'],
  cheer: ['cheer', 'laugh'],
  laugh: ['laugh', 'cheer'],
  nod: ['think'],
  think: ['think'],
};

/** How long each move lasts, and its small body movement, as keyframes of [time 0-1, y, rotate (deg), scaleX, scaleY]. */
const MOTION: Record<Move, { ms: number; frames: [number, number, number, number, number][] }> = {
  wave: { ms: 1600, frames: [[0, 0, 0, 1, 1], [0.2, 0, -2, 1, 1], [0.45, 0, 1.6, 1, 1], [0.7, 0, -1.1, 1, 1], [1, 0, 0, 1, 1]] },
  cheer: { ms: 1300, frames: [[0, 0, 0, 1, 1], [0.3, -3, 0, 0.995, 1.01], [0.65, -1, 0, 1, 1], [1, 0, 0, 1, 1]] },
  jump: { ms: 1300, frames: [[0, 0, 0, 1, 1], [0.3, -3, 0, 0.995, 1.01], [0.65, -1, 0, 1, 1], [1, 0, 0, 1, 1]] },
  dance: { ms: 1600, frames: [[0, 0, 0, 1, 1], [0.25, -1, -2, 1, 1], [0.5, 0, 2, 1, 1], [0.75, -1, -1, 1, 1], [1, 0, 0, 1, 1]] },
  laugh: { ms: 1400, frames: [[0, 0, 0, 1, 1], [0.15, -1.2, 0, 1, 1], [0.3, 0.4, 0, 1, 1], [0.45, -1.2, 0, 1, 1], [0.6, 0.4, 0, 1, 1], [0.75, -1.2, 0, 1, 1], [1, 0, 0, 1, 1]] },
  think: { ms: 1900, frames: [[0, 0, 0, 1, 1], [0.25, 0, -1.4, 1, 1], [0.8, 0, -1.4, 1, 1], [1, 0, 0, 1, 1]] },
  nod: { ms: 1100, frames: [[0, 0, 0, 1, 1], [0.3, 2, 0, 1.01, 0.985], [0.6, -1, 0, 1, 1], [1, 0, 0, 1, 1]] },
};

const castOf = (id: string | undefined) => (id && catalogue.cast[id] ? id : DEFAULT_CAST);
const picture = (cast: string, pose: string) => pictures[`${cast}/${pose}`];

/** The colour behind the character: one of the six, or an earned one. */
export function backgroundColour(background: CharacterData['background']): string {
  if (typeof background === 'number') return backgrounds[background] ?? backgrounds[0];
  return bonusBackgrounds[background]?.colour ?? backgrounds[0];
}

export interface CharacterHandle {
  /** Plays a move; `hold` keeps the pose for that long (default: the move's own length). */
  play: (move: Move, hold?: number) => void;
}

export const Character = forwardRef<CharacterHandle, { cast?: string; height: number; breathe?: boolean }>(function Character({ cast, height, breathe = true }, ref) {
  const t = useTheme();
  const who = castOf(cast);
  const poses = catalogue.cast[who].poses;
  const width = (height * 120) / 222;
  const unit = height / 222;
  const [pose, setPose] = useState<string | null>(null);
  const breath = useRef(new Animated.Value(0)).current;
  const blink = useRef(new Animated.Value(0)).current;
  const move = useRef(new Animated.Value(0)).current;
  const [motion, setMotion] = useState<Move | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (t.reduced || !breathe) {
      breath.setValue(0);
      return;
    }
    const ease = Easing.inOut(Easing.ease);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(breath, { toValue: 1, duration: 1600, easing: ease, useNativeDriver: true }),
        Animated.timing(breath, { toValue: 0, duration: 1600, easing: ease, useNativeDriver: true }),
      ]),
      { iterations: 6 },
    );
    loop.start();
    return () => loop.stop();
  }, [t.reduced, breathe, breath]);

  useEffect(() => {
    if (t.reduced || !poses.includes('blink')) return;
    // Eyes closed for a moment every 5.2 seconds (94% to 96.5% of the cycle).
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(4888),
        Animated.timing(blink, { toValue: 1, duration: 0, useNativeDriver: true }),
        Animated.delay(130),
        Animated.timing(blink, { toValue: 0, duration: 0, useNativeDriver: true }),
        Animated.delay(182),
      ]),
      { iterations: 4 },
    );
    loop.start();
    return () => loop.stop();
  }, [t.reduced, poses, blink]);

  useEffect(() => () => clearTimeout(timer.current), []);

  useImperativeHandle(
    ref,
    () => ({
      play: (m, hold) => {
        const shown = SHOWS[m].find((p) => poses.includes(p)) ?? null;
        const ms = hold ?? MOTION[m].ms;
        setPose(shown);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => {
          setPose(null);
          setMotion(null);
        }, ms);
        if (t.reduced) return;
        setMotion(m);
        move.setValue(0);
        Animated.timing(move, { toValue: 1, duration: MOTION[m].ms, easing: Easing.linear, useNativeDriver: true }).start();
      },
    }),
    [poses, t.reduced, move],
  );

  const frames = motion ? MOTION[motion].frames : null;
  const at = (i: number) => (frames ? { inputRange: frames.map((f) => f[0]), outputRange: frames.map((f) => f[i]) } : { inputRange: [0, 1], outputRange: [0, 0] });
  const body = {
    transformOrigin: 'center bottom',
    transform: [
      { translateY: Animated.add(breath.interpolate({ inputRange: [0, 1], outputRange: [0, -1 * unit] }), move.interpolate(at(1)).interpolate({ inputRange: [-10, 10], outputRange: [-10 * unit, 10 * unit] })) },
      { rotate: frames ? move.interpolate({ inputRange: at(2).inputRange, outputRange: at(2).outputRange.map((d) => `${d}deg`) }) : '0deg' },
      { scaleX: Animated.multiply(breath.interpolate({ inputRange: [0, 1], outputRange: [1, 0.994] }), frames ? move.interpolate(at(3)) : 1) },
      { scaleY: Animated.multiply(breath.interpolate({ inputRange: [0, 1], outputRange: [1, 1.01] }), frames ? move.interpolate(at(4)) : 1) },
    ],
  } as const;

  const layer = { position: 'absolute' as const, left: -30 * unit, top: 0, width: 180 * unit, height };
  const showIdle = pose === null;
  return (
    <View style={{ width, height }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" pointerEvents="none">
      <View
        style={{
          position: 'absolute',
          left: (60 - 26) * unit,
          top: (214 - 4.5) * unit,
          width: 52 * unit,
          height: 9 * unit,
          borderRadius: 26 * unit,
          backgroundColor: '#000',
          opacity: 0.22,
        }}
      />
      <Animated.View style={[{ position: 'absolute', left: 0, top: 0, width, height }, body]}>
        <Image source={picture(who, 'idle')} style={[layer, { opacity: showIdle ? 1 : 0 }]} resizeMode="contain" />
        {poses.includes('blink') ? <Animated.Image source={picture(who, 'blink')} style={[layer, { opacity: showIdle ? blink : 0 }]} resizeMode="contain" /> : null}
        {poses
          .filter((p) => p !== 'idle' && p !== 'blink')
          .map((p) => (
            <Image key={p} source={picture(who, p)} style={[layer, { opacity: pose === p ? 1 : 0 }]} resizeMode="contain" />
          ))}
      </Animated.View>
    </View>
  );
});

/** The round portrait, on the learner's background colour. */
export function Portrait({ character, size }: { character: CharacterData; size: number }) {
  const who = castOf(character.cast);
  const bg = backgroundColour(character.background);
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: bg }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={size} height={size} viewBox="0 0 120 120" style={{ position: 'absolute' }}>
        <Circle cx={96} cy={22} r={14} fill="#fff" opacity={0.2} />
      </Svg>
      <Image source={picture(who, 'portrait')} style={{ width: size, height: size }} />
    </View>
  );
}
