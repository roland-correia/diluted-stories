// The visitor's character, drawn as a member of the painted cast (src/lib/cast.ts):
// the full-length figure (on the stage and in scenes) and the round portrait (on the
// shelves, the profile and course pages). Anyone whose saved character has no art,
// from an old save or a damaged one, is shown as the default character.
//
// The figure is 120 x 222 units, feet on the ground at y 214 (src/scripts/cast-art.ts).

import { backgrounds, bonusBackgrounds, DEFAULT_CAST, type Character } from '../lib/game';
import { hasArt, type CastId, type Pose } from '../lib/cast';
import { castAvatarSvg, castSvg } from './cast-art';

let drawn = 0;

/** Who a character plays: their chosen cast member, if their art is here, or the default. */
export const castOf = (character: Partial<Character> | undefined): CastId =>
  hasArt(character?.cast) ? character.cast : (DEFAULT_CAST as CastId);

/** The character's background colour. */
export function backgroundColour(character: Partial<Character>): string {
  const bg = character.background;
  if (typeof bg === 'number') return backgrounds[bg] ?? backgrounds[0];
  return (bg && bonusBackgrounds[bg]?.colour) ?? backgrounds[0];
}

/** The round portrait, on the character's background colour. */
export function avatarSvg(character: Partial<Character>, size = 96): string {
  drawn += 1;
  return castAvatarSvg(castOf(character), backgroundColour(character), size, `gc-clip-${drawn.toString(36)}`);
}

/** The full-length figure. `poses` limits the pictures loaded (scenes need only a few). */
export function characterSvg(character: Partial<Character>, options: { poses?: readonly Pose[] } = {}): string {
  return castSvg(castOf(character), options.poses);
}
