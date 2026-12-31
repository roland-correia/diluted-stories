// Each kind of opportunity's picture, and the space whose banner colour it borrows, so kinds can
// be told apart at a glance. Kept out of opportunities.ts, which the app's list check also reads.
import type { IconId } from './module-icons';
import type { Kind } from './opportunities-list';
import type { SpaceId } from './spaces';

export const KIND_LOOK: Record<Kind, { icon: IconId; colour: SpaceId }> = {
  job: { icon: 'work', colour: 'work' },
  training: { icon: 'climb', colour: 'equality' },
  volunteering: { icon: 'hand', colour: 'relationships' },
  experience: { icon: 'star', colour: 'parenting' },
  voice: { icon: 'shout', colour: 'money' },
};
