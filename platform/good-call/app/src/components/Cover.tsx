// A course's cover, drawn as a book, exactly as the website draws it
// (apps/good-call/src/lib/cover-svg.ts): a gradient, soft light that drifts, a picture
// that floats gently and the title set like a book jacket. The light and the picture
// are their own layers so they can move; they stay still with reduced motion.

import { memo, useId } from 'react';
import { Animated, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, ClipPath, Defs, G, LinearGradient, RadialGradient, Rect, Stop, Text as SvgText, TSpan } from 'react-native-svg';
import { SvgXml } from 'react-native-svg';
import type { CourseSummary } from '../content-types';
import { useTheme } from '../theme';
import { useLoop } from './art';
import { AGE_BADGE_BOX, ageBadge, DEFAULT_AGE } from '../website';

const W = 200;
const H = 300;

export const Cover = memo(function Cover({
  course,
  width,
  label,
  style,
}: {
  course: CourseSummary;
  width: number;
  /** Read out for the cover; leave out where the course's name is written beside it. */
  label?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const t = useTheme();
  const c = course.cover;
  const k = width / W;
  const height = width * 1.5;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const drift = useLoop(14000, { alternate: true });
  const float = useLoop(6500);
  const font = t.fonts ? { title: 'Lexend_800ExtraBold', sub: 'Lexend_600SemiBold', brand: 'Lexend_700Bold' } : { title: undefined, sub: undefined, brand: undefined };

  const light = {
    transform: [
      { translateX: drift.interpolate({ inputRange: [0, 1], outputRange: [0, -14 * k] }) },
      { translateY: drift.interpolate({ inputRange: [0, 1], outputRange: [0, 10 * k] }) },
      { scale: drift.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) },
    ],
  };
  const motif = {
    transform: [
      { translateY: float.interpolate({ inputRange: [0, 1], outputRange: [0, -4 * k] }) },
      { rotate: float.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-1.2deg'] }) },
    ],
  };
  const motifSize = 116 * k;

  return (
    <View
      accessible={Boolean(label)}
      accessibilityRole={label ? 'image' : undefined}
      accessibilityLabel={label}
      accessibilityElementsHidden={!label}
      importantForAccessibility={label ? 'yes' : 'no-hide-descendants'}
      style={[
        {
          width,
          height,
          borderTopLeftRadius: 6 * Math.max(1, k),
          borderBottomLeftRadius: 6 * Math.max(1, k),
          borderTopRightRadius: 10 * Math.max(1, k),
          borderBottomRightRadius: 10 * Math.max(1, k),
          backgroundColor: c.to,
          shadowColor: '#000',
          shadowOpacity: 0.45,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 10 },
          elevation: 6,
        },
        style,
      ]}
    >
      <View style={{ flex: 1, overflow: 'hidden', borderRadius: 9 * k }}>
        <Svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}>
          <Defs>
            <LinearGradient id={`bg${uid}`} x1="0" y1="0" x2="0.35" y2="1">
              <Stop offset="0" stopColor={c.from} />
              <Stop offset="1" stopColor={c.to} />
            </LinearGradient>
          </Defs>
          <Rect width={W} height={H} fill={`url(#bg${uid})`} />
        </Svg>
        <Animated.View style={[{ position: 'absolute', width, height }, light]}>
          <Svg width={width} height={height} viewBox={`0 0 ${W} ${H}`}>
            <Defs>
              <RadialGradient id={`glow${uid}`}>
                <Stop offset="0" stopColor={c.accent} stopOpacity={0.38} />
                <Stop offset="1" stopColor={c.accent} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Circle cx={160} cy={80} r={90} fill={`url(#glow${uid})`} />
            <Circle cx={30} cy={250} r={100} fill={`url(#glow${uid})`} />
          </Svg>
        </Animated.View>
        <Svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute' }}>
          <Defs>
            <ClipPath id={`clip${uid}`}>
              <Rect width={W} height={H} rx={9} />
            </ClipPath>
          </Defs>
          <G clipPath={`url(#clip${uid})`}>
            <SvgText x={22} y={c.titleTop} fontSize={c.size} fill="#fff" fontFamily={font.title} fontWeight={font.title ? undefined : '800'} letterSpacing={-0.02 * c.size}>
              {c.lines.map((line, i) => (
                <TSpan key={i} x={22} dy={i === 0 ? 0 : c.size * 1.02}>
                  {line.toUpperCase()}
                </TSpan>
              ))}
            </SvgText>
            {c.sub ? (
              <SvgText x={23} y={c.titleBottom + 24} fontSize={11} fill={c.accent} fontFamily={font.sub} fontWeight={font.sub ? undefined : '600'} letterSpacing={0.44}>
                {c.sub.toUpperCase()}
              </SvgText>
            ) : null}
            <G transform="translate(22 270)">
              <SvgText x={20} y={11.5} fontSize={9.5} fill={c.accent} fontFamily={font.brand} fontWeight={font.brand ? undefined : '700'} letterSpacing={1.52}>
                GOOD CALL
              </SvgText>
            </G>
            {/* The age rating, opposite the Good Call mark, as the website draws it. */}
            <Rect x={AGE_BADGE_BOX.x} y={AGE_BADGE_BOX.y} width={AGE_BADGE_BOX.width} height={AGE_BADGE_BOX.height} rx={AGE_BADGE_BOX.rx} fill={c.accent} />
            <SvgText
              x={AGE_BADGE_BOX.x + AGE_BADGE_BOX.width / 2}
              y={AGE_BADGE_BOX.y + AGE_BADGE_BOX.baseline}
              textAnchor="middle"
              fontSize={AGE_BADGE_BOX.fontSize}
              fill={c.to}
              fontFamily={font.title}
              fontWeight={font.title ? undefined : '800'}
              letterSpacing={0.22}
            >
              {ageBadge(course.minAge ?? DEFAULT_AGE)}
            </SvgText>
            <Rect width={9} height={H} fill="#000" opacity={0.28} />
            <Rect x={9} width={1.4} height={H} fill="#fff" opacity={0.14} />
          </G>
        </Svg>
        <View style={{ position: 'absolute', left: 22 * k, top: 270 * k, width: 16 * k, height: 16 * k }}>
          <SvgXml xml={`<svg viewBox="0 0 16 16">${c.brand}</svg>`} width={16 * k} height={16 * k} />
        </View>
        <Animated.View style={[{ position: 'absolute', left: 42 * k, top: c.motifTop * k, width: motifSize, height: motifSize }, motif]}>
          <SvgXml xml={`<svg viewBox="0 0 100 100">${c.motif}</svg>`} width={motifSize} height={motifSize} />
        </Animated.View>
      </View>
    </View>
  );
});
