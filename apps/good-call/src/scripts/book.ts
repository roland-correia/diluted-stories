// A course's book page (src/pages/courses/[set]/index.astro): progress, the
// Start/Continue button, the save bookmark and the unlockable item.

import { PROGRESS_EVENT, readProgress } from './progress';
import { courseStates, PROFILE_EVENT, readProfile, updateProfile, visitorAge } from './store';
import { avatarSvg } from './avatar';

const page = document.querySelector<HTMLElement>('[data-book-page]');

if (page) {
  const id = page.dataset.bookPage!;
  const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const start = document.querySelector<HTMLAnchorElement>('[data-start]')!;
  const readerPath = start.getAttribute('href')!;
  const save = page.querySelector<HTMLButtonElement>('[data-save]')!;

  save.hidden = false;

  function render() {
    const state = courseStates().find((s) => s.course.id === id);
    if (!state) return;
    const progress = readProgress();
    const profile = readProfile();
    const percent = state.total ? Math.round((state.answered / state.total) * 100) : 0;

    // Progress and the main button.
    const pill = page!.querySelector<HTMLElement>('[data-book-progress]')!;
    pill.style.setProperty('--p', String(percent));
    pill.querySelector<HTMLElement>('[data-book-percent]')!.textContent =
      state.answered === 0 ? plural(state.total, 'question') : state.complete ? 'Finished' : `${percent}% done`;

    // The reader itself opens where the visitor left off, so Start and Continue
    // both go to it without naming a step.
    if (state.answered === 0) {
      start.textContent = 'Start the course';
      start.href = readerPath;
    } else if (!state.complete) {
      start.textContent = 'Continue';
      start.href = readerPath;
    } else {
      start.textContent = 'See your results';
      start.href = `${readerPath}#step=done`;
    }

    // The modules written for this visitor's age, and how long they take: a minute and a
    // half a question, to the nearest five minutes, as the page works it out.
    const age = visitorAge();
    const cards = Array.from(page!.querySelectorAll<HTMLElement>('[data-topic-card]')).filter(
      (card) => age === null || Number(card.dataset.minAge ?? 0) <= age,
    );
    page!.querySelector<HTMLElement>('[data-book-modules]')!.textContent = plural(cards.length, 'module');
    page!.querySelector<HTMLElement>('[data-book-minutes]')!.textContent = String(Math.max(5, Math.round((state.total * 1.5) / 5) * 5));

    // Each topic: how much of it is answered.
    cards.forEach((card) => {
      const ids = card.dataset.ids!.split(',');
      const done = ids.filter((qid) => progress[qid]).length;
      card.classList.toggle('done', done === ids.length);
      card.querySelector<HTMLElement>('[data-topic-status]')!.textContent =
        done === 0 ? plural(ids.length, 'question') : done === ids.length ? 'Finished' : `${done} of ${ids.length} done`;
    });

    // The bookmark.
    const saved = profile.saved.includes(id);
    save.setAttribute('aria-pressed', String(saved));
    save.setAttribute('aria-label', saved ? 'Saved to your profile. Remove it' : 'Save this course to your profile');

    // The character this course unlocks, on the visitor's own background.
    const unlock = page!.querySelector<HTMLElement>('[data-unlock-cast]');
    if (unlock) {
      unlock.innerHTML = avatarSvg({ ...profile.character, cast: unlock.dataset.unlockCast }, 72);
      page!.querySelector<HTMLElement>('[data-unlock-state]')!.textContent = state.complete
        ? 'Unlocked. Choose them from your profile.'
        : `${plural(state.total - state.answered, 'question')} to go.`;
    }

  }

  save.addEventListener('click', () => {
    updateProfile((profile) => {
      profile.saved = profile.saved.includes(id) ? profile.saved.filter((s) => s !== id) : [id, ...profile.saved];
    });
  });


  render();
  document.addEventListener(PROGRESS_EVENT, render);
  document.addEventListener(PROFILE_EVENT, render);
  addEventListener('pageshow', (event) => {
    if (event.persisted) render();
  });
}
