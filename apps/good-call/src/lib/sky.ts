// The view at the top of Home: the sky at the visitor's time of day, with hills. Their own
// character stands in it, so the first thing on the page is them, and it looks like nothing
// else there. The website and the app both draw it from this.

export type Sky = 'morning' | 'afternoon' | 'evening';

/** Morning from 5am, afternoon from noon and evening from 5pm, by the device's own clock. */
export const skyAt = (now = new Date()): Sky => {
  const hour = now.getHours();
  return hour >= 5 && hour < 12 ? 'morning' : hour >= 12 && hour < 17 ? 'afternoon' : 'evening';
};

export const greeting = (now = new Date()): string => `Good ${skyAt(now)}`;

interface View {
  /** The sky, and what reads on it (AA). */
  back: string;
  ink: string;
  sun: string;
  glow: string;
  cloud: string;
  /** The hills, from the far one to the near one. */
  hills: [string, string, string];
  /** Today's bar, and what it runs along. */
  bar: string;
  track: string;
}

export const skies: Record<Sky, View> = {
  morning: { back: '#ffd9ad', ink: '#14201b', sun: '#ffb347', glow: '#ffe7c7', cloud: '#fff3e2', hills: ['#9ed3b1', '#5fbb8e', '#2f9c74'], bar: '#0a7a57', track: 'rgba(255, 255, 255, 0.75)' },
  afternoon: { back: '#a9ddf7', ink: '#14201b', sun: '#ffd25e', glow: '#cdecfb', cloud: '#ffffff', hills: ['#a5dcb4', '#62c294', '#2f9c74'], bar: '#0a7a57', track: 'rgba(255, 255, 255, 0.75)' },
  evening: { back: '#2c2a63', ink: '#ffffff', sun: '#fff0c9', glow: '#403d80', cloud: '#403d80', hills: ['#2b5a68', '#20505a', '#173f46'], bar: '#ffd25e', track: 'rgba(255, 255, 255, 0.28)' },
};

/** Wide enough for a tablet: a phone shows the right-hand end. */
export const VIEW_BOX = '0 0 800 300';

/** The hills, with stars in the evening. The sun is drawn apart, below. */
export function skyArt(sky: Sky): string {
  const { hills } = skies[sky];
  const stars = [[60, 60], [150, 40], [236, 88], [330, 52], [452, 44], [530, 30], [590, 60], [770, 70]];
  const lights = sky === 'evening' ? stars.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.8 : 2.8}" fill="#fff0c9"/>`).join('') : '';
  return (
    lights +
    `<path d="M0 262c90-46 190-56 300-24s210 26 300-18 150-34 200-12v92H0z" fill="${hills[0]}"/>` +
    `<path d="M0 284c120-34 240-30 370-10s270 4 430-40v66H0z" fill="${hills[1]}"/>` +
    `<path d="M0 292c150-20 290-14 420-6s250 0 380-22v36H0z" fill="${hills[2]}"/>`
  );
}

export const SUN_BOX = '0 0 240 240';

/** The sun, or the moon. It stands behind the character and grows with them, so it is never behind the words. */
export function sunArt(sky: Sky): string {
  const { sun, glow, cloud } = skies[sky];
  return (
    `<circle cx="120" cy="120" r="118" fill="${glow}"/><circle cx="120" cy="120" r="82" fill="${sun}"/>` +
    (sky === 'evening' ? '' : `<path d="M160 62a11 11 0 0 1 11-11 16 16 0 0 1 30-5 13 13 0 0 1 18 10 9 9 0 0 1 3 17h-52a10 10 0 0 1-10-11z" fill="${cloud}"/>`)
  );
}
