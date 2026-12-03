// "Build your jacket potato": shows the price for the chosen fillings and toppings,
// and draws them on the potato. Nothing is sent anywhere.
import { potato } from '../data/menu';

const form = document.querySelector<HTMLFormElement>('#potato');

if (form) {
  const price = form.querySelector<HTMLElement>('[data-price]')!;
  const summary = form.querySelector<HTMLElement>('[data-summary]')!;
  const toppingBoxes = [...form.querySelectorAll<HTMLInputElement>('input[name="topping"]')];
  const max = potato.prices[0].length;

  const checked = (name: string) =>
    [...form.querySelectorAll<HTMLInputElement>(`input[name="${name}"]:checked`)].map((i) => i.value);

  const list = (items: string[]) =>
    items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;

  function update() {
    const base = checked('base')[0];
    const fillings = checked('filling');
    const toppings = checked('topping');

    // Four toppings is the most on the price list.
    toppingBoxes.forEach((box) => (box.disabled = !box.checked && toppings.length >= max));

    form!.querySelectorAll<SVGElement>('[data-show]').forEach((layer) => {
      const wanted = layer.dataset.show!;
      layer.classList.toggle('on', base === wanted || fillings.includes(wanted) || toppings.includes(wanted));
    });

    if (!fillings.length || !toppings.length) {
      price.textContent = '£–';
      summary.textContent = !fillings.length ? 'Choose one or two fillings.' : 'Add at least one topping.';
      return;
    }
    price.textContent = `£${potato.prices[fillings.length - 1][toppings.length - 1].toFixed(2)}`;
    const words = (items: string[]) => list(items.map((i) => i.toLowerCase()));
    summary.textContent = `With ${base.toLowerCase()}, filled with ${words(fillings)}, topped with ${words(toppings)}.`;
  }

  form.addEventListener('change', update);
  form.hidden = false;
  update();
}

// Keeps this file’s names to itself.
export {};
