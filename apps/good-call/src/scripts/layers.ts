// Moves the layers of a picture (src/lib/driving/layers.ts) with the browser's own
// animations, for a few seconds.

import { HOLD, lookAt, playsFor, type Layer } from '../lib/driving/layers';

/** Plays every moving layer inside `root`, then says so. Call what it gives back to stop sooner. */
export function play(root: ParentNode, done: () => void): () => void {
  const { elements, layers } = moving(root);
  const total = playsFor(layers);
  const running = elements.map((element, i) => {
    const { seconds, moments } = layers[i].move!;
    const times = [...new Set([0, ...moments.map((moment) => moment.at), 1])].sort((a, b) => a - b);
    return element.animate(times.map((at) => ({ offset: at, ...lookAt(layers[i], at) })), { duration: seconds * 1000, iterations: Math.round(total / seconds) });
  });
  let over = false;
  Promise.all(running.map((animation) => animation.finished)).then(
    () => over || done(),
    () => {},
  );
  return () => {
    over = true;
    running.forEach((animation) => animation.cancel());
  };
}

/** The same as still pictures, one after the other, for anyone who would rather nothing moved. */
export function step(root: ParentNode, seconds: number, done: () => void): () => void {
  const { elements, layers } = moving(root);
  const put = (time: number) => elements.forEach((element, i) => Object.assign(element.style, lookAt(layers[i], time / seconds)));
  let time = 0;
  const stop = () => {
    clearInterval(timer);
    put(0);
  };
  const timer = setInterval(() => {
    time += HOLD;
    if (time < seconds) return put(time);
    stop();
    done();
  }, HOLD * 1000);
  return stop;
}

function moving(root: ParentNode) {
  const elements = Array.from(root.querySelectorAll<SVGElement>('[data-move]'));
  return { elements, layers: elements.map((element): Layer => ({ art: '', ...JSON.parse(element.dataset.move!) })) };
}
