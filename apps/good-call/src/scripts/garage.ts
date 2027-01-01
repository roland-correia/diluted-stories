// The garage (src/components/Garage.astro). Picking a part zooms the car in to it, and its
// own picture grows out of that spot, moves for a few seconds, and rests. The address remembers the part
// (#brakes), so a link, a search result or the Back button opens it again.

import { play } from './layers';
import { still } from './motion';

const garage = document.querySelector<HTMLElement>('[data-garage]');

if (garage) {
  const bays = Array.from(garage.querySelectorAll<HTMLElement>('[data-bay]'));
  const bayOf = (part: string) => garage.querySelector(`[data-panel="${CSS.escape(part)}"]`)?.closest<HTMLElement>('[data-bay]') ?? undefined;
  let open: string | undefined;
  let stop = () => {};

  /** The picture moves for a few seconds, and its button stops it or plays it again. */
  function run(part: string, on: boolean) {
    stop();
    stop = () => {};
    const button = garage!.querySelector<HTMLElement>(`[data-panel="${CSS.escape(part)}"] [data-play]`);
    if (!button) return;
    button.dataset.play = on ? 'on' : '';
    button.setAttribute('aria-label', on ? 'Stop' : 'Play');
    if (on) stop = play(garage!.querySelector<HTMLElement>(`[data-closer="${CSS.escape(part)}"]`)!, () => run(part, false));
  }

  /** The car moves so that the part is in the middle, and grows. */
  const near = (bay: HTMLElement, part: string) => {
    const { left, top } = bay.querySelector<HTMLElement>(`.spot[data-part="${CSS.escape(part)}"]`)!.style;
    return { origin: `${left} ${top}`, x: 50 - parseFloat(left), y: 50 - parseFloat(top) };
  };
  const ZOOM = { duration: 620, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' };

  function show(bay: HTMLElement) {
    bays.forEach((one) => (one.hidden = one !== bay));
    garage!.querySelectorAll<HTMLElement>('[data-bay-chip]').forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.bayChip === bay.dataset.bay)));
  }

  /** Back to the whole car. */
  function shut(move = true) {
    if (!open) return;
    const part = open;
    const bay = bayOf(part)!;
    open = undefined;
    run(part, false);
    const closer = bay.querySelector<HTMLElement>(`[data-closer="${CSS.escape(part)}"]`)!;
    const car = bay.querySelector<HTMLElement>('[data-car]')!;
    bay.querySelector<HTMLElement>(`[data-panel="${CSS.escape(part)}"]`)!.hidden = true;
    bay.querySelector<HTMLElement>('[data-names]')!.hidden = false;
    car.inert = false;
    car.style.visibility = '';
    if (!move || still()) {
      closer.hidden = true;
      return;
    }
    const { origin, x, y } = near(bay, part);
    car.style.transformOrigin = closer.style.transformOrigin = origin;
    car.animate([{ transform: `translate(${x}%, ${y}%) scale(5)` }, { transform: 'none' }], ZOOM);
    closer.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, offset: 0.55 }, { opacity: 0, transform: 'scale(0.2)' }], ZOOM).finished.then(
      () => (closer.hidden = open !== part),
      () => {},
    );
  }

  function pick(part: string, how: 'spot' | 'link' = 'spot') {
    const bay = bayOf(part);
    if (!bay || open === part) return;
    // From one part to another, the picture only changes. From the whole car, it zooms.
    const zooms = !open && how === 'spot' && !still();
    shut(false);
    show(bay);
    open = part;
    const car = bay.querySelector<HTMLElement>('[data-car]')!;
    const closer = bay.querySelector<HTMLElement>(`[data-closer="${CSS.escape(part)}"]`)!;
    const panel = bay.querySelector<HTMLElement>(`[data-panel="${CSS.escape(part)}"]`)!;
    closer.getAnimations().forEach((animation) => animation.cancel());
    closer.hidden = false;
    panel.hidden = false;
    bay.querySelector<HTMLElement>('[data-names]')!.hidden = true;
    car.inert = true;
    run(part, !still());
    if (zooms) {
      const { origin, x, y } = near(bay, part);
      car.style.transformOrigin = closer.style.transformOrigin = origin;
      car.animate([{ transform: 'none' }, { transform: `translate(${x}%, ${y}%) scale(5)` }], ZOOM).finished.then(
        () => (car.style.visibility = open === part ? 'hidden' : ''),
        () => {},
      );
      closer.animate([{ opacity: 0, transform: 'scale(0.2)' }, { opacity: 0, offset: 0.35 }, { opacity: 1, transform: 'none' }], ZOOM);
    } else car.style.visibility = 'hidden';
    history.replaceState(null, '', `#${part}`);
  }

  garage.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLElement>('button');
    if (!button) return;
    const { bayChip, part } = button.dataset;
    if (bayChip) {
      shut(false);
      show(bays.find((bay) => bay.dataset.bay === bayChip)!);
      history.replaceState(null, '', location.pathname);
    } else if (button.hasAttribute('data-play')) run(open!, button.dataset.play !== 'on');
    else if (button.hasAttribute('data-out')) {
      const last = open;
      const bay = button.closest<HTMLElement>('[data-bay]')!;
      shut();
      history.replaceState(null, '', location.pathname);
      bay.querySelector<HTMLElement>(`.spot[data-part="${CSS.escape(last ?? '')}"]`)?.focus({ preventScroll: true });
    } else if (part) {
      pick(part);
      const bay = bayOf(part)!;
      // What was pressed has gone, so a keyboard or a screen reader carries on from the part's name.
      bay.querySelector<HTMLElement>(`[data-panel="${CSS.escape(part)}"] h2`)!.focus({ preventScroll: true });
      // "Next" is at the bottom too, so go back up to the picture.
      if (button.hasAttribute('data-next') && bay.getBoundingClientRect().top < 0) bay.scrollIntoView({ block: 'start', behavior: still() ? 'auto' : 'smooth' });
    }
  });
  garage.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) garage.querySelector<HTMLElement>(`[data-panel="${CSS.escape(open)}"] [data-out]`)!.click();
  });

  const linked = () => {
    const part = decodeURIComponent(location.hash.slice(1));
    if (part) pick(part, 'link');
  };
  window.addEventListener('hashchange', linked);
  linked();
}
