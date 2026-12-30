// Habits: planned at the end of a module, checked on the next visit.
//
// 1. A module's last screen (src/components/ModuleFinish.astro) offers one habit. The
//    visitor picks when they will try it ("Next time I'm out") and taps "I'll try it". A
//    reminder can go in their calendar. Planning the moment, not just the intention, is
//    what makes people follow through (Gollwitzer and Sheeran, 2006).
// 2. From the next day on, Home asks: "Did you try it?" with three answers: "I did it"
//    (which earns points), "Not yet" (asks again tomorrow), and "Not for me" (stops asking).
//
// Plans are kept in this browser only, with the rest of the profile (store.ts).

import { PROFILE_EVENT, readProfile, updateProfile, type Plan } from './store';
import { addToCalendar, tomorrowEvening } from './ics';
import { CELEBRATE_EVENT } from './activity';
import { dayKey, POINTS } from '../lib/game';
import { href } from '../lib/paths';

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The visitor's plan for a module, if they have made one. */
const planFor = (key: string, plans = readProfile().plans) => [...plans].reverse().find((plan) => plan.key === key);

// ---------------------------------------------------------------- on a module's last screen

const card = document.querySelector<HTMLElement>('[data-habit]');

if (card) {
  const key = card.dataset.habit!;
  const form = card.querySelector<HTMLFormElement>('[data-plan]')!;
  const planned = card.querySelector<HTMLElement>('[data-planned]')!;
  const habitName = card.querySelector('h3')!.textContent!.trim();
  const habitText = card.querySelector('[data-habit-text]')!.textContent!.trim();
  let replanning = false;

  const render = () => {
    const plan = planFor(key);
    const showPlan = Boolean(plan) && !replanning;
    form.hidden = showPlan;
    planned.hidden = !showPlan;
    if (plan) planned.querySelector<HTMLElement>('[data-planned-cue]')!.textContent = capital(plan.cue);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const cue = String(new FormData(form).get('cue') ?? '');
    if (!cue) return;
    replanning = false;
    updateProfile((profile) => {
      // A new plan for the same module replaces an open one. Only the 30 most recent are kept.
      profile.plans = [...profile.plans.filter((plan) => plan.key !== key || plan.status), { key, name: habitName, cue, made: dayKey() }].slice(-30);
    });
    planned.querySelector<HTMLElement>('[data-remind]')!.focus();
  });

  planned.querySelector('[data-remind]')!.addEventListener('click', () => {
    const plan = planFor(key);
    if (!plan) return;
    addToCalendar({
      title: `Try: ${plan.name}`,
      start: tomorrowEvening(),
      minutes: 10,
      description: `${capital(plan.cue)}, I'll try this: ${habitText}`,
      url: new URL(href('/'), location.origin).href,
    });
  });

  planned.querySelector('[data-replan]')!.addEventListener('click', () => {
    replanning = true;
    render();
    form.querySelector<HTMLInputElement>('input[type="radio"]')!.focus();
  });

  render();
  document.addEventListener(PROFILE_EVENT, render);
}

// ---------------------------------------------------------------- the check-in on Home

/** The plan to ask about now: made before today, not answered, and not put off until later. */
export function dueCheckIn(plans: Plan[] = readProfile().plans, today = dayKey()): Plan | undefined {
  return [...plans].reverse().find((plan) => !plan.status && plan.made < today && (!plan.snoozed || plan.snoozed < today));
}

const checkIn = document.querySelector<HTMLElement>('[data-checkin]');

if (checkIn) {
  const name = checkIn.querySelector<HTMLElement>('[data-checkin-name]')!;
  const cue = checkIn.querySelector<HTMLElement>('[data-checkin-cue]')!;
  const ask = checkIn.querySelector<HTMLElement>('[data-checkin-ask]')!;
  const thanks = checkIn.querySelector<HTMLElement>('[data-checkin-thanks]')!;
  let current: Plan | undefined;
  // Once answered, the card stays to say thanks, even though the plan is no longer due.
  let answered = false;

  const render = () => {
    if (answered) return;
    current = dueCheckIn();
    checkIn.hidden = !current;
    if (!current) return;
    name.textContent = current.name;
    cue.textContent = capital(current.cue);
  };

  const answer = (status: 'done' | 'skipped' | 'later') => {
    const plan = current;
    if (!plan) return;
    answered = true;
    updateProfile((profile) => {
      const saved = profile.plans.find((p) => p.key === plan.key && p.made === plan.made && !p.status);
      if (!saved) return;
      if (status === 'later') saved.snoozed = dayKey();
      else saved.status = status;
    });
    ask.hidden = true;
    thanks.hidden = false;
    const points = document.documentElement.dataset.rewards === 'hide' ? '' : ` +${POINTS.followThrough} points.`;
    thanks.textContent = status === 'done' ? `Brilliant.${points}` : status === 'later' ? "No problem. We'll ask again tomorrow." : 'Fair enough.';
    thanks.focus();
    if (status === 'done') document.dispatchEvent(new CustomEvent(CELEBRATE_EVENT));
  };

  checkIn.querySelector('[data-checkin-done]')!.addEventListener('click', () => answer('done'));
  checkIn.querySelector('[data-checkin-later]')!.addEventListener('click', () => answer('later'));
  checkIn.querySelector('[data-checkin-skip]')!.addEventListener('click', () => answer('skipped'));

  render();
  document.addEventListener(PROFILE_EVENT, render);
  addEventListener('pageshow', (event) => {
    if (event.persisted) render();
  });
}
