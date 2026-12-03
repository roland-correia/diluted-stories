/** A drawn arrow along a curve, with a head and a feathered tail, like the ones on the pavement sign. */
type Point = [number, number];

const unit = ([ax, ay]: Point, [bx, by]: Point): Point => {
  const length = Math.hypot(bx - ax, by - ay) || 1;
  return [(bx - ax) / length, (by - ay) / length];
};

const show = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** A "<" shape with its point at `tip`, opening backwards from the way `way` goes. */
const chevron = (tip: Point, way: Point, back: number, spread: number) => {
  const arm = (side: number): Point => [tip[0] - way[0] * back - way[1] * spread * side, tip[1] - way[1] * back + way[0] * spread * side];
  return `M${show(arm(1))}L${show(tip)}L${show(arm(-1))}`;
};

export function arrow(from: Point, bend: Point, bend2: Point, to: Point, size = 1): string {
  const start = unit(from, bend);
  const end = unit(bend2, to);
  const second: Point = [from[0] + start[0] * 7 * size, from[1] + start[1] * 7 * size];
  return `M${show(from)}C${show(bend)} ${show(bend2)} ${show(to)}${chevron(to, end, 10 * size, 7 * size)}${chevron(from, start, 7 * size, 6 * size)}${chevron(second, start, 7 * size, 6 * size)}`;
}
