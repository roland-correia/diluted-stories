// Draws a member of the painted cast (src/lib/cast.ts) in the same frame as the drawn
// character (characterSvg in ./avatar.ts): 120 x 222, feet on the ground at y 214. So the
// stage, the scenes and the reactions work the same for both.
//
// Each pose is an image cut out and framed by tools/characters, 180 x 222 in these
// units (900 x 1110 pixels) with the character centred at x 60, so a waving arm has
// room. All the poses are layered, and the moves show one and hide the others
// (the .on-* and .off-* classes, in src/styles/global.css); where a pose has not been
// painted yet, the idle pose stays and the whole figure does the move instead.

import { href } from '../lib/paths';
import { posesOf, type CastId, type Pose } from '../lib/cast';

/** Which painted pose each move shows, best first. A move with none keeps the idle pose. */
const SHOWS: Record<string, Pose[]> = {
  wave: ['wave'],
  jump: ['cheer', 'laugh'],
  dance: ['cheer', 'laugh'],
  cheer: ['cheer', 'laugh'],
  laugh: ['laugh', 'cheer'],
  nod: ['think'],
  think: ['think'],
};

export const poseUrl = (id: CastId, pose: Pose | 'portrait') => href(`/characters/${id}/${pose}.webp`);

/**
 * The full-length figure. `only` limits the poses loaded (the scenes need just the
 * idle, the cheer and the thinking pose).
 */
export function castSvg(id: CastId, only?: readonly Pose[]): string {
  const have = posesOf(id).filter((pose) => !only || only.includes(pose) || pose === 'idle');
  // For each move, the pose it shows (if painted).
  const showing = Object.entries(SHOWS)
    .map(([move, wanted]) => [move, wanted.find((pose) => have.includes(pose))] as const)
    .filter((entry): entry is readonly [string, Pose] => Boolean(entry[1]));
  const classes = (pose: Pose) => {
    const list = [`pose`, `pose-${pose}`];
    for (const [move, shown] of showing) {
      if (shown === pose) list.push(`on-${move}`);
      else if (pose === 'idle' || pose === 'blink') list.push(`off-${move}`);
    }
    return list.join(' ');
  };
  // Idle first, the blink straight over it, then the moves.
  const order = (['idle', 'blink', ...have.filter((p) => p !== 'idle' && p !== 'blink')] as Pose[]).filter((p) => have.includes(p));
  const images = order
    .map(
      (pose) =>
        `<image class="${classes(pose)}" href="${poseUrl(id, pose)}" x="-30" y="0" width="180" height="222" preserveAspectRatio="xMidYMax meet"/>`,
    )
    .join('');
  return `<svg viewBox="0 0 120 222" class="char char-art${have.includes('blink') ? ' can-blink' : ''}" overflow="visible" aria-hidden="true" focusable="false">
  <ellipse class="c-shadow" cx="60" cy="214" rx="26" ry="4.5" fill="#000" opacity="0.22"/>
  <g class="c-body">${images}</g>
  <path class="c-heart" d="M60 4c-5-5-12-2-10 5 2 4 10 9 10 9s8-5 10-9c2-7-5-10-10-5z" fill="#e8476e" opacity="0"/>
</svg>`;
}

/** The round portrait, on the visitor's background colour. */
export function castAvatarSvg(id: CastId, background: string, size: number, clipId: string): string {
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true" focusable="false" class="avatar-svg avatar-art">
  <defs><clipPath id="${clipId}"><circle cx="60" cy="60" r="60"/></clipPath></defs>
  <g clip-path="url(#${clipId})">
    <rect width="120" height="120" fill="${background}"/>
    <circle cx="96" cy="22" r="14" fill="#fff" opacity="0.2"/>
    <image href="${poseUrl(id, 'portrait')}" width="120" height="120"/>
  </g>
</svg>`;
}
