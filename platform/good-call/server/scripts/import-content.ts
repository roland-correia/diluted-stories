// Builds content/content.json from the website's own files, so the platform and the
// website always teach the same thing:
//   apps/good-call/src/content/scenarios/**/*.yaml   the questions
//   apps/good-call/src/lib/site.ts                   groups and modules
//   apps/good-call/src/lib/spaces.ts                 the spaces they are in
//   apps/good-call/src/lib/takeaways.ts              key words and lines to remember
//   apps/good-call/src/lib/option-order.ts           the fixed answer order
//
// Each question names its group and module (`set` and `category`) and the ages it is for.
// Its id is its file's path, which never changes, so saved answers stay with it when it
// moves to another module.
//
// Drafts are left out. Run: npm run import-content (after npm ci in apps/good-call,
// which provides the YAML parser).

import './website-hooks.ts';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import type { Content, Course, Scenario } from '../src/content.ts';
import { lib, questions, slugOf } from './website-content.ts';

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../../content/content.json');

const site = await lib('site.ts');
const { spaceOf } = await lib('spaces.ts');
const { takeawaysFor } = await lib('takeaways.ts');
const { optionOrder } = await lib('option-order.ts');
const { isPrivate } = await lib('private.ts');

const scenarios: Record<string, Scenario> = {};
const courses: Course[] = [];

for (const [courseId, group] of Object.entries<any>(site.sets)) {
  const course: Course = { id: courseId, name: group.name, full: group.full, space: group.space, spaceName: spaceOf(group.space).name, minAge: 0, modules: [] };
  for (const [moduleId, module] of Object.entries<any>(site.categories[courseId])) {
    const inModule = questions(courseId, moduleId);
    if (inModule.length === 0) continue;
    const { words, learned } = takeawaysFor(courseId, moduleId, inModule.map(slugOf));
    for (const { id, data } of inModule) {
      scenarios[id] = {
        id,
        course: courseId,
        module: moduleId,
        minAge: data.minAge,
        ...(data.maxAge === undefined ? {} : { maxAge: data.maxAge }),
        title: data.title,
        situation: String(data.situation).trim(),
        question: data.question,
        options: data.options.map((o: any, index: number) => ({ index, text: o.text, call: o.call, why: o.why })),
        order: optionOrder(id, data.options.length),
        principle: data.principle,
      };
    }
    course.modules.push({
      id: moduleId,
      name: module.name,
      full: module.full ?? module.name,
      blurb: module.blurb,
      sexEducation: module.strand === 'sex',
      ...(isPrivate(`${courseId}/${moduleId}`) ? { private: true } : {}),
      minAge: Math.min(...inModule.map((q) => q.data.minAge)),
      scenarios: inModule.map((q) => q.id),
      words,
      learned,
    });
  }
  if (course.modules.length === 0) continue;
  course.minAge = Math.min(...course.modules.map((m) => m.minAge));
  courses.push(course);
}

const body = { courses, scenarios };
const version = createHash('sha256').update(JSON.stringify(body)).digest('hex').slice(0, 12);
const content: Content = { version, ...body };

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(content));
console.log(`content ${version}: ${courses.length} groups, ${courses.reduce((n, c) => n + c.modules.length, 0)} modules, ${Object.keys(scenarios).length} questions -> ${out}`);
