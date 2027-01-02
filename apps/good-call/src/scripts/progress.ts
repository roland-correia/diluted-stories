// Which scenarios this visitor has answered, and what they chose.
// Saved in this browser's localStorage only. Nothing is sent anywhere.

import { dayKey } from '../lib/game';
import { answeredFirst, cleanRecaps, forgotten, RECAP_KEY, type Recaps } from '../lib/recap';

const KEY = 'gc-progress';

// Sent on `document` whenever an answer is saved or cleared, so progress bars can redraw.
export const PROGRESS_EVENT = 'gc:progress';

/** Sent on `document` each time a different step is shown, so the Listen button can stop. */
export const SLIDE_EVENT = 'gc:slide';

/** Sent on a scenario's element when a call is made there, with { call } as its detail. */
export const CALL_EVENT = 'gc:call';

/** Sent on a scenario's element when its pause to think starts or ends (src/scripts/scenario.ts). */
export const THINK_EVENT = 'gc:think';

export type Call = 'best' | 'okay' | 'risky';

export interface Answer {
  call: Call;
  // Which option was chosen, counting from 0. -1 means it is not known: the answer
  // was saved by an earlier version of the site, which kept only the verdict.
  choice: number;
}

// Keyed by scenario id, e.g. 'consent/hug-hello'.
export type Progress = Record<string, Answer>;

export const callLabels: Record<Call, string> = {
  best: 'Good call',
  okay: 'Could be better',
  risky: 'Not the best call',
};

const foldersMoved: Record<string, string> = {
  'consent/first-phone': 'parent-school/first-phone',
  'consent/shown-at-school': 'parent-school/shown-at-school',
  'consent/goodbye-hug': 'parent-school/goodbye-hug',
  'consent/search-history': 'parent-teen/search-history',
  'consent/nude-going-round': 'parent-teen/nude-going-round',
  'consent/is-that-what-its-like': 'parent-teen/is-that-what-its-like',
};

export function readProgress(): Progress {
  let saved: Record<string, Answer | Call>;
  try {
    saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }

  const progress: Progress = {};
  for (const [savedId, value] of Object.entries(saved)) {
    // Questions that changed folder take their answers with them. The folders are those of
    // the two early moves; since then a question's id has stayed the same wherever it is filed.
    const merged = savedId.replace(/^adult-content\//, 'consent/');
    const id = foldersMoved[merged] ?? merged;
    progress[id] = typeof value === 'string' ? { call: value, choice: -1 } : value;
  }
  return progress;
}

function write(progress: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Private browsing can block storage. The scenario still works; it just is not remembered.
  }
  document.dispatchEvent(new CustomEvent(PROGRESS_EVENT));
}

// An answer is final. Once one is saved for a scenario it is never replaced.
export function recordAnswer(id: string, answer: Answer) {
  const progress = readProgress();
  if (id in progress) return;
  writeRecaps(answeredFirst(readRecaps(), id, answer.call, dayKey()));
  write({ ...progress, [id]: answer });
}

/** Forgets the answers to these questions, to start a module again. */
export function clearAnswers(ids: string[]) {
  const progress = readProgress();
  for (const id of ids) delete progress[id];
  writeRecaps(forgotten(readRecaps(), ids));
  write(progress);
}

/** What comes back in a recap, and when (src/lib/recap.ts). */
export function readRecaps(): Recaps {
  try {
    return cleanRecaps(JSON.parse(localStorage.getItem(RECAP_KEY) ?? 'null'));
  } catch {
    return cleanRecaps(null);
  }
}
export function writeRecaps(recaps: Recaps) {
  try {
    localStorage.setItem(RECAP_KEY, JSON.stringify(recaps));
  } catch {
    // Storage blocked: nothing comes back.
  }
}
