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
export { iconOf, moduleIcon } from '../../../../apps/good-call/src/lib/module-icons';
export { keyNow } from '../../../../apps/good-call/src/lib/moved';
export { groupIcon, wall, type Tile as WallTile } from '../../../../apps/good-call/src/lib/explore';
export { greeting, skies, skyArt, skyAt, SUN_BOX, sunArt, VIEW_BOX, type Sky } from '../../../../apps/good-call/src/lib/sky';
export { art, spaceArt } from '../../../../apps/good-call/src/lib/space-art';
export { closingSoon, daysUntil, pickOfDay, timeLeft } from '../../../../apps/good-call/src/lib/today';
export { lessons, nextSteps, stages, type Stage } from '../../../../apps/good-call/src/lib/journey';
export { groupSlug, SITE_NAME, TAGLINE, type SetId } from '../../../../apps/good-call/src/lib/site';
export { channels, isSection, SECTIONS, spaceOf, spaces, type Channel, type ChannelId, type Space, type SpaceId } from '../../../../apps/good-call/src/lib/spaces';
export { articles, articlesIn, minutesToRead, type Article } from '../../../../apps/good-call/src/lib/articles';
export { AREAS, factsOf, finders, isOnGovUk, KINDS, opportunities, servicesIn, WORKS, type Area, type Kind, type Opportunity, type Work } from '../../../../apps/good-call/src/lib/opportunities';
export { AT_ONCE, howMany, matching, tagOf, worksIn } from '../../../../apps/good-call/src/lib/openings';
export { KIND_LOOK } from '../../../../apps/good-call/src/lib/kind-look';
export { SCAM_GROUPS, SCAM_READERS, SCAMS_CHECKED, scams, scamSources, type Scam, type ScamGroup, type ScamReader } from '../../../../apps/good-call/src/lib/scam-library';
export { care, COMMUNITY_AGE, rules, starters } from '../../../../apps/good-call/src/lib/community';
export {
  describe,
  gameOf,
  games,
  LEVELS,
  levels,
  spoken,
  type CheckQuestion,
  type ChoiceQuestion,
  type Figure,
  type Game,
  type GameId,
  type Level,
  type OrderQuestion,
  type Question as GameQuestion,
  type RotaQuestion,
} from '../../../../apps/good-call/src/lib/games/index';
export { cleanGames, dueSkills, emptyGames, explain, GAMES_KEY, howTo, levelOf, Round, roundUp, setLevel, wraps, type Feedback, type GamesRecord } from '../../../../apps/good-call/src/lib/games/practice';
export { figureSvg } from '../../../../apps/good-call/src/lib/games/figures';
export { checkPost, MAX_POST, type FilterResult } from '../../../../apps/good-call/src/lib/post-filter';

import drawings from '../../../../apps/good-call/src/data/character-art.json';
import cast from '../../../../apps/good-call/src/data/cast-art.json';

/** A character's drawing: SVG parts in a 200 by 200 box. */
export const characterArt = drawings as Record<string, string>;

/** The people on Search, drawn the same way. Nobody can choose one, so a learner's own character is never on anything else. */
export const castArt = cast as Record<string, string>;
