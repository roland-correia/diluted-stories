// The three boxes of a date of birth (src/components/BirthFields.astro): reads them, and says
// how old the date makes someone as soon as it is a real one. Nothing is kept from here.

import { birthError, readBirth, yearsOld } from '../lib/ages';

export function birthFields(root: HTMLElement) {
  const box = (part: string) => root.querySelector<HTMLInputElement>(`[data-birth-part="${part}"]`)!;
  const [day, month, year] = ['day', 'month', 'year'].map(box);
  const note = root.querySelector<HTMLElement>('[data-birth-note]')!;
  const read = () => readBirth(day.value, month.value, year.value);
  const show = () => {
    const born = read();
    note.textContent = born ? `You're ${yearsOld(born)}` : note.dataset.note!;
    note.classList.toggle('known', Boolean(born));
  };
  root.addEventListener('input', (event) => {
    // Numbers only, so a pasted or typed full stop or space is dropped.
    const input = event.target as HTMLInputElement;
    if (/[^0-9]/.test(input.value)) input.value = input.value.replace(/[^0-9]/g, '');
    show();
  });
  return {
    read,
    error: () => birthError({ day: day.value, month: month.value, year: year.value }),
    /** Goes to the first box that needs something, or the first of all. */
    focus: () => ([day, month, year].find((input) => !input.value) ?? day).focus(),
    clear() {
      for (const input of [day, month, year]) input.value = '';
      show();
    },
  };
}
