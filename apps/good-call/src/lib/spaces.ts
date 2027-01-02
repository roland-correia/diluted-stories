// Spaces: the first thing a visitor chooses. Each holds its modules, and beside them, as
// tabs, whatever else belongs to the subject: games, articles, opportunities, the scam
// library and the community (src/pages/spaces/). The app shows the same spaces.
//
// Anyone can switch off a section they are not interested in (under Aa, "Sections").
// The choice is kept in gc-settings as `off`, a list of section ids.

export type SpaceId = 'relationships' | 'wellbeing' | 'living' | 'money' | 'work' | 'skills' | 'driving' | 'business' | 'media' | 'equality' | 'parenting';
export type ChannelId = 'games' | 'garage' | 'articles' | 'opportunities' | 'library' | 'community';

export interface Channel {
  /** One word, like every name a visitor sees. The blurb says what it is. */
  name: string;
  /** What is in it, in a few words: for search engines, and for the app's screen reader hints. */
  blurb: string;
  /** A 24 x 24 line icon. */
  icon: string;
}

/** A space's front page: its modules. */
export const MODULES_ICON = '<path d="M5 6.5h14M5 12h14M5 17.5h9"/>';

export const channels: Record<ChannelId, Channel> = {
  games: {
    name: 'Games',
    blurb: 'Short practice that brings back what you have learned.',
    icon: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><circle cx="16.5" cy="7.5" r="3.5"/><path d="M7.5 13.6l3.6 6.2H3.9z"/><path d="M14 16.8l2 2 3.6-4.2"/>',
  },
  garage: {
    name: 'Garage',
    blurb: 'A car to take a look inside, one part at a time.',
    icon: '<path d="M4 20V9.5L12 4l8 5.5V20"/><path d="M7.5 20v-7h9v7M7.5 15.3h9M7.5 17.6h9"/>',
  },
  articles: {
    name: 'Articles',
    blurb: 'Short reads, with every source listed.',
    icon: '<rect x="4.5" y="4" width="15" height="16" rx="2"/><path d="M8 8.5h8M8 12h8M8 15.5h5"/>',
  },
  opportunities: {
    name: 'Opportunities',
    blurb: 'Jobs, training, volunteering and work experience.',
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
  /** What is inside, in a few words: the line under its name. */
  blurb: string;
  /** Its colour, on a light and on a dark background. Both pass AA as text and icons. */
  colour: { light: string; dark: string };
  /** Its banners: the same vivid colour in light and dark, what reads on it (AA), and two shades of it for the shapes behind. */
  banner: { back: string; ink: string; light: string; deep: string };
  icon: string;
  minAge: number;
  /** Its tabs, after its modules. */
  channels: ChannelId[];
  /** One line under its modules, where the subject needs it. */
  note?: string;
  /** What the community is for, once it opens. Adults only. */
  community?: string;
  /** For other people than the rest: left off Home, Search's topics and the week's picks. It has its own way in, from the parents' page. */
  apart?: boolean;
}

export const spaces: Space[] = [
  {
    id: 'relationships',
    name: 'Relationships',
    blurb: 'Consent, dating, respect and life online',
    colour: { light: '#b2375c', dark: '#f79ab3' },
    banner: { back: '#cf2e63', ink: '#ffffff', light: '#dd5a86', deep: '#b02350' },
    icon: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    minAge: 13,
    channels: ['games', 'articles'],
    note: 'Nothing is described in detail. Where the law is mentioned, it is the law in England and Wales.',
  },
  {
    id: 'wellbeing',
    name: 'Wellbeing',
    blurb: 'Stress, sleep, asking for help and first aid',
    colour: { light: '#0b6b75', dark: '#7fd6df' },
    banner: { back: '#0a7480', ink: '#ffffff', light: '#2f93a0', deep: '#085e68' },
    icon: '<circle cx="15.5" cy="8.5" r="3.6"/><path d="M15.5 2.4v1M21.6 8.5h-1M19.8 4.2l-.7.7M19.8 12.8l-.7-.7"/><path d="M6.8 20a3.6 3.6 0 0 1-.3-7.2 4.6 4.6 0 0 1 8.8.8 3.2 3.2 0 0 1 .2 6.4z"/>',
    minAge: 13,
    channels: ['games', 'articles'],
    note: "General guidance, not medical advice. In an emergency, call 999 in the UK, 112 across the EU, or your own country's number.",
  },
  {
    id: 'living',
    name: 'Living',
    blurb: 'Health, food, home, travel and the law',
    colour: { light: '#0b6b4a', dark: '#7fe3b8' },
    banner: { back: '#58d9a6', ink: '#032a1c', light: '#8be8c4', deep: '#35bd88' },
    icon: '<circle cx="8" cy="8" r="4.2"/><path d="M11 11l8.5 8.5M16 16l2.4-2.4M19.5 19.5l1.4-1.4"/>',
    minAge: 13,
    channels: ['games', 'articles'],
    note: "General guidance, not medical or legal advice. In an emergency, call 999 in the UK, 112 across the EU, or your own country's number. NHS costs are for England, and the police rules are for England and Wales.",
  },
  {
    id: 'money',
    name: 'Money',
    blurb: 'Budgeting, renting, trading and scams',
    colour: { light: '#8a5a00', dark: '#f2bd57' },
    banner: { back: '#ffc845', ink: '#2b1d00', light: '#ffd878', deep: '#f0b01f' },
    icon: '<path d="M12 3.5l7 2.8v5.2c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.3z"/><path d="M14.2 9.3c-.4-.8-1.2-1.2-2.1-1.2-1.3 0-2.2.9-2.2 2.2v4.5M8.8 12h4M8.8 14.8h5.6"/>',
    minAge: 13,
    channels: ['games', 'library', 'articles', 'community'],
    note: 'General information, not financial advice.',
    community: 'Scams people have seen, and how they felt about it afterwards.',
  },
  {
    id: 'work',
    name: 'Career',
    blurb: 'Studying, choosing, interviews and openings',
    colour: { light: '#1f5fa8', dark: '#8fbef8' },
    banner: { back: '#2458d3', ink: '#ffffff', light: '#4a78e6', deep: '#1c48b3' },
    icon: channels.opportunities.icon,
    minAge: 13,
    channels: ['games', 'opportunities', 'articles', 'community'],
    note: 'Every employer decides in its own way, so use the reasons as a guide, not a mark scheme.',
    community: 'Applying, being turned down, starting again and settling in.',
  },
  {
    id: 'skills',
    name: 'Skills',
    blurb: 'AI, teaching yourself and building things',
    colour: { light: '#a8431a', dark: '#ffab8c' },
    banner: { back: '#ff9166', ink: '#331002', light: '#ffae8d', deep: '#f0764a' },
    icon: '<path d="M13.2 3.5L5.5 13.4h5.2l-1 7.1 8.3-10.4h-5.4z"/>',
    minAge: 13,
    channels: ['games', 'articles'],
    note: 'AI tools change quickly, so check what yours does today.',
  },
  {
    id: 'driving',
    name: 'Driving',
    blurb: 'The theory test, the road and the car',
    colour: { light: '#0b6788', dark: '#86d8f7' },
    banner: { back: '#63cdf5', ink: '#04222e', light: '#97dffa', deep: '#3db4e2' },
    icon: '<path d="M4 16.5v-3.2l1.8-1.1 1.7-4.3c.2-.6.8-.9 1.4-.9h6.2c.6 0 1.2.3 1.4.9l1.7 4.3 1.8 1.1v3.2z"/><path d="M6 12.2h12M7 16.5v1.8M17 16.5v1.8M7.6 14.4h.1M16.3 14.4h.1"/>',
    minAge: 13,
    channels: ['games', 'garage', 'articles'],
    note: 'Made from the Highway Code, which is for England, Scotland and Wales. Northern Ireland has its own. None of our questions are from the official test.',
  },
  {
    id: 'business',
    name: 'Business',
    blurb: 'Your own idea: test it, price it and run it',
    colour: { light: '#4c6900', dark: '#c3e56a' },
    banner: { back: '#b8e04a', ink: '#1d2a00', light: '#cbea77', deep: '#9fc733' },
    icon: '<path d="M4.5 9.5V19h15V9.5"/><path d="M3.5 9.5L5.5 5h13l2 4.5a2.1 2.1 0 0 1-4.2 0 2.1 2.1 0 0 1-4.3 0 2.1 2.1 0 0 1-4.3 0 2.1 2.1 0 0 1-4.2 0z"/><path d="M9.5 19v-4.5h5V19"/>',
    minAge: 13,
    channels: ['games', 'articles'],
    note: "The rules on tax, refunds and registering are the UK's. Elsewhere, look for your government's own page on starting a business.",
  },
  {
    id: 'media',
    name: 'Media',
    blurb: 'News, adverts and what to believe',
    colour: { light: '#8c2f83', dark: '#f0a9e6' },
    banner: { back: '#f2a3e4', ink: '#30082b', light: '#f8c3ef', deep: '#e07fd0' },
    icon: '<path d="M8 5.5h12v11a2 2 0 0 1-2 2H6"/><path d="M4 9h4v7.5a2 2 0 0 1-4 0z"/><path d="M11 9h6M11 12h6M11 15h3.5"/>',
    minAge: 13,
    channels: ['games', 'articles'],
    note: "The rules on adverts, reviews and subscriptions are the UK's. Everything else works anywhere.",
  },
  {
    id: 'equality',
    name: 'Equality',
    blurb: 'Being treated fairly, and treating people fairly',
    colour: { light: '#6846b0', dark: '#c0aaf5' },
    banner: { back: '#6b40cf', ink: '#ffffff', light: '#8660de', deep: '#5832b3' },
    icon: '<path d="M12 4.5v15M7 19.5h10M5 8h14M5 8l-2.3 5.5a2.7 2.7 0 0 0 4.6 0zM19 8l-2.3 5.5a2.7 2.7 0 0 0 4.6 0z"/>',
    minAge: 13,
    channels: ['games', 'articles'],
    note: 'Describes racist remarks and behaviour. No slurs are repeated.',
  },
  {
    id: 'parenting',
    name: 'Parenting',
    blurb: 'Newborn to teens, and looking after yourself',
    colour: { light: '#a8461f', dark: '#f7a27c' },
    banner: { back: '#c4461c', ink: '#ffffff', light: '#d96a43', deep: '#a53a16' },
    icon: '<circle cx="9" cy="7.5" r="3"/><path d="M3.5 19c.3-3.6 2.5-5.7 5.5-5.7 1.3 0 2.5.4 3.4 1.2"/><circle cx="16.5" cy="13" r="2.2"/><path d="M12.8 20c.3-2.2 1.7-3.4 3.7-3.4s3.4 1.2 3.7 3.4"/>',
    minAge: 18,
    apart: true,
    channels: ['games', 'articles', 'community'],
    note: "General guidance, not medical advice. If you are worried about your child's health, call NHS 111. In an emergency, call 999.",
    community: 'The hard parts of raising children, with people who know them.',
  },
];

/** The spaces to choose from: everyone's, without the ones that are apart. */
export const mainSpaces: Space[] = spaces.filter((space) => !space.apart);

export const spaceOf = (id: SpaceId): Space => spaces.find((space) => space.id === id)!;

/** What a visitor can switch off. The labels are the ones shown under Aa. */
export const SECTIONS: { id: string; name: string }[] = [
  { id: 'games', name: channels.games.name },
  { id: 'articles', name: channels.articles.name },
  { id: 'opportunities', name: channels.opportunities.name },
  { id: 'library', name: channels.library.name },
  { id: 'garage', name: channels.garage.name },
  { id: 'community', name: channels.community.name },
];
export const isSection = (id: string): boolean => SECTIONS.some((section) => section.id === id);

/** Hides every part marked data-section="…" for a section that is off, before the page paints. */
export const sectionsCss = SECTIONS.map(
  ({ id }) =>
    `html[data-off~='${id}'] [data-section='${id}'],html[data-off~='${id}'] li:has(> [data-section='${id}']){display:none!important}` +
    `html[data-off~='${id}'] [data-section-off='${id}']{display:flex}`,
).join('');

// A space's colour is a class, hue-money, so it can differ in light and dark: --c is the
// colour, and --c-ink what reads on top of it. Its banner colours are the same in both.
const hueRules = (before: string, mode: 'light' | 'dark') =>
  spaces.map(({ id, colour }) => `${before}.hue-${id}{--c:${colour[mode]};--c-ink:${mode === 'light' ? '#fff' : '#10171a'}}`).join('');
const bannerRules = spaces.map(({ id, banner }) => `.hue-${id}{--b:${banner.back};--b-ink:${banner.ink};--b-light:${banner.light};--b-deep:${banner.deep}}`).join('');
export const huesCss = `${bannerRules}${hueRules('', 'light')}${hueRules("html[data-bg='dark'] ", 'dark')}@media (prefers-color-scheme:dark){${hueRules("html[data-bg='auto'] ", 'dark')}}`;
