// Small pictures for the Driving space, each 120 x 120: crossings and signals made with an arm
// (street-art.ts), and the lights on a dashboard. The lessons, the garage and the games all
// take them from here, so a light looks the same wherever it is met. All drawn by us, from
// what the Highway Code says they look like.

import { signs } from '../games/signs';
import { arms, crossings, svg, type Picture } from './street-art';

export type { Picture };

const RED = '#ff3b30', AMBER = '#ffb000', GREEN = '#22c55e', BLUE = '#4da3ff';

// ------------------------------------------------------------------ dashboard lights

const lamp = (colour: string, inside: string, filled = '') => svg(`<rect x="4" y="4" width="112" height="112" rx="22" fill="#15181b"/><g fill="none" stroke="${colour}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${inside}</g>${filled ? `<g fill="${colour}">${filled}</g>` : ''}`);
const letters = (say: string, colour: string, size: number, y: number) => `<text x="60" y="${y}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${size}" text-anchor="middle" fill="${colour}" stroke="none">${say}</text>`;
const beam = '<path d="M70 32C92 32 98 46 98 60S92 88 70 88C64 78 64 42 70 32Z"/>';

/** What a light's colour says, before you know what the picture is. */
export type Urgency = 'stop' | 'soon' | 'on';
export interface Lamp extends Picture {
  name: string;
  urgency: Urgency;
  /** What it means. */
  means: string;
  /** What to do. */
  act: string;
}

