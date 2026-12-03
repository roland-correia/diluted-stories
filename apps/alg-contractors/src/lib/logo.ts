import fs from 'node:fs';
import path from 'node:path';
import { href } from './paths';
import type { LogoName } from '../data/logos';

export type Variant =
  | 'logo-stacked-colour' | 'logo-stacked-reversed' | 'logo-stacked-black' | 'logo-stacked-white'
  | 'logo-horizontal-colour' | 'logo-horizontal-reversed' | 'logo-horizontal-black' | 'logo-horizontal-white'
  | 'icon' | 'icon-alt';

// Reads the SVG's own width and height at build time, so images never shift the page.
export function logoFile(name: LogoName, variant: Variant) {
  const svg = fs.readFileSync(path.join(process.cwd(), 'public', 'brand', name, `${variant}.svg`), 'utf8');
  const [, width, height] = svg.match(/width="([\d.]+)" height="([\d.]+)"/) ?? [];
  return { src: href(`/brand/${name}/${variant}.svg`), width: Number(width), height: Number(height) };
}
