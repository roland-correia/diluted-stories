// An illustrated scene, as the website draws it (apps/good-call/src/lib/scenes.ts),
// with the learner's own character in it. Filled like the website's "xMidYMax slice": the
// scene covers the box, centred, keeping its floor in view.

import { memo, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '../theme';
import { artOf } from './Character';
import { SceneDrawing } from './SceneMotion';

const RATIO = 21 / 9;

export const Scene = memo(function Scene({ art, cast }: { art: string | undefined; cast: string }) {
  const t = useTheme();
  const [width, setWidth] = useState(0);
  // The scene leaves a mark where the character goes (server/scripts/app-content.ts).
  const svg = useMemo(() => art?.replace('%ME%', () => artOf(cast)), [art, cast]);
  const height = width / RATIO;
  const s = Math.max(width / 360, height / 200);
  return (
    <View
      onLayout={(e) => setWidth(Math.round(e.nativeEvent.layout.width))}
      style={{ width: '100%', aspectRatio: RATIO, borderRadius: 24, overflow: 'hidden', backgroundColor: t.surface2 }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
    >
      {svg && width > 0 ? (
        <View style={{ position: 'absolute', left: (width - 360 * s) / 2, top: height - 200 * s }}>
          <SceneDrawing svg={svg} width={360 * s} height={200 * s} still={t.reduced} />
        </View>
      ) : null}
      {t.scheme === 'dark' ? <View style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.06)' }} /> : null}
    </View>
  );
});
