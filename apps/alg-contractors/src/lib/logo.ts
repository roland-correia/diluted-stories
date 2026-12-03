import fs from 'node:fs';
import path from 'node:path';
import { href } from './paths';

export type Variant =
  | 'logo-stacked-colour' | 'logo-stacked-reversed' | 'logo-stacked-black' | 'logo-stacked-white'
  | 'logo-horizontal-colour' | 'logo-horizontal-reversed' | 'logo-horizontal-black' | 'logo-horizontal-white'
  | 'icon' | 'icon-alt';

// Reads the SVG's own width and height at build time, so images never shift the page.
export function logoFile(variant: Variant) {
  const svg = fs.readFileSync(path.join(process.cwd(), 'public', 'brand', `${variant}.svg`), 'utf8');
  const [, width, height] = svg.match(/width="([\d.]+)" height="([\d.]+)"/) ?? [];
  return { src: href(`/brand/${variant}.svg`), width: Number(width), height: Number(height) };
}
