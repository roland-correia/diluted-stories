// Fills in everything on a page that depends on what this visitor has done:
// - each module's ring, and its state for screen readers ([data-module]),
// - how many modules are finished in each space and each group ([data-space-done],
//   [data-group-done]),
// - the visitor's character in any [data-avatar], or standing on a banner ([data-me], with
//   their colour on [data-own]), and a greeting and their name ([data-greeting],
//   [data-hello]): "Good morning", "Sam",
// - on Home, today's goal, the module to carry on with, and the way into a recap.
// Redraws when an answer or the profile changes.

import { PROGRESS_EVENT, readProgress, readRecaps } from './progress';
import { facts, moduleStates, PROFILE_EVENT, readProfile, readStats, type ModuleState } from './store';
import { DAILY_GOAL, dayKey } from '../lib/game';
import { ownBanner } from '../lib/banners';
import { isPrivate } from '../lib/private';
import { recapOf } from '../lib/recap';
import { greeting, skyAt } from '../lib/sky';
import { artOf, avatarSvg, backgroundColour } from './avatar';

export const describe = (state: ModuleState): string =>
  state.complete ? 'Finished' : state.answered === 0 ? 'Not started' : `${state.answered} of ${state.total} answered`;

function setRing(root: ParentNode, percent: number) {
  const ring = root.querySelector<HTMLElement>('.ring');
  ring?.style.setProperty('--p', String(Math.min(100, percent)));
  ring?.classList.toggle('done', percent >= 100);
}
const percentOf = (state: ModuleState) => (state.answered / state.total) * 100;
const setBar = (root: HTMLElement, percent: number) => root.querySelector<HTMLElement>('.stage-bar')?.style.setProperty('--p', String(Math.min(100, Math.round(percent))));

/** Someone's own colour on a banner: their character's background. */
function paint(stage: HTMLElement, colour: string) {
  const { back, ink, light, deep } = ownBanner(colour);
  for (const [name, value] of Object.entries({ '--b': back, '--b-ink': ink, '--b-light': light, '--b-deep': deep })) stage.style.setProperty(name, value);
  stage.toggleAttribute('data-dark', ink === '#ffffff');
}

/** The module opened last, if it is started and unfinished; otherwise any that is. Never a
    private one: Home is the page that other people see. */
export function toContinue(states: ModuleState[], last?: string): ModuleState | undefined {
  const open = states.filter((state) => state.answered > 0 && !state.complete && !isPrivate(state.module.key));
  return open.find((state) => state.module.key === last) ?? open[0];
}

function render() {
  const states = moduleStates();
  const byKey = new Map(states.map((state) => [state.module.key, state]));
  const profile = readProfile();

  document.querySelectorAll<HTMLElement>('a[data-module]').forEach((card) => {
    const state = byKey.get(card.dataset.module!);
    if (!state) return;
    setRing(card, percentOf(state));
    card.querySelector<HTMLElement>('[data-module-state]')!.textContent = `${describe(state)}.`;
  });

  document.querySelectorAll<HTMLElement>('[data-space-done]').forEach((line) => {
    const done = states.filter((state) => state.module.space === line.dataset.spaceDone && state.complete).length;
    line.textContent = done > 0 ? `${done} finished` : '';
  });

  // On a group's banner: how many modules it has for this visitor's age, or how many are finished.
  document.querySelectorAll<HTMLElement>('[data-group-done]').forEach((line) => {
    const mine = states.filter((state) => state.module.key.startsWith(`${line.dataset.groupDone}/`));
    const done = mine.filter((state) => state.complete).length;
    line.textContent = done ? `${done} of ${mine.length} finished` : `${mine.length} ${mine.length === 1 ? 'module' : 'modules'}`;
  });

  document.querySelectorAll<HTMLElement>('[data-avatar]').forEach((slot) => (slot.innerHTML = avatarSvg(profile.character)));
  document.querySelectorAll<HTMLImageElement>('img[data-me]').forEach((img) => (img.src = artOf(profile.character.cast)));
  document.querySelectorAll<HTMLElement>('[data-own]').forEach((stage) => paint(stage, backgroundColour(profile.character)));

  const name = profile.character.name.trim();
  document.querySelectorAll<HTMLElement>('[data-greeting]').forEach((el) => (el.textContent = greeting()));
  document.querySelectorAll<HTMLElement>('[data-sky]').forEach((el) => (el.dataset.sky = skyAt()));
  document.querySelectorAll<HTMLElement>('[data-hello]').forEach((el) => (el.textContent = name));

  // Today's goal. Shown from the first visit, so there is something to aim for.
  const today = document.querySelector<HTMLElement>('[data-today]');
  if (today) {
    const count = readStats().counts?.[dayKey()] ?? 0;
    const { streak } = facts();
    today.hidden = false;
    setBar(today, (count / DAILY_GOAL) * 100);
    today.querySelector<HTMLElement>('[data-today-count]')!.textContent =
      (count >= DAILY_GOAL ? `${count} today` : `${count} of ${DAILY_GOAL} today`) + (streak > 1 ? `\n${streak} days in a row` : '');
  }

  const recap = document.querySelector<HTMLElement>('[data-recap-card]');
  if (recap) recap.hidden = recapOf(states.map(({ module }) => module), readProgress(), readRecaps(), dayKey()).length === 0;

  const card = document.querySelector<HTMLAnchorElement>('[data-continue]');
  if (card) {
    const state = toContinue(states, profile.lastModule);
    card.hidden = !state;
    if (!state) return;
    card.href = state.module.path;
    card.className = `continue hue-${state.module.space}`;
    // SVG elements have no `hidden` of their own.
    card.querySelectorAll<SVGElement>('[data-continue-icon]').forEach((icon) => icon.toggleAttribute('hidden', icon.dataset.continueIcon !== state.module.key));
    card.querySelector<HTMLElement>('[data-continue-name]')!.textContent = state.module.name;
    card.querySelector<HTMLElement>('[data-continue-state]')!.textContent = describe(state);
    card.querySelector<HTMLElement>('.continue-ring')!.style.setProperty('--p', String(Math.min(100, percentOf(state))));
  }
}

render();
document.addEventListener(PROGRESS_EVENT, render);
document.addEventListener(PROFILE_EVENT, render);
// Coming back with the browser's Back button can show the page as it was, so redraw.
addEventListener('pageshow', (event) => {
  if (event.persisted) render();
});
