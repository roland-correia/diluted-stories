// The ink drawings draw themselves the first time they come into view. Without
// scripts, or with reduced motion, they are simply there.
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!still && 'IntersectionObserver' in window) {
  const watch = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        watch.unobserve(target);
        target.classList.add('go');
        setTimeout(() => target.classList.remove('wait', 'go'), 2400);
      }
    },
    { threshold: 0.25 },
  );

  document.querySelectorAll<SVGSVGElement>('svg.sketch').forEach((svg) => {
    // dashed and solid-ink shapes are left alone
    svg.querySelectorAll('path, circle, ellipse, rect').forEach((shape) => {
      if (shape.matches('.k, .steam, .bubble, .hit, [stroke-dasharray]')) return;
      shape.setAttribute('pathLength', '1');
      shape.classList.add('line');
    });
    svg.classList.add('wait');
    watch.observe(svg);
  });
}
