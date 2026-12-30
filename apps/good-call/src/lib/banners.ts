// The colours of a banner: one flat colour, what reads on it, and two shades of it for the
// circle and the ring behind. A space has its own (src/lib/spaces.ts); these are the others.
// The website and the app both use them.

import { spaceOf, type SpaceId } from './spaces';

export interface BannerColours {
  back: string;
  ink: string;
  light: string;
  deep: string;
}

export const bannerOf = (space: SpaceId): BannerColours => spaceOf(space).banner;

/** Good Call's own green, for a banner that belongs to no space. */
export const GREEN: BannerColours = { back: '#0a7a57', ink: '#ffffff', light: '#2c9270', deep: '#086347' };

/** How light a colour is, from 0 to 1, as WCAG measures it. */
export function luminance(colour: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(colour.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** A banner in any colour, such as the one a visitor chose for their character. */
export function ownBanner(back: string): BannerColours {
  return luminance(back) > 0.2
    ? { back, ink: '#14201b', light: 'rgba(255, 255, 255, 0.5)', deep: 'rgba(20, 32, 27, 0.08)' }
    : { back, ink: '#ffffff', light: 'rgba(255, 255, 255, 0.14)', deep: 'rgba(0, 0, 0, 0.22)' };
}

/** The same, as the custom properties styles/banners.css reads. */
export const bannerStyle = ({ back, ink, light, deep }: BannerColours): string => `--b:${back};--b-ink:${ink};--b-light:${light};--b-deep:${deep}`;
