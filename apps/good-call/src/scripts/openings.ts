// The openings in Career. The page comes with the first few for each age; this reads the
// whole list (src/pages/data/opportunities.json.ts), finds what someone asks for
// (src/lib/openings.ts), and draws it a few at a time from the card on the page. If the list
// can't be read, the few on the page still work. What someone looks for stays on the page.

import { AGE_EVENT } from './ages';
import { addToCalendar } from './ics';
import { readProfile, updateProfile, visitorAge } from './store';
import { toast } from './toast';
import { AT_ONCE, howMany, matching, tagOf, type Wanted } from '../lib/openings';
import { factsOf, isOnGovUk, type Area, type Kind, type Opportunity, type Work } from '../lib/opportunities-list';
import { daysUntil, timeLeft } from '../lib/today';

const list = document.querySelector<HTMLElement>('[data-opp-list]');

if (list) {
  const words = document.querySelector<HTMLInputElement>('#opp-words')!;
  const kinds = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-kind]'));
  const area = document.querySelector<HTMLSelectElement>('[data-opp-area]')!;
  const work = document.querySelector<HTMLSelectElement>('[data-opp-work]')!;
  const count = document.querySelector<HTMLElement>('[data-opp-count]')!;
  const none = document.querySelector<HTMLElement>('[data-opp-none]')!;
  const more = document.querySelector<HTMLButtonElement>('[data-opp-more]')!;
  const card = document.querySelector<HTMLTemplateElement>('[data-opp-card]')!;
  const looks = document.querySelector<HTMLTemplateElement>('[data-opp-looks]')!.content;

  let all: Opportunity[] = [];
  let kind: Kind | '' = '';
  let most = AT_ONCE;
  /** The one someone tapped on Home (#its-id): first in the list and open, until they choose what to see. */
  let wanted = location.hash.slice(1);
  const cards = new Map<string, HTMLElement>();

  /** How long is left, on a card. False once it has closed. */
  function mark(item: HTMLElement): boolean {
    const { closes, opens } = item.querySelector<HTMLElement>('[data-opp]')!.dataset;
    const now = Date.now();
    if (Date.parse(closes!) <= now) return false;
    const waiting = Boolean(opens) && Date.parse(opens!) > now;
    const left = item.querySelector<HTMLElement>('[data-left]')!;
    left.textContent = waiting ? 'Not open yet' : timeLeft(closes!);
    left.dataset.soon = String(!waiting && daysUntil(closes!) <= 7);
    left.hidden = false;
    if (!waiting) item.querySelector('[data-opens-row]')?.remove();
    return true;
  }

  const row = (name: string, text: string, bold = false) => {
    const div = document.createElement('div');
    const [dt, dd] = [document.createElement('dt'), document.createElement('dd')];
    dt.textContent = name;
    dd.append(bold ? Object.assign(document.createElement('b'), { textContent: text }) : text);
    div.append(dt, dd);
    return div;
  };

  function draw(o: Opportunity): HTMLElement {
    const item = card.content.firstElementChild!.cloneNode(true) as HTMLElement;
    const details = item.querySelector<HTMLDetailsElement>('[data-opp]')!;
    const text = (name: string, value: string) => (item.querySelector(`[data-${name}]`)!.textContent = value);
    details.id = o.id;
    details.open = false;
    Object.assign(details.dataset, { opp: o.kind, closes: o.closes, minAge: String(o.minAge) });
    if (o.opens) details.dataset.opens = o.opens;
    else delete details.dataset.opens;
    text('title', o.title);
    text('org', o.org);
    text('place', o.place);
    text('tag', tagOf(o));
    const look = looks.querySelector<SVGElement>(`[data-look="${o.kind}"]`)!;
    const picture = item.querySelector<HTMLElement>('.pic')!;
    picture.className = `pic hue-${look.dataset.hue}`;
    picture.replaceChildren(look.cloneNode(true));
    const facts = factsOf(o).map(([name, value]) => row(name, value));
    if (o.opens) {
      const opens = row('Opens', new Date(o.opens).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/London' }));
      opens.dataset.opensRow = '';
      facts.push(opens);
    }
    item.querySelector('dl')!.replaceChildren(...facts, row('Apply by', o.deadline, true));
    const link = item.querySelector<HTMLAnchorElement>('[data-link]')!;
    link.href = o.url;
    link.firstChild!.textContent = isOnGovUk(o) ? 'See it on GOV.UK' : 'See it on their site';
    link.querySelector('span')!.textContent = `: ${o.title}, ${o.org} (opens in a new tab)`;
    const remind = item.querySelector<HTMLButtonElement>('[data-remind]')!;
    remind.dataset.remind = JSON.stringify({ title: `Apply: ${o.title}, ${o.org}`, url: o.url, deadline: o.deadline });
    remind.querySelector('span')!.textContent = ` about ${o.title}, ${o.org}`;
    return item;
  }

  const asked = (): Wanted => ({ words: words.value, kind, area: area.value as Area | '', work: work.value as Work | '' });

  function show() {
    const age = visitorAge();
    if (!all.length) {
      // Until the list arrives, or if it never does: the few on the page.
      let shown = 0;
      for (const item of Array.from(list!.children) as HTMLElement[]) {
        const opening = item.querySelector<HTMLElement>('[data-opp]')!;
        const open = mark(item) && Number(opening.dataset.minAge) <= age && (!kind || opening.dataset.opp === kind);
        if (open) shown += 1;
        item.hidden = !open || shown > most;
      }
      none.hidden = shown > 0;
      more.hidden = shown <= most;
      return;
    }
    const open = all.filter((o) => Date.parse(o.closes) > Date.now());
    const first = wanted ? open.find((o) => o.id === wanted && o.minAge <= age) : undefined;
    const matches = [...(first ? [first] : []), ...matching(open, asked(), age).filter((o) => o !== first)];
    const items = matches.slice(0, most).map((o) => {
      if (!cards.has(o.id)) cards.set(o.id, draw(o));
      const item = cards.get(o.id)!;
      item.hidden = false;
      mark(item);
      if (o === first && !item.dataset.shown) {
        item.dataset.shown = 'true';
        item.querySelector<HTMLDetailsElement>('[data-opp]')!.open = true;
      }
      return item;
    });
    list!.replaceChildren(...items);
    count.textContent = howMany(matches.length);
    none.hidden = matches.length > 0;
    more.hidden = matches.length <= most;
  }

  /** Someone chose what to see, so the list starts again in its own order. */
  function change() {
    wanted = '';
    most = AT_ONCE;
    kinds.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.kind === kind)));
    show();
  }

  kinds.forEach((button) =>
    button.addEventListener('click', () => {
      kind = button.dataset.kind as Kind | '';
      change();
    }),
  );
  words.addEventListener('input', change);
  words.form!.addEventListener('submit', (event) => {
    event.preventDefault();
    // Closes the on-screen keyboard so the results can be seen.
    words.blur();
  });
  // Most people look near home, so the next visit starts there.
  const last = readProfile().area ?? '';
  if (Array.from(area.options).some((option) => option.value === last)) area.value = last;
  area.addEventListener('change', () => {
    updateProfile((profile) => {
      profile.area = area.value || undefined;
    });
    change();
  });
  work.addEventListener('change', change);
  more.addEventListener('click', () => {
    const before = list.querySelectorAll(':scope > li:not([hidden])').length;
    most += AT_ONCE;
    show();
    // The keyboard goes on from the first of the new ones.
    list.querySelectorAll<HTMLElement>(':scope > li:not([hidden])')[before]?.querySelector<HTMLElement>('summary')?.focus();
  });
  list.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-remind]');
    if (!button) return;
    const { title, url, deadline } = JSON.parse(button.dataset.remind!) as { title: string; url: string; deadline: string };
    const closes = new Date(button.closest<HTMLElement>('[data-closes]')!.dataset.closes!);
    // Two days before the deadline at 6pm, or an hour from now if that has gone.
    let start = new Date(closes.getFullYear(), closes.getMonth(), closes.getDate() - 2, 18, 0, 0);
    if (start.getTime() < Date.now() + 30 * 60000) start = new Date(Date.now() + 60 * 60000);
    addToCalendar({ title, start, minutes: 30, description: `Closes: ${deadline}`, url }, 'good-call-deadline.ics');
    toast('Reminder ready. Open the file to add it to your calendar.');
  });

  show();
  fetch(list.dataset.src!)
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
    .then(({ opportunities }: { opportunities: Opportunity[] }) => {
      all = opportunities;
      show();
      if (wanted) document.getElementById(wanted)?.scrollIntoView({ block: 'center' });
    })
    .catch(() => {
      // Offline, say. The few on the page stand, and what can't be narrowed is put away.
      for (const control of [words.form!, area.closest('div')!, count]) control.hidden = true;
    });
  // A link to one of them, followed while the page is already open.
  addEventListener('hashchange', () => {
    wanted = location.hash.slice(1);
    show();
    if (wanted) document.getElementById(wanted)?.scrollIntoView({ block: 'center' });
  });
  document.addEventListener(AGE_EVENT, show);
  // A page left open past a deadline catches up when it is looked at again.
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && show());
}
