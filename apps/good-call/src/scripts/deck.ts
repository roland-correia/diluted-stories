// A module's reader: short steps, one screen at a time.
//
// - A module runs: its first screen, its lesson cards (if it has a lesson), its questions,
//   then how it went, what to remember and a habit to plan. Steps written for another age
//   are left out altogether (src/lib/ages.ts).
// - One big button at the bottom always says what happens next. Back is beside it, and
//   "Skip for now" sits under each question (at most three skips a visit).
// - Move also by swiping left and right on a touch screen, or with the arrow keys.
// - The reader opens where the visitor left off, at the first unanswered question. The
//   address keeps the step (#step=hug-hello, #step=finish), so a reload or a shared link
//   opens the same one.
// - A short break is offered every 15 or 25 minutes, only if asked for under Aa, and never
//   in the middle of a question.
// - Movement is skipped for people who ask their device for reduced motion.
//
// Without JavaScript every step is shown in order and this file does nothing.

import { AGE_EVENT } from './ages';
import { still } from './motion';
import { readProgress, clearAnswers, callLabels, PROGRESS_EVENT, CALL_EVENT, THINK_EVENT, type Call } from './progress';
import { moduleStates, readProfile, updateProfile, visitorAge } from './store';
import { artOf } from './avatar';
import { celebrate } from './confetti';
import { POINTS } from '../lib/game';
import { drawScenes } from './scene';

// "Skip for now" is offered for at most three skips in a visit (this browser tab's
// session), so questions are answered rather than passed over.
const MAX_SKIPS = 3;
const SKIPS_KEY = 'gc-skips';
let skipsThisPage = 0;
function skipsUsed(): number {
  try {
    return Number(sessionStorage.getItem(SKIPS_KEY)) || 0;
  } catch {
    return skipsThisPage;
  }
}
function countSkip() {
  skipsThisPage = skipsUsed() + 1;
  try {
    sessionStorage.setItem(SKIPS_KEY, String(skipsThisPage));
  } catch {
    // Private browsing can block storage: the count then lasts for this page.
  }
}

/** Sent on `document` each time a different step is shown, so the Listen button can stop. */
export const SLIDE_EVENT = 'gc:slide';

const MARKS: Record<Call, string> = { best: '✓', okay: '~', risky: '!' };
const TIPS = [
  'Stand up and stretch for a minute.',
  'Look at something far away for 20 seconds.',
  'Have a drink of water.',
  'Step outside, or open a window, for a minute.',
];

const deck = document.querySelector<HTMLElement>('[data-deck]');

if (deck) {
  // Someone arriving straight at a module for the first time is asked their age on the
  // opening screen, and the steps depend on the answer.
  const root = document.documentElement;
  if (root.classList.contains('splash-ask') && !root.dataset.age) document.addEventListener(AGE_EVENT, () => setUpDeck(deck), { once: true });
  else setUpDeck(deck);
}

