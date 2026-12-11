// The website's own rules, used here as they are (Metro watches apps/good-call/src),
// so the app and the website can never disagree about points, streaks, achievements,
// the daily goal, calendar reminders or the age groups that decide which courses show.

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
