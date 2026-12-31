// "Today" on Home: one article and one opportunity for the visitor's age, chosen again each
// day (src/lib/today.ts). A section they switched off under Aa isn't shown.

import { AGE_EVENT } from './ages';
import { visitorAge } from './store';
import { closingSoon, pickOfDay, timeLeft } from '../lib/today';

interface Pick {
  title: string;
  note?: string;
  org?: string;
  closes?: string;
  opens?: string;
  href: string;
  hue: string;
  icon: string;
  minAge: number;
}

const section = document.querySelector<HTMLElement>('[data-today-list]');
const picks = JSON.parse(document.querySelector('[data-today-picks]')?.textContent ?? '{}') as { articles?: Pick[]; opportunities?: (Pick & { closes: string })[] };

function row(pick: Pick, note: string, part: string): HTMLElement {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.className = `today-card hue-${pick.hue}`;
  link.href = pick.href;
  link.dataset.section = part;
  const picture = document.createElement('span');
  picture.className = 'pic';
  picture.setAttribute('aria-hidden', 'true');
  // The icons are our own, from src/lib/module-icons.ts.
  picture.innerHTML = `<svg viewBox="0 0 24 24">${pick.icon}</svg>`;
  const words = document.createElement('span');
  const title = document.createElement('b');
  title.textContent = pick.title;
  const small = document.createElement('small');
  small.textContent = note;
  words.append(title, small);
  link.append(picture, words);
  item.append(link);
  return item;
}

function draw() {
  if (!section) return;
  const age = visitorAge();
  const suits = (pick: Pick) => pick.minAge <= age;
  const article = pickOfDay((picks.articles ?? []).filter(suits));
  const opening = closingSoon((picks.opportunities ?? []).filter(suits));
  const rows = [article && row(article, article.note!, 'articles'), opening && row(opening, `${opening.org}. ${timeLeft(opening.closes)}`, 'opportunities')].filter((r) => r !== undefined);
  section.querySelector('ul')!.replaceChildren(...rows);
  section.hidden = rows.length === 0;
}

draw();
document.addEventListener(AGE_EVENT, draw);
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && draw());
