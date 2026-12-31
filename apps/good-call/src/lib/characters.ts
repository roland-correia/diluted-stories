// The characters visitors choose from: still, flat portraits made with DiceBear's online
// generator (tools/characters/generate.mjs), in its "Jonna" style, which is in the public
// domain (CC0 1.0). Everyone can pick any of them, at any time, and they are used for nothing
// else: the people on Search are a separate set, made the same way (public/cast).
//
// Every drawing is 200 x 200 with the eyes in the same place, so a portrait is simply the
// circle around that point.

import list from '../data/characters.json';

export interface CharacterArt {
  id: string;
  /** What a screen reader says for it. */
  label: string;
}

export const characters: readonly CharacterArt[] = list;

/** The people on Search: other faces, so the one someone chose is never on anything else. */
export const castFile = (id: string) => `/cast/${id}.svg`;

/** Everyone's character until they choose. */
export const DEFAULT_CHARACTER = 'braids';

export const isCharacter = (id: unknown): id is string => characters.some((character) => character.id === id);

/** The point halfway between the eyes. */
export const EYES = { x: 87.4, y: 85 } as const;
/** How far a portrait reaches around it. */
const REACH = 83;
/** The viewBox of a portrait: a square with the eyes exactly in the middle. */
export const PORTRAIT = [EYES.x - REACH, EYES.y - REACH, REACH * 2, REACH * 2].map((n) => Number(n.toFixed(1))) as [number, number, number, number];
