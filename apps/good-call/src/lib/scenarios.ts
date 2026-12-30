import { getCollection, type CollectionEntry } from 'astro:content';
import { sets, categories, modulePath, type SetId, type Strand } from './site';
import { agesOf } from './ages';
import type { SpaceId } from './spaces';

export type Scenario = CollectionEntry<'scenarios'>;
export type ChatSpec = NonNullable<Scenario['data']['chat']>;

// Drafts appear while you work (`npm run dev`) and in a preview built with
// PUBLIC_SHOW_DRAFTS=true. A normal build for the live site leaves them out.
const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === 'true';

/** A module, with every question in it, for every age. */
export interface Module {
  /** `${set}/${id}`: what plans, lessons and class schedules are filed under. */
  key: string;
  set: SetId;
  id: string;
  space: SpaceId;
  name: string;
  full: string;
  blurb: string;
  strand?: Strand;
  /** Its reader: '/spaces/relationships/consent/touch/'. */
  path: string;
  scenarios: Scenario[];
  /** The age groups with something in it: 13, 16, 18. */
  ages: number[];
}

let cache: Promise<Module[]> | undefined;

/** Every module with a question to show, group by group, in the order they are listed in src/lib/site.ts. */
export function getModules(): Promise<Module[]> {
  cache ??= load();
  return showDrafts ? load() : cache;
}

async function load(): Promise<Module[]> {
  const all = await getCollection('scenarios', ({ data }) => showDrafts || !data.draft);
  const out: Module[] = [];
  for (const set of Object.keys(sets) as SetId[]) {
    for (const [id, category] of Object.entries(categories[set])) {
      const scenarios = all.filter((s) => s.data.set === set && s.data.category === id).sort((a, b) => a.data.order - b.data.order);
      if (scenarios.length === 0) continue;
      out.push({
        key: `${set}/${id}`,
        set,
        id,
        space: sets[set].space,
        name: category.name,
        full: category.full ?? category.name,
        blurb: category.blurb,
        strand: category.strand,
        path: modulePath(set, id),
        scenarios,
        ages: agesOf(scenarios.map((s) => s.data)),
      });
    }
  }
  return out;
}

/** A space's modules under their group headings. */
export async function groupsIn(space: SpaceId): Promise<{ set: SetId; name: string; full: string; modules: Module[] }[]> {
  const modules = await getModules();
  return (Object.keys(sets) as SetId[])
    .filter((set) => sets[set].space === space)
    .map((set) => ({ set, name: sets[set].name, full: sets[set].full, modules: modules.filter((module) => module.set === set) }))
    .filter((group) => group.modules.length > 0);
}

// The file name without its folder: 'consent/hug-hello' becomes 'hug-hello'.
// The folder is where a question was first filed. It never changes, because saved
// answers, recordings and old links use it; the module it is in is `set` and `category`.
export const slugOf = (scenario: Scenario) => scenario.id.split('/').pop()!;

/** How long a module takes, in minutes: about 45 seconds a question, and a minute to start and finish. */
export const minutesFor = (questions: number) => Math.max(2, Math.round(questions * 0.75) + 1);