export const lamps: Record<string, Lamp> = {
  oil: { name: 'Oil pressure', urgency: 'stop', looks: 'a red oil can with a drip', means: 'Oil may not be reaching the engine.', act: 'Stop as soon as it is safe, and turn off the engine. Call for help.', svg: lamp(RED, '<path d="M26 54H44L50 46H62L68 56L96 46L80 78H38L34 64L22 58"/><path d="M50 46V38M44 38H58"/>', '<path d="M100 62c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13z"/>') },
  hot: { name: 'Engine temperature', urgency: 'stop', looks: 'a red thermometer in waves', means: 'The engine is too hot.', act: 'Stop, turn off the engine and wait. Never open the cap while it is hot.', svg: lamp(RED, '<path d="M60 24V66M60 30H74M60 42H74M60 54H74"/><path d="M22 84q9-8 19 0t19 0 19 0 19 0M28 100q8-7 16 0t16 0 16 0 16 0"/>', '<circle cx="60" cy="72" r="9"/>') },
  battery: { name: 'Battery', urgency: 'stop', looks: 'a red box with a minus sign and a plus sign', means: 'The battery is not being charged.', act: 'Turn off what you can do without, and get to a safe place to stop. The car may soon cut out.', svg: lamp(RED, '<path d="M24 42H96V88H24ZM34 42V32H48V42M72 42V32H86V42M34 62H50M70 62H86M78 54V70"/>') },
  brake: { name: 'Brakes', urgency: 'stop', looks: 'a red circle with an exclamation mark, in brackets', means: 'The handbrake is on, or something is wrong with the brakes.', act: 'Let the handbrake off. If the light stays on, stop and call for help.', svg: lamp(RED, '<circle cx="60" cy="60" r="26"/><path d="M60 46V62"/><path d="M26 32A44 44 0 0 0 26 88M94 32A44 44 0 0 1 94 88"/>', '<circle cx="60" cy="73" r="4"/>') },
  airbag: { name: 'Airbag', urgency: 'soon', looks: 'somebody sitting with a large round ball in front of them', means: 'An airbag may not work, or may go off when it should not.', act: 'Get it checked as soon as you can.', svg: lamp(RED, '<path d="M44 46L40 74L64 78L70 98M44 50L60 62L70 60"/>', '<circle cx="46" cy="30" r="9"/><circle cx="82" cy="50" r="17"/>') },
  belt: { name: 'Seat belt', urgency: 'stop', looks: 'somebody sitting with a belt across them', means: 'Somebody is not wearing a belt.', act: 'Stop somewhere safe until everybody is.', svg: lamp(RED, '<path d="M42 98V70C42 52 50 48 60 48S78 52 78 70V98ZM46 56L78 92"/>', '<circle cx="60" cy="30" r="11"/>') },
  engine: { name: 'Engine', urgency: 'soon', looks: 'an amber engine, seen from the side', means: 'There is a fault in the engine or the exhaust.', act: 'Get it checked in the next few days. If it flashes, or the car feels rough, stop.', svg: lamp(AMBER, '<path d="M34 50H46L54 42H76L84 52H92V46H100V82H92V76H86L78 86H50L42 76H34ZM34 50V76M22 52V74M22 63H34M64 42V32M54 32H74"/>') },
  abs: { name: 'Anti-lock brakes', urgency: 'soon', looks: 'the letters ABS in a circle, in brackets', means: 'The brakes work, but the wheels could lock if you brake hard.', act: 'Leave more room, and get it checked soon. If the red brake light is on too, stop.', svg: lamp(AMBER, `<circle cx="60" cy="60" r="28"/><path d="M24 32A44 44 0 0 0 24 88M96 32A44 44 0 0 1 96 88"/>${letters('ABS', AMBER, 21, 67.5)}`) },
  tyre: { name: 'Tyre pressure', urgency: 'soon', looks: 'a tyre cut in half, with an exclamation mark in it', means: 'At least one tyre is low on air.', act: 'Stop somewhere safe and look. Pump it up, or call for help if it is flat.', svg: lamp(AMBER, '<path d="M38 84C16 70 20 44 38 30M82 84C104 70 100 44 82 30M34 84H86M44 84V92M54 84V92M66 84V92M76 84V92M60 40V60"/>', '<circle cx="60" cy="72" r="4"/>') },
  fuel: { name: 'Fuel', urgency: 'soon', looks: 'an amber petrol pump', means: 'You are nearly out of fuel.', act: 'Fill up at the next petrol station.', svg: lamp(AMBER, '<path d="M34 92V34C34 30 37 28 40 28H62C66 28 68 30 68 34V92M28 92H74M42 38H60V52H42ZM68 60H76V80C76 88 88 88 88 80V50L78 38"/>') },
  washer: { name: 'Screen wash', urgency: 'soon', looks: 'a windscreen with water spraying onto it', means: 'You are low on screen wash.', act: 'Top it up. You need it to see, and it is the law to have some.', svg: lamp(AMBER, '<path d="M24 54C44 36 76 36 96 54L84 84C70 76 50 76 36 84ZM60 84V58M60 58C56 48 48 48 46 54M60 58C64 48 72 48 74 54"/>') },
  fog: { name: 'Rear fog light', urgency: 'on', looks: 'an amber lamp, with a wavy line through three beams on its right', means: 'Your bright red back light is on.', act: 'Turn it off as soon as you can see 100 metres. It dazzles the driver behind.', svg: lamp(AMBER, '<path d="M50 32C28 32 22 46 22 60S28 88 50 88C56 78 56 42 50 32ZM66 42H98M66 60H98M66 78H98M82 32q8 7 0 14t0 14 0 14 0 14"/>') },
  dipped: { name: 'Dipped headlights', urgency: 'on', looks: 'a green lamp, with its beams pointing down', means: 'Your normal headlights are on.', act: 'Use them in the dark, and in rain, fog and dull weather.', svg: lamp(GREEN, `${beam}<path d="M54 40L24 48M54 54L24 62M54 68L24 76M54 82L24 90"/>`) },
  main: { name: 'Full beam', urgency: 'on', looks: 'a blue lamp, with its beams pointing straight ahead', means: 'Your brightest lights are on.', act: 'Dip them for anyone coming towards you, or just in front.', svg: lamp(BLUE, `${beam}<path d="M54 36H22M54 52H22M54 68H22M54 84H22"/>`) },
  indicator: { name: 'Indicators', urgency: 'on', looks: 'two green arrows', means: 'You are signalling.', act: 'Check that it goes off after you have turned.', svg: lamp(GREEN, '', '<path d="M16 60L44 36V50H56V70H44V84ZM104 60L76 36V50H64V70H76V84Z"/>') },
};

export const URGENCY: Record<Urgency, { name: string; says: string }> = {
  stop: { name: 'Stop', says: 'Stop as soon as it is safe.' },
  soon: { name: 'Soon', says: 'Get it checked soon.' },
  on: { name: 'On', says: 'It only tells you that something is on.' },
};

/** A picture by its name: 'zebra', 'police-stop-front', 'lamp-oil', or a sign: 'sign-give-way'. */
export function pictureOf(name: string): Picture {
  const found = crossings[name] ?? arms[name] ?? (name.startsWith('lamp-') ? lamps[name.slice(5)] : undefined) ?? (name.startsWith('sign-') ? signs.find((sign) => sign.id === name.slice(5)) : undefined);
  if (!found) throw new Error(`No picture is called ${name} (src/lib/driving/pictures.ts)`);
  return { svg: found.svg, looks: found.looks };
}

export const pictureNames = [...Object.keys(crossings), ...Object.keys(arms), ...Object.keys(lamps).map((id) => `lamp-${id}`)];
