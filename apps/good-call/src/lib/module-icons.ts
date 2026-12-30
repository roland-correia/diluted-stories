// A small line icon for each module, so a module can be found by its picture as well as its
// name. 24 x 24, drawn with a 1.8 line. The website and the app use the same ones.
// Articles and opportunities pick from them too.

import type { SetId } from './site';

const person = '<circle cx="12" cy="8" r="3.4"/><path d="M5.5 19.5c.4-3.8 3-6 6.5-6s6.1 2.2 6.5 6"/>';
const bubble = 'M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-7l-4 3.5V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z';

const icons = {
  hand: '<path d="M8 12V6.2a1.4 1.4 0 0 1 2.8 0V11M10.8 10.5V4.9a1.4 1.4 0 0 1 2.8 0v5.6M13.6 10.8V6.2a1.4 1.4 0 0 1 2.8 0V13c0 4-2 7-5.6 7-3 0-4.2-1.6-5.4-4l-1.6-3.2a1.4 1.4 0 0 1 2.4-1.4L8 13.6"/>',
  ask: `<path d="${bubble}"/><path d="M10.2 8.9c.2-1 .9-1.5 1.8-1.5 1.1 0 1.9.7 1.9 1.6 0 1.3-1.9 1.4-1.9 2.7M12 13.6v.1"/>`,
  remark: `<path d="${bubble}"/><path d="M12 7.6v3.6M12 13.5v.1"/>`,
  message: `<path d="${bubble}"/><path d="M8 9h8M8 12h5"/>`,
  hello: `<path d="${bubble}"/><path d="M9.4 8.6v.1M14.6 8.6v.1M9 11.4c1.6 1.6 4.4 1.6 6 0"/>`,
  tick: '<circle cx="12" cy="12" r="8"/><path d="M8.5 12.2l2.4 2.4 4.6-5"/>',
  weight: '<path d="M6 20h12l-1.6-9H7.6z"/><path d="M12 11V8.2"/><circle cx="12" cy="6" r="2.2"/>',
  glass: '<path d="M6 4h12l-1 6a5 5 0 0 1-10 0zM12 15v5M8.5 20h7"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  health: '<path d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z"/>',
  family: '<circle cx="8.5" cy="7.5" r="3"/><path d="M3 19c.3-3.6 2.3-5.7 5.5-5.7 1.4 0 2.6.4 3.5 1.2"/><circle cx="16.3" cy="12.6" r="2.3"/><path d="M12.4 20c.3-2.3 1.7-3.5 3.9-3.5s3.6 1.2 3.9 3.5"/>',
  group: '<circle cx="12" cy="8" r="3"/><path d="M6.8 19c.3-3.4 2.2-5.4 5.2-5.4s4.9 2 5.2 5.4"/><path d="M6.4 11.2a2.4 2.4 0 1 1 .7-4.5M17.6 11.2a2.4 2.4 0 1 0-.7-4.5M2.8 17c.1-1.7.8-2.9 2.1-3.5M21.2 17c-.1-1.7-.8-2.9-2.1-3.5"/>',
  couple: '<circle cx="8" cy="8" r="2.8"/><circle cx="16" cy="8" r="2.8"/><path d="M3 19c.2-3.4 2-5.4 5-5.4 1.7 0 3.1.7 4 1.9.9-1.2 2.3-1.9 4-1.9 3 0 4.8 2 5 5.4"/>',
  calendar: '<path d="M5 6h14v13H5zM5 10.5h14M9 4v4M15 4v4"/><path d="M12 13.2v.1M15.5 13.2v.1M8.5 16v.1M12 16v.1"/>',
  lock: '<path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
  pin: '<path d="M12 20.5s6.5-5.7 6.5-10.5a6.5 6.5 0 0 0-13 0c0 4.8 6.5 10.5 6.5 10.5z"/><circle cx="12" cy="10" r="2.4"/>',
  hidden: '<path d="M4 12s3-5.5 8-5.5 8 5.5 8 5.5-3 5.5-8 5.5S4 12 4 12zM5 19L19 5"/>',
  phone: '<path d="M8 3.5h8A1.5 1.5 0 0 1 17.5 5v14a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19V5A1.5 1.5 0 0 1 8 3.5zM9.5 8h5M9.5 11.5h5M9.5 15h3"/>',
  sparkle: '<path d="M11 4.5l1.8 5.2L18 11.5l-5.2 1.8L11 18.5l-1.8-5.2L4 11.5l5.2-1.8zM18.5 16v4M16.5 18h4"/>',
  shout: '<path d="M4 10v4h3l7 4V6l-7 4zM17 9.5a3.6 3.6 0 0 1 0 5M7.4 14.2l1 5"/>',
  play: '<path d="M4 6h16v12H4z"/><path d="M10.5 9.5v5l4-2.5z"/>',
  again: '<path d="M5 11a7 7 0 0 1 12-4.5L19 8.5M19 4.5v4h-4M19 13a7 7 0 0 1-12 4.5L5 15.5M5 19.5v-4h4"/>',
  site: '<path d="M4 5h16v14H4zM4 9.3h16M7 7.2v.1M9.7 7.2v.1"/>',
  hook: '<circle cx="14.5" cy="4.8" r="1.6"/><path d="M14.5 6.4V14a4.4 4.4 0 0 1-8.8 0v-2.4l2.8 2.6"/>',
  mail: '<path d="M4 6h16v12H4zM4 7.2l8 5.8 8-5.8"/>',
  bag: '<path d="M6 8h12l1 12H5zM9 8V7a3 3 0 0 1 6 0v1"/>',
  stranger: '<circle cx="9.5" cy="8" r="3.2"/><path d="M3.5 19.5c.4-3.8 2.7-5.9 6-5.9.9 0 1.7.1 2.4.4"/><path d="M15.6 13.4c.2-1 .9-1.5 1.8-1.5 1 0 1.8.7 1.8 1.6 0 1.3-1.8 1.3-1.8 2.7M17.4 18.6v.1"/>',
  help: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/><path d="M6.4 6.4l3.3 3.3M14.3 14.3l3.3 3.3M17.6 6.4l-3.3 3.3M9.7 14.3l-3.3 3.3"/>',
  rise: '<path d="M4 17l5-5 3.5 3.5L20 8M15 8h5v5"/>',
  work: '<rect x="4" y="7.5" width="16" height="11.5" rx="2"/><path d="M9 7.5V6c0-.8.7-1.5 1.5-1.5h3c.8 0 1.5.7 1.5 1.5v1.5M4 12.5h16"/>',
  chain: '<path d="M10 14a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1 1M14 10a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1-1"/>',
  star: '<path d="M12 4l2.4 5 5.4.7-4 3.8 1 5.5-4.8-2.7L7.2 19l1-5.5-4-3.8 5.4-.7z"/>',
  climb: '<path d="M3 19l6-11 4 6.6 2-3.1L21 19z"/>',
  video: '<path d="M4 7h11v10H4zM15 11l5-3v8l-5-3"/>',
  checklist: '<path d="M7 5h10v15H7zM10 5V3.8h4V5"/><path d="M9.8 13l1.7 1.7 3-3.4"/>',
  sliders: '<path d="M5 7h8M18 7h1M5 12h1M10.5 12H19M5 17h6M16 17h3"/><circle cx="15.5" cy="7" r="2.2"/><circle cx="8.3" cy="12" r="2.2"/><circle cx="13.5" cy="17" r="2.2"/>',
  box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',
  hall: '<path d="M4 10l8-5 8 5zM7 10v7M12 10v7M17 10v7M4 19.5h16"/>',
  inbox: '<path d="M4 13l2.5-8h11L20 13v6H4zM4 13h5l1 2.5h4l1-2.5h5"/>',
  shield: '<path d="M12 3.5l7 2.8v5.2c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.3z"/><path d="M9 12l2.2 2.2L15.2 10"/>',
  flag: '<path d="M6 20.5V4.5h11.5l-2.2 4 2.2 4H6"/>',
  headset: '<path d="M5 14v-2a7 7 0 0 1 14 0v2M5 13.5h2.5v5H6a1 1 0 0 1-1-1zM19 13.5h-2.5v5H18a1 1 0 0 0 1-1zM16.5 18.5c0 1.4-1.4 2-3.5 2"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
  bottle: '<path d="M9 8h6l1 3v8a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 8 19v-8zM10 8V6.3h4V8M12 6.3V3.8M8 14h3M8 17h3"/>',
  grow: '<path d="M12 20v-8M12 12c0-3.5-2.5-5.5-6.5-5.5 0 3.7 2.5 5.5 6.5 5.5zM12 14.5c0-3 2.2-5 6.5-5 0 3.5-2.5 5-6.5 5z"/>',
  feeling: '<circle cx="12" cy="12" r="8"/><path d="M9.2 9.8v.1M14.8 9.8v.1M8.8 13.8c1.7 1.9 4.7 1.9 6.4 0"/>',
  compass: '<circle cx="12" cy="12" r="8"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  person,
  home: '<path d="M4 11.5L12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
  cup: '<path d="M5 8.5h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h1.4a2.4 2.4 0 0 1 0 4.8H16M8.7 4v2M12.3 4v2"/>',
  mend: '<path d="M6.2 17.8a3.4 3.4 0 0 1 0-4.8L13 6.2a3.4 3.4 0 0 1 4.8 4.8L11 17.8a3.4 3.4 0 0 1-4.8 0zM10.4 12v.1M12 13.6v.1M12 10.4v.1M13.6 12v.1"/>',
} as const;

