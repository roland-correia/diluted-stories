// Draws a pattern's figure as SVG, on a 100 x 100 square. The website puts it in the page
// and the app draws the same thing. `ink` is a colour, or currentColor.

import type { Figure } from './types';

/** Where each shape sits, and how big it is, by how many there are. */
const places: Record<number, { r: number; at: [number, number][] }> = {
  1: { r: 27, at: [[50, 50]] },
  2: { r: 17, at: [[28, 50], [72, 50]] },
  3: { r: 12.5, at: [[17, 50], [50, 50], [83, 50]] },
  4: { r: 15, at: [[30, 30], [70, 30], [30, 70], [70, 70]] },
  5: { r: 12.5, at: [[17, 32], [50, 32], [83, 32], [33, 70], [67, 70]] },
  6: { r: 12.5, at: [[17, 32], [50, 32], [83, 32], [17, 68], [50, 68], [83, 68]] },
};
const dots: [number, number][] = [[12, 12], [88, 12], [88, 88], [12, 88]];

const n = (x: number) => Math.round(x * 100) / 100;

export function figureSvg(f: Figure, ink = 'currentColor'): string {
  const { r: size, at } = places[f.count];
  const r = f.dot === undefined ? size : 22;
  const line = f.count > 1 ? 3.5 : 4.5;
  const draw = ([x, y]: [number, number]) => {
    const pts = (list: [number, number][]) => list.map(([a, b]) => `${n(x + a * r)},${n(y + b * r)}`).join(' ');
    const full = f.fill === 'full' ? ink : 'none';
    const edge = `stroke="${ink}" stroke-width="${line}" stroke-linejoin="round"`;
    if (f.shape === 'circle') {
      const half = f.fill === 'half' ? `<path d="M${n(x)} ${n(y - r)}A${r} ${r} 0 0 0 ${n(x)} ${n(y + r)}Z" fill="${ink}"/>` : '';
      return `${half}<circle cx="${x}" cy="${y}" r="${r}" fill="${full}" ${edge}/>`;
    }
    const shapes: Record<string, { all: [number, number][]; left: [number, number][] }> = {
      square: { all: [[-0.88, -0.88], [0.88, -0.88], [0.88, 0.88], [-0.88, 0.88]], left: [[-0.88, -0.88], [0, -0.88], [0, 0.88], [-0.88, 0.88]] },
      triangle: { all: [[0, -1], [1, 0.8], [-1, 0.8]], left: [[0, -1], [0, 0.8], [-1, 0.8]] },
      arrow: {
        all: [[0, -1.1], [0.85, -0.1], [0.34, -0.1], [0.34, 1.05], [-0.34, 1.05], [-0.34, -0.1], [-0.85, -0.1]],
        left: [[0, -1.1], [0, 1.05], [-0.34, 1.05], [-0.34, -0.1], [-0.85, -0.1]],
      },
    };
    const s = shapes[f.shape];
    const half = f.fill === 'half' ? `<polygon points="${pts(s.left)}" fill="${ink}"/>` : '';
    const body = `${half}<polygon points="${pts(s.all)}" fill="${full}" ${edge}/>`;
    return f.shape === 'arrow' && f.turn ? `<g transform="rotate(${f.turn} ${x} ${y})">${body}</g>` : body;
  };
  const dot = f.dot === undefined ? '' : `<circle cx="${dots[f.dot][0]}" cy="${dots[f.dot][1]}" r="8" fill="${ink}"/>`;
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${at.map(draw).join('')}${dot}</svg>`;
}
