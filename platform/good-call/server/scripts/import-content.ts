// Builds content/content.json from the web app's own files, so the platform and
// the website always teach the same thing:
//   apps/good-call/src/content/scenarios/<course>/*.yaml   the scenarios
//   apps/good-call/src/lib/site.ts                          courses and modules
//   apps/good-call/src/lib/takeaways.ts                     key words and lessons
//   apps/good-call/src/lib/option-order.ts                  the fixed answer order
//   apps/good-call/src/lib/seasons.ts                       seasons, where it exists
//
// Drafts are left out. Run: npm run import-content (after npm ci in apps/good-call,
// which provides the YAML parser).

import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import type { Content, Course, Module, Scenario, Season } from '../src/content.ts';

const here = dirname(fileURLToPath(import.meta.url));
const web = resolve(here, '../../../../apps/good-call');
const out = resolve(here, '../../content/content.json');

const require = createRequire(join(web, 'package.json'));
const YAML = require('yaml') as { parse: (text: string) => any };
const lib = (file: string) => import(pathToFileURL(join(web, 'src/lib', file)).href);

const site = await lib('site.ts');
const { takeawaysFor } = await lib('takeaways.ts');
const { optionOrder } = await lib('option-order.ts');
const seasonsFile = join(web, 'src/lib/seasons.ts');
const webSeasons: { id: string; name: string; set: string; episodes: string[] }[] = existsSync(seasonsFile)
  ? (await lib('seasons.ts')).seasons
  : [];

// The youngest age each course is written for, from its own note on the website.
// To confirm with each course's reviewer before schools use it.
const courseAge: Record<string, number> = {
  consent: 18,
  'respect-first': 13,
  online: 16,
  'online-teen': 13,
  racism: 18,
  interview: 16,
  administrator: 16,
  'customer-service': 16,
  'work-tests': 16,
};
const DEFAULT_AGE = 18;
// Modules written for an older age than the rest of their course.
const moduleAge: Record<string, number> = {
  'respect-first/porn': 16,
  'respect-first/habit': 16,
};
// Sex education modules, used only where site.ts does not mark a `strand` itself.
const sexEducationFallback = new Set([
  'consent/intimacy',
  'consent/yourself',
  'consent/relationships',
  'respect-first/porn',
  'respect-first/habit',
  'online/adult-sites',
  'online/hooking-up',
]);

const scenarios: Record<string, Scenario> = {};
const courses: Course[] = [];
const root = join(web, 'src/content/scenarios');

for (const [courseId, set] of Object.entries<any>(site.sets)) {
  if (!set.live) continue;
  const folder = join(root, courseId);
  if (!existsSync(folder)) continue;

  const entries = readdirSync(folder)
    .filter((file) => file.endsWith('.yaml'))
    .map((file) => ({ slug: file.slice(0, -5), data: YAML.parse(readFileSync(join(folder, file), 'utf8')) }))
    .filter(({ data }) => data.draft === false)
    .sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0) || a.slug.localeCompare(b.slug));
  if (entries.length === 0) continue;

  const categories: Record<string, any> = site.categories[courseId] ?? {};
  const hasStrands = Object.values(categories).some((c: any) => c.strand);
  const sections = Object.keys(categories).length
    ? Object.entries(categories).map(([id, c]: [string, any]) => ({ id, name: c.name, blurb: c.blurb, strand: c.strand }))
    : [{ id: courseId, name: set.name, blurb: set.blurb, strand: undefined }];

  const modules: Module[] = [];
  for (const section of sections) {
    const inModule = entries.filter(({ data }) => (Object.keys(categories).length ? data.category === section.id : true));
    if (inModule.length === 0) continue;
    const { words, learned } = takeawaysFor(courseId, section.id, inModule.map((e) => e.slug));
    const key = `${courseId}/${section.id}`;
    for (const { slug, data } of inModule) {
      const id = `${courseId}/${slug}`;
      scenarios[id] = {
        id,
        course: courseId,
        module: section.id,
        title: data.title,
        situation: String(data.situation).trim(),
        question: data.question,
        options: data.options.map((o: any, index: number) => ({ index, text: o.text, call: o.call, why: o.why })),
        order: optionOrder(id, data.options.length),
        principle: data.principle,
      };
    }
    modules.push({
      id: section.id,
      name: section.name,
      blurb: section.blurb,
      sexEducation: hasStrands ? section.strand === 'sex' : sexEducationFallback.has(key),
      minAge: Math.max(courseAge[courseId] ?? DEFAULT_AGE, moduleAge[key] ?? 0),
      scenarios: inModule.map((e) => `${courseId}/${e.slug}`),
      words,
      learned,
    });
  }
  courses.push({ id: courseId, name: set.name, group: set.group, minAge: courseAge[courseId] ?? DEFAULT_AGE, modules });
}

const seasons: Season[] = webSeasons
  .map((s) => ({ id: s.id, name: s.name, course: s.set, episodes: s.episodes.filter((e) => courses.find((c) => c.id === s.set)?.modules.some((m) => m.id === e)) }))
  .filter((s) => s.episodes.length > 0);

const body = { courses, scenarios, seasons };
const version = createHash('sha256').update(JSON.stringify(body)).digest('hex').slice(0, 12);
const content: Content = { version, ...body };

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(content));
console.log(
  `content ${version}: ${courses.length} courses, ${courses.reduce((n, c) => n + c.modules.length, 0)} modules, ${Object.keys(scenarios).length} scenarios, ${seasons.length} seasons -> ${out}`,
);