export type IconId = keyof typeof icons;
export const iconOf = (id: IconId): string => icons[id];

const chosen: Record<string, IconId> = {
  'consent/touch': 'hand',
  'consent/asking': 'ask',
  'consent/choice': 'tick',
  'consent/pressure': 'weight',
  'consent/alcohol': 'glass',
  'consent/sex': 'heart',
  'consent/health': 'health',
  'consent/family': 'family',
  'dating/messages': 'message',
  'dating/dates': 'calendar',
  'online/privacy': 'lock',
  'online/location': 'pin',
  'online/nudes': 'hidden',
  'online/feeds': 'phone',
  'online/fakes': 'sparkle',
  'respect/harassment': 'shout',
  'respect/mates': 'group',
  'porn/reality': 'play',
  'porn/habits': 'again',
  'porn/sites': 'site',
  'porn/couples': 'couple',
  'scams/tricks': 'hook',
  'scams/messages': 'mail',
  'scams/shopping': 'bag',
  'scams/impostors': 'stranger',
  'scams/help': 'help',
  'earning/riches': 'rise',
  'earning/jobs': 'work',
  'earning/exploitation': 'chain',
  'interview/opening': 'hello',
  'interview/examples': 'star',
  'interview/tricky': 'climb',
  'interview/video': 'video',
  'work-tests/tests': 'checklist',
  'work-tests/style': 'sliders',
  'work-tests/warehouse': 'box',
  'work-tests/public': 'hall',
  'work-tests/in-tray': 'inbox',
  'administrator/trust': 'lock',
  'administrator/priorities': 'flag',
  'administrator/people': 'group',
  'administrator/asking': 'hand',
  'customer-service/complaints': 'headset',
  'customer-service/pressure': 'clock',
  'racism/everyday': 'remark',
  'racism/online': 'phone',
  'racism/work': 'work',
  'racism/family': 'family',
};

/** Parenting's modules are the same few subjects at each age, so they share their icons. */
const parenting: Record<string, IconId> = {
  safety: 'shield',
  bonding: 'heart',
  connection: 'heart',
  care: 'bottle',
  feelings: 'feeling',
  growing: 'grow',
  values: 'compass',
  identity: 'person',
  belonging: 'home',
  support: 'cup',
  repair: 'mend',
};

export function moduleIcon(set: SetId | string, module: string): string {
  const name = chosen[`${set}/${module}`] ?? parenting[module];
  if (!name) throw new Error(`No icon for ${set}/${module} (src/lib/module-icons.ts)`);
  return icons[name];
}
