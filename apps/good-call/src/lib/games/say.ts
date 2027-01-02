// Questions in words: what a drawing or a chart shows, for the listen button and for anyone
// who can't see it. The website and the app both use these.

import type { Chart, Figure, Fill, Question } from './types';

export const fillName: Record<Fill, string> = { empty: 'empty', half: 'half shaded', full: 'solid' };
export const corners = ['top left', 'top right', 'bottom right', 'bottom left'];
export const directions: Record<number, string> = { 0: 'up', 45: 'up and right', 90: 'right', 135: 'down and right', 180: 'down', 225: 'down and left', 270: 'left', 315: 'up and left' };
const plural = (n: number, word: string) => (n === 1 ? word : `${word}s`);

/** A figure in words, for screen readers and for reading aloud. */
export function describe(f: Figure): string {
  const words = [f.count > 1 ? String(f.count) : f.fill === 'empty' ? 'an' : 'a', fillName[f.fill], plural(f.count, f.shape)];
  const where = f.shape === 'arrow' ? ` pointing ${directions[f.turn]}` : '';
  return `${words.join(' ')}${where}${f.dot === undefined ? '' : `, with a dot at the ${corners[f.dot]}`}`;
}

/** 12500 as "12,500". */
export const comma = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/** A number from a chart, with what it counts: "24 hours", "60%", "£24,000". */
export function chartValue(chart: Chart, n: number): string {
  if (chart.unit === '%') return `${n}%`;
  if (chart.unit === '£000') return n ? `£${n},000` : '£0';
  return `${comma(n)} ${n === 1 ? chart.unit.replace(/s$/, '') : chart.unit}`;
}
/** A chart in words, a sentence each, for the listen button and for anyone who can't see it. */
export const chartInWords = (chart: Chart): string[] => [
  `Chart: ${chart.caption}.`,
  ...chart.bars.map((bar) => `${bar.label}: ${chartValue(chart, bar.value)}.`),
  `The scale goes from ${chart.from} to ${chartValue(chart, chart.to)}.`,
];

/** A question in words, to be read aloud: before the answer, then what comes after it. */
export function spoken(q: Question): string[] {
  const out = [...(q.scene ?? [])];
  if (q.table) out.push(q.table.caption + '.', ...q.table.rows.map((row) => `${row.map((cell, i) => (i ? `${q.table!.head[i]}: ${cell}` : cell)).join(', ')}.`));
  if (q.program) out.push(`${q.program.caption}.`, ...q.program.lines.map((line, i) => `Line ${i + 1}: ${line}.`));
  if (q.chart) out.push(...chartInWords(q.chart));
  if (q.chat) out.push(...q.chat.lines.map((line) => `${line.from === 'me' ? 'You' : q.chat!.with.split(',')[0]}: ${line.text}`));
  // A wide picture shows what the scene has already said.
  if (q.picture && !q.picture.wide) out.push(q.picture.says);
  if (q.figures) out.push(...q.figures.items.map((f) => `${describe(f)}.`));
  if (q.kind === 'rota') out.push(...q.clues.map((c) => c.text));
  out.push(q.ask);
  if (q.kind === 'choice') out.push(...q.options.map((o) => `${o.text ?? describe(o.figure!)}.`.replace(/([.!?])\.$/, '$1')));
  if (q.kind === 'check') out.push(...q.rows.map((row) => `${row.label}. Original: ${row.original}. Copy: ${row.copy}.`));
  if (q.kind === 'order') out.push(...q.shown.map((i) => q.items[i].text));
  return out;
}
