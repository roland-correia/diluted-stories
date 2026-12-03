// Small touches that depend on the time in London: the "open now" line, today's
// row in the hours table and which deal is being served. Without scripts the page
// still shows the full hours and every deal.
import { londonNow, status } from '../lib/hours';

function update() {
  const now = londonNow();
  const state = status(now);

  document.querySelectorAll<HTMLElement>('[data-status]').forEach((el) => {
    el.textContent = state.text;
    el.dataset.open = String(state.open);
    el.hidden = false;
  });

  document.querySelectorAll<HTMLElement>('[data-days]').forEach((row) => {
    row.classList.toggle('today', row.dataset.days!.split(' ').includes(String(now.day)));
  });

  document.querySelectorAll<HTMLElement>('[data-from]').forEach((deal) => {
    const serving = state.open && now.minutes >= Number(deal.dataset.from) && now.minutes < Number(deal.dataset.to);
    deal.classList.toggle('serving', serving);
  });
}

update();
setInterval(update, 60_000);
