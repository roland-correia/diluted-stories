// What to say about the two things to play that aren't one game: the day's mix and the
// week's challenge. The website's pages and the app's screens both use these words.

import { POINTS } from '../game';

export interface Sitting {
  id: 'mix' | 'challenge';
  name: string;
  blurb: string;
  why: string;
  /** What finishing it earns, left out for anyone who has turned points off. */
  earns: string;
  tips: string[];
}

export const sittings: Record<Sitting['id'], Sitting> = {
  mix: {
    id: 'mix',
    name: 'Mix',
    blurb: 'Five questions about work and money, each a different kind.',
    why: 'Mixing the kinds is harder than doing one at a time, and it helps you remember for longer.',
    earns: `Finish a mix to collect ${POINTS.dailyMix} points, once a day.`,
    tips: ['Work out which kind of question it is before you start.', 'Read the explanation, even when you were right.', 'A missed day costs nothing. Come back when you can.'],
  },
  challenge: {
    id: 'challenge',
    name: 'Challenge',
    blurb: 'Six questions, from easy to hard, the same for everyone.',
    why: 'There is a new one every Monday, on a different subject.',
    earns: `It earns ${POINTS.weeklyChallenge} points.`,
    tips: ['Your first go is the one that is kept.', 'Read the explanation, even when you were right.', 'You can play it again, or try the full game.'],
  },
};

/** What to say when one is finished, before how many points it earned. */
export const finished: Record<Sitting['id'], { text: string; earned: string }> = {
  mix: { text: "Today's mix is done.", earned: `It earns ${POINTS.dailyMix} points, once a day.` },
  challenge: { text: "This week's challenge is done.", earned: `It earns ${POINTS.weeklyChallenge} points, once a week.` },
};

/** On the challenge's own page, once it has been done this week. */
export const challengeScore = ({ right, of }: { right: number; of: number }): string => `You got ${right} of ${of}. There is a new one on Monday, and you can play this one again.`;
