// A module's narration, step by step, as the reader shows it. Used by the reader
// (src/pages/spaces/[space]/[group]/[module].astro) to write each step's clips into the page, and by the
// list of every sentence to record (src/pages/voice/corpus.json.ts), so the two can never
// disagree. Questions have their own (questionNarration, used by src/components/QuizCard.astro).

import type { Module } from './scenarios';
import { teachingOf } from './modules';
import { finishPieces, introPieces, learnPieces } from './narration';
import { takeawaysFor } from './takeaways';
import { slugOf } from './scenarios';

export function moduleNarration(module: Module) {
  const teaching = teachingOf(module.set, module.id);
  const key = module.key.replace('/', '-');
  return {
    intro: introPieces({ key, name: module.name, lead: teaching.lead }),
    learn: teaching.sections.map(learnPieces),
    /** Each line to remember, by the question it comes from. */
    learned: new Map(takeawaysFor(module.set, module.id, module.scenarios.map(slugOf)).learned.map((lesson) => [lesson.from, [lesson.text]])),
    finish: finishPieces({ key, habit: teaching.habit }),
  };
}
