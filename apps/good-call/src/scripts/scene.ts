// Draws the illustrated scenes (src/lib/scenes.ts) into [data-scene] boxes, with the
// visitor's own character in them. The reader asks for each scene just before its screen is
// shown (src/scripts/deck.ts), so a long module does not draw them all at once.

import { sceneSvg, readSpec } from '../lib/scenes';
import { artOf } from './avatar';
import { PROFILE_EVENT, readProfile } from './store';

const character = () => `<image href="${artOf(readProfile().character.cast)}" width="200" height="200"/>`;

/** Draws every scene inside `root` that has not been drawn yet. */
export function drawScenes(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('[data-scene]:not([data-drawn])').forEach((box) => {
    const spec = readSpec(box.dataset.scene ?? '');
    if (!spec) return;
    box.innerHTML = sceneSvg(spec, character());
    box.dataset.drawn = 'true';
  });
}

// A newly chosen character shows in every scene already drawn.
document.addEventListener(PROFILE_EVENT, () => {
  document.querySelectorAll('[data-scene-me]').forEach((me) => (me.innerHTML = character()));
});
