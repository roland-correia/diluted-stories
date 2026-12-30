// Whether to keep things still: the device asks for reduced motion, or the visitor
// chose Still under Aa. Asked each time, as either can change while the page is open.

const device = window.matchMedia('(prefers-reduced-motion: reduce)');

export function still(): boolean {
  return device.matches || document.documentElement.dataset.motion === 'still';
}
