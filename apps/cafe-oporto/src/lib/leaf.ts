type Point = [number, number];

const round = (n: number) => Math.round(n * 10) / 10;

/** The outline of one teardrop leaf, as an SVG path from its stalk to its tip. */
export function leaf([ax, ay]: Point, [bx, by]: Point, width: number): string {
  const dx = bx - ax;
  const dy = by - ay;
  const length = Math.hypot(dx, dy);
  const nx = (-dy / length) * width;
  const ny = (dx / length) * width;
  const at = (t: number, side: number) => `${round(ax + dx * t + nx * side)} ${round(ay + dy * t + ny * side)}`;
  return `M${ax} ${ay}C${at(0.25, 0.9)} ${at(0.85, 1.25)} ${bx} ${by}C${at(0.85, -1.25)} ${at(0.25, -0.9)} ${ax} ${ay}Z`;
}
