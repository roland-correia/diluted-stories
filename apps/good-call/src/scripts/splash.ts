// The opening screen (src/components/Splash.astro). The inline script in
// Base.astro has already decided, before the page painted, whether to show it:
// html.splash-on shows the animated mark, and html.splash-ask also asks for a name and a
// date of birth, and then for a character. Only the age group is kept, with the day someone under 18 moves up to the
// next one (src/lib/ages.ts).
//
// While it is open, everything behind it is made inert, so keyboard and screen
// reader users stay on the screen in front of them. Once it closes, it sends
// SPLASH_DONE, so achievements earned earlier are announced only when visible.

import { still } from './motion';
import { birthFields } from './birth';
import { readProfile, setAge, startWaiting, updateProfile, waiting } from './store';
import { ageFrom } from '../lib/ages';
import { characters, isCharacter, PORTRAIT } from '../lib/characters';
import { backgrounds } from '../lib/game';
import { artOf } from './avatar';

export const SPLASH_DONE = 'gc:splash-done';

const root = document.documentElement;
const splash = document.querySelector<HTMLElement>('[data-splash]');

let finished = false;

function finish() {
  if (finished) return;
  finished = true;
  root.classList.remove('splash-on', 'splash-ask');
  document.querySelectorAll<HTMLElement>('[data-splash-inert]').forEach((el) => {
    el.inert = false;
    el.removeAttribute('data-splash-inert');
  });
  document.dispatchEvent(new CustomEvent(SPLASH_DONE));
}

if (splash && root.classList.contains('splash-on')) {
  const form = splash.querySelector<HTMLFormElement>('[data-splash-form]')!;
  const input = form.querySelector<HTMLInputElement>('input[name="name"]')!;
  const error = form.querySelector<HTMLElement>('[data-splash-error]')!;
  const young = splash.querySelector<HTMLElement>('[data-splash-young]')!;
  const birthRoot = form.querySelector<HTMLElement>('[data-birth]')!;
  const birth = birthFields(birthRoot);

  // Only what is missing is asked: someone whose age is known just gives their name.
  const known = readProfile();
  const first = !known.character.name;
  if (known.character.name) input.value = known.character.name;
  birthRoot.hidden = Boolean(known.age);

  // Everything else on the page waits behind the opening screen.
  for (const el of Array.from(document.body.children) as HTMLElement[]) {
    if (el === splash || el.tagName === 'SCRIPT' || el.inert) continue;
    el.inert = true;
    el.setAttribute('data-splash-inert', '');
  }

  const close = () => {
    if (still()) return finish();
    splash.classList.add('leaving');
    splash.addEventListener('animationend', finish, { once: true });
    // In case the animation never runs (a hidden tab, for example).
    setTimeout(finish, 700);
  };

  // Let the mark finish drawing itself first.
  const drawn = still() ? 250 : 1700;

  setTimeout(() => {
    if (!root.classList.contains('splash-ask')) return close();
    splash.classList.add('asking');
    if (waiting()) return tooYoung();
    splash.setAttribute('aria-labelledby', 'splash-question');
    form.hidden = false;
    if (input.value) birth.focus();
    else input.focus();
  }, drawn);

  /** The end of the way in for someone under 13, today at least. */
  function tooYoung() {
    form.hidden = true;
    young.hidden = false;
    splash!.setAttribute('aria-labelledby', 'splash-young');
    young.querySelector<HTMLElement>('h2')!.focus({ preventScroll: true });
    splash!.scrollTo({ top: 0 });
  }
  const wrong = (text: string) => {
    error.textContent = text;
    error.hidden = false;
  };
  form.addEventListener('input', () => (error.hidden = true));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = input.value.replace(/\s+/g, ' ').trim().slice(0, 20);
    if (!name) {
      input.value = '';
      wrong('Type your first name or a nickname.');
      input.focus();
      return;
    }
    const born = birthRoot.hidden ? undefined : birth.read();
    if (!birthRoot.hidden && !born) {
      wrong(birth.error());
      birth.focus();
      return;
    }
    const age = born && ageFrom(born);
    if (born && !age) {
      // Too young. Another date can't be tried until tomorrow.
      startWaiting();
      birth.clear();
      return tooYoung();
    }
    // Someone who has been here before has a character already.
    if (first) return choose();
    save();

    /** src/scripts/ages.ts hears this, and shows what is written for their age. */
    function save(cast?: string) {
      updateProfile((profile) => {
        profile.character.name = name;
        if (cast) profile.character.cast = cast;
        if (age) setAge(profile, age);
      });
      close();
    }

    /** Their character: nobody is picked for them, and it can be changed on Profile. */
    function choose() {
      const next = splash!.querySelector<HTMLFormElement>('[data-splash-choose]')!;
      const missing = next.querySelector<HTMLElement>('[data-splash-choose-error]')!;
      // Drawn only now, so that no other page has to load them.
      next.querySelector('[data-splash-faces]')!.innerHTML = characters
        .map(({ id, label }, i) => `<label class="face" style="--char-bg:${backgrounds[i % backgrounds.length]}"><input type="radio" name="cast" value="${id}" aria-label="${label}"><span><svg viewBox="${PORTRAIT.join(' ')}" aria-hidden="true"><image href="${artOf(id)}" width="200" height="200"/></svg></span></label>`)
        .join('');
      form.hidden = true;
      next.hidden = false;
      splash!.classList.add('choosing');
      splash!.setAttribute('aria-labelledby', 'splash-choose');
      splash!.scrollTo({ top: 0 });
      next.querySelector<HTMLElement>('h2')!.focus({ preventScroll: true });
      next.addEventListener('change', () => (missing.hidden = true));
      next.addEventListener('submit', (event) => {
        event.preventDefault();
        const cast = new FormData(next).get('cast');
        if (isCharacter(cast)) return save(cast);
        missing.textContent = 'Tap the one you like.';
        missing.hidden = false;
      });
    }
  });
}
