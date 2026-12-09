// Each scenario: pick an answer, make the call, see why.
//
// The first answer is the one that counts, so the result is the visitor's real
// judgement: once made, a call cannot be changed, on this visit or a later one.
// There is no timer, but there is a short pause to think: when the choices first
// come into view, "Make the call" waits a few seconds (THINK_MS) before it works,
// and a call made very quickly after that (TOO_FAST_MS) gets a gentle "Take a
// moment" first, with no penalty. A second tap makes the call.
//
// After the call:
// - the reason for their answer opens, headed by the verdict (Good call, Could be
//   better, Not the best call) and the points it earned, and the visitor's
//   character reacts in the scene,
// - the good call's reason opens too, if it was another answer,
// - the other reasons are one tap away ("Compare the other answers"),
// - the key takeaway appears underneath.
//
// Progressive enhancement: without JavaScript every reason is on the page, so the
// scenario still reads as a worked example.

import { readProgress, recordAnswer, CALL_EVENT, THINK_EVENT, type Call } from './progress';
import { POINTS } from '../lib/game';

const labels: Record<Call, string> = { best: 'Good call', okay: 'Could be better', risky: 'Not the best call' };

const THINK_MS = 3000;
const TOO_FAST_MS = 2000;

// A course's reader holds every scenario in it, so each one is set up on its own.
document.querySelectorAll<HTMLElement>('[data-scenario]').forEach(setUp);

function setUp(root: HTMLElement) {
  const id = root.dataset.id!;
  const form = root.querySelector<HTMLFormElement>('[data-quiz]')!;
  const options = Array.from(root.querySelectorAll<HTMLElement>('[data-option]'));
  const check = root.querySelector<HTMLButtonElement>('[data-check]')!;
  const showAll = root.querySelector<HTMLButtonElement>('[data-show-all]')!;
  const hint = root.querySelector<HTMLElement>('[data-hint]')!;
  const after = root.querySelector<HTMLElement>('[data-after]')!;
  const verdict = root.querySelector<HTMLElement>('[data-verdict]')!;
  const slow = root.querySelector<HTMLElement>('[data-slow]')!;
  const fieldset = form.querySelector('fieldset')!;
  const checkLabel = check.textContent!.trim();

  // The pause to think: starts when the choices are first on screen.
  // `readyAt` is when "Make the call" works; `nudged` is set once "Take a moment" has shown.
  let readyAt = Infinity;
  let nudged = false;
  let thinking: ReturnType<typeof setTimeout> | undefined;
  // The reader's own big button reads `data-thinking` too (src/scripts/deck.ts).
  function setThinking(on: boolean) {
    if (on) {
      root.dataset.thinking = 'true';
      check.setAttribute('aria-disabled', 'true');
      check.textContent = 'Take a moment';
    } else {
      delete root.dataset.thinking;
      check.removeAttribute('aria-disabled');
      check.textContent = checkLabel;
    }
    root.dispatchEvent(new CustomEvent(THINK_EVENT, { bubbles: true }));
  }
  function startThinking() {
    if (readyAt !== Infinity || root.classList.contains('locked')) return;
    readyAt = Date.now() + THINK_MS;
    setThinking(true);
    thinking = setTimeout(() => setThinking(false), THINK_MS);
  }
  const seen = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      seen.disconnect();
      startThinking();
    }
  }, { threshold: 0.4 });

  const whyOf = (option: HTMLElement) => option.querySelector<HTMLElement>('[data-why]')!;
  const inputOf = (option: HTMLElement) => option.querySelector<HTMLInputElement>('input')!;
  // Answers are shown shuffled (src/lib/option-order.ts). A saved answer records the
  // option's place in the file, which is its input's value, not its place on screen.
  const sourceOf = (option: HTMLElement) => Number(inputOf(option).value);
  const optionAt = (choice: number) => options.find((option) => sourceOf(option) === choice);

  options.forEach((option) => (whyOf(option).hidden = true));
  after.hidden = true;
  check.hidden = false;
  root.classList.add('js-quiz');

  const reveal = (option: HTMLElement) => (whyOf(option).hidden = false);

  // The verdict is the chosen answer's own heading: it pops in with the points it
  // earned, and is announced to screen readers.
  function showVerdict(chosen: HTMLElement | undefined, call: Call | undefined, fresh: boolean) {
    if (!chosen || !call) return;
    const points = chosen.querySelector<HTMLElement>('[data-why-points]')!;
    points.hidden = false;
    points.textContent = `+${POINTS[call]} points`;
    whyOf(chosen).classList.toggle('fresh', fresh);
    if (fresh) verdict.textContent = `${labels[call]}. ${POINTS[call]} points.`;
  }

  // Shows a call that has been made: the choice is marked and can no longer be changed,
  // its reason and the good call's reason are shown, and the rest are one tap away.
  // `choice` is -1 when an older saved answer did not record which option it was.
  function lock(choice: number, call: Call | undefined, fresh: boolean) {
    const chosen = optionAt(choice);

    for (const option of options) {
      const input = inputOf(option);
      input.checked = option === chosen;
      input.disabled = true;
    }
    root.classList.add('locked');

    if (chosen) {
      chosen.classList.add('chosen');
      chosen.querySelector<HTMLElement>('[data-yours]')!.hidden = false;
      reveal(chosen);
      options.filter((option) => option.dataset.call === 'best').forEach(reveal);
    } else {
      options.forEach(reveal);
    }

    check.hidden = hint.hidden = slow.hidden = true;
    clearTimeout(thinking);
    if (root.dataset.thinking) setThinking(false);
    delete root.dataset.nudged;
    seen.disconnect();
    after.hidden = false;
    showAll.hidden = options.every((option) => !whyOf(option).hidden);
    showVerdict(chosen, call ?? (chosen?.dataset.call as Call | undefined), fresh);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    // A locked form has no button to submit it, but Enter in a field still could.
    if (root.classList.contains('locked')) return;

    const picked = options.find((option) => inputOf(option).checked);
    hint.hidden = Boolean(picked);
    if (!picked) {
      slow.hidden = true;
      if (!hint.hidden) hint.animate?.([{ transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], 240);
      return;
    }

    // Still in the pause to think: nothing happens yet. Just after it: one gentle nudge.
    const now = Date.now();
    if (readyAt === Infinity) startThinking();
    if (now < readyAt) return;
    if (!nudged && now - readyAt < TOO_FAST_MS) {
      nudged = true;
      slow.hidden = false;
      root.dataset.nudged = 'true';
      root.dispatchEvent(new CustomEvent(THINK_EVENT, { bubbles: true }));
      slow.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      return;
    }

    const call = picked.dataset.call as Call;
    const choice = sourceOf(picked);
    recordAnswer(id, { call, choice });
    lock(choice, call, true);
    root.dispatchEvent(new CustomEvent(CALL_EVENT, { bubbles: true, detail: { call } }));

    // Move to the reason so it is read next, by eye or by screen reader.
    const why = whyOf(picked);
    why.focus({ preventScroll: true });
    why.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  form.addEventListener('change', () => (hint.hidden = true));

  showAll.addEventListener('click', () => {
    const firstNew = options.find((option) => whyOf(option).hidden);
    options.forEach(reveal);
    showAll.hidden = true;
    if (firstNew) whyOf(firstNew).focus();
  });

  // Coming back to a scenario that was already answered shows it as it was left.
  const saved = readProgress()[id];
  if (saved) lock(saved.choice, saved.call, false);
  else seen.observe(fieldset);
}
