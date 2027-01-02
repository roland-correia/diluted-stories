// The website's own rules, used here as they are (Metro watches apps/good-call/src),
// so the app and the website can never disagree about the spaces, the ages, points,
// streaks, achievements, the characters, the games, articles, opportunities, the scam
// library or the community's rules.

export {
  achievements,
  backgrounds,
  bonusBackgrounds,
  currentStreak,
  dayKey,
  defaultCharacter,
  DAILY_GOAL,
  FALLBACK_NAME,
  formatDuration,
  longestStreak,
  POINTS,
  type Achievement,
  type Character,
  type Facts,
} from '../../../../apps/good-call/src/lib/game';
export { icsText, tomorrowEvening, type Reminder } from '../../../../apps/good-call/src/scripts/ics';
export { AGE_BANDS, ageFrom, ageNow, ageOf, birthError, changeAge, lockedText, mustWait, readBirth, suits, WAIT_KEY, waitUntil, yearsOld, YOUNGEST, type AgeChange, type KeptAge } from '../../../../apps/good-call/src/lib/ages';
export { bannerOf, GREEN, ownBanner, type BannerColours } from '../../../../apps/good-call/src/lib/banners';
export { characters, DEFAULT_CHARACTER, isCharacter, PORTRAIT } from '../../../../apps/good-call/src/lib/characters';
export { BUBBLE, MARK_BOX, MARK_STROKE, TICK } from '../../../../apps/good-call/src/lib/logo';
export { bayArt, partArt } from '../../../../apps/good-call/src/lib/driving/garage-art';
export { ASKED, bays, garageSources, partById, parts, PRICED_ON, SAID, type Bay, type Part } from '../../../../apps/good-call/src/lib/driving/garage';
export { boxOf, HIGH, HOLD, placeAt, playsFor, track, WIDE, type Layer } from '../../../../apps/good-call/src/lib/driving/layers';
export { lamps, URGENCY, type Lamp } from '../../../../apps/good-call/src/lib/driving/lamps';
export { pictureOf } from '../../../../apps/good-call/src/lib/driving/pictures';
export { iconOf, moduleIcon } from '../../../../apps/good-call/src/lib/module-icons';
export { keyNow } from '../../../../apps/good-call/src/lib/moved';
export { shelves, type Shelf, type Tile as TopicTile } from '../../../../apps/good-call/src/lib/explore';
export { groupArt, sectionArt } from '../../../../apps/good-call/src/lib/group-art';
export { greeting, skies, skyArt, skyAt, SUN_BOX, sunArt, VIEW_BOX, type Sky } from '../../../../apps/good-call/src/lib/sky';
export { RECAP_ICON, art, spaceArt } from '../../../../apps/good-call/src/lib/space-art';
export { daysUntil, timeLeft } from '../../../../apps/good-call/src/lib/today';
export { lessons, nextSteps, stages, type Stage } from '../../../../apps/good-call/src/lib/journey';
export { groupSlug, SITE_NAME, TAGLINE, type SetId } from '../../../../apps/good-call/src/lib/site';
export { channels, isSection, mainSpaces, SECTIONS, spaceOf, spaces, type Channel, type ChannelId, type Space, type SpaceId } from '../../../../apps/good-call/src/lib/spaces';
export { articles, articlesIn, minutesToRead, type Article } from '../../../../apps/good-call/src/lib/articles';
export { pieces } from '../../../../apps/good-call/src/lib/phones';
export { asks, find, findable, helpCards, helpFor, type Findable, type Help } from '../../../../apps/good-call/src/lib/find';
export { IDEAS, round, saying, typing } from '../../../../apps/good-call/src/lib/ideas';
export { also, OPENINGS } from '../../../../apps/good-call/src/lib/also';
export { AREAS, factsOf, finders, isOnGovUk, KINDS, opportunities, servicesIn, WORKS, type Area, type Kind, type Opportunity, type Work } from '../../../../apps/good-call/src/lib/opportunities';
export { AT_ONCE, howMany, matching, tagOf, worksIn } from '../../../../apps/good-call/src/lib/openings';
export { KIND_LOOK } from '../../../../apps/good-call/src/lib/kind-look';
export { SCAM_GROUPS, SCAM_READERS, SCAMS_CHECKED, scams, scamSources, type Scam, type ScamGroup, type ScamReader } from '../../../../apps/good-call/src/lib/scam-library';
export { care, COMMUNITY_AGE, rules, starters } from '../../../../apps/good-call/src/lib/community';
export {
  chartValue,
  describe,
  gameOf,
  games,
  gamesIn,
  isWords,
  LEVELS,
  levels,
  mixed,
  mockText,
  setWords,
  spoken,
  type CheckQuestion,
  type ChoiceQuestion,
  type Figure,
  type Game,
  type GameId,
  type HazardQuestion,
  type Level,
  type OrderQuestion,
  type Picture as GamePicture,
  type Question as GameQuestion,
  type RotaQuestion,
  type SpaceWord,
} from '../../../../apps/good-call/src/lib/games/index';
export { challengeOf, cleanGames, dueSkills, emptyGames, explain, GAMES_KEY, howTo, levelOf, mixGames, Round, roundUp, setLevel, wraps, type Feedback, type GamesRecord, type Play } from '../../../../apps/good-call/src/lib/games/practice';
export { challengeScore, finished, sittings } from '../../../../apps/good-call/src/lib/games/sittings';
export { article as articlePick, challengeText, chosen, featured, game as gamePick, opening as openingPick, type Card as WeekCard } from '../../../../apps/good-call/src/lib/spotlight';
export { weekKey } from '../../../../apps/good-call/src/lib/week';
export { takeaways } from '../../../../apps/good-call/src/lib/takeaways';
export { figureSvg } from '../../../../apps/good-call/src/lib/games/figures';
export { checkPost, MAX_POST, type FilterResult } from '../../../../apps/good-call/src/lib/post-filter';

import drawings from '../../../../apps/good-call/src/data/character-art.json';

/** A character's drawing: SVG parts in a 200 by 200 box. */
export const characterArt = drawings as Record<string, string>;
export { isPrivate } from '../../../../apps/good-call/src/lib/private';
export { answeredAgain, answeredFirst, cleanRecaps, emptyRecaps, finishedRecap, forgotten, RECAP_KEY, recapEnd, recapOf, recapOrder, recapWords, type Due, type Recaps } from '../../../../apps/good-call/src/lib/recap';
