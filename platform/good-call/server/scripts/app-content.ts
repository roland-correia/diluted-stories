// Builds the app's content (app/src/content/) from the website's own files and code,
// so the app shows exactly what the website shows: the same courses, covers, modules,
// lesson cards, key words, questions, reasons, scenes, habits, facts, help lists,
// charities, seasons and read-aloud script.
//
//   apps/good-call/src/content/scenarios/<course>/*.yaml   the questions
//   apps/good-call/src/lib/*.ts                            everything else, run as is
//   content/content.json                                   ages and sex education labels
//                                                          (from npm run import-content)
//
// The website's modules are loaded as they are (see website-hooks.ts), not copied.
// Drafts are left out, as on the live website.
//
// Run: npm run app-content (after npm run import-content, and npm ci in apps/good-call).

import './website-hooks.ts';
import { createRequire } from 'node:module';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import type { Content } from '../src/content.ts';
import { isMotion } from '../../client/src/scene-frames.ts';

const here = dirname(fileURLToPath(import.meta.url));
const web = resolve(here, '../../../../apps/good-call');
const app = resolve(here, '../../app');
const out = join(app, 'src/content');
const platformContent = JSON.parse(readFileSync(resolve(here, '../../content/content.json'), 'utf8')) as Content;

// The read-aloud clips check which recordings exist, from the website's folder.
process.chdir(web);

const require = createRequire(join(web, 'package.json'));
const YAML = require('yaml') as { parse: (text: string) => any };
const lib = (file: string) => import(pathToFileURL(join(web, 'src/lib', file)).href);

const site = await lib('site.ts');
const { courses: courseLooks, categories: exploreCategories } = await lib('courses.ts');
const { moduleOf, cuesFor } = await lib('modules.ts');
const { takeawaysFor } = await lib('takeaways.ts');
const { factFor } = await lib('facts.ts');
const { sceneFor, sceneForTopic } = await lib('scene-map.ts');
const { sceneSvg } = await lib('scenes.ts');
const { courseNarration, topicsOf, minutesFor } = await lib('course-narration.ts');
const { questionNarration, SAMPLE } = await lib('narration.ts');
const { ageLabel, minAgeOf, moduleMinAge } = await lib('ages.ts');
const { say } = await lib('voice-clips.ts');
const { sentences, speakable } = await lib('speech.ts');
const { optionOrder } = await lib('option-order.ts');
const { cast, castUnlockedBy, hasArt, choosable, posesOf } = await lib('cast.ts');
const { helpFor } = await lib('support.ts');
const { coverLayout, motifSvg, BRAND } = await lib('cover-svg.ts');
const { seasons } = await lib('seasons.ts');
const { badgeIcons } = await lib('icons.ts');

// ---------------------------------------------------------------- the scenarios

interface Entry {
  id: string;
  data: any;
}

/** A course's live scenarios, in the website's order: category, then `order`. */
function scenariosOf(set: string): Entry[] {
  const folder = join(web, 'src/content/scenarios', set);
  if (!existsSync(folder)) return [];
  const categoryIds = Object.keys(site.categories[set] ?? {});
  const rank = (entry: Entry) => categoryIds.indexOf(entry.data.category ?? '');
  return readdirSync(folder)
    .filter((file) => file.endsWith('.yaml'))
    .map((file) => {
      const data = YAML.parse(readFileSync(join(folder, file), 'utf8'));
      // The website's defaults (src/content.config.ts).
      return { id: `${set}/${file.slice(0, -5)}`, data: { question: 'What is the best call?', draft: true, ...data } };
    })
    .filter((entry) => entry.data.draft === false)
    .sort((a, b) => rank(a) - rank(b) || a.data.order - b.data.order);
}

const slugOf = (entry: { id: string }) => entry.id.split('/').pop()!;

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

interface SceneOut {
  /** Everything but the visitor's character, 360 x 200. */
  svg: string;
  /** Where the visitor's character stands, in the scene's units. */
  me: { x: number; y: number; width: number; height: number };
  night: boolean;
}

function scene(spec: { setting: string; cast: string }, seed: string): [string, SceneOut] {
  const key = `${spec.setting}:${spec.cast}@${seed}`;
  const drawn: string = sceneSvg(spec, seed, 'amara');
  const me = /<g data-scene-me="">(<svg[^>]*>)[\s\S]*?<\/svg><\/g>/.exec(drawn);
  if (!me) throw new Error(`No character in the scene ${key}`);
  const attr = (name: string) => Number(new RegExp(`\\s${name}="([\\d.-]+)"`).exec(me[1])![1]);
  const rest = drawn.replace(me[0], '');
  // Anyone else in the scene is drawn from the painted cast, which is only the visitor's for now.
  if (/<image/.test(rest)) throw new Error(`The scene ${key} has another painted character: the app draws only the visitor's.`);
  return [
    key,
    {
      svg: forNative(rest),
      me: { x: attr('x'), y: attr('y'), width: attr('width'), height: attr('height') },
      night: /class="scene-art night"/.test(drawn),
    },
  ];
}

