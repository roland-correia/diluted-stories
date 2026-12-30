// The Profile tab: the stats, the habits planned at the end of modules, and achievements, all
// from this browser's storage (see src/scripts/store.ts), the age setting, and the "Delete
// my data" confirmation. The character is drawn by src/scripts/mine.ts.

import { PROGRESS_EVENT } from './progress';
import { pointsEarned, facts, PROFILE_EVENT, readProfile, unlockedAchievements, updateProfile } from './store';
import { formatDuration, POINTS } from '../lib/game';
import { isAgeBand } from '../lib/ages';

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function set(name: string, text: string) {
  const el = document.querySelector<HTMLElement>(`[data-stat="${name}"]`);
  if (el) el.textContent = text;
}

function render() {
  const f = facts();
  const profile = readProfile();
  const name = profile.character.name.trim();

  document.querySelector<HTMLElement>('[data-profile-name]')!.textContent = name || 'Profile';

  set('time', formatDuration(f.seconds));
  set('streak', plural(f.streak, 'day'));
  set('best', f.bestStreak > f.streak ? `Streak. Best: ${plural(f.bestStreak, 'day')}` : 'Streak');
  set('points', String(pointsEarned()));
  set('good', String(f.goodCalls));
  set('finished', String(f.modulesCompleted));

  // Habits planned at the end of modules, newest first, and how each went.
  const habitList = document.querySelector<HTMLElement>('[data-habit-list]');
  if (habitList) {
    const plans = [...profile.plans].reverse();
    document.querySelector<HTMLElement>('[data-habits-section]')!.hidden = plans.length === 0;
    habitList.replaceChildren(
      ...plans.map((plan) => {
        const item = document.createElement('li');
        item.className = `habit-item ${plan.status ?? 'open'}`;
        const mark = document.createElement('span');
        mark.className = 'habit-mark';
        mark.setAttribute('aria-hidden', 'true');
        mark.textContent = plan.status === 'done' ? '✓' : plan.status === 'skipped' ? '–' : '…';
        const text = document.createElement('span');
        const name = document.createElement('b');
        name.textContent = plan.name;
        const detail = document.createElement('small');
        const cue = plan.cue.charAt(0).toUpperCase() + plan.cue.slice(1);
        detail.textContent =
          plan.status === 'done' ? `Tried it. +${POINTS.followThrough} points` : plan.status === 'skipped' ? 'Not for you' : `Planned: ${cue}`;
        text.append(name, detail);
        item.append(mark, text);
        return item;
      }),
    );
  }

  // Achievements.
  const unlocked = unlockedAchievements(f);
  document.querySelectorAll<HTMLElement>('[data-achievement]').forEach((card) => {
    const done = unlocked.has(card.dataset.achievement!);
    card.classList.toggle('locked', !done);
    card.classList.toggle('unlocked', done);
    const line = card.querySelector<HTMLElement>('small')!;
    line.textContent = done ? line.dataset.praise! : line.dataset.goal!;
    card.querySelector<HTMLElement>('[data-achievement-state]')!.textContent = done ? 'Unlocked.' : 'Locked.';
  });
  // Earned ones and the next four to go for; the rest are a tap away.
  let next = 4;
  document.querySelectorAll<HTMLElement>('[data-achievement]').forEach((card) => {
    const later = card.classList.contains('locked') && next-- <= 0;
    card.toggleAttribute('data-later', later);
  });
  document.querySelector<HTMLElement>('[data-badges-all]')!.hidden = !document.querySelector('[data-later]') || !document.querySelector('.badges.few');
  const total = document.querySelectorAll('[data-achievement]').length;
  document.querySelector<HTMLElement>('[data-achievement-count]')!.textContent = `${unlocked.size} of ${total} unlocked`;
}

document.querySelector<HTMLElement>('[data-badges-all]')?.addEventListener('click', (event) => {
  const list = document.querySelector<HTMLElement>('.badges')!;
  const first = list.querySelector<HTMLElement>('[data-later]');
  list.classList.remove('few');
  (event.currentTarget as HTMLElement).hidden = true;
  // Keyboard and screen reader users carry on from the first one just shown.
  if (first) {
    first.tabIndex = -1;
    first.focus({ preventScroll: true });
  }
});

// Deleting everything asks first, in a dialog that explains what is kept and where.
const wipe = document.getElementById('wipe-dialog') as HTMLDialogElement | null;
document.querySelector('[data-wipe]')?.addEventListener('click', () => {
  if (!wipe) return;
  wipe.returnValue = '';
  wipe.showModal();
});
wipe?.addEventListener('click', (event) => {
  // A tap on the dimmed backdrop lands on the dialog itself: treat it as "keep".
  if (event.target === wipe) wipe.close('keep');
});
wipe?.addEventListener('close', () => {
  if (wipe.returnValue !== 'delete') return;
  try {
    for (const key of ['gc-progress', 'gc-profile', 'gc-stats', 'gc-games']) localStorage.removeItem(key);
  } catch {
    // Storage blocked: there was nothing saved to delete.
  }
  location.reload();
});

// The age group, which decides what is shown. src/scripts/ages.ts hears the change.
const ageSetting = document.querySelector<HTMLFieldSetElement>('[data-age-setting]');
if (ageSetting) {
  ageSetting.hidden = false;
  const showAge = () => {
    const band = readProfile().age;
    ageSetting.querySelectorAll<HTMLInputElement>('input[name="profile-age"]').forEach((input) => {
      input.checked = input.value === band;
    });
  };
  ageSetting.addEventListener('change', (event) => {
    const value = (event.target as HTMLInputElement).value;
    if (!isAgeBand(value)) return;
    updateProfile((profile) => {
      profile.age = value;
    });
  });
  showAge();
  document.addEventListener(PROFILE_EVENT, showAge);
}

render();
document.addEventListener(PROGRESS_EVENT, render);
document.addEventListener(PROFILE_EVENT, render);
addEventListener('pageshow', (event) => {
  if (event.persisted) render();
});
