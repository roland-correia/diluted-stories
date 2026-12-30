// Builds the app's content (app/src/content/) from the website's own files and code,
// so the app shows exactly what the website shows: the same modules, lesson cards, key
// words, questions, reasons, scenes, habits, facts, help lists and read-aloud script.
//
//   apps/good-call/src/content/scenarios/**/*.yaml   the questions
//   apps/good-call/src/lib/*.ts                      everything else, run as is
//
// The website's code is loaded as it is (see website-hooks.ts), not copied. Drafts are
// left out, as on the live website. What the app can run for itself (the spaces, the ages,
// the characters, the games) it imports directly: see app/src/website.ts.
//
// Run: npm run app-content (after npm ci in apps/good-call).

import './website-hooks.ts';
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { isMotion } from '../../client/src/scene-frames.ts';
import { lib, questionCount, questions, slugOf, web, type Entry } from './website-content.ts';

const app = resolve(dirname(fileURLToPath(import.meta.url)), '../../app');
const out = join(app, 'src/content');

// The read-aloud clips check which recordings exist, from the website's folder.
process.chdir(web);

const { sets, categories } = await lib('site.ts');
const { teachingOf, cuesFor } = await lib('modules.ts');
const { takeawaysFor, learnedByAge } = await lib('takeaways.ts');
const { factFor } = await lib('facts.ts');
const { sceneFor, sceneForModule, specText } = await lib('scene-map.ts');
const { sceneSvg } = await lib('scenes.ts');
const { moduleNarration } = await lib('module-narration.ts');
const { questionNarration, SAMPLE } = await lib('narration.ts');
const { say } = await lib('voice-clips.ts');
const { sentences, speakable } = await lib('speech.ts');
const { optionOrder } = await lib('option-order.ts');
const { helpFor } = await lib('support.ts');
const { badgeIcons } = await lib('icons.ts');
const { stages } = await lib('journey.ts');

// ---------------------------------------------------------------- read aloud

/** What Listen says: the recorded clips (null if any is missing) and the same as sentences, for the device's voice. */
function speech(pieces: string[]) {
  const ids = say(pieces);
  return {
    clips: ids ? ids.split('|').map((piece: string) => piece.split(' ')) : null,
    text: pieces.flatMap((piece) => sentences(speakable(piece))),
  };
}

// ---------------------------------------------------------------- scenes

/**
 * The parts of a scene that move on the website (.scene .twinkle and the rest in
 * global.css). The app has no CSS, so each keeps its motion as data-motion, and any
 * delay as data-delay in seconds; client/src/scene-frames.ts says how, and
 * app/src/components/SceneMotion.tsx moves them.
 */
function motionOf(classes: string): string | undefined {
  const names = classes.split(/\s+/);
  // "sweep sweep-2" is the second beam: its own pivot and timing.
  return names.includes('sweep-2') ? 'sweep-2' : names.find(isMotion);
}

/** React Native's SVG reads colours as rgba(r, g, b, a), and has no CSS. */
function forNative(svg: string): string {
  return svg
    .replace(/rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)/g, 'rgba($1, $2, $3, $4)')
    .replace(/\s*style="animation-delay:([\d.]+)s"/g, ' data-delay="$1"')
    .replace(/\s*class="([^"]*)"/g, (_all, classes: string) => {
      const motion = motionOf(classes);
      return motion ? ` data-motion="${motion}"` : '';
    })
    .replace(/\s*(aria-hidden|focusable|pointer-events|data-(?!motion|delay)[a-z-]+)="[^"]*"/g, '')
    .replace(/\s+\/>/g, '/>')
    .replace(/>\s+</g, '><');
}

/** Where the learner's character goes in a drawing; the app puts it there (components/Scene.tsx). */
const ME = '%ME%';

function drawing(spec: { setting: string }): string {
  const drawn = forNative(sceneSvg(spec, ME));
  // An SVG inside an SVG is drawn differently from phone to phone: a scaled, clipped group is not.
  const box = new RegExp(`<svg x="([\\d.-]+)" y="([\\d.-]+)" width="([\\d.]+)" height="\\3" viewBox="0 0 200 200">${ME}</svg>`);
  if (!box.test(drawn)) throw new Error(`No character in the scene ${specText(spec)}`);
  return drawn.replace(
    box,
    (_all, x: string, y: string, size: string) =>
      `<g transform="translate(${x} ${y}) scale(${Number(size) / 200})"><defs><clipPath id="me"><rect width="200" height="200"/></clipPath></defs><g clip-path="url(#me)">${ME}</g></g>`,
  );
}

// ---------------------------------------------------------------- the modules

const groups: object[] = [];
const modules: object[] = [];
const files: Record<string, { modules: Record<string, object>; scenarios: Record<string, any>; scenes: Record<string, string> }> = {};

