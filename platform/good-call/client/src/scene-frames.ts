// What each moving part of a scene looks like at a moment: the website's CSS
// animations (apps/good-call/src/styles/global.css, ".scene .twinkle" and the rest)
// worked out by hand, so the app's scenes move as the website's do. Pure maths with
// no imports, so test/scene-frames.test.ts can check it against a browser's own
// numbers for the same CSS.

export type Motion = 'twinkle' | 'glow' | 'sweep' | 'sweep-2' | 'tile' | 'drift' | 'drift-slow' | 'steam' | 'sway' | 'screen' | 'tick';

export const MOTIONS: readonly Motion[] = ['twinkle', 'glow', 'sweep', 'sweep-2', 'tile', 'drift', 'drift-slow', 'steam', 'sway', 'screen', 'tick'];

export const isMotion = (value: unknown): value is Motion => (MOTIONS as readonly unknown[]).includes(value);

/** A CSS cubic-bezier timing function: for a time x in 0..1, the progress y. */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  const slope = (a: number, b: number, t: number) => 3 * a * (1 - t) ** 2 + 6 * (b - a) * t * (1 - t) + 3 * (1 - b) * t * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    // Newton's method finds the curve's t for this x; bisection if it stalls.
    let t = x;
    for (let i = 0; i < 8; i++) {
      const error = at(x1, x2, t) - x;
      if (Math.abs(error) < 1e-7) return at(y1, y2, t);
      const d = slope(x1, x2, t);
      if (Math.abs(d) < 1e-6) break;
      t -= error / d;
    }
    let lo = 0;
    let hi = 1;
    t = x;
    for (let i = 0; i < 40; i++) {
      const value = at(x1, x2, t);
      if (Math.abs(value - x) < 1e-7) break;
      if (value < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return at(y1, y2, t);
  };
}

/** CSS's ease-in-out. */
const ease = cubicBezier(0.42, 0, 0.58, 1);

type Direction = 'normal' | 'alternate' | 'alternate-reverse';

/** How far through its keyframes an animation is, 0 to 1, as CSS runs it: with `alternate`, every second iteration backwards. */
function progress(seconds: number, period: number, direction: Direction = 'normal') {
  const turns = seconds / period;
  const within = turns - Math.floor(turns);
  if (direction === 'normal') return within;
  const backwards = Math.floor(turns) % 2 === (direction === 'alternate' ? 1 : 0);
  return backwards ? 1 - within : within;
}

/** A keyframe at 50% only: from the part's own value to `to` and back, eased each way, as CSS eases each keyframe. */
function there(p: number, from: number, to: number) {
  return p < 0.5 ? from + (to - from) * ease(p * 2) : to + (from - to) * ease((p - 0.5) * 2);
}

export type Props = Record<string, unknown>;
const num = (value: unknown, fallback: number) => (typeof value === 'number' ? value : fallback);

/** A part's opacity and transform at a moment, given its own SVG props. */
function at(motion: Motion, seconds: number, props: Props): { opacity?: number; transform?: string } {
  const opacity = num(props.opacity, 1);
  switch (motion) {
    case 'twinkle': {
      // 3.2s: at 50%, opacity 0.3 and scale 0.7 about its own centre.
      const p = progress(seconds, 3.2);
      const cx = num(props.cx, 0);
      const cy = num(props.cy, 0);
      const s = there(p, 1, 0.7);
      return { opacity: there(p, opacity, 0.3), transform: `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})` };
    }
    case 'glow':
      return { opacity: there(progress(seconds, 4), opacity, 0.55) };
    case 'tile':
      return { opacity: there(progress(seconds, 2.4), opacity, 0.55) };
    case 'screen':
      return { opacity: there(progress(seconds, 5), opacity, 0.55) };
    case 'sweep':
      // 7s, alternate: -12deg to 14deg about (60, 0).
      return { transform: `rotate(${-12 + 26 * ease(progress(seconds, 7, 'alternate'))} 60 0)` };
    case 'sweep-2':
      // The second beam: 9s, alternate-reverse, about (300, 0).
      return { transform: `rotate(${-12 + 26 * ease(progress(seconds, 9, 'alternate-reverse'))} 300 0)` };
    case 'drift':
      // 14s, linear: 96 to the left, then round again.
      return { transform: `translate(${-96 * progress(seconds, 14)} 0)` };
    case 'drift-slow':
      // 18s, alternate: 24 to the right and back.
      return { transform: `translate(${24 * ease(progress(seconds, 18, 'alternate'))} 0)` };
    case 'steam': {
      // 3s: fades in by 40% and out by 100%, rising from 4 below to 8 above.
      const p = progress(seconds, 3);
      const fade = p < 0.4 ? ease(p / 0.4) : 1 - ease((p - 0.4) / 0.6);
      return { opacity: fade, transform: `translate(0 ${4 - 12 * ease(p)})` };
    }
    case 'sway':
      // 5s, alternate: -4deg to 4deg about (80, 0).
      return { transform: `rotate(${-4 + 8 * ease(progress(seconds, 5, 'alternate'))} 80 0)` };
    case 'tick':
      // Once round a minute, about the clock's centre.
      return { transform: `rotate(${360 * progress(seconds, 60)} 300 44)` };
  }
}

/** Before its delay a part is as drawn, as on the website (no fill-mode). */
export function frameAt(motion: Motion, seconds: number, delay: number, props: Props): { opacity?: number; transform?: string } {
  return seconds < delay ? {} : at(motion, seconds - delay, props);
}
