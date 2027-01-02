// Everything this domain saves in a visitor's browser (localStorage, and sessionStorage
// where marked), shown on the
// Cookies policy page and removed by its "Clear what this site has saved" button.
//
// KEEP THIS IN STEP WITH THE CODE. If a site or app starts saving something new
// (a new localStorage key, a cookie, analytics), add it here and update the date
// below. Setting a cookie or adding analytics also means asking for permission
// first, so it needs a consent banner as well as a line here.
//
// Keys come from: src/scripts/settings.ts, apps/good-call/src/scripts/{settings,sections,progress,store,deck,activity,community}.ts,
// apps/good-call/src/lib/games/record.ts, apps/good-call/src/lib/recap.ts,
// apps/5-minute-mandarin/src/scripts/{settings,progress}.ts and apps/5-minute-mandarin/src/app/store.ts.
export const STORAGE_UPDATED = '2 January 2027';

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
    what: 'Which questions you have answered and the option you chose. Saved each time you answer.',
    where: 'Good Call',
  },
  {
    key: 'gc-profile',
    what: 'The name you gave and your age group (so you see what is written for your age). If you are under 18, the day you move up to the next age group, which is your birthday, and the day you last moved up by changing your age. Your character and its background colour, the module you opened last, the age of child you chose in Parenting, the part of the UK you last looked for opportunities in, the habits you planned at the end of modules and how they went, and which achievements you have already been shown.',
    where: 'Good Call',
  },
  {
    key: 'gc-seasons',
    what: 'No longer used. An earlier version kept the seasons you followed here. It is removed on your next visit to Good Call.',
    where: 'Good Call',
  },
  {
    key: 'gc-wait',
    what: 'Only if a date of birth made you younger than 13: the day you can enter one again, which is the next day.',
    where: 'Good Call',
  },
  {
    key: 'gc-games',
    what: 'How the practice games are going: your level in each, which kinds of question went well and when they should come back, the days you finished a daily mix, and whether you use the clock.',
    where: 'Good Call',
  },
  {
    key: 'gc-recap',
    what: 'When each question you have answered should come back in a recap, how it went last time, and the days you finished a recap.',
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