function setUpDeck(deck: HTMLElement) {
  const age = String(visitorAge());
  deck.querySelectorAll<HTMLElement>('[data-ages]').forEach((el) => {
    if (!el.dataset.ages!.split(' ').includes(age)) el.remove();
  });

  const stage = deck.querySelector<HTMLElement>('[data-deck-stage]')!;
  const slides = Array.from(stage.querySelectorAll<HTMLElement>('[data-slide]'));
  const finish = slides[slides.length - 1];
  const keys = slides.map((slide) => slide.dataset.key!);
  const kindOf = (slide: HTMLElement) => slide.dataset.kind as 'intro' | 'learn' | 'question' | 'finish';
  const scenarioOf = (slide: HTMLElement) => slide.querySelector<HTMLElement>('[data-scenario]');
  const idOf = (slide: HTMLElement) => scenarioOf(slide)?.dataset.id ?? '';
  const questionSlides = slides.filter((slide) => kindOf(slide) === 'question');
  const ids = questionSlides.map(idOf);
  // Nothing here for this age: the page shows its age message instead.
  if (ids.length === 0) return;

  const nav = deck.querySelector<HTMLElement>('[data-deck-nav]')!;
  const prev = nav.querySelector<HTMLButtonElement>('[data-prev]')!;
  const next = nav.querySelector<HTMLButtonElement>('[data-next]')!;
  const nextLabel = nav.querySelector<HTMLElement>('[data-next-label]')!;
  const bar = deck.querySelector<HTMLElement>('[data-deck-bar]')!;
  const pointsChip = deck.querySelector<HTMLElement>('[data-reader-points]');
  const backTo = { path: deck.dataset.back!, label: `Back to ${deck.dataset.spaceName}` };

  let index = 0;

  deck.classList.add('js-deck');
  nav.hidden = false;

  // This is now the module to carry on with, on Home.
  updateProfile((profile) => {
    profile.lastModule = deck.dataset.module;
  });

  // How answers work, said once: until the very first call.
  const firstTime = deck.querySelector<HTMLElement>('[data-first-time]');
  if (firstTime) firstTime.hidden = Object.keys(readProgress()).length > 0;

  const isAnswered = (slide: HTMLElement) => Boolean(readProgress()[idOf(slide)]);
  const firstUnanswered = () => questionSlides.find((slide) => !isAnswered(slide));

  // ---------------------------------------------------------------- where to open

  function namedIndex(): number | undefined {
    const step = decodeURIComponent(location.hash).match(/^#step=(.+)$/);
    const i = step ? keys.indexOf(step[1]) : -1;
    return i > -1 ? i : undefined;
  }

  // The step in the address; else the first unanswered question, or the first screen if
  // nothing here has been answered yet; else the last screen.
  function startingIndex(): number {
    const named = namedIndex();
    if (named !== undefined) return named;
    if (!questionSlides.some(isAnswered)) return 0;
    const first = firstUnanswered();
    return slides.indexOf(first ?? finish);
  }

  // ---------------------------------------------------------------- showing a step

  function show(target: number, direction: -1 | 0 | 1, moveFocus: boolean) {
    index = Math.max(0, Math.min(slides.length - 1, target));
    slides.forEach((slide, i) => (slide.hidden = i !== index));
    const current = slides[index];

    // Draw this step's scene, and the next one's, ready for it.
    drawScenes(current);
    if (slides[index + 1]) drawScenes(slides[index + 1]);

    if (direction !== 0 && !still()) {
      current.animate(
        [
          { opacity: 0, transform: `translateX(${direction * 28}px)` },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
    }

    history.replaceState(null, '', `#step=${encodeURIComponent(keys[index])}`);
    update();
    document.dispatchEvent(new CustomEvent(SLIDE_EVENT, { detail: { slide: current } }));

    if (moveFocus) {
      // Back to the top, then move focus to the step's heading so screen readers
      // announce it. The jump is instant, like turning a page.
      if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' });
      current.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    }
  }

  // What the big button says and does, and everything else that depends on the step.
  function update() {
    const current = slides[index];
    const kind = kindOf(current);
    const reached = Math.round(((index + 1) / slides.length) * 100);
    bar.querySelector<HTMLElement>('i')!.style.width = `${reached}%`;
    bar.setAttribute('aria-valuenow', String(reached));
    prev.disabled = index === 0;

    if (kind === 'finish') renderFinish();

    const answered = kind === 'question' && isAnswered(current);
    // The question's short pause to think, before the call can be made (src/scripts/scenario.ts).
    const waiting = kind === 'question' && !answered ? scenarioOf(current)!.dataset : {};
    if (waiting.thinking === 'true') next.setAttribute('aria-disabled', 'true');
    else next.removeAttribute('aria-disabled');

    if (kind === 'intro') nextLabel.textContent = "Let's go";
    else if (kind === 'learn') nextLabel.textContent = kindOf(slides[index + 1]) === 'question' ? 'Try it' : 'Next';
    else if (kind === 'finish') nextLabel.textContent = onward().label;
    else if (answered) nextLabel.textContent = 'Continue';
    else nextLabel.textContent = waiting.thinking === 'true' ? 'Take a moment' : 'Make the call';

    const skip = current.querySelector<HTMLButtonElement>('[data-skip]');
    if (skip) skip.hidden = answered || skipsUsed() >= MAX_SKIPS;
  }

  // ---------------------------------------------------------------- the last screen

  /** Whether anything has been answered on this visit. */
  let answeredNow = false;
  finish.querySelector<HTMLImageElement>('img[data-me]')!.src = artOf(readProfile().character.cast);

  function renderFinish() {
    const progress = readProgress();
    const answers = ids.map((id) => progress[id]).filter(Boolean);
    const good = answers.filter((answer) => answer.call === 'best').length;
    const left = ids.length - answers.length;
    // Finished: the visitor on the space's colour, and paper falling, if it was just now.
    const top = finish.querySelector<HTMLElement>('[data-finish-top]')!;
    top.classList.toggle('stage', left === 0);
    top.classList.toggle('hero', left === 0);
    if (left === 0 && answeredNow) {
      answeredNow = false;
      celebrate(top);
    }
    finish.querySelector<HTMLElement>('[data-finish-kicker]')!.textContent = left === 0 ? 'Module complete' : 'Not finished yet';
    finish.querySelector<HTMLElement>('[data-finish-score]')!.textContent =
      left > 0 ? `${left} ${left === 1 ? 'question' : 'questions'} left` : `${good} good ${good === 1 ? 'call' : 'calls'} out of ${ids.length}`;
    finish.querySelector<HTMLElement>('[data-deck-reset]')!.hidden = answers.length === 0;
    finish.querySelectorAll<HTMLElement>('[data-mark]').forEach((mark) => {
      const answer = progress[mark.dataset.mark!];
      mark.dataset.call = answer?.call ?? '';
      mark.textContent = answer ? MARKS[answer.call] : '';
      mark.setAttribute('aria-label', `${mark.dataset.title}: ${answer ? callLabels[answer.call] : 'not answered'}`);
    });
    // The way back is the big button itself when there is nowhere else to go.
    finish.querySelector<HTMLElement>('[data-finish-back]')!.hidden = onward().path === backTo.path;
  }

  /** What comes after the last screen: what is left here, the space's next unfinished module, or the way back. */
  function onward(): { label: string; path?: string } {
    if (firstUnanswered()) return { label: 'Answer the rest' };
    const siblings = moduleStates().filter((state) => state.module.space === deck.dataset.space);
    const here = siblings.findIndex((state) => state.module.key === deck.dataset.module);
    const following = [...siblings.slice(here + 1), ...siblings.slice(0, here)].find((state) => !state.complete);
    return following ? { label: `Next: ${following.module.name}`, path: following.module.path } : backTo;
  }

  finish.querySelector('[data-deck-reset]')!.addEventListener('click', () => {
    clearAnswers(ids);
    history.replaceState(null, '', '#step=intro');
    // Every question has to open again, so the page starts afresh.
    location.reload();
  });

  // ---------------------------------------------------------------- breaks

  const breakDialog = deck.querySelector<HTMLDialogElement>('[data-break]');
  let lastBreak = Date.now();
  let breaks = 0;

  function takeBreak(): boolean {
    const minutes = Number(document.documentElement.dataset.breaks);
    if (!minutes || Date.now() - lastBreak < minutes * 60_000 || !breakDialog?.showModal) return false;
    breakDialog.querySelector<HTMLElement>('[data-break-tip]')!.textContent = TIPS[breaks % TIPS.length];
    breaks += 1;
    lastBreak = Date.now();
    breakDialog.showModal();
    return true;
  }
  breakDialog?.querySelector('[data-break-go]')?.addEventListener('click', () => {
    breakDialog.close();
    goNext();
  });
  breakDialog?.addEventListener('click', (event) => {
    if (event.target === breakDialog) breakDialog.close();
  });

  // "+10" floats up from the points counter, which then gives a little bump.
  document.addEventListener(CALL_EVENT, (event) => {
    answeredNow = true;
    if (!pointsChip || still()) return;
    const fly = document.createElement('span');
    fly.className = 'fly';
    fly.setAttribute('aria-hidden', 'true');
    fly.textContent = `+${POINTS[(event as CustomEvent<{ call: Call }>).detail.call]}`;
    pointsChip.append(fly);
    fly.addEventListener('animationend', () => fly.remove());
  });

  // ---------------------------------------------------------------- moving

  const goNext = () => index < slides.length - 1 && show(index + 1, 1, true);
  const goPrev = () => index > 0 && show(index - 1, -1, true);

  // The big button: on an unanswered question it makes the call, on the last screen it leads
  // on, and otherwise it moves to the next step, stopping first for a break when one is due.
  next.addEventListener('click', () => {
    const current = slides[index];
    if (kindOf(current) === 'question' && !isAnswered(current)) {
      current.querySelector<HTMLFormElement>('[data-quiz]')!.requestSubmit();
      return;
    }
    if (current === finish) {
      const { path } = onward();
      if (path) location.href = path;
      else show(slides.indexOf(firstUnanswered()!), -1, true);
      return;
    }
    if (!takeBreak()) goNext();
  });
  prev.addEventListener('click', goPrev);

  stage.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.closest('[data-skip]')) {
      countSkip();
      goNext();
    }
    // Tapping the back of a flip card turns it over again.
    const flip = target.closest('.flip[open] > p')?.parentElement as HTMLDetailsElement | undefined;
    if (flip) {
      flip.open = false;
      flip.querySelector('summary')?.focus();
    }
    // A mark on the last screen leads back to its question.
    const link = target.closest<HTMLElement>('[data-goto]');
    if (link) {
      event.preventDefault();
      show(keys.indexOf(link.dataset.goto!), -1, true);
    }
  });

  // Arrow keys move between steps, except inside a set of answers or a text box,
  // where they already do something.
  deck.addEventListener('keydown', (event) => {
    if ((event.target as HTMLElement).closest('input, select, textarea, [contenteditable], dialog')) return;
    if (event.key === 'ArrowRight') goNext();
    if (event.key === 'ArrowLeft') goPrev();
  });

  // Swiping. The page still scrolls up and down as normal (touch-action: pan-y in
  // the CSS); a mostly sideways drag moves the step with the finger, and letting
  // go past the threshold turns to the next or previous step.
  let startX = 0;
  let startY = 0;
  let dragging = false;
  let tracking = false;
  let suppressClick = false;
  const threshold = 70;

  stage.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse') return;
    tracking = true;
    dragging = false;
    startX = event.clientX;
    startY = event.clientY;
  });

  stage.addEventListener('pointermove', (event) => {
    if (!tracking) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (!dragging) {
      if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.2) {
        if (Math.abs(dy) > 12) tracking = false;
        return;
      }
      dragging = true;
      // Keep receiving the drag if the finger leaves the step. This can fail if the
      // pointer has already been released, which only means there is nothing to capture.
      try {
        stage.setPointerCapture(event.pointerId);
      } catch {
        /* nothing to capture */
      }
    }
    // Resist at either end.
    const atEnd = (dx < 0 && index === slides.length - 1) || (dx > 0 && index === 0);
    slides[index].style.transform = `translateX(${atEnd ? dx * 0.25 : dx}px)`;
  });

  function endDrag(event: PointerEvent) {
    if (!tracking) return;
    tracking = false;
    if (!dragging) return;
    dragging = false;
    // Swallow the click that follows a drag, but only that one.
    suppressClick = true;
    setTimeout(() => (suppressClick = false), 400);
    const dx = event.clientX - startX;
    const current = slides[index];
    current.style.transform = '';
    // A drag the browser took over (pointercancel) is not a swipe.
    if (event.type === 'pointerup' && dx <= -threshold && index < slides.length - 1) goNext();
    else if (event.type === 'pointerup' && dx >= threshold && index > 0) goPrev();
    else if (!still()) current.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
  }

  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  // A drag that started on an answer must not also select it.
  stage.addEventListener(
    'click',
    (event) => {
      if (!suppressClick) return;
      suppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    },
    true,
  );

  // A link to another step on this same page changes only the address, so follow it here.
  window.addEventListener('hashchange', () => {
    const named = namedIndex();
    if (named !== undefined && named !== index) show(named, named > index ? 1 : -1, true);
  });

  // A call changes the big button and the last screen.
  document.addEventListener(PROGRESS_EVENT, update);
  document.addEventListener(THINK_EVENT, update);

  show(startingIndex(), 0, false);
}
