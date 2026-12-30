// The character page (src/pages/profile/character.astro): shows the saved choices, opens the
// backgrounds that have been earned, shows every change straight away, and saves.

import { readProfile, unlockedAchievements, updateProfile } from './store';
import { avatarSvg, backgroundColour } from './avatar';
import { bonusBackgrounds, type Character } from '../lib/game';
import { isCharacter } from '../lib/characters';
import { href } from '../lib/paths';

const form = document.querySelector<HTMLFormElement>('[data-builder]');

if (form) {
  const saved = readProfile().character;
  const earned = unlockedAchievements();
  form.querySelectorAll<HTMLInputElement>('[data-needs-achievement]').forEach((input) => {
    if (!earned.has(input.dataset.needsAchievement!)) return;
    input.disabled = false;
    input.setAttribute('aria-label', input.dataset.name!);
    input.closest('label')!.removeAttribute('title');
  });

  const pick = (name: string, value: string) => {
    const input = form.querySelector<HTMLInputElement>(`input[name="${name}"][value="${CSS.escape(value)}"]`);
    if (input && !input.disabled) input.checked = true;
  };
  form.querySelector<HTMLInputElement>('input[name="name"]')!.value = saved.name;
  pick('cast', saved.cast);
  pick('background', String(saved.background));

  const current = (): Character => {
    const data = new FormData(form);
    const cast = data.get('cast');
    const background = String(data.get('background') ?? '');
    return {
      // An empty name keeps the one there was: the greeting and the questions use it.
      name: String(data.get('name') ?? '').trim().slice(0, 20) || saved.name,
      cast: isCharacter(cast) ? cast : saved.cast,
      background: background in bonusBackgrounds ? (background as keyof typeof bonusBackgrounds) : background === '' ? saved.background : Number(background),
    };
  };

  const draw = () => {
    const character = current();
    form.style.setProperty('--char-bg', backgroundColour(character));
    form.querySelector<HTMLElement>('[data-preview]')!.innerHTML = avatarSvg(character);
  };
  form.addEventListener('change', draw);
  draw();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    updateProfile((profile) => {
      profile.character = current();
      profile.customised = true;
    });
    location.href = href('/profile/');
  });
}
