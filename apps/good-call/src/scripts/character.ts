// The character page (src/pages/profile/character.astro): shows the saved choices,
// opens the characters and backgrounds that have been earned, shows the character on its
// stage after every change, and saves.

import { readProfile, unlockedAchievements, unlockedCast, updateProfile } from './store';
import { backgroundColour, castOf } from './avatar';
import { mountStage } from './stage';
import { bonusBackgrounds, type Character } from '../lib/game';
import { hasArt } from '../lib/cast';
import { href } from '../lib/paths';

const form = document.querySelector<HTMLFormElement>('[data-builder]');

if (form) {
  const preview = form.querySelector<HTMLElement>('[data-preview]')!;
  const earned = unlockedAchievements();

  // Open what has been earned. Locked choices stay visible, so it is clear what there is to win.
  form.querySelectorAll<HTMLInputElement>('[data-needs-achievement]').forEach((input) => {
    input.disabled = !earned.has(input.dataset.needsAchievement!);
  });
  const castOpen = unlockedCast();
  form.querySelectorAll<HTMLInputElement>('[data-cast-course]').forEach((input) => {
    const open = castOpen.has(input.value);
    input.disabled = !open;
    const note = input.closest('label')!.querySelector<HTMLElement>('[data-lock-note]');
    if (open && note) note.textContent = 'Unlocked';
  });

  const pick = (name: string, value: string) => {
    const input = form.querySelector<HTMLInputElement>(`input[name="${name}"][value="${CSS.escape(value)}"]`);
    if (input && !input.disabled) input.checked = true;
  };

  // Show the saved character.
  const saved = readProfile().character;
  form.querySelector<HTMLInputElement>('input[name="name"]')!.value = saved.name;
  pick('cast', castOf(saved));
  pick('background', String(saved.background));

  function current(): Character {
    const data = new FormData(form!);
    const chosen = String(data.get('cast') ?? '');
    const background = String(data.get('background') ?? '');
    const index = Number(background);
    return {
      name: String(data.get('name') ?? '').trim().slice(0, 20),
      cast: hasArt(chosen) ? chosen : castOf(saved),
      background: background in bonusBackgrounds ? (background as keyof typeof bonusBackgrounds) : Number.isInteger(index) && index >= 0 ? index : 0,
    };
  }

  // The character stands on its stage; a new choice is shown straight away.
  const stage = mountStage(preview, current());
  let look = current().cast;
  const draw = () => {
    const character = current();
    form!.style.setProperty('--char-bg', backgroundColour(character));
    // Typing a name does not change the picture, so it does not interrupt a move.
    const next = character.cast;
    if (next !== look) stage.draw(character);
    look = next;
  };
  form.addEventListener('input', draw);
  form.addEventListener('change', draw);
  draw();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const character = current();
    updateProfile((profile) => {
      profile.character = character;
      profile.customised = true;
    });
    location.href = href('/profile/');
  });
}
