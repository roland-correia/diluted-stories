// Finding an opening in a long list: by words, kind, place and kind of work. The website
// (src/scripts/openings.ts) and the app use the same rules, so both find the same ones.

import { AREAS, isIn, KINDS, WORKS, workOf, type Area, type Kind, type Opportunity, type Work } from './opportunities-list.ts';

export interface Wanted {
  words: string;
  kind: Kind | '';
  area: Area | '';
  work: Work | '';
}
export const ANYTHING: Wanted = { words: '', kind: '', area: '', work: '' };

/** Enough to choose from without a wall of cards. */
export const AT_ONCE = 12;

/** Lower case, without accents or punctuation, so "Bude-Stratton" matches "bude stratton". */
const normal = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ');

const known = new WeakMap<Opportunity, string>();
function wordsOf(o: Opportunity): string {
  let words = known.get(o);
  if (words === undefined) known.set(o, (words = ` ${normal([o.title, o.org, o.place, AREAS[o.area], KINDS[o.kind], WORKS[workOf(o)]].join(' '))}`));
  return words;
}

/** What suits someone, in the order of the list. Each word has to start a word, so "it" doesn't find "with". */
export function matching(list: readonly Opportunity[], { words, kind, area, work }: Wanted, age: number): Opportunity[] {
  const terms = normal(words).split(' ').filter(Boolean);
  return list.filter((o) => o.minAge <= age && (!kind || o.kind === kind) && isIn(o, area) && (!work || workOf(o) === work) && terms.every((term) => wordsOf(o).includes(` ${term}`)));
}

/** The kinds of work there is something in, by name. */
export const worksIn = (list: readonly Opportunity[]): Work[] => {
  const there = new Set(list.map(workOf));
  return (Object.keys(WORKS) as Work[]).filter((id) => there.has(id));
};

/** "1,204 openings". */
export const howMany = (n: number): string => `${n.toLocaleString('en-GB')} ${n === 1 ? 'opening' : 'openings'}`;

/** What it is, on its card: not everything in Apprenticeships is one. */
export const tagOf = (o: Pick<Opportunity, 'kind' | 'title'>): string => (o.kind === 'training' && !/\bapprentic/i.test(o.title) ? 'Training' : ONE[o.kind]);
const ONE: Record<Kind, string> = { job: 'Job', training: 'Apprenticeship', volunteering: 'Volunteering', experience: 'Experience', voice: 'Panel' };
