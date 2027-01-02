// A picture made of layers, some of which move (the website's lib/driving/layers.ts and
// scripts/layers.ts), run by the phone's own animation engine so nothing else slows down.
// They move for a few seconds while `playing`, and rest where their first moment puts them.

import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { boxOf, HIGH, playsFor, track, WIDE, type Layer } from '../website';

const svg = (layer: Layer) => `<svg viewBox="${boxOf(layer).join(' ')}" xmlns="http://www.w3.org/2000/svg">${layer.art}</svg>`;
/** Where a layer is drawn, in a picture `width` across. */
function place(layer: Layer, width: number) {
  const [left, top, wide, high] = boxOf(layer).map((n) => (n * width) / WIDE);
  return { position: 'absolute', left, top, width: wide, height: high } as const;
}

const Moving = memo(function Moving({ layer, width, total, clock }: { layer: Layer; width: number; total: number; clock?: Animated.Value }) {
  const { seconds, around, moments } = layer.move!;
  const [own] = useState(() => new Animated.Value(0));
  const time = clock ?? own;
  useEffect(() => {
    if (clock) return;
    time.setValue(0);
    if (!total) return;
    const rounds = Animated.loop(Animated.timing(time, { toValue: 1, duration: seconds * 1000, easing: Easing.linear, useNativeDriver: true }), { iterations: Math.round(total / seconds) });
    rounds.start(({ finished }) => finished && time.setValue(0));
    return () => rounds.stop();
  }, [clock, time, seconds, total]);

  const scale = width / WIDE;
  const style = useMemo(() => {
    const along = (what: 'x' | 'y' | 'turn' | 'size' | 'show', to: (value: number) => number | string) => {
      const line = track(moments, what);
      if (!line.at.length) return undefined;
      return time.interpolate({ inputRange: line.at, outputRange: line.to.map(to) as number[], extrapolate: 'clamp' });
    };
    // It turns and grows around its own point, so that is put in the middle first.
    const [left, top, wide, high] = boxOf(layer);
    const [ox, oy] = [(around[0] - left - wide / 2) * scale, (around[1] - top - high / 2) * scale];
    const px = (value: number) => value * scale;
    return {
      opacity: along('show', (v) => v) ?? 1,
      transform: [
        { translateX: along('x', px) ?? 0 },
        { translateY: along('y', px) ?? 0 },
        { translateX: ox },
        { translateY: oy },
        { rotate: along('turn', (v) => `${v}deg`) ?? '0deg' },
        { scale: along('size', (v) => v) ?? 1 },
        { translateX: -ox },
        { translateY: -oy },
      ],
    };
  }, [layer, moments, around, scale, time]);
  return (
    <Animated.View style={[place(layer, width), style]}>
      <SvgXml xml={svg(layer)} width="100%" height="100%" />
    </Animated.View>
  );
});

/**
 * Every layer, one over the other, `width` across. Put it in something that says what it shows.
 * With a `clock`, from 0 to 1, whoever owns it moves them.
 */
export function Layers({ layers, width, playing = false, onDone, clock }: { layers: Layer[]; width: number; playing?: boolean; onDone?: () => void; clock?: Animated.Value }) {
  const total = playing && !clock ? playsFor(layers) : 0;
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    if (!total) return;
    const timer = setTimeout(() => done.current?.(), total * 1000);
    return () => clearTimeout(timer);
  }, [total]);
  return (
    <View style={{ width, height: (width * HIGH) / WIDE }} pointerEvents="none">
      {layers.map((layer, i) =>
        layer.move ? (
          <Moving key={i} layer={layer} width={width} total={total} clock={clock} />
        ) : (
          <View key={i} style={place(layer, width)}>
            <SvgXml xml={svg(layer)} width="100%" height="100%" />
          </View>
        ),
      )}
    </View>
  );
}
