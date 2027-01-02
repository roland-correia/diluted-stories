// Modules that moved when courses became spaces (December 2026): the key they had, and the
// key they have now. Habit plans saved on a visitor's device follow them, and old addresses
// lead to them (src/pages/[...old].astro). Anything not listed kept its key.

import { modulePath, sets, type SetId } from './site';

export const movedModules: Record<string, string> = {
  'consent/privacy': 'online/privacy',
  'consent/texting': 'dating/messages',
  'consent/nights': 'consent/alcohol',
  'consent/intimacy': 'consent/sex',
  'consent/yourself': 'porn/habits',
  'consent/relationships': 'porn/couples',
  'respect-first/signals': 'consent/asking',
  'respect-first/consent': 'consent/choice',
  'respect-first/people': 'respect/harassment',
  'respect-first/porn': 'porn/reality',
  'respect-first/habit': 'porn/habits',
  'online/apps': 'dating/dates',
  'online/snap': 'online/location',
  'online/adult-sites': 'porn/sites',
  'online/hooking-up': 'consent/health',
  'online-teen/chat': 'online/privacy',
  'online-teen/nudes': 'online/nudes',
  'online-teen/scams': 'scams/messages',
  'online-teen/ai': 'online/fakes',
  'online-teen/strangers': 'online/location',
  'online-teen/feeds': 'online/feeds',
  'online-teen/exploitation': 'earning/exploitation',
  'scams/rich': 'earning/riches',
  'scams/jobs': 'earning/jobs',
  'scams/people': 'scams/impostors',
  'scams/after': 'scams/help',
  'work-tests/video': 'interview/video',
  // Driving began as a group in Skills, and is a space now.
  'driving/learning': 'learner/theory',
  'driving/speed': 'rules/gaps',
  'driving/others': 'people/feet',
  'driving/focus': 'hazards/focus',
  'driving/breakdowns': 'trouble/breakdowns',
  'driving/solo': 'better/first',
};

/** The space each old course's own address now opens. */
export const movedCourses: Record<string, string> = {
  ...Object.fromEntries((Object.keys(sets) as SetId[]).map((set) => [set, sets[set].space])),
  'respect-first': 'relationships',
  'online-teen': 'relationships',
  'adult-content': 'relationships',
  driving: 'driving',
};

/** Articles that became part of another one. Their old addresses lead there. */
export const movedArticles: Record<string, string> = {
  'how-to-listen': 'a-friend-who-is-struggling',
  'results-not-what-you-hoped': 'results-day',
};

/** A module's key now, given the one it had. */
export const keyNow = (key: string): string => movedModules[key] ?? key;

/** Where a module is read, given its key. */
export function pathOfKey(key: string): string {
  const [set, module] = keyNow(key).split('/');
  return modulePath(set as SetId, module);
}

// Questions that moved folder earlier, or were replaced by a better one: their old ids, and
// the ids of the questions that took their place.
const toParents = {
  'first-phone': 'parent-school',
  'shown-at-school': 'parent-school',
  'goodbye-hug': 'parent-school',
  'search-history': 'parent-teen',
  'nude-going-round': 'parent-teen',
  'is-that-what-its-like': 'parent-teen',
} as const;

const onceAdultContent = [
  'choosing-what-you-watch', 'every-night', 'first-phone', 'is-that-what-its-like', 'not-like-the-videos',
  'nude-going-round', 'search-history', 'second-best', 'shown-at-school', 'something-you-saw',
  'stronger-stuff', 'the-fake', 'their-viewing', 'watching-together', 'who-made-this',
];

const movedToParents = Object.fromEntries(Object.entries(toParents).map(([slug, folder]) => [`consent/${slug}`, `${folder}/${slug}`]));

// Driving was one group in Skills, and its questions are in eight now.
const onceDriving: Record<string, string[]> = {
  learner: ['a-guaranteed-pass', 'an-expensive-licence', 'forty-two-out-of-fifty', 'your-cousin-offers'],
  people: ['behind-the-bike', 'home-in-the-dark', 'it-should-stop', 'round-the-bend', 'the-car-door'],
  trouble: ['first-one-there', 'nobody-saw', 'stuck-on-the-crossing', 'the-hard-shoulder'],
  hazards: ['five-in-the-car', 'he-seems-all-right', 'her-phone-lights-up', 'it-comes-down-fast', 'six-hours-later'],
  car: ['in-mums-name'],
  rules: ['on-your-bumper', 'only-ten-over', 'two-seconds'],
  better: ['the-slip-road', 'two-hours-to-go', 'two-in-the-morning', 'your-first-two-years'],
};

export const movedQuestions: Record<string, string> = {
  ...Object.fromEntries(Object.entries(onceDriving).flatMap(([folder, slugs]) => slugs.map((slug) => [`driving/${slug}`, `${folder}/${slug}`]))),
  ...movedToParents,
  ...Object.fromEntries(onceAdultContent.map((slug) => [`adult-content/${slug}`, movedToParents[`consent/${slug}`] ?? `consent/${slug}`])),
  'consent/gone-quiet': 'consent/a-reluctant-yes',
  'consent/too-drunk': 'consent/both-had-a-few',
  'consent/unasked-photo': 'online/ask-before-you-send',
  'respect-first/asking-again': 'respect-first/what-your-mates-say',
  'respect-first/the-new-starter': 'respect-first/shes-fifteen',
  'respect-first/the-photo': 'respect-first/at-the-bus-stop',
  'respect-first/is-that-what-she-wants': 'respect-first/measuring-up',
  'respect-first/more-extreme': 'respect-first/nobody-asks-in-porn',
};
