import type { SetId } from './site';

// What somebody might not want others to know they have opened. The phone may be shared with
// the person it is about, and a teacher may be looking, so these never appear on Home as
// something to carry on with, and a school is never told how one pupil did in them. They are
// not marked as private anywhere: a label would give away what it is meant to hide.
export const quiet: Partial<Record<SetId, true | readonly string[]>> = {
  dating: ['control'],
  growing: true,
  consent: ['pressure', 'sex', 'health', 'family'],
  online: ['nudes'],
  respect: ['bullying'],
  porn: true,
  mind: true,
  brains: true,
  body: ['drugs', 'muscle'],
  talking: ['asking', 'loss', 'separation'],
  earning: ['betting', 'exploitation'],
  lgbt: true,
};

/** Whether a module, as 'group/module', is one of them. */
export const isPrivate = (key: string): boolean => {
  const [set, module] = key.split('/');
  const which = quiet[set as SetId];
  return which === true || Boolean(which?.includes(module));
};
