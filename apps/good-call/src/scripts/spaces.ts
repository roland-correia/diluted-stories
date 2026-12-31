// The spaces: the groups of modules, the scam library's search, and "Show it again" for a
// section that was switched off. The openings have their own script (openings.ts).
// Everything happens on the page; nothing is sent anywhere.

import { setSection } from './sections';
import { readProfile, updateProfile } from './store';

// ------------------------------------------------------------ groups of modules

const chips = document.querySelector<HTMLElement>('[data-groups]');
if (chips) {
  const buttons = Array.from(chips.querySelectorAll<HTMLButtonElement>('[data-group-chip]'));
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-group]'));
  const show = (id: string) => {
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.groupChip === id)));
    sections.forEach((section) => (section.hidden = id !== '' && section.dataset.group !== id));
  };
  // A child's age stays the same from one visit to the next, so Parenting remembers it.
  const remembers = chips.dataset.groups === 'parenting';
  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      const id = button.dataset.groupChip!;
      show(id);
      history.replaceState(null, '', location.pathname);
      if (remembers) {
        updateProfile((profile) => {
          profile.parenting = id || undefined;
        });
      }
    }),
  );
  // Coming back from a module (#dating) lands on its group, even if another was chosen.
  const linked = location.hash.slice(1);
  const chosen = remembers ? readProfile().parenting ?? '' : '';
  if (chosen && sections.some((section) => section.dataset.group === chosen) && (!linked || linked === chosen)) show(chosen);
}

// ------------------------------------------------------------ the scam library

const search = document.querySelector<HTMLInputElement>('[data-scam-search]');
if (search) {
  const reader = document.querySelector<HTMLSelectElement>('[data-scam-reader]')!;
  const count = document.querySelector<HTMLElement>('[data-scam-count]')!;
  const none = document.querySelector<HTMLElement>('[data-scam-none]')!;
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-scam]'));
  const normal = (text: string) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ');
  const words = new Map(items.map((item) => [item, normal(item.dataset.words ?? '')]));

  let wasFinding = false;
  const apply = () => {
    const terms = normal(search.value).split(' ').filter(Boolean);
    let shown = 0;
    items.forEach((item) => {
      const match = terms.every((term) => words.get(item)!.includes(term)) && (!reader.value || item.dataset.readers!.split(' ').includes(reader.value));
      item.hidden = !match;
      if (match) shown += 1;
    });
    // Searching opens the groups with a match; clearing the search folds them again.
    const finding = terms.length > 0 || Boolean(reader.value);
    document.querySelectorAll<HTMLDetailsElement>('[data-scam-group]').forEach((group) => {
      const matches = group.querySelectorAll('[data-scam]:not([hidden])').length;
      group.hidden = matches === 0;
      group.querySelector('[data-scam-group-count]')!.textContent = String(matches);
      if (finding !== wasFinding || finding) group.open = finding;
    });
    wasFinding = finding;
    count.textContent = `${shown} ${shown === 1 ? 'scam' : 'scams'}`;
    none.hidden = shown > 0;
  };
  search.addEventListener('input', apply);
  reader.addEventListener('change', apply);
  search.closest('form')!.addEventListener('submit', (event) => {
    event.preventDefault();
    search.blur();
  });
  document.querySelector('[data-scam-clear]')!.addEventListener('click', () => {
    search.value = '';
    reader.value = '';
    apply();
    search.focus();
  });
  apply();

  // A link to one scam (#phishing) opens it.
  const open = () => {
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target instanceof HTMLDetailsElement) {
      target.closest<HTMLDetailsElement>('[data-scam-group]')!.open = true;
      target.open = true;
      target.scrollIntoView({ block: 'center' });
    }
  };
  window.addEventListener('hashchange', open);
  open();
}

// ------------------------------------------------------------ sections switched off

document.querySelectorAll<HTMLButtonElement>('[data-section-on]').forEach((button) =>
  button.addEventListener('click', () => {
    setSection(button.dataset.sectionOn!, true);
    document.querySelector<HTMLElement>('.space-content')?.focus();
  }),
);

// Bring the current tab into view in its row.
document.querySelectorAll<HTMLElement>('.tabs [aria-current]').forEach((link) => {
  const row = link.closest('ul')!;
  row.scrollLeft = link.offsetLeft - row.clientWidth / 2 + link.offsetWidth / 2;
});
