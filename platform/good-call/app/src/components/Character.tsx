// The learner's character: one of the website's drawings (apps/good-call/src/data/
// character-art.json), still, on the background colour they chose.

import { memo } from 'react';
import { Pressable, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { useTheme } from '../theme';
import { useRoom } from '../ui';
import { backgrounds, bonusBackgrounds, characterArt, characters, DEFAULT_CHARACTER, PORTRAIT, type Character } from '../website';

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

/** Every character, to choose one: four to a row on a phone. `background` is the learner's, or each its own at the start. */
export function Faces({ cast, background, onChange }: { cast?: string; background?: Character['background']; onChange: (cast: string) => void }) {
  const t = useTheme();
  const room = useRoom();
  const gap = t.rem * 0.75;
  const size = Math.floor((Math.min(room, t.rem * 24) - gap * 3) / 4);
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Character" style={{ flexDirection: 'row', flexWrap: 'wrap', gap, width: size * 4 + gap * 3 }}>
      {characters.map(({ id, label }, i) => {
        const on = cast === id;
        return (
          <Pressable
            key={id}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            aria-checked={on}
            accessibilityLabel={label}
            onPress={() => onChange(id)}
            style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}
          >
            <Portrait character={{ name: '', cast: id, background: background ?? i % backgrounds.length }} size={size - 12} />
            <View pointerEvents="none" style={{ position: 'absolute', inset: 0, borderRadius: size / 2, borderWidth: 3, borderColor: on ? t.accent : 'transparent' }} />
          </Pressable>
        );
      })}
    </View>
  );
}
