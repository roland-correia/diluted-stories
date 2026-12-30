// The learner's character: one of the website's drawings (apps/good-call/src/data/
// character-art.json), still, on the background colour they chose.

import { memo } from 'react';
import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { backgrounds, bonusBackgrounds, characterArt, DEFAULT_CHARACTER, PORTRAIT, type Character } from '../website';

/** The drawing's parts, in a 200 by 200 box. As in its own file, a shape with no fill given has none. */
export const artOf = (cast: string): string => `<g fill="none">${characterArt[cast] ?? characterArt[DEFAULT_CHARACTER]}</g>`;

/** The colour behind the character: one of the six, or an earned one. */
export function backgroundColour(background: Character['background']): string {
  if (typeof background === 'number') return backgrounds[background] ?? backgrounds[0];
  return bonusBackgrounds[background]?.colour ?? backgrounds[0];
}

/** Head and shoulders, with the eyes at the centre. */
export const Face = memo(function Face({ cast, size }: { cast: string; size: number }) {
  return <SvgXml xml={`<svg viewBox="${PORTRAIT.join(' ')}">${artOf(cast)}</svg>`} width={size} height={size} />;
});

/** The round portrait, on the learner's background colour. */
export function Portrait({ character, size }: { character: Character; size: number }) {
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: backgroundColour(character.background) }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
    >
      <Face cast={character.cast} size={size} />
    </View>
  );
}
