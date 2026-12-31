// The cards that lead to a game: the visitor's level, what is due back, and whether
// today's mix is done. Only the record is read here, so the questions are not loaded.

import { PROFILE_EVENT, readGames } from './store';
import { dayKey } from '../lib/game';
import { isGame } from '../lib/games/record';

const LEVEL = ['', 'Easy', 'Medium', 'Hard'];

function draw() {
  const record = readGames();
  const today = dayKey();
  document.querySelectorAll<HTMLElement>('[data-game-card]').forEach((card) => {
    const id = card.dataset.gameCard;
    const level = isGame(id) ? record.levels[id]?.level : undefined;
    const due = Object.entries(record.skills).some(([key, s]) => key.startsWith(`${id}/`) && s.due <= today);
    card.querySelector('[data-game-state]')!.textContent = level ? [`Level: ${LEVEL[level]}`, due ? 'something to go over' : ''].filter(Boolean).join(', ') : '';
  });
  const done = record.mixes.includes(today);
  document.querySelectorAll('[data-mix-short]').forEach((el) => (el.textContent = done ? 'Done for today' : 'Five on work, money and business'));
  document.querySelectorAll('[data-mix-state]').forEach((el) => (el.textContent = done ? 'Done for today' : 'Five questions on work, money and business'));
}
draw();
document.addEventListener(PROFILE_EVENT, draw);
// Coming back with the browser's Back button can show the page as it was.
addEventListener('pageshow', (event) => event.persisted && draw());
