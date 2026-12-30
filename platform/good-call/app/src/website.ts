// The website's own rules, used here as they are (Metro watches apps/good-call/src),
// so the app and the website can never disagree about points, streaks, achievements,
// the daily goal, calendar reminders, the age groups that decide which courses show, or
// what is in the spaces: articles, opportunities, the scam library and the community's rules.

export {
  achievements,
  backgrounds,
  bonusBackgrounds,
  currentStreak,
  dayKey,
  defaultCharacter,
  DAILY_GOAL,
  DEFAULT_CAST,
  FALLBACK_NAME,
  formatDuration,
  longestStreak,
  POINTS,
  type Achievement,
  type Character,
  type Facts,
} from '../../../../apps/good-call/src/lib/game';
export { icsText, nextMoments, tomorrowEvening, type Reminder } from '../../../../apps/good-call/src/scripts/ics';
export { DAYS_BETWEEN_EPISODES, seededShuffle } from '../../../../apps/good-call/src/lib/seasons';
export { AGE_BADGE_BOX } from '../../../../apps/good-call/src/lib/cover-svg';
export { AGE_BANDS, ageBadge, ageLabel, ageOf, DEFAULT_AGE } from '../../../../apps/good-call/src/lib/ages';
export { channels, isSection, SECTIONS, spaces, type Channel, type ChannelId, type Space, type SpaceId } from '../../../../apps/good-call/src/lib/spaces';
export { articles, articlesIn, minutesToRead, type Article } from '../../../../apps/good-call/src/lib/articles';
export { finders, KINDS, opportunities, type Kind, type Opportunity } from '../../../../apps/good-call/src/lib/opportunities';
export { SCAM_GROUPS, SCAM_READERS, SCAMS_CHECKED, scams, scamSources, type Scam, type ScamGroup, type ScamReader } from '../../../../apps/good-call/src/lib/scam-library';
export { care, COMMUNITY_AGE, rules, starters } from '../../../../apps/good-call/src/lib/community';
export { checkPost, MAX_POST, type FilterResult } from '../../../../apps/good-call/src/lib/post-filter';
