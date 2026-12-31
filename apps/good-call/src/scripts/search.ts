// The Search tab. Everything is already on the page with its searchable words; this shows
// what matches, and the wall of tiles when nothing does. The search is kept in the address (?q=...), so it survives a reload and the
// browser's Back button. Nothing is sent anywhere.

import { AGE_EVENT } from './ages';
import { moduleStates, visitorAge } from './store';

const form = document.querySelector<HTMLFormElement>('[data-search-form]');

if (form) {
  const input = form.querySelector<HTMLInputElement>('[data-search]')!;
  const explore = document.querySelector<HTMLElement>('[data-explore]')!;
  const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-result-group]'));
  const results = document.querySelector<HTMLElement>('[data-results]')!;
  const none = document.querySelector<HTMLElement>('[data-no-results]')!;
  const count = document.querySelector<HTMLElement>('[data-search-count]')!;

  // Lower case, without accents or punctuation, so "Pre-school" matches "preschool" and "pre school".
  const normal = (text: string) =>
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9 ]+/g, ' ');

  let index: { item: HTMLElement; words: string; squashed: string }[] = [];
  /** The words to search depend on the visitor's age: a question for older people is never a way in. */
  function build() {
    const age = visitorAge();
    index = groups.flatMap((group) =>
      Array.from(group.querySelectorAll<HTMLElement>('[data-words]'))
        .filter((item) => (item.dataset.ages ?? '13 16 18').split(' ').includes(String(age)) && Number(item.dataset.minAge ?? 0) <= age)
        .map((item) => {
          const words = normal(`${item.dataset.words} ${item.getAttribute(`data-words-${age}`) ?? ''}`);
          return { item, words: ` ${words}`, squashed: words.replace(/ /g, '') };
        }),
    );
  }

  function apply() {
    const query = input.value.trim();
    const terms = normal(query).split(' ').filter(Boolean);
    const off = (document.documentElement.dataset.off ?? '').split(' ');
    let shown = 0;
    for (const { item, words, squashed } of index) {
      // Each word has to start a word on the card, so "cv" does not find "received".
      const match = terms.length > 0 && terms.every((term) => words.includes(` ${term}`) || (term.length > 3 && squashed.includes(term)));
      item.hidden = !match;
      if (match && !off.includes(item.closest<HTMLElement>('[data-section]')?.dataset.section ?? '-')) shown += 1;
    }
    groups.forEach((group) => (group.hidden = !group.querySelector('[data-words]:not([hidden])')));
    results.hidden = shown === 0;
    explore.hidden = shown > 0;
    none.hidden = terms.length === 0 || shown > 0;
    count.textContent = terms.length === 0 ? '' : `${shown} ${shown === 1 ? 'result' : 'results'}`;
    history.replaceState(null, '', query ? `?${new URLSearchParams({ q: query })}` : location.pathname);
  }

  input.value = new URLSearchParams(location.search).get('q') ?? '';
  input.addEventListener('input', apply);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    // Closes the on-screen keyboard so the results can be seen.
    input.blur();
  });
  // Any module for their age that isn't finished; once they all are, any of them.
  explore.querySelector('[data-surprise]')!.addEventListener('click', () => {
    const all = moduleStates();
    const fresh = all.filter((state) => !state.complete);
    const from = fresh.length ? fresh : all;
    if (from.length) location.href = from[Math.floor(Math.random() * from.length)].module.path;
  });
  document.addEventListener(AGE_EVENT, () => {
    build();
    apply();
  });

  build();
  apply();
}