// ---------------------------------------------------------------- courses

const platformCourse = (id: string) => platformContent.courses.find((c) => c.id === id);
const shelfName: Record<string, string> = {
  everyday: site.groups.everyday.name,
  parenting: site.groups.parenting.name,
  work: site.groups.work.name,
};
const plainWords = (text: string) => text.toLowerCase();

const catalogue: any[] = [];
const files: Record<string, unknown> = {};

for (const [id, set] of Object.entries<any>(site.sets)) {
  const look = courseLooks[id];
  const layout = coverLayout(id);
  const cover = {
    lines: look.cover.lines,
    sub: look.cover.sub ?? null,
    from: look.cover.from,
    to: look.cover.to,
    accent: look.cover.accent,
    size: layout.size,
    titleTop: layout.titleTop,
    titleBottom: layout.titleBottom,
    motifTop: layout.motifTop,
    motif: forNative(motifSvg(look.cover.motif, look.cover.accent)),
    brand: forNative(BRAND(look.cover.accent)),
  };
  const base = {
    id,
    name: set.name,
    full: set.full,
    group: set.group,
    blurb: set.blurb,
    tagline: look.tagline,
    category: look.category,
    cover,
  };
  const entries = set.live ? scenariosOf(id) : [];
  if (!set.live || entries.length === 0) {
    // Who it will be written for, so it is only announced to those ages (src/lib/ages.ts).
    catalogue.push({ ...base, live: false, minAge: minAgeOf(id) });
    continue;
  }

  const topics = topicsOf(id, entries);
  const platform = platformCourse(id);
  const narration = courseNarration(id, entries);
  const scenes: Record<string, SceneOut> = {};
  const addScene = (spec: { setting: string; cast: string }, seed: string) => {
    const [key, value] = scene(spec, seed);
    scenes[key] = value;
    return key;
  };

  const modules = topics.map((topic: any, t: number) => {
    const module = moduleOf(id, topic.id);
    const slugs = topic.scenarios.map(slugOf);
    const taken = takeawaysFor(id, topic.id, slugs);
    const fromPlatform = platform?.modules.find((m) => m.id === topic.id);
    const step = (key: string) => {
      const pieces = narration.steps.get(key);
      return pieces?.say ? speech(pieces.say) : null;
    };
    const wrap = narration.steps.get(`wrap-${topic.id}`)?.wrap;
    return {
      id: topic.id,
      name: topic.name,
      blurb: topic.blurb,
      strand: topic.strand ?? null,
      sexEducation: fromPlatform?.sexEducation ?? false,
      minAge: moduleMinAge(id, topic.id),
      first: t === 0,
      minutes: minutesFor(topic.scenarios.length),
      ids: topic.scenarios.map((s: Entry) => s.id),
      scene: addScene(sceneForTopic(id, topic.id), `${id}/${topic.id}`),
      lead: module?.lead ?? [topic.blurb],
      sections: module?.sections ?? [],
      habit: module?.habit ?? null,
      words: taken.words,
      learned: taken.learned.map((lesson: { from: string; text: string }) => {
        const entry = topic.scenarios.find((s: Entry) => slugOf(s) === lesson.from)!;
        return { from: lesson.from, id: entry.id, title: entry.data.title, text: lesson.text };
      }),
      fact: factFor(id, topic.id) ?? null,
      say: {
        intro: step(`intro-${topic.id}`),
        learn: (module?.sections ?? []).map((_: unknown, i: number) => step(`learn-${topic.id}-${i + 1}`)),
        words: step(`words-${topic.id}`),
        recap: step(`recap-${topic.id}`),
        wrap: wrap
          ? { complete: speech(wrap.complete), partial: speech(wrap.partial), planned: speech(wrap.planned), plan: speech(wrap.plan) }
          : null,
      },
    };
  });

  const scenarios: Record<string, unknown> = {};
  for (const entry of entries) {
    const data = entry.data;
    const voice = questionNarration(entry);
    scenarios[entry.id] = {
      id: entry.id,
      slug: slugOf(entry),
      module: topics.find((topic: any) => topic.scenarios.includes(entry))?.id,
      title: data.title,
      topic: data.topic,
      situation: data.situation.trim().split(/\n\s*\n/),
      question: data.question,
      options: data.options.map((option: any) => ({ text: option.text, call: option.call, why: option.why })),
      order: optionOrder(entry.id, data.options.length),
      principle: data.principle,
      chat: data.chat ?? null,
      scene: data.chat ? null : addScene(sceneFor(entry.id, data.set, data.category, data.scene), entry.id),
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

  const unlocks = castUnlockedBy(id);
  const keywords = [set.name, set.full, set.blurb, look.tagline, exploreCategories[look.category].name, look.cover.sub ?? '', ageLabel(minAgeOf(id))]
    .concat(topics.length > 1 || topics[0].id !== id ? topics.map((t: any) => `${t.name} ${t.full ?? ''} ${t.blurb}`) : [])
    .concat(entries.map((e) => `${e.data.title} ${e.data.topic}`))
    .join(' ');

  catalogue.push({
    ...base,
    live: true,
    minAge: minAgeOf(id),
    intro: set.intro,
    ...('introYounger' in set ? { introYounger: set.introYounger } : {}),
    note: set.note,
    rules: set.rules,
    questions: entries.length,
    // The book page's estimate: a minute and a half a question, to the nearest five minutes.
    minutes: Math.max(5, Math.round((entries.length * 1.5) / 5) * 5),
    modules: modules.map((m: any) => ({
      id: m.id,
      name: m.name,
      blurb: m.blurb,
      strand: m.strand,
      sexEducation: m.sexEducation,
      minAge: m.minAge,
      ids: m.ids,
    })),
    charities: look.charities,
    unlock: unlocks && hasArt(unlocks) ? { id: unlocks, name: cast[unlocks].name } : null,
    help: helpFor(id) ?? null,
    sensitive: set.group !== 'work',
    keywords: plainWords(keywords),
  });

  files[id] = {
    id,
    cues: cuesFor(id),
    modules,
    scenarios,
    scenes,
    done: { complete: speech(narration.done.complete), progress: speech(narration.done.progress) },
  };
}

// ---------------------------------------------------------------- seasons, cast, achievements' pictures

const live = new Set(catalogue.filter((c) => c.live).map((c) => c.id));
const seasonList = seasons
  .filter((season: any) => live.has(season.set))
  .map((season: any) => ({ id: season.id, name: season.name, blurb: season.blurb, set: season.set, episodes: season.episodes }));

const people = Object.fromEntries(
  choosable.map((who: string) => [
    who,
    { name: cast[who].name, poses: posesOf(who), unlock: cast[who].unlock ?? null, showcase: cast[who].showcase ?? [] },
  ]),
);

const index = {
  site: { name: site.SITE_NAME, tagline: site.TAGLINE },
  shelves: ['everyday', 'parenting', 'work'].map((group) => ({ id: group, name: shelfName[group] })),
  categories: exploreCategories,
  strands: site.strands,
  calls: site.calls,
  courses: catalogue,
  seasons: seasonList,
  cast: people,
  badges: badgeIcons,
  sample: speech([SAMPLE]),
  voice: 'https://dilutedstories.com/projects/good-call/voice/clips/',
};

// ---------------------------------------------------------------- write

const version = createHash('sha256').update(JSON.stringify([index, files])).digest('hex').slice(0, 12);
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'courses'), { recursive: true });
writeFileSync(join(out, 'catalogue.json'), JSON.stringify({ version, ...index }));
for (const [id, file] of Object.entries(files)) writeFileSync(join(out, 'courses', `${id}.json`), JSON.stringify(file));

