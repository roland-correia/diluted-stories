// An illustrated scene, as the website draws it (apps/good-call/src/lib/scenes.ts),
// with the learner's own character standing in it. Filled like the website's
// "xMidYMax slice": the scene covers the box, centred, keeping its floor in view.

import { forwardRef, memo, useState } from 'react';
import { View } from 'react-native';
import type { SceneArt } from '../content-types';
import { useTheme } from '../theme';
import { Character, type CharacterHandle } from './Character';
import { SceneDrawing } from './SceneMotion';

const ratios = { wide: 21 / 9, tall: 16 / 9, thumb: 4 / 3 } as const;

/** The drawing moves gently, as on the website, except in small thumbnails and with reduced motion. */
const Art = memo(SceneDrawing);

export const Scene = forwardRef<CharacterHandle, { art: SceneArt | undefined; cast?: string; size?: keyof typeof ratios; flat?: boolean }>(function Scene({ art, cast, size = 'wide', flat }, ref) {
  const t = useTheme();
  const [width, setWidth] = useState(0);
  const height = width / ratios[size];
  const s = Math.max(width / 360, height / 200);
  const ox = (width - 360 * s) / 2;
  const oy = height - 200 * s;
  return (
    <View
      onLayout={(e) => setWidth(Math.round(e.nativeEvent.layout.width))}
      style={{ width: '100%', aspectRatio: ratios[size], borderRadius: flat ? 0 : size === 'thumb' ? 14 : 20, overflow: 'hidden', backgroundColor: t.surface2 }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {art && width > 0 ? (
        <>
          <View style={{ position: 'absolute', left: ox, top: oy }}>
            <Art svg={art.svg} width={360 * s} height={200 * s} still={t.reduced || size === 'thumb'} />
          </View>
          <View style={{ position: 'absolute', left: ox + art.me.x * s, top: oy + art.me.y * s }}>
            <Character ref={ref} cast={cast} height={art.me.height * s} />
          </View>
        </>
      ) : null}
    </View>
  );
});
