// The Search tab. Everything is already on the page with its searchable words; this shows
// what matches, and every topic when nothing does. The search is kept in the address (?q=...), so it survives a reload and the
// browser's Back button. Nothing is sent anywhere. While the box is empty, ideas of what to
// look for are typed out in it (src/lib/ideas.ts).

import { asks, find, findable, helpFor, type Findable } from '../lib/find';
import { IDEAS, round, saying, typing } from '../lib/ideas';
import { AGE_EVENT } from './ages';
import { still } from './motion';
import { visitorAge } from './store';

const form = document.querySelector<HTMLFormElement>('[data-search-form]');

if (form) {
  const input = form.querySelector<HTMLInputElement>('[data-search]')!;
  const explore = document.querySelector<HTMLElement>('[data-explore]')!;
  const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-result-group]'));
  const results = document.querySelector<HTMLElement>('[data-results]')!;
  const none = document.querySelector<HTMLElement>('[data-no-results]')!;
  const count = document.querySelector<HTMLElement>('[data-search-count]')!;

  const helps = document.querySelectorAll<HTMLElement>('[data-help-now]');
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

  /** Without the sections they have switched off. */
  function shown() {
    const off = (document.documentElement.dataset.off ?? '').split(' ');
    return all.filter(({ item }) => !off.includes(item.closest<HTMLElement>('[data-section]')?.dataset.section ?? '-'));
  }

  let timer = 0;
  /** One round of ideas in the empty box. It rests on the last, or on the one showing when the box is used. */
  function suggest() {
    clearTimeout(timer);
    if (input.value || document.activeElement === input) return;
    const mine = shown();
    const ideas = round(
      IDEAS.filter((idea) => find(idea, mine).items.length > 0),
      Math.random(),
    );
    const steps = typing(ideas);
    const next = () => {
      const step = still() ? { text: ideas[0], ms: 0 } : steps.next().value;
      if (!step) return;
      input.placeholder = saying(step.text);
      if (step.ms) timer = window.setTimeout(next, step.ms);
    };
    if (ideas.length) next();
    input.addEventListener(
      'focus',
      () => {
        clearTimeout(timer);
        const so = input.placeholder;
        input.placeholder = ideas.map(saying).find((idea) => idea.startsWith(so)) ?? so;
      },
      { once: true },
    );
  }

  function apply() {
    const query = input.value.trim();
    const { items, instead: right } = find(query, shown());
    const found = new Set(items.map(({ item }) => item));
    document.querySelectorAll<HTMLElement>('[data-result-group] [data-words]').forEach((item) => (item.hidden = !found.has(item)));
    // The closest first, in each list.
    found.forEach((item) => item.parentElement!.append(item));
    groups.forEach((group) => (group.hidden = !group.querySelector('[data-words]:not([hidden])')));

    const many = found.size;
    const help = helpFor(query);
    helps.forEach((card) => (card.hidden = card.dataset.helpNow !== help?.id));
    instead.hidden = !right;
    instead.querySelector('b')!.textContent = right ?? '';
    results.hidden = many === 0;
    explore.hidden = many > 0 || Boolean(help);
    none.hidden = !asks(query) || many > 0 || Boolean(help);
    count.textContent = [help ? `${help.title}.` : '', asks(query) ? `${many} ${many === 1 ? 'result' : 'results'}` : ''].filter(Boolean).join(' ');
    history.replaceState(null, '', query ? `?${new URLSearchParams({ q: query })}` : location.pathname);
  }

  input.value = new URLSearchParams(location.search).get('q') ?? '';
  input.addEventListener('input', apply);
  input.addEventListener('blur', suggest);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    // Closes the on-screen keyboard so the results can be seen.
    input.blur();
  });
  document.addEventListener(AGE_EVENT, () => {
    build();
    apply();
    suggest();
  });

  build();
  apply();
  suggest();
}