for (const [set, group] of Object.entries<any>(sets)) {
  const file: (typeof files)[string] = { modules: {}, scenarios: {}, scenes: {} };
  const scene = (spec: { setting: string }) => {
    const key: string = specText(spec);
    file.scenes[key] ??= drawing(spec);
    return key;
  };

  for (const [id, category] of Object.entries<any>(categories[set])) {
    const entries = questions(set, id);
    if (entries.length === 0) continue;
    const key = `${set}/${id}`;
    modules.push({
      key,
      group: set,
      id,
      space: group.space,
      name: category.name,
      full: category.full ?? category.name,
      blurb: category.blurb,
      questions: entries.map(({ id: question, data }) => ({ id: question, minAge: data.minAge, ...(data.maxAge ? { maxAge: data.maxAge } : {}), words: `${data.title} ${data.topic}` })),
    });

    const teaching = teachingOf(set, id);
    const narration = moduleNarration({ key, set, id, name: category.name, scenarios: entries });
    const taken = takeawaysFor(set, id, entries.map(slugOf));
    const bySlug = new Map(entries.map((entry: Entry) => [slugOf(entry), entry.data]));
    file.modules[id] = {
      scene: scene(sceneForModule(set, id)),
      lead: teaching.lead,
      sections: teaching.sections,
      habit: teaching.habit,
      cues: cuesFor(set, id),
      words: taken.words,
      learned: learnedByAge(taken.learned, (slug: string) => bySlug.get(slug)).map((lesson: { from: string; text: string; ages: number[] }) => ({
        text: lesson.text,
        ages: lesson.ages,
        say: speech(narration.learned.get(lesson.from)),
      })),
      fact: factFor(set, id) ?? null,
      say: {
        intro: speech(narration.intro),
        learn: narration.learn.map(speech),
        finish: Object.fromEntries(Object.entries<string[]>(narration.finish).map(([part, pieces]) => [part, speech(pieces)])),
      },
    };

    for (const entry of entries) {
      const { data } = entry;
      const voice = questionNarration(entry);
      file.scenarios[entry.id] = {
        id: entry.id,
        title: data.title,
        situation: data.situation.trim().split(/\n\s*\n/),
        question: data.question,
        options: data.options.map((option: any) => ({ text: option.text, call: option.call, why: option.why })),
        order: optionOrder(entry.id, data.options.length),
        principle: data.principle,
        chat: data.chat ?? null,
        scene: data.chat ? null : scene(sceneFor(entry.id, set, id, data.scene)),
        say: {
          base: speech(voice.base),
          options: speech(voice.options),
          chosen: voice.chosen.map(speech),
          other: voice.other.map(speech),
          good: speech(voice.good),
          takeaway: speech(voice.takeaway),
        },
      };
    }
  }

  if (Object.keys(file.modules).length === 0) continue;
  groups.push({ id: set, name: group.name, full: group.full, space: group.space, help: helpFor(set) ?? null });
  files[set] = file;
}

const index = {
  groups,
  modules,
  badges: badgeIcons,
  sample: speech([SAMPLE]),
  voice: 'https://dilutedstories.com/projects/good-call/voice/clips/',
};

// ---------------------------------------------------------------- write

const version = createHash('sha256').update(JSON.stringify([index, files])).digest('hex').slice(0, 12);
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'groups'), { recursive: true });
writeFileSync(join(out, 'catalogue.json'), JSON.stringify({ version, ...index }));
for (const [id, file] of Object.entries(files)) writeFileSync(join(out, 'groups', `${id}.json`), JSON.stringify(file));

// Metro bundles only what is required by name, so each group gets its own line.
const ids = Object.keys(files);
writeFileSync(
  join(out, 'index.ts'),
  `// Made by server/scripts/app-content.ts from the website's content. Do not edit.
import type { Catalogue, GroupFile } from '../content-types';

export const catalogue = require('./catalogue.json') as Catalogue;

/** Each group's full content, loaded the first time one of its modules is opened. */
export const groupFiles: Record<string, () => GroupFile> = {
${ids.map((id) => `  ${JSON.stringify(id)}: () => require(${JSON.stringify(`./groups/${id}.json`)}),`).join('\n')}
};
`,
);

// The pictures on the Journey page (app/src/screens/Journey.tsx), in the app so they show offline.
const pictures: string[] = stages.flatMap((stage: { shots: { file: string }[] }) => stage.shots.map((shot) => shot.file));
mkdirSync(join(out, 'journey'));
for (const file of pictures) copyFileSync(join(web, 'public/journey', `${file}.webp`), join(out, 'journey', `${file}.webp`));
writeFileSync(
  join(out, 'journey.ts'),
  `// Made by server/scripts/app-content.ts from the website's pictures. Do not edit.
import type { ImageSourcePropType } from 'react-native';

export const pictures: Record<string, ImageSourcePropType> = {
${pictures.map((file) => `  ${JSON.stringify(file)}: require(${JSON.stringify(`./journey/${file}.webp`)}),`).join('\n')}
};
`,
);

const written = Object.values(files).flatMap((file) => Object.values(file.scenarios));
if (written.length !== questionCount) throw new Error(`${questionCount - written.length} questions are in no module`);
const size = ['catalogue.json', ...ids.map((id) => `groups/${id}.json`)].reduce((sum, file) => sum + readFileSync(join(out, file)).length, 0);
const unrecorded = written.filter((question) => !question.say.base.clips).length;
console.log(`App content ${version}: ${groups.length} groups, ${modules.length} modules, ${written.length} questions, ${(size / 1024).toFixed(0)} KB. Questions without recorded clips: ${unrecorded}.`);
