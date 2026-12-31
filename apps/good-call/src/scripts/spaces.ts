// The spaces: the groups of modules, how long is left on each opportunity, the scam
// library's search, "Show it again" for a section that was switched off, and reminders.
// Everything happens on the page; nothing is sent anywhere.

import { addToCalendar } from './ics';
import { setSection } from './sections';
import { toast } from './toast';
import { AGE_EVENT } from './ages';
import { readProfile, updateProfile, visitorAge } from './store';
import { daysUntil, timeLeft } from '../lib/today';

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
    left.textContent = opens > now ? 'Not open yet' : timeLeft(card.dataset.closes!);
    left.dataset.soon = String(opens <= now && daysUntil(card.dataset.closes!) <= 7);
    left.hidden = false;
    if (opens && opens <= now) card.querySelector('[data-opens-row]')?.remove();
  });
  applyKind();
}

const kindButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-kind]'));
const where = document.querySelector<HTMLSelectElement>('[data-opp-area]');
const more = document.querySelector<HTMLButtonElement>('[data-opp-more]');
/** Enough to choose from without a wall of cards. */
const AT_ONCE = 12;
let kind = '';
let most = AT_ONCE;
/** The one someone tapped on Home (#its-id): first in the list and open, until they choose what to see. */
let wanted: HTMLElement | undefined;
let itsPlace: Element | null = null;
function bringForward() {
  const card = location.hash && document.getElementById(location.hash.slice(1));
  if (!(card instanceof HTMLDetailsElement) || !card.matches('[data-opp]') || Number(card.dataset.minAge) > visitorAge()) return;
  const item = card.closest('li')!;
  wanted = card;
  itsPlace = item.nextElementSibling;
  item.parentElement!.prepend(item);
  card.open = true;
}
function letGo() {
  const item = wanted?.closest('li');
  if (item) item.parentElement!.insertBefore(item, itsPlace?.isConnected ? itsPlace : null);
  wanted = undefined;
}
function applyKind() {
  const list = document.querySelector<HTMLElement>('[data-opp-list]');
  if (!list) return;
  const age = visitorAge();
  let matches = 0;
  list.querySelectorAll<HTMLElement>('[data-opp]').forEach((card) => {
    const { opp, area, minAge } = card.dataset;
    const match = Number(minAge) <= age && (card === wanted || ((!kind || opp === kind) && (!where?.value || area === where.value || area === 'uk')));
    if (match) matches += 1;
    (card.closest('li') as HTMLElement).hidden = !match || matches > most;
  });
  kindButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.kind === kind)));
  if (more) more.hidden = matches <= most;
  document.querySelector<HTMLElement>('[data-opp-none]')!.hidden = matches > 0;
}
kindButtons.forEach((button) =>
  button.addEventListener('click', () => {
    kind = button.dataset.kind!;
    most = AT_ONCE;
    letGo();
    applyKind();
  }),
);
if (where) {
  // Most people look near home, so the next visit starts there.
  const last = readProfile().area ?? '';
  if (Array.from(where.options).some((option) => option.value === last)) where.value = last;
  where.addEventListener('change', () => {
    most = AT_ONCE;
    letGo();
    updateProfile((profile) => {
      profile.area = where.value || undefined;
    });
    applyKind();
  });
}
more?.addEventListener('click', () => {
  const first = document.querySelectorAll<HTMLElement>('[data-opp-list] > li:not([hidden])').length;
  most += AT_ONCE;
  applyKind();
  // The keyboard goes on from the first of the new ones.
  document.querySelectorAll<HTMLElement>('[data-opp-list] > li:not([hidden])')[first]?.querySelector<HTMLElement>('summary')?.focus();
});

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
bringForward();
applyKind();
if (wanted) wanted.scrollIntoView({ block: 'center' });
document.addEventListener(AGE_EVENT, applyKind);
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

// Bring the current tab into view in its row.
document.querySelectorAll<HTMLElement>('.tabs [aria-current]').forEach((link) => {
  const row = link.closest('ul')!;
  row.scrollLeft = link.offsetLeft - row.clientWidth / 2 + link.offsetWidth / 2;
});
