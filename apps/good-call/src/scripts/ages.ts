// Keeps <html data-age> in step when the visitor's age changes, on the opening screen or
// the profile. The stylesheet does the rest: it hides whatever is written for another age
// (AGES, in src/styles/global.css). Base.astro sets it first, before the page paints.

import { ageOf } from '../lib/ages';
import { PROFILE_EVENT, readProfile } from './store';

/** Sent on `document` when the visitor's age changes, so lists can count again. */
export const AGE_EVENT = 'gc:age';

const root = document.documentElement;

document.addEventListener(PROFILE_EVENT, () => {
  const band = readProfile().age;
  const age = band ? String(ageOf(band)) : undefined;
  if (root.dataset.age === age) return;
  if (age) root.dataset.age = age;
  else delete root.dataset.age;
  document.dispatchEvent(new CustomEvent(AGE_EVENT));
});
