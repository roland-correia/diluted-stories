// The website's opening screen (apps/good-call/src/components/Splash.astro): the mark
// draws itself, the speech bubble then the tick, and "Good Call" rises beneath it.
// With reduced motion it is simply there.

import { forwardRef, useEffect, useRef, type ComponentProps } from 'react';
import { Animated, Easing, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '../theme';
import { T } from '../ui';
import { BUBBLE, MARK_BOX, MARK_STROKE, TICK } from '../website';

/** The lengths of the two paths, for drawing them on. */
const BUBBLE_LENGTH = 130;
const TICK_LENGTH = 50;

// Animated adds `collapsable: false` to everything it animates. That means nothing to a
// drawn line, and on the web it would reach the page as an unknown attribute.
const DrawnPath = forwardRef<Path, ComponentProps<typeof Path> & { collapsable?: boolean }>(({ collapsable: _, ...props }, ref) => (
  <Path ref={ref} {...props} />
));
const AnimatedPath = Animated.createAnimatedComponent(DrawnPath);
const ease = Easing.bezier(0.22, 1, 0.36, 1);

/** The drawn mark and the word, as on the opening screen. `small` once a question is asked under it. */
export function DrawnMark({ small, onDrawn }: { small?: boolean; onDrawn?: () => void }) {
  const t = useTheme();
  const bubble = useRef(new Animated.Value(t.reduced ? 0 : BUBBLE_LENGTH)).current;
  const tick = useRef(new Animated.Value(t.reduced ? 0 : TICK_LENGTH)).current;
  const pop = useRef(new Animated.Value(0)).current;
  const word = useRef(new Animated.Value(t.reduced ? 1 : 0)).current;
  const done = useRef(onDrawn);
  done.current = onDrawn;

  useEffect(() => {
    if (t.reduced) {
      done.current?.();
      return;
    }
    // Stroke offsets can't run on the native thread.
    const run = Animated.parallel([
      Animated.sequence([Animated.delay(100), Animated.timing(bubble, { toValue: 0, duration: 800, easing: ease, useNativeDriver: false })]),
      Animated.sequence([Animated.delay(800), Animated.timing(tick, { toValue: 0, duration: 450, easing: ease, useNativeDriver: false })]),
      Animated.sequence([
        Animated.delay(1200),
        Animated.timing(pop, { toValue: 1, duration: 225, easing: Easing.out(Easing.back(2)), useNativeDriver: false }),
        Animated.timing(pop, { toValue: 0, duration: 225, useNativeDriver: false }),
      ]),
      Animated.sequence([Animated.delay(1000), Animated.timing(word, { toValue: 1, duration: 500, easing: ease, useNativeDriver: false })]),
    ]);
    run.start(({ finished }) => finished && done.current?.());
    return () => run.stop();
  }, [t.reduced, bubble, tick, pop, word]);

  const size = small ? t.rem * 3.5 : t.rem * 5.5;
  return (
    <View style={{ alignItems: 'center', gap: t.rem * 1.1 }} accessible accessibilityRole="header" accessibilityLabel="Good Call">
      <Animated.View style={{ transform: [{ scale: pop.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] }) }] }}>
        <Svg width={size} height={size} viewBox={`0 0 ${MARK_BOX} ${MARK_BOX}`} style={{ overflow: 'visible' }}>
          <AnimatedPath
            d={BUBBLE}
            fill="none"
            stroke={t.ink}
            strokeWidth={MARK_STROKE}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={`${BUBBLE_LENGTH} ${BUBBLE_LENGTH}`}
            strokeDashoffset={bubble}
          />
          <AnimatedPath
            d={TICK}
            fill="none"
            stroke={t.accent}
            strokeWidth={MARK_STROKE}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={`${TICK_LENGTH} ${TICK_LENGTH}`}
            strokeDashoffset={tick}
          />
        </Svg>
      </Animated.View>
      <Animated.View style={{ opacity: word, transform: [{ translateY: word.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }}>
        <T size="xl" w={700} lh={1.2}>
          Good Call
        </T>
      </Animated.View>
    </View>
  );
}

/** Shown over the app as it opens, then fades away. */
export function Opening({ onDone }: { onDone: () => void }) {
  const t = useTheme();
  const fade = useRef(new Animated.Value(1)).current;
  return (
    <Animated.View
      accessibilityViewIsModal
      style={{ position: 'absolute', inset: 0, backgroundColor: t.ground, alignItems: 'center', justifyContent: 'center', opacity: fade }}
    >
      <DrawnMark
        onDrawn={() => {
          if (t.reduced) return onDone();
          Animated.sequence([Animated.delay(350), Animated.timing(fade, { toValue: 0, duration: 450, useNativeDriver: true })]).start(() => onDone());
        }}
      />
    </Animated.View>
  );
}
