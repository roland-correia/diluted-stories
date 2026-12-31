// The Search tab. Everything is already on the page with its searchable words; this shows
// what matches, and every topic when nothing does. The search is kept in the address (?q=...), so it survives a reload and the
// browser's Back button. Nothing is sent anywhere.

import { asks, find, findable, HELP_NOW, needsHelp, type Findable } from '../lib/find';
import { AGE_EVENT } from './ages';
import { visitorAge } from './store';

const form = document.querySelector<HTMLFormElement>('[data-search-form]');

if (form) {
  const input = form.querySelector<HTMLInputElement>('[data-search]')!;
  const explore = document.querySelector<HTMLElement>('[data-explore]')!;
  const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-result-group]'));
  const results = document.querySelector<HTMLElement>('[data-results]')!;
  const none = document.querySelector<HTMLElement>('[data-no-results]')!;
  const count = document.querySelector<HTMLElement>('[data-search-count]')!;

  const help = document.querySelector<HTMLElement>('[data-help-now]')!;
  const instead = document.querySelector<HTMLElement>('[data-search-instead]')!;

  let all: (Findable & { item: HTMLElement })[] = [];
  /** The words to search depend on the visitor's age: a question for older people is never a way in. */
  function build() {
    const age = visitorAge();
    all = groups.flatMap((group) =>
      Array.from(group.querySelectorAll<HTMLElement>('[data-words]'))
        .filter((item) => (item.dataset.ages ?? '13 16 18').split(' ').includes(String(age)) && Number(item.dataset.minAge ?? 0) <= age)
        .map((item) => ({ item, ...findable(item.dataset.name!, item.dataset.words!, item.getAttribute(`data-words-${age}`) ?? '') })),
    );
  }

  function apply() {
    const query = input.value.trim();
    const off = (document.documentElement.dataset.off ?? '').split(' ');
    const { items, instead: right } = find(
      query,
      all.filter(({ item }) => !off.includes(item.closest<HTMLElement>('[data-section]')?.dataset.section ?? '-')),
    );
    const found = new Set(items.map(({ item }) => item));
    document.querySelectorAll<HTMLElement>('[data-result-group] [data-words]').forEach((item) => (item.hidden = !found.has(item)));
    // The closest first, in each list.
    found.forEach((item) => item.parentElement!.append(item));
    groups.forEach((group) => (group.hidden = !group.querySelector('[data-words]:not([hidden])')));

    const shown = found.size;
    help.hidden = !needsHelp(query);
    instead.hidden = !right;
    instead.querySelector('b')!.textContent = right ?? '';
    results.hidden = shown === 0;
    explore.hidden = shown > 0 || !help.hidden;
    none.hidden = !asks(query) || shown > 0 || !help.hidden;
    count.textContent = [help.hidden ? '' : `${HELP_NOW.title}.`, asks(query) ? `${shown} ${shown === 1 ? 'result' : 'results'}` : ''].filter(Boolean).join(' ');
    history.replaceState(null, '', query ? `?${new URLSearchParams({ q: query })}` : location.pathname);
  }

  input.value = new URLSearchParams(location.search).get('q') ?? '';
  input.addEventListener('input', apply);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    // Closes the on-screen keyboard so the results can be seen.
    input.blur();
  });
  document.addEventListener(AGE_EVENT, () => {
    build();
    apply();
  });

  build();
  apply();
}
