// Every small picture in the Driving space, by name, each 120 x 120: crossings and signals made
// with an arm (street-art.ts), the lights on a dashboard (lamps.ts) and road signs. All drawn
// by us, from what the Highway Code says they look like.

import { signs } from '../games/signs';
import { lamps } from './lamps';
import { arms, crossings, type Picture } from './street-art';

export type { Picture };

/** A picture by its name: 'zebra', 'police-stop-front', 'lamp-oil', or a sign: 'sign-give-way'. */
export function pictureOf(name: string): Picture {
  const found = crossings[name] ?? arms[name] ?? (name.startsWith('lamp-') ? lamps[name.slice(5)] : undefined) ?? (name.startsWith('sign-') ? signs.find((sign) => sign.id === name.slice(5)) : undefined);
  if (!found) throw new Error(`No picture is called ${name} (src/lib/driving/pictures.ts)`);
  return { svg: found.svg, looks: found.looks };
}

export const pictureNames = [...Object.keys(crossings), ...Object.keys(arms), ...Object.keys(lamps).map((id) => `lamp-${id}`)];
