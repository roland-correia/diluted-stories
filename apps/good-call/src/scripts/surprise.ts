// "Surprise me", on Home: opens any module for this visitor's age that isn't finished; once
// they all are, any of them.

import { spaceOf, type SpaceId } from '../lib/spaces';
import { moduleStates } from './store';

document.querySelector('[data-surprise]')?.addEventListener('click', () => {
  const all = moduleStates().filter(({ module }) => !spaceOf(module.space as SpaceId).apart);
  const fresh = all.filter((state) => !state.complete);
  const from = fresh.length ? fresh : all;
  if (from.length) location.href = from[Math.floor(Math.random() * from.length)].module.path;
});
