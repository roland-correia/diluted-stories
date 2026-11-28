// Views: places for the character to stand on the Profile tab and in the builder,
// changed with the "Change view" button (src/scripts/profile.ts).
//
// A view can be painted in the same 3D style as the cast (docs/view-art.md, processed by
// tools/views/process.mjs and listed in src/data/view-art.json). A painted view has
// ground in front, and the character stands on it: feet at `ground` (a share of the
// picture's height from the top), `figure` of the picture's height tall, lit to match by
// `light` (a CSS filter). Until a view is painted, its photograph is used.
//
// - The studio is drawn: a soft glow in the visitor's background colour.
// - The others are photographs from Unsplash, free to use under the Unsplash License
//   (credited in public/views/CREDITS.txt and on the About page), resized to 1600 px.
//   Each is framed so its landmark sits beside the character rather than behind it,
//   with a soft grade and a darker strip at the bottom so the character stands on the
//   scene. It drifts slowly like a camera move, in CSS, so the drift stops for anyone
//   who asks their device for less motion.
//
// Decoration only: the view's name is written as text on the button.

import { href } from './paths';
import paintedViews from '../data/view-art.json';

export const views = ['studio', 'london', 'new-york', 'shanghai', 'mumbai', 'cotswolds', 'seaside', 'lakes'] as const;
export type ViewId = (typeof views)[number];

export const viewNames: Record<ViewId, string> = {
  studio: 'Studio',
  london: 'London',
  'new-york': 'New York',
  shanghai: 'Shanghai',
  mumbai: 'Mumbai',
  cotswolds: 'The Cotswolds',
  seaside: 'The seaside',
  lakes: 'The lakes',
};

export const isView = (value: unknown): value is ViewId => (views as readonly string[]).includes(value as string);

interface Photo {
  /** How the photo is framed: CSS object-position, so the landmark sits off centre. */
  focus: string;
  /** A night photo: lit a little from below, so the character still reads. */
  night?: boolean;
  /** Who took it, and where it is on Unsplash, for the credits. */
  by: string;
  source: string;
}

export const photos: Record<Exclude<ViewId, 'studio'>, Photo> = {
  london: { focus: '62% 60%', by: 'Cassie', source: 'https://unsplash.com/photos/0OuUEWlo8RU' },
  'new-york': { focus: '50% 40%', by: 'Yilei (Jerry) Bao', source: 'https://unsplash.com/photos/svj34ZpzVvs' },
  shanghai: { focus: '30% 50%', night: true, by: 'Himmel S', source: 'https://unsplash.com/photos/QfMMmk7arb4' },
  mumbai: { focus: '50% 30%', by: 'Siddharth K Rao', source: 'https://unsplash.com/photos/F8hOsdh93Rc' },
  cotswolds: { focus: '50% 55%', by: 'George Ciobra', source: 'https://unsplash.com/photos/g1CMQjfNGJA' },
  seaside: { focus: '62% 55%', by: 'Andy Carne', source: 'https://unsplash.com/photos/2WWTL_y6fgU' },
  lakes: { focus: '50% 60%', by: 'Henry Ren', source: 'https://unsplash.com/photos/Z0M1oeH5LFI' },
};

export interface Painted {
  /** The picture's width divided by its height. */
  aspect: number;
  /** Where the feet go: a share of the picture's height, from the top. */
  ground: number;
  /** How tall the character stands, head to toe: a share of the picture's height. */
  figure: number;
  /** A CSS filter that lights the character like the scene. */
  light?: string;
}

const painted = paintedViews as Partial<Record<ViewId, Painted>>;

/** The painted version of a view, if it has one. */
export const paintedView = (view: ViewId): Painted | undefined => painted[view];

/** The photographs still in use (a painted view replaces its photograph), for the credits. */
export const photoCredits = () => (Object.keys(photos) as (keyof typeof photos)[]).filter((view) => !painted[view]).map((view) => photos[view]);

const studio = `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" class="view-art view-studio" aria-hidden="true" focusable="false">
  <defs><radialGradient id="studio-glow" cx="0.5" cy="0.62" r="0.6"><stop offset="0" style="stop-color: var(--char-bg, #cfe8df)" stop-opacity="0.55"/><stop offset="1" style="stop-color: var(--char-bg, #cfe8df)" stop-opacity="0"/></radialGradient></defs>
  <rect width="400" height="240" fill="url(#studio-glow)"/>
  <rect y="198" width="400" height="1.5" fill="currentColor" opacity="0.12"/>
</svg>`;

/** A view, as HTML to sit behind the character on its stage. */
export function viewHtml(view: ViewId): string {
  if (view === 'studio') return studio;
  if (painted[view]) {
    return `<div class="view-photo painted">
    <img src="${href(`/views/painted/${view}.jpg`)}" alt="" decoding="async" draggable="false">
  </div>`;
  }
  const photo = photos[view];
  return `<div class="view-photo${photo.night ? ' night' : ''}">
    <img src="${href(`/views/${view}.jpg`)}" alt="" decoding="async" draggable="false" style="object-position: ${photo.focus}">
  </div>`;
}
