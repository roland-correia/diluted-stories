// "This week" on Home. The page is built with what an adult would see that day; this puts it
// right for the visitor's age and for the week it is now (src/lib/spotlight.ts), in the same
// places, so nothing below it moves.

import { AGE_EVENT } from './ages';
import { PROFILE_EVENT, readGames, visitorAge } from './store';
import { href } from '../lib/paths';
import { challengeText, chosen, type Card, type Picks } from '../lib/spotlight';
import { weekKey } from '../lib/week';

const section = document.querySelector<HTMLElement>('[data-week]');
const picks = JSON.parse(document.querySelector('[data-week-picks]')?.textContent ?? 'null') as Picks | null;

function fill(item: HTMLLIElement, card: Card) {
  const link = item.querySelector('a')!;
  link.className = `week-card hue-${card.hue}`;
  link.href = href(card.path);
  link.dataset.section = card.section;
  // The icons are our own, from src/lib.
  link.querySelector('svg')!.innerHTML = card.icon;
  const [kind, note] = link.querySelectorAll('small');
  kind.textContent = card.kind;
  link.querySelector('b')!.textContent = card.title;
  note.textContent = card.note;
}

function draw() {
  if (!section || !picks) return;
  const { challenge, cards } = chosen(picks, visitorAge());
  const banner = section.querySelector<HTMLAnchorElement>('[data-week-challenge]')!;
  banner.className = `stage hue-${challenge!.hue}`;
  banner.querySelector('[data-week-name]')!.textContent = challenge!.name;
  banner.querySelector('[data-week-text]')!.textContent = challengeText(readGames().challenges[weekKey()]);
  const list = section.querySelector('ul')!;
  const first = list.querySelector('li')!;
  while (list.children.length < cards.length) list.append(first.cloneNode(true));
  while (list.children.length > cards.length) list.lastElementChild!.remove();
  cards.forEach((card, i) => fill(list.children[i] as HTMLLIElement, card));
}

draw();
document.addEventListener(AGE_EVENT, draw);
document.addEventListener(PROFILE_EVENT, draw);
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && draw());
