// Everything this domain saves in a visitor's browser (localStorage, and sessionStorage
// where marked), shown on the
// Cookies policy page and removed by its "Clear what this site has saved" button.
//
// KEEP THIS IN STEP WITH THE CODE. If a site or app starts saving something new
// (a new localStorage key, a cookie, analytics), add it here and update the date
// below. Setting a cookie or adding analytics also means asking for permission
// first, so it needs a consent banner as well as a line here.
//
// Keys come from: src/scripts/settings.ts, apps/good-call/src/scripts/{settings,sections,progress,store,deck,seasons,community}.ts,
// apps/good-call/src/lib/games/record.ts,
// apps/5-minute-mandarin/src/scripts/{settings,progress}.ts and apps/5-minute-mandarin/src/app/store.ts.
export const STORAGE_UPDATED = '30 December 2026';

export const storage = [
  {
    key: 'ds-settings',
    what: 'Your reading settings: text size, spacing and background, from the Aa button.',
    where: 'Diluted Stories pages',
  },
  {
    key: 'gc-settings',
    what: 'The same reading settings, for Good Call, plus text alignment, movement, whether to show points and streaks, the read-aloud voice, when to offer a break and any sections you have hidden.',
    where: 'Good Call',
  },
  {
    key: 'gc-progress',
    what: 'Which scenarios you have answered and the option you chose. Saved each time you answer.',
    where: 'Good Call',
  },
  {
    key: 'gc-profile',
    what: 'The name you gave and your age group (so you only see courses written for your age), your character (its name, who you play and its background colour), the courses you saved, the course you read last, the habits you planned at the end of modules and how they went, and which achievements and new characters you have already been shown.',
    where: 'Good Call',
  },
  {
    key: 'gc-seasons',
    what: 'The seasons you follow: the day you started each one, any episodes you opened early, and the day you finished it.',
    where: 'Good Call',
  },
  {
    key: 'gc-games',
    what: 'How the practice games are going: your level in each, which kinds of question went well and when they should come back, the days you finished a daily mix, and whether you use the clock.',
    where: 'Good Call',
  },
  {
    key: 'gc-skips',
    what: 'How many times you have used "Skip for now" in this visit, so it stops being offered after three. Kept only until you close the tab.',
    where: 'Good Call',
    session: true,
  },
  {
    key: 'gc-stats',
    what: 'How long you have spent learning in total and on each day, the days you answered a question and how many, for your time, streak and daily goal.',
    where: 'Good Call',
  },
  {
    key: 'fmm-settings',
    what: 'The same reading settings, for 5 Minute Mandarin.',
    where: '5 Minute Mandarin',
  },
  {
    key: 'fmm-progress',
    what: 'Which lessons you have finished and your best score in each check.',
    where: '5 Minute Mandarin',
  },
  {
    key: 'fmm-app',
    what: 'The early version of the app keeps its sample lessons, messages and bookings here, along with anything you add. It does not leave your browser.',
    where: '5 Minute Mandarin',
  },
] as const;
