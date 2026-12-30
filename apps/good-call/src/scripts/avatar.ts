// The visitor's character (src/lib/characters.ts): the round portrait, with the eyes at its
// centre, and the larger drawing that stands in the scenes.

import { backgrounds, bonusBackgrounds, type Character } from '../lib/game';
import { DEFAULT_CHARACTER, isCharacter, PORTRAIT } from '../lib/characters';
import { href } from '../lib/paths';

/** Which character someone has: the one they chose, or the default if it no longer exists. */
export const artOf = (id: unknown): string => href(`/characters/${isCharacter(id) ? id : DEFAULT_CHARACTER}.svg`);

/** The character's background colour. */
export function backgroundColour(character: Partial<Character>): string {
  const bg = character.background;
  if (typeof bg === 'number') return backgrounds[bg] ?? backgrounds[0];
  return (bg && bonusBackgrounds[bg]?.colour) ?? backgrounds[0];
}

/** The round portrait, on the character's background colour. */
export const avatarSvg = (character: Partial<Character>): string =>
  `<svg viewBox="${PORTRAIT.join(' ')}" aria-hidden="true" focusable="false" style="background:${backgroundColour(character)}"><image href="${artOf(character.cast)}" width="200" height="200"/></svg>`;
