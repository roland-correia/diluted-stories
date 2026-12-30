// The spaces: how long is left on each opportunity, the filters, the scam library's
// search, "Show it again" for a section that was switched off, and calendar reminders.
// Everything happens on the page; nothing is sent anywhere.

import { addToCalendar } from './ics';
import { setSection } from './sections';
import { toast } from './toast';

const DAY = 24 * 60 * 60 * 1000;

// ------------------------------------------------------------ opportunities

function refreshOpportunities() {
  const now = Date.now();
  document.querySelectorAll<HTMLElement>('[data-opp]').forEach((card) => {
    const closes = new Date(card.dataset.closes!).getTime();
    const opens = card.dataset.opens ? new Date(card.dataset.opens).getTime() : 0;
    const item = card.closest<HTMLElement>('li') ?? card;
    if (closes <= now) {
      item.remove();
      return;
    }
    const left = card.querySelector<HTMLElement>('[data-left]')!;
    // Whole days between calendar dates, so "tomorrow" means tomorrow.
    const days = Math.round((new Date(closes).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / DAY);
    left.textContent = opens > now ? 'Not open yet' : days <= 0 ? 'Closes today' : days === 1 ? 'Closes tomorrow' : `${days} days left`;
    left.dataset.soon = String(opens <= now && days <= 7);
    left.hidden = false;
    if (opens && opens <= now) card.querySelector('[data-opens-row]')?.remove();
  });
  applyKind();
  trim();
}

/** A short list on a front page: the first few that this visitor can see. */
function trim() {
  const age = Number(document.documentElement.dataset.age ?? 99);
  document.querySelectorAll<HTMLElement>('[data-trim]').forEach((section) => {
    let room = Number(section.dataset.trim);
    section.querySelectorAll<HTMLElement>('[data-opp]').forEach((card) => {
      const fits = Number(card.dataset.minAge) <= age && room > 0;
      if (fits) room -= 1;
      (card.closest('li') as HTMLElement).hidden = !fits;
    });
    section.dataset.trimmed = '';
    section.hidden = room === Number(section.dataset.trim);
  });
}

const kindButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-kind]'));
let kind = '';
function applyKind() {
  const list = document.querySelector<HTMLElement>('[data-opp-list]');
  if (!list) return;
  const age = Number(document.documentElement.dataset.age ?? 99);
  let shown = 0;
  list.querySelectorAll<HTMLElement>('[data-opp]').forEach((card) => {
    const match = !kind || card.dataset.opp === kind;
    (card.closest('li') as HTMLElement).hidden = !match;
    if (match && Number(card.dataset.minAge) <= age) shown += 1;
  });
  kindButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.kind === kind)));
  document.querySelector<HTMLElement>('[data-opp-count]')!.textContent = `${shown} ${shown === 1 ? 'opportunity' : 'opportunities'}, the nearest deadline first`;
  document.querySelector<HTMLElement>('[data-opp-none]')!.hidden = shown > 0;
}
kindButtons.forEach((button) =>
  button.addEventListener('click', () => {
    kind = button.dataset.kind!;
    applyKind();
  }),
);

document.querySelectorAll<HTMLButtonElement>('[data-remind]').forEach((button) =>
  button.addEventListener('click', () => {
    const { title, url, deadline } = JSON.parse(button.dataset.remind!) as { title: string; url: string; deadline: string };
    const closes = new Date(button.closest<HTMLElement>('[data-closes]')!.dataset.closes!);
    // Two days before the deadline at 6pm, or an hour from now if that has gone.
    let start = new Date(closes.getFullYear(), closes.getMonth(), closes.getDate() - 2, 18, 0, 0);
    if (start.getTime() < Date.now() + 30 * 60000) start = new Date(Date.now() + 60 * 60000);
    addToCalendar({ title, start, minutes: 30, description: `Closes: ${deadline}`, url }, 'good-call-deadline.ics');
    toast('Reminder ready. Open the file to add it to your calendar.');
  }),
);

refreshOpportunities();
document.addEventListener('gc:age', () => {
  applyKind();
  trim();
});
// A page left open past a deadline catches up when it is looked at again.
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && refreshOpportunities());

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

// On a phone, bring the current space and channel into view in their rows.
document.querySelectorAll<HTMLElement>('.space nav [aria-current]').forEach((link) => {
  const row = link.closest('ul')!;
  row.scrollLeft = link.offsetLeft - row.clientWidth / 2 + link.offsetWidth / 2;
});
