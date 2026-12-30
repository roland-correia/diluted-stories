// Spaces: courses, games, articles, opportunities, the scam library and the community,
// gathered by subject. Each space has channels, listed down the side on a wide screen
// and along the top on a phone (src/pages/spaces/). The app shows the same spaces.
//
// Anyone can switch off a section they are not interested in (under Aa, "Sections").
// The choice is kept in gc-settings as `off`, a list of section ids.

import type { SetId } from './site';

export type SpaceId = 'money' | 'work' | 'parenting' | 'relationships' | 'equality';
export type ChannelId = 'courses' | 'games' | 'articles' | 'opportunities' | 'library' | 'community';

export interface Channel {
  /** One word, like every name a visitor sees. The blurb says what it is. */
  name: string;
  /** What is in it, in a few words. */
  blurb: string;
  /** A 24 x 24 line icon. */
  icon: string;
}

export const channels: Record<ChannelId, Channel> = {
  courses: {
    name: 'Courses',
    blurb: 'Short modules with questions to practise on.',
    icon: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/>',
  },
  games: {
    name: 'Games',
    blurb: "Practice for employers' tests, interviews and the first weeks of a job, with every answer explained.",
    icon: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><circle cx="16.5" cy="7.5" r="3.5"/><path d="M7.5 13.6l3.6 6.2H3.9z"/><path d="M14 16.8l2 2 3.6-4.2"/>',
  },
  articles: {
    name: 'Articles',
    blurb: 'Short reads, with every source listed.',
    icon: '<rect x="4.5" y="4" width="15" height="16" rx="2"/><path d="M8 8.5h8M8 12h8M8 15.5h5"/>',
  },
  opportunities: {
    name: 'Opportunities',
    blurb: "Jobs, training, volunteering and work experience, each with its deadline and a link to the organisation's own page.",
    icon: '<rect x="4" y="7.5" width="16" height="11.5" rx="2"/><path d="M9 7.5V6c0-.8.7-1.5 1.5-1.5h3c.8 0 1.5.7 1.5 1.5v1.5M4 12.5h16"/>',
  },
  library: {
    name: 'Library',
    blurb: 'Known scams, how each one works and what to do.',
    icon: '<circle cx="11" cy="11" r="6.2"/><path d="M15.6 15.6L20 20M11 8v3.4M11 13.8v.1"/>',
  },
  community: {
    name: 'Community',
    blurb: 'Talk with other people, without giving your name.',
    icon: '<path d="M4.5 6c0-.8.7-1.5 1.5-1.5h8c.8 0 1.5.7 1.5 1.5v5c0 .8-.7 1.5-1.5 1.5H9l-3.5 3v-3c-.6 0-1-.7-1-1.5z"/><path d="M18 9.5c.9 0 1.5.6 1.5 1.5v4.5c0 .8-.6 1.5-1.5 1.5v2.5l-3-2.5h-3.5"/>',
  },
};

export interface Space {
  id: SpaceId;
  name: string;
  blurb: string;
  /** Its colour, as on the course covers. */
  colour: string;
  icon: string;
  minAge: number;
  sets: SetId[];
  channels: ChannelId[];
  /** What the community is for, once it opens. Adults only. */
  community?: string;
}

export const spaces: Space[] = [
  {
    id: 'money',
    name: 'Money',
    blurb: 'Spot the trick, keep your money, and know what to do if it has already happened.',
    colour: '#c98a2b',
    icon: '<path d="M12 3.5l7 2.8v5.2c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.3z"/><path d="M14.2 9.3c-.4-.8-1.2-1.2-2.1-1.2-1.3 0-2.2.9-2.2 2.2v4.5M8.8 12h4M8.8 14.8h5.6"/>',
    minAge: 13,
    sets: ['scams'],
    channels: ['courses', 'library', 'articles', 'community'],
    community: 'Scams people have seen, and how they felt about it afterwards.',
  },
  {
    id: 'work',
    name: 'Career',
    blurb: 'Find something worth applying for, and handle the job once you have it.',
    colour: '#2f6690',
    icon: channels.opportunities.icon,
    minAge: 13,
    sets: ['interview', 'work-tests', 'administrator', 'customer-service'],
    channels: ['opportunities', 'games', 'courses', 'articles', 'community'],
    community: 'Applying, being turned down, starting again and settling in.',
  },
  {
    id: 'parenting',
    name: 'Parenting',
    blurb: 'Every age, from the first weeks to the teenage years, and looking after yourself too.',
    colour: '#b5532a',
    icon: '<circle cx="9" cy="7.5" r="3"/><path d="M3.5 19c.3-3.6 2.5-5.7 5.5-5.7 1.3 0 2.5.4 3.4 1.2"/><circle cx="16.5" cy="13" r="2.2"/><path d="M12.8 20c.3-2.2 1.7-3.4 3.7-3.4s3.4 1.2 3.7 3.4"/>',
    minAge: 18,
    sets: ['parent-newborn', 'parent-baby', 'parent-toddler', 'parent-preschool', 'parent-school', 'parent-teen', 'parent-adoption', 'parent-you'],
    channels: ['courses', 'articles', 'community'],
    community: 'The hard parts of raising children, with people who know them.',
  },
  {
    id: 'relationships',
    name: 'Relationships',
    blurb: 'Respect, consent, dating and everything that happens on a screen.',
    colour: '#6b3fa0',
    icon: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    minAge: 13,
    sets: ['consent', 'respect-first', 'online', 'online-teen'],
    channels: ['courses', 'articles'],
  },
  {
    id: 'equality',
    name: 'Equality',
    blurb: 'Racism, disability and your rights, and what to do when something is not fair.',
    colour: '#8a6a1f',
    icon: '<path d="M12 4.5v15M7 19.5h10M5 8h14M5 8l-2.3 5.5a2.7 2.7 0 0 0 4.6 0zM19 8l-2.3 5.5a2.7 2.7 0 0 0 4.6 0z"/>',
    minAge: 13,
    sets: ['racism'],
    channels: ['courses', 'articles'],
  },
];

export const spaceOf = (id: SpaceId): Space => spaces.find((space) => space.id === id)!;

/** What a visitor can switch off. The labels are the ones shown under Aa. */
export const SECTIONS: { id: string; name: string }[] = [
  { id: 'games', name: channels.games.name },
  { id: 'articles', name: channels.articles.name },
  { id: 'opportunities', name: channels.opportunities.name },
  { id: 'library', name: channels.library.name },
  { id: 'community', name: channels.community.name },
  { id: 'seasons', name: 'Seasons' },
];
export const isSection = (id: string): boolean => SECTIONS.some((section) => section.id === id);

/** Hides every part marked data-section="…" for a section that is off, before the page paints. */
export const sectionsCss = SECTIONS.map(
  ({ id }) =>
    `html[data-off~='${id}'] [data-section='${id}'],html[data-off~='${id}'] li:has(> [data-section='${id}']){display:none!important}` +
    `html[data-off~='${id}'] [data-section-off='${id}']{display:flex}`,
).join('');
