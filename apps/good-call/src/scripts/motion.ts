// Whether to keep things still: the device asks for reduced motion, or the visitor
// chose Still under Aa. Asked each time, as either can change while the page is open.

const device = window.matchMedia('(prefers-reduced-motion: reduce)');

export function still(): boolean {
  return device.matches || document.documentElement.dataset.motion === 'still';
}

/** Back to the top at once, like turning a page. */
export function toTop() {
  const jump = () => window.scrollY > 0 && window.scrollTo({ top: 0, behavior: 'instant' });
  jump();
  // If the page was still gliding to an answer, the glide can move it once more.
  requestAnimationFrame(() => requestAnimationFrame(jump));
}
