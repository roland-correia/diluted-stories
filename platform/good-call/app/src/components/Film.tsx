// A road that moves, seen from the driver's seat (the website's film() in scripts/games.ts).
// It starts when it is asked to, each press leaves a flag, and at the end it stops on the
// first sign of danger, with a ring around it.

import { useEffect, useRef, useState } from 'react';
import { Animated, AppState, Easing, Pressable, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { useTheme } from '../theme';
import { Button, T } from '../ui';
import { HIGH, HOLD, WIDE, type HazardQuestion } from '../website';
import { Layers } from './Layers';

interface Props {
  q: HazardQuestion;
  /** Whether it is playing for an answer. */
  rolling: boolean;
  /** When the button was pressed, in seconds. */
  presses: number[];
  /** Whether it has been answered. */
  over: boolean;
  onPress: () => void;
  onEnd: () => void;
  /** The app was left part way through, so it goes back to the start. */
  onLeft: () => void;
}

export function Film({ q, rolling, presses, over, onPress, onEnd, onLeft }: Props) {
  const t = useTheme();
  const [width, setWidth] = useState(0);
  const [again, setAgain] = useState(false);
  const [clock] = useState(() => new Animated.Value(0));
  const playing = rolling || again;
  const now = useRef({ onEnd, onLeft });
  useEffect(() => {
    now.current = { onEnd, onLeft };
  });

  useEffect(() => {
    clock.setValue(0);
    if (!playing) return;
    const end = () => {
      if (again) setAgain(false);
      else now.current.onEnd();
    };
    const began = performance.now();
    let running: Animated.CompositeAnimation | undefined;
    let steps: ReturnType<typeof setInterval> | undefined;
    // For anyone who would rather nothing moved: still pictures, one after the other.
    if (t.reduced) steps = setInterval(() => clock.setValue(Math.min(1, (Math.floor((performance.now() - began) / (HOLD * 1000)) * HOLD) / q.seconds)), HOLD * 1000);
    else {
      running = Animated.timing(clock, { toValue: 1, duration: q.seconds * 1000, easing: Easing.linear, useNativeDriver: true });
      running.start();
    }
    const timer = setTimeout(end, q.seconds * 1000);
    const away = AppState.addEventListener('change', (state) => {
      if (state !== 'background') return;
      if (again) setAgain(false);
      else now.current.onLeft();
    });
    return () => {
      running?.stop();
      clearInterval(steps);
      clearTimeout(timer);
      away.remove();
    };
  }, [playing, again, clock, q, t.reduced]);

  const height = (width * HIGH) / WIDE;
  const reveal = over && !again;
  const at = (seconds: number) => (seconds / q.seconds) * width;
  return (
    <View style={{ gap: t.rem * 0.5 }}>
      <Pressable
        onPressIn={rolling ? onPress : undefined}
        accessible
        role="img"
        aria-label={reveal ? q.reveal!.says : "The road ahead, from the driver's seat"}
        testID="film"
        onLayout={(e) => setWidth(Math.round(e.nativeEvent.layout.width))}
        style={{ width: '100%', aspectRatio: WIDE / HIGH, borderRadius: 18, overflow: 'hidden', backgroundColor: '#cfe6f2' }}
      >
        {width > 0 ? reveal ? <SvgXml xml={q.reveal!.svg} width={width} height={height} /> : <Layers layers={q.film} width={width} clock={clock} /> : null}
      </Pressable>
      <View style={{ height: t.rem * 1.4 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
        <View style={{ position: 'absolute', bottom: 0, width: '100%', height: 7, borderRadius: 99, backgroundColor: t.surface2, overflow: 'hidden' }}>
          {over ? (
            <View style={{ position: 'absolute', left: at(q.from), width: at(q.to - q.from), height: 7, borderRadius: 99, backgroundColor: t.best.ink }} />
          ) : (
            <Animated.View style={{ width, height: 7, borderRadius: 99, backgroundColor: t.accent, transform: [{ translateX: clock.interpolate({ inputRange: [0, 1], outputRange: [-width, 0] }) }] }} />
          )}
        </View>
        {presses.map((time, i) => (
          <View key={i} style={{ position: 'absolute', left: at(time) - 1, bottom: 0, width: 2, height: t.rem * 1.4, backgroundColor: t.ink }}>
            <View style={{ position: 'absolute', left: 2, top: 0, width: 0, height: 0, borderTopWidth: 5, borderBottomWidth: 5, borderLeftWidth: 9, borderTopColor: 'transparent', borderBottomColor: 'transparent', borderLeftColor: t.ink }} />
          </View>
        ))}
      </View>
      {over ? (
        <>
          <T size="sm" color={t.muted}>
            {presses.length ? 'The ring shows the first sign. The bar shows when you could have seen it, and your flags.' : 'The ring shows the first sign. The bar shows when you could have seen it.'}
          </T>
          <Button kind="secondary" label="Watch it again" disabled={again} onPress={() => setAgain(true)} />
        </>
      ) : null}
    </View>
  );
}
