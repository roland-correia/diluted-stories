// A season's page (src/pages/seasons/[season].astro): which episodes are open, done
// or coming, the next date, "Open it early", and the finale once all are done.
//
// Saved in this browser only, under 'gc-seasons': for each season followed, the day
// it was started, the episodes opened early and the day it was finished (for the
// certificate). Answers come from the course itself
// (src/scripts/progress.ts), so an episode done in the course is done here too.

import { readProgress, PROGRESS_EVENT } from './progress';
import { readProfile } from './store';
import { dayKey } from '../lib/game';

const KEY = 'gc-seasons';

interface SeasonState {
  start: string;
  early: string[];
  done?: string;
}

function readAll(): Record<string, SeasonState> {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

function writeAll(all: Record<string, SeasonState>) {
  try {
    if (Object.keys(all).length) localStorage.setItem(KEY, JSON.stringify(all));
    else localStorage.removeItem(KEY);
  } catch {
    // Private browsing can block storage. The season still works for this visit.
  }
}

const fromKey = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (key: string, days: number) => {
  const date = fromKey(key);
  date.setDate(date.getDate() + days);
  return dayKey(date);
};
const longDate = (key: string) => fromKey(key).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

const page = document.querySelector<HTMLElement>('[data-season]');

if (page) {
  const id = page.dataset.season!;
  const days = Number(page.dataset.days) || 7;
  const stops = Array.from(page.querySelectorAll<HTMLElement>('[data-episode]'));
  const status = page.querySelector<HTMLElement>('[data-season-status]')!;
  const startButton = page.querySelector<HTMLButtonElement>('[data-season-start]')!;
  const leave = page.querySelector<HTMLButtonElement>('[data-season-leave]')!;
  const finale = page.querySelector<HTMLElement>('[data-finale]')!;
  let memory: SeasonState | undefined;

  const state = (): SeasonState | undefined => readAll()[id] ?? memory;
  function save(next: SeasonState | undefined) {
    memory = next;
    const all = readAll();
    if (next) all[id] = next;
    else delete all[id];
    writeAll(all);
  }

  const isDone = (stop: HTMLElement, progress = readProgress()) => stop.dataset.ids!.split(',').every((qid) => progress[qid]);

  function render() {
    const progress = readProgress();
    const season = state();
    const today = dayKey();
    let next: string | undefined;

    stops.forEach((stop, i) => {
      const episode = stop.dataset.episode!;
      const done = isDone(stop, progress);
      const opensOn = season ? addDays(season.start, i * days) : undefined;
      const open = done || !season || season.early.includes(episode) || (opensOn !== undefined && opensOn <= today);
      const when = stop.querySelector<HTMLElement>('[data-episode-when]')!;
      const early = stop.querySelector<HTMLButtonElement>('[data-open-early]')!;
      const link = stop.querySelector<HTMLAnchorElement>('[data-episode-link]')!;

      stop.classList.toggle('done', done);
      stop.classList.toggle('locked', !open);
      early.hidden = open;
      if (open) link.removeAttribute('aria-disabled');
      else link.setAttribute('aria-disabled', 'true');

      if (!season) when.textContent = '';
      else if (done) when.textContent = 'Done';
      else if (open) when.textContent = 'Open now';
      else {
        when.textContent = `Opens ${longDate(opensOn!)}`;
        next ??= opensOn;
      }
    });

    const allDone = stops.length > 0 && stops.every((stop) => isDone(stop, progress));
    startButton.hidden = Boolean(season) || allDone;
    leave.hidden = !season;
    if (allDone) status.textContent = 'Season complete. Your finale is below.';
    else if (!season) status.textContent = 'One module a week. Start this week, and the next one opens in seven days.';
    else if (next) status.textContent = `Next episode: ${longDate(next)}.`;
    else status.textContent = 'Every episode is open. Finish them for the finale.';

    finale.hidden = !allDone;
    if (allDone) {
      // The day it was finished is kept, so the certificate's date stays the same.
      const finished = season?.done ?? today;
      if (!season?.done) save({ start: season?.start ?? today, early: season?.early ?? [], done: finished });
      const name = readProfile().character.name.trim();
      finale.querySelector<HTMLElement>('[data-certificate-name]')!.textContent = name || 'Well done';
      finale.querySelector<HTMLElement>('[data-certificate-date]')!.textContent = fromKey(finished).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    }
  }

  startButton.addEventListener('click', () => {
    save({ start: dayKey(), early: [] });
    render();
    stops[0]?.querySelector<HTMLElement>('[data-episode-link]')?.focus();
  });

  page.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const early = target.closest<HTMLElement>('[data-open-early]');
    if (early) {
      const season = state();
      const episode = early.closest<HTMLElement>('[data-episode]')!.dataset.episode!;
      if (season && !season.early.includes(episode)) save({ ...season, early: [...season.early, episode] });
      render();
      early.closest<HTMLElement>('[data-episode]')!.querySelector<HTMLElement>('[data-episode-link]')!.focus();
      return;
    }
    // A locked episode's link explains itself rather than opening.
    const link = target.closest<HTMLAnchorElement>('[data-episode-link][aria-disabled="true"]');
    if (link) {
      event.preventDefault();
      link.closest<HTMLElement>('[data-episode]')!.querySelector<HTMLElement>('[data-open-early]')!.focus();
    }
  });

  leave.addEventListener('click', () => {
    save(undefined);
    render();
  });

  // The key-word check: marked here, never saved or sent anywhere.
  const form = finale.querySelector<HTMLFormElement>('[data-word-check]')!;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const sets = Array.from(form.querySelectorAll('fieldset'));
    const right = sets.filter((set) => set.querySelector<HTMLInputElement>('input:checked')?.value === 'right').length;
    sets.forEach((set) => (set.querySelector<HTMLElement>('[data-word-answer]')!.hidden = false));
    const result = form.querySelector<HTMLElement>('[data-word-result]')!;
    result.hidden = false;
    result.textContent =
      right === sets.length ? `All ${right} right. Good call.` : `${right} of ${sets.length} right. The meanings are under each word.`;
  });

  finale.querySelector('[data-print]')!.addEventListener('click', () => window.print());

  render();
  document.addEventListener(PROGRESS_EVENT, render);
  addEventListener('storage', render);
}