// Metro bundles only what is required by name, so each course gets its own line.
const ids = Object.keys(files);
writeFileSync(
  join(out, 'index.ts'),
  `// Made by server/scripts/app-content.ts from the website's content. Do not edit.
import type { Catalogue, CourseFile } from '../content-types';

export const catalogue = require('./catalogue.json') as Catalogue;

/** Each course's full content, loaded the first time it is opened. */
export const courseFiles: Record<string, () => CourseFile> = {
${ids.map((id) => `  ${JSON.stringify(id)}: () => require(${JSON.stringify(`./courses/${id}.json`)}),`).join('\n')}
};
`,
);

// The painted characters' pictures, bundled with the app.
const characters = join(app, 'assets/characters');
rmSync(characters, { recursive: true, force: true });
const pictures: string[] = [];
for (const who of Object.keys(people)) {
  mkdirSync(join(characters, who), { recursive: true });
  for (const pose of [...posesOf(who), 'portrait']) {
    copyFileSync(join(web, 'public/characters', who, `${pose}.webp`), join(characters, who, `${pose}.webp`));
    pictures.push(`  ${JSON.stringify(`${who}/${pose}`)}: require(${JSON.stringify(`../../assets/characters/${who}/${pose}.webp`)}),`);
  }
}
writeFileSync(
  join(out, 'pictures.ts'),
  `// Made by server/scripts/app-content.ts from the website's characters. Do not edit.
export const pictures: Record<string, number> = {
${pictures.join('\n')}
};
`,
);

const size = (file: string) => readFileSync(file).length;
const total = size(join(out, 'catalogue.json')) + ids.reduce((sum, id) => sum + size(join(out, 'courses', `${id}.json`)), 0);
const questions = Object.values(files).reduce((sum: number, f: any) => sum + Object.keys(f.scenarios).length, 0);
const missing = Object.values(files)
  .flatMap((f: any) => Object.values(f.scenarios))
  .filter((s: any) => !s.say.base.clips).length;
console.log(
  `App content ${version}: ${live.size} courses (${catalogue.length - live.size} coming later), ${questions} questions, ` +
    `${seasonList.length} seasons, ${(total / 1024).toFixed(0)} KB. Questions without recorded clips: ${missing}.`,
);
