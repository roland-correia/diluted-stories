// The games: practice for employers' tests and the first weeks of a job, for money, for the
// people around you and for keeping children safe. Each one copies the real task, because
// practice mostly improves the thing you practise (src/lib/articles.ts, "What practice can
// do for employers' tests", lists the research).
//
// The website and the app run this same code, so a game is the same on both.
//   types.ts      what a question is made of
//   patterns, numbers, checking, rota, budget, deals, payslip,
//   odds, profit, charts, stopping, upkeep, trades, code, fridge, watts made fresh each time, from a seed
//   reading, inbox, customers, interview, emails, detective,
//   signals, fairness, safety, reframe, rescue, founder, labels,
//   headlines, theory, signs, pitch, handover, priority,
//   repairs, hazards                                             written, with a reason for every answer
//   stories                                                      written, and each choice changes what comes next
//   words                                                        the key words from the modules
//   practice.ts   what to ask next, how hard, and what comes back
//   record.ts     what is kept on the device
//   figures.ts    the drawings

import { sets } from '../site';
import type { SpaceId } from '../spaces';
import { budgetLevels, budgetSkills, makeBudget } from './budget';
import { chartInWords, chartsLevels, chartsSkills, makeChart } from './charts';
import { checkLevels, checkSkills, makeCheck } from './checking';
import { codeLevels, codeSkills, makeCode } from './code';
import { customerBank, customerSkills } from './customers';
import { dealLevels, dealSkills, makeDeal } from './deals';
import { detectiveBank, detectiveSkills } from './detective';
import { emailBank, emailSkills } from './emails';
import { fairnessBank, fairnessSkills } from './fairness';
import { founderBank, founderSkills } from './founder';
import { wattLevels, wattSkills, makeWatts } from './watts';
import { fridgeLevels, fridgeSkills, makeFridge } from './fridge';
import { handoverBank, handoverSkills } from './handover';
import { hazardsBank, hazardsSkills } from './hazards';
import { headlinesBank, headlinesSkills } from './headlines';
import { inboxBank, inboxSkills } from './inbox';
import { interviewChoices, interviewOrders, interviewSkills } from './interview';
import { labelsBank, labelsSkills } from './labels';
import { numberLevels, numberSkills, makeNumber } from './numbers';
import { makeOdds, oddsLevels, oddsSkills } from './odds';
import { describe, makePattern, patternLevels, patternSkills } from './patterns';
import { makePayslip, payslipLevels, payslipSkills } from './payslip';
import { pitchBank, pitchSkills } from './pitch';
import { priorityBank, prioritySkills } from './priority';
import { makeProfit, profitLevels, profitSkills } from './profit';
import { randomFrom } from './random';
import { readingBank, readingSkills } from './reading';
import { reframeBank, reframeSkills } from './reframe';
import { repairsBank, repairsSkills } from './repairs';
import { rescueChoices, rescueOrders, rescueSkills } from './rescue';
import { makeRota, rotaLevels, rotaSkills } from './rota';
import { safetyBank, safetySkills } from './safety';
import { signalBank, signalSkills } from './signals';
import { signQuestion, signs, signsSkills } from './signs';
import { makeStopping, stoppingLevels, stoppingSkills } from './stopping';
import { storiesBank, storySkills } from './stories';
import { theoryBank, theorySkills } from './theory';
import { makeTrade, tradesLevels, tradesSkills } from './trades';
import type { ChoiceQuestion, GameId, Level, Question } from './types';
import { makeUpkeep, upkeepLevels, upkeepSkills } from './upkeep';
import { isWords, makeWord, wordSkills } from './words';

export * from './types';
export { chartInWords, chartValue } from './charts';
export { describe } from './patterns';
export { randomFrom } from './random';
export { isWords, setWords, type SpaceWord } from './words';

export interface Game {
  id: GameId;
  name: string;
  /** The space it is in. */
  space: SpaceId;
  /** The day it was added: new games are shown first on Home for a while. */
  added: string;
  /** What you do, in one line. */
  blurb: string;
  /** Where it comes up in real life. */
  why: string;
  /** How to do it well: shown before the first question. */
  tips: string[];
  /** The module it goes with: its key in src/lib/site.ts. The word games go with a whole space. */
  module?: string;
  /** Whether it is about the parts of the car in the garage. */
  garage?: boolean;
  /** A 24 x 24 line icon. */
  icon: string;
  skills: Record<string, string>;
  /** Questions in a round. */
  round: number;
  /** Seconds a question, against the clock. Our own limits, not any employer's. */
  seconds: number;
  /** A full practice test: how many questions from each game, how long it lasts and what passes. */
  mock?: { from: Partial<Record<GameId, number>>; seconds: number; pass: number };
  /** Where its facts come from, read on the day it was added. */
  sources?: { name: string; url: string }[];
}

const words = (space: SpaceId, icon: string): Game => ({
  id: `words-${space}`,
  name: 'Words',
  space,
  added: '2026-12-31',
  blurb: 'Bring back the key words from the modules here.',
  why: 'Trying to remember something helps it stay with you, more than reading it again.',
  tips: ['Say the answer in your head before you look at the choices.', 'If you guess, read the meaning twice.', 'Come back in a few days. A little forgetting is part of it.'],
  icon,
  skills: Object.fromEntries(Object.entries(sets).filter(([, set]) => set.space === space).map(([id, set]) => [id, set.name])),
  round: 5,
  seconds: 30,
});
const WORDS_ICON = '<path d="M4 7.5C4 6.1 5.1 5 6.5 5h11C18.9 5 20 6.1 20 7.5v6c0 1.4-1.1 2.5-2.5 2.5H11l-4 3.5V16h-.5C5.1 16 4 14.9 4 13.5z"/><path d="M9.2 13l2.8-6 2.8 6M10.2 11h3.6"/>';

export const games: Game[] = [
  {
    id: 'patterns',
    name: 'Patterns',
    space: 'work',
    added: '2026-12-26',
    blurb: 'Spot the rule in a row of shapes, then find the one that follows.',
    why: 'Abstract reasoning tests ask this. They look at how you find a rule, not what you already know.',
    tips: ['Follow one thing at a time: number, shading, shape, direction.', 'Say the rule in words before you look at the answers.', 'If two are left, check which one breaks the rule.'],
    module: 'work-tests/tests',
    icon: '<circle cx="5.5" cy="12" r="2.5"/><rect x="10" y="9.5" width="5" height="5" rx="0.8"/><path d="M19.5 9.2l2.6 5h-5.2z"/>',
    skills: patternSkills,
    round: 5,
    seconds: 60,
  },
  {
    id: 'numbers',
    name: 'Numbers',
    space: 'work',
    added: '2026-12-26',
    blurb: 'Pay, discounts, averages and tables: the sums that come up at work.',
    why: 'Numerical reasoning tests use these, and so do rotas, orders and payslips.',
    tips: ['Use a calculator and paper if you like. Many tests allow both.', 'Work out what is being asked before you touch the numbers.', 'Check that the size of your answer makes sense.'],
    module: 'work-tests/tests',
    icon: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 7.5h7M8.7 12h.1M12 12h.1M15.3 12h.1M8.7 16h.1M12 16h.1M15.3 16h.1"/>',
    skills: numberSkills,
    round: 5,
    seconds: 90,
  },
  {
    id: 'checking',
    name: 'Checking',
    space: 'work',
    added: '2026-12-26',
    blurb: 'Compare a record with its copy, and find what was typed wrongly.',
    why: 'Error checking tests are common for office and data entry jobs, and one wrong digit can send a payment to the wrong place.',
    tips: ['Check in small chunks, two or three characters at a time.', 'Look at the middle and end of words, not just the start.', 'Slow is smooth: one careful look beats two quick ones.'],
    module: 'work-tests/public',
    icon: '<rect x="4" y="4" width="11" height="14" rx="2"/><path d="M7 8h5M7 11.5h3"/><circle cx="15.5" cy="14.5" r="3.6"/><path d="M18.2 17.2L21 20"/>',
    skills: checkSkills,
    round: 5,
    seconds: 50,
  },
  {
    id: 'reading',
    name: 'Reading',
    space: 'work',
    added: '2026-12-26',
    blurb: 'Read a short passage, then decide what it really says.',
    why: 'Verbal reasoning tests use this. It also helps with contracts, policies and long emails.',
    tips: ['Go only by the passage, even if you know better.', '"Can\'t tell" means it does not say, not that you are unsure.', 'Watch for some, most, all, only and unless.'],
    module: 'work-tests/tests',
    icon: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/><path d="M15 9.5l1.2 1.2 2-2.4"/>',
    skills: readingSkills,
    round: 5,
    seconds: 45,
  },
  {
    id: 'rota',
    name: 'Rota',
    space: 'work',
    added: '2026-12-26',
    blurb: 'Work out who covers which day, from a handful of clues.',
    why: 'Planning a real week means fitting people around leave, college and each other. Logic tests ask for the same thinking.',
    tips: ['Start with the clue that rules out the most.', 'Mark the days somebody cannot do. What is left is often the answer.', 'Stuck? Ask for a step. It shows you which clue to use.'],
    module: 'administrator/priorities',
    icon: '<rect x="3.5" y="5" width="17" height="15" rx="2.2"/><path d="M3.5 10h17M9.2 10v10M14.9 10v10M8 3.2v3M16 3.2v3"/>',
    skills: rotaSkills,
    round: 3,
    seconds: 180,
  },
  {
    id: 'inbox',
    name: 'Priorities',
    space: 'work',
    added: '2026-12-26',
    blurb: 'Too much to do? Put the jobs in the order you would do them.',
    why: 'In-tray exercises ask this, and so does every busy morning.',
    tips: ['Could anyone be hurt? That goes first.', 'Look for real times, not loud words.', 'Ask who is stuck until you act.'],
    module: 'work-tests/in-tray',
    icon: '<path d="M4 13.5l2.6-8c.2-.6.8-1 1.4-1h8c.6 0 1.2.4 1.4 1l2.6 8v4.7c0 .7-.6 1.3-1.3 1.3H5.3c-.7 0-1.3-.6-1.3-1.3z"/><path d="M4 13.5h4.5l1.2 2.3h4.6l1.2-2.3H20"/>',
    skills: inboxSkills,
    round: 4,
    seconds: 60,
  },
  {
    id: 'customers',
    name: 'Complaints',
    space: 'work',
    added: '2026-12-26',
    blurb: 'Someone is unhappy. Choose what to say, and see where it goes.',
    why: 'Judgement tests and interviews both ask how you deal with people who are upset.',
    tips: ['Hear the person before you fix the problem.', 'Say what happens next, and when.', 'You can be kind and still say no.'],
    module: 'customer-service/complaints',
    icon: '<path d="M4 6.2C4 5 5 4 6.2 4h11.6C19 4 20 5 20 6.2v7.6c0 1.2-1 2.2-2.2 2.2H11l-4.5 4v-4h-.3C5 16 4 15 4 13.8z"/><path d="M9 11.3c.8.9 1.8 1.4 3 1.4s2.2-.5 3-1.4M9.3 8h.1M14.7 8h.1"/>',
    skills: customerSkills,
    round: 6,
    seconds: 45,
  },
  {
    id: 'interview',
    name: 'Answers',
    space: 'work',
    added: '2026-12-26',
    blurb: 'Put interview answers together, and find what is missing.',
    why: 'The STAR method is a clear way to answer "Tell me about a time when". It gets easier with practice.',
    tips: ['STAR stands for Situation, Task, Action, Result.', 'Say "I", not "we", for what you did.', 'Finish with what changed and what you learned.'],
    module: 'interview/opening',
    icon: '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
    skills: interviewSkills,
    round: 5,
    seconds: 45,
  },
  {
    id: 'emails',
    name: 'Emails',
    space: 'work',
    added: '2026-12-31',
    blurb: 'Choose the line that gets the right thing done.',
    why: 'Most jobs run on short messages, and nobody teaches you how to write them.',
    tips: ['Put what you need at the top.', 'Say when you need it by.', 'Read it as if you were the person getting it.'],
    module: 'administrator/people',
    icon: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',
    skills: emailSkills,
    round: 5,
    seconds: 45,
  },
  words('work', WORDS_ICON),

  // ---------------------------------------------------------------- money
  {
    id: 'budget',
    name: 'Budget',
    space: 'money',
    added: '2026-12-31',
    blurb: 'Bills, savings and what is left: make the money last.',
    why: 'These are the sums behind every plan for your money. A few minutes now saves a bad week later.',
    tips: ['Take off the bills first, and spend from what is left.', 'Turn everything into the same length of time: a week, or a month.', 'Use a calculator. You would in real life.'],
    module: 'budgeting/planning',
    icon: '<rect x="3.5" y="6.5" width="17" height="12.5" rx="2.5"/><path d="M3.5 10.5h17"/><path d="M15 15h2.5"/><path d="M7 6.5V5.2c0-.7.6-1.2 1.3-1.2h7.4c.7 0 1.3.5 1.3 1.2v1.3"/>',
    skills: budgetSkills,
    round: 5,
    seconds: 90,
  },
  {
    id: 'deals',
    name: 'Deals',
    space: 'money',
    added: '2026-12-31',
    blurb: 'Work out what an offer really costs.',
    why: 'Shops, phone companies and lenders all choose which number to show you. This is practice at finding the others.',
    tips: ['Ask what it costs in all, not what it costs a month.', 'Look for fees, and for what happens at the end.', 'An offer on something you don\'t need is not a saving.'],
    module: 'budgeting/borrowing',
    icon: '<path d="M4 11.5V5.5C4 4.7 4.7 4 5.5 4h6L20 12.5 12.5 20z"/><circle cx="8.3" cy="8.3" r="1.2"/><path d="M10.5 14.5l4-4"/>',
    skills: dealSkills,
    round: 5,
    seconds: 100,
  },
  {
    id: 'payslip',
    name: 'Payslip',
    space: 'money',
    added: '2026-12-31',
    blurb: 'Pay, tax, holiday and hours: is it right?',
    why: 'Mistakes in pay are common, and the person most likely to notice is you.',
    tips: ['Keep your own note of the hours you work.', 'Gross is before anything comes off. Net is what you get.', 'The minimum wage goes by age, and changes every April.'],
    module: 'rights/pay',
    icon: '<path d="M6 3.5h12v17l-2.4-1.5-2.4 1.5L12 19.7l-1.2.8-2.4-1.5L6 20.5z"/><path d="M9 8h6M9 11.5h6M9 15h3"/>',
    skills: payslipSkills,
    round: 5,
    seconds: 90,
    sources: [
      { name: 'GOV.UK, National Minimum Wage rates', url: 'https://www.gov.uk/national-minimum-wage-rates' },
      { name: 'GOV.UK, Income Tax rates', url: 'https://www.gov.uk/income-tax-rates' },
      { name: 'GOV.UK, Holiday entitlement', url: 'https://www.gov.uk/holiday-entitlement-rights' },
    ],
  },
  {
    id: 'detective',
    name: 'Detective',
    space: 'money',
    added: '2026-12-31',
    blurb: 'Real, or a scam? Weigh up the clues.',
    why: 'Scams work by rushing you. Practice makes the signs quicker to see, and some of these are genuine, so you have to look.',
    tips: ['Ask what it wants from you.', 'A rush is a reason to slow down.', 'If you can\'t tell, check it another way.'],
    module: 'scams/tricks',
    icon: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/><path d="M8.3 10.7l1.6 1.6 3-3.4"/>',
    skills: detectiveSkills,
    round: 5,
    seconds: 45,
    sources: [
      { name: 'Stop! Think Fraud', url: 'https://stopthinkfraud.campaign.gov.uk/' },
      { name: 'Stop Scams UK, 159', url: 'https://stopscamsuk.org.uk/159' },
      { name: 'FCA, Firm Checker', url: 'https://www.fca.org.uk/consumers/fca-firm-checker' },
    ],
  },
  {
    id: 'odds',
    name: 'Odds',
    space: 'money',
    added: '2026-12-31',
    blurb: 'What a bet, a spin or a mystery box really costs.',
    why: 'Games and betting apps show you the win. These sums show you the rest.',
    tips: ['Turn gems and coins into real money first.', 'What came before never changes what comes next.', 'Count everything that went in, not only what came out.'],
    module: 'earning/betting',
    icon: '<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 9h.1M15 9h.1M12 12h.1M9 15h.1M15 15h.1"/>',
    skills: oddsSkills,
    round: 5,
    seconds: 80,
    sources: [
      { name: 'Gambling Commission, Young People and Gambling 2026', url: 'https://www.gamblingcommission.gov.uk/report/young-people-and-gambling-2026-official-statistics' },
      { name: 'NHS, Help for problems with gambling', url: 'https://www.nhs.uk/live-well/addiction-support/gambling-addiction/' },
    ],
  },
  {
    id: 'pitch',
    name: 'Pitch',
    space: 'money',
    added: '2027-01-01',
    blurb: 'Adverts for getting rich. Name the trick in each one.',
    why: 'They all use the same few tricks. Once you have named one, it stops working on you.',
    tips: ['Ask what you would really be buying.', 'Look for who is missing: everybody that it did not work for.', 'Some of these are fair, so read each one.'],
    module: 'earning/gurus',
    icon: '<path d="M4 10.5v3.5a1 1 0 0 0 1 1h2.5l8.5 4V5.5L7.5 9.5H5a1 1 0 0 0-1 1zM8.5 15.3l1 4.2h2.3"/><path d="M19 9.5a4 4 0 0 1 0 5.5"/>',
    skills: pitchSkills,
    round: 5,
    seconds: 45,
    sources: [
      { name: 'ASA, Adverts for ways to make money', url: 'https://www.asa.org.uk/news/money-making-courses-stick-to-the-facts.html' },
      { name: 'FCA, People who give money advice online', url: 'https://www.fca.org.uk/news/press-releases/fca-warns-investors-cfds-risk-losing-out-protections' },
      { name: 'Citizens Advice, Getting your money back', url: 'https://www.citizensadvice.org.uk/consumer/somethings-gone-wrong-with-a-purchase/getting-your-money-back-if-you-paid-by-card-or-paypal/' },
    ],
  },
  {
    id: 'trades',
    name: 'Trades',
    space: 'money',
    added: '2027-01-01',
    blurb: 'The sums about day trading that the videos leave out.',
    why: 'You see the wins. Fees, losses and borrowed money are where most people lose, and you can work them out.',
    tips: ['Count what it costs before you count what you make.', 'Ask for the whole week, and not the best day.', 'A fall takes a bigger rise to put right.'],
    module: 'earning/trading',
    icon: '<path d="M7 4.5v3M7 15v4.5M17 4.5v4.5M17 16.5v3"/><rect x="4.7" y="7.5" width="4.6" height="7.5" rx="1"/><rect x="14.7" y="9" width="4.6" height="7.5" rx="1"/>',
    skills: tradesSkills,
    round: 5,
    seconds: 90,
    sources: [
      { name: 'Chague, De-Losso and Giovannetti, Day trading for a living?', url: 'https://ideas.repec.org/p/spa/wpaper/2019wpecon47.html' },
      { name: 'Barber and others, The cross-section of speculator skill', url: 'https://ideas.repec.org/a/eee/finmar/v18y2014icp1-24.html' },
    ],
  },
  words('money', WORDS_ICON),

  // ---------------------------------------------------------------- relationships
  {
    id: 'signals',
    name: 'Signals',
    space: 'relationships',
    added: '2026-12-31',
    blurb: 'Read the moment, and choose what to do next.',
    why: 'Most of what people tell us isn\'t said out loud. Noticing it is a skill, and it grows with practice.',
    tips: ['Look at what they do, not only what they say.', 'If it isn\'t clearly a yes, treat it as a no.', 'There is often more than one kind answer. Look for the clearest.'],
    module: 'consent/touch',
    icon: '<path d="M12 19s-6-3.7-6-8.5A3.4 3.4 0 0 1 12 8.3a3.4 3.4 0 0 1 6 2.2C18 15.3 12 19 12 19z"/><path d="M3.5 7.5c.4-1.6 1.3-2.9 2.6-3.8M20.5 7.5c-.4-1.6-1.3-2.9-2.6-3.8"/>',
    skills: signalSkills,
    round: 5,
    seconds: 45,
  },
  words('relationships', WORDS_ICON),

  // ---------------------------------------------------------------- wellbeing
  {
    id: 'reframe',
    name: 'Reframe',
    space: 'wellbeing',
    added: '2026-12-31',
    blurb: 'A harsh thought turns up. Find a fairer way to see it.',
    why: 'Harsh thoughts arrive fast, and feel true. Checking them is a skill, and it gets quicker with practice.',
    tips: ['Look for the answer that is true, not the most cheerful.', 'Watch out for always, never and everyone.', 'If a thought keeps coming back and won\'t let go, talk to someone about it.'],
    module: 'mind/thoughts',
    icon: '<path d="M4 6.2C4 5 5 4 6.2 4h11.6C19 4 20 5 20 6.2v7.6c0 1.2-1 2.2-2.2 2.2H11l-4.5 4v-4h-.3C5 16 4 15 4 13.8z"/><path d="M9 9.2a3.2 3.2 0 0 1 5.7-1M15 10.800a3.2 3.2 0 0 1-5.7 1M15 6.500v1.900h-1.900M9 13.500v-1.900h1.9"/>',
    skills: reframeSkills,
    round: 5,
    seconds: 45,
    sources: [
      { name: 'NHS, Reframing unhelpful thoughts', url: 'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/reframing-unhelpful-thoughts/' },
    ],
  },
  {
    id: 'rescue',
    name: 'Rescue',
    space: 'wellbeing',
    added: '2026-12-31',
    blurb: 'Someone needs help now. What do you do, and in what order?',
    why: 'In an emergency there is no time to look it up. Going over it when you are calm helps you to remember.',
    tips: ['In an emergency, call 999, or your own country\'s number.', 'Check that it is safe for you before you help.', 'This is practice. Do a first aid class too, if you can.'],
    module: 'aid/collapse',
    icon: '<path d="M8.5 7V5.500C8.5 4.7 9.2 4 10 4h4c.8 0 1.5.7 1.5 1.500V7"/><rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><path d="M12 10v6.500M8.8 13.200h6.5"/>',
    skills: rescueSkills,
    round: 5,
    seconds: 45,
    sources: [
      { name: 'St John Ambulance, First aid advice', url: 'https://www.sja.org.uk/first-aid-advice/' },
      { name: 'London Fire Brigade, Water survival and rescue', url: 'https://www.london-fire.gov.uk/safety/water-safety/survival-and-rescue' },
      { name: 'NHS, Burns and scalds', url: 'https://www.nhs.uk/conditions/burns-and-scalds/' },
    ],
  },
  words('wellbeing', WORDS_ICON),

  // ---------------------------------------------------------------- living
  {
    id: 'stories',
    name: 'Stories',
    space: 'living',
    added: '2027-01-01',
    blurb: 'Five choices, and each one changes what happens next.',
    why: 'In real life, one small choice leads to the next. Here you can take the wrong turn, and try it again.',
    tips: ['There is usually more than one way through.', 'Look at what you have left before you choose.', 'Play it twice, and choose differently the second time.'],
    module: 'health/urgent',
    icon: '<circle cx="5.5" cy="12" r="2"/><path d="M7.5 12H11c3 0 2.5-5.5 5.5-5.5M11 12c3 0 2.5 5.5 5.5 5.5"/><circle cx="18.5" cy="6.5" r="2"/><circle cx="18.5" cy="17.5" r="2"/>',
    skills: storySkills,
    round: 5,
    seconds: 60,
    sources: [
      { name: 'NHS, Meningitis', url: 'https://www.nhs.uk/conditions/meningitis/' },
      { name: 'GOV.UK, Entry rules for Spain', url: 'https://www.gov.uk/foreign-travel-advice/spain/entry-requirements' },
      { name: 'GOV.UK, Get a passport urgently', url: 'https://www.gov.uk/get-a-passport-urgently' },
      { name: 'GOV.UK, Tenancy deposits', url: 'https://www.gov.uk/tenancy-deposit-protection' },
      { name: 'Cifas, Money mules', url: 'https://www.cifas.org.uk/dont-be-fooled' },
      { name: 'The Highway Code, rule 286', url: 'https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287' },
    ],
  },
  {
    id: 'fridge',
    name: 'Fridge',
    space: 'living',
    added: '2027-01-01',
    blurb: 'Eat it, freeze it or bin it?',
    why: 'Knowing the dates stops you getting ill, and stops you throwing money away.',
    tips: ['"Use by" is about safety. "Best before" isn\'t.', 'Your nose can\'t find the germs that make you ill.', 'Count the days from when it was cooked, opened or defrosted.'],
    module: 'kitchen/dates',
    icon: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 10h12M9 6v1.6M9 13v3"/>',
    skills: fridgeSkills,
    round: 6,
    seconds: 45,
    sources: [
      { name: 'Food Standards Agency, Chilling, freezing and defrosting', url: 'https://www.gov.uk/government/publications/how-to-chill-freeze-and-defrost-food-safely/how-to-chill-freeze-and-defrost-food-safely' },
      { name: 'Food Standards Agency, Cooking and leftovers', url: 'https://www.gov.uk/government/publications/cooking-your-food/cooking-your-food' },
      { name: 'Food Standards Agency, Rice, dates and the sniff test', url: 'https://www.gov.uk/government/publications/home-food-fact-checker/home-food-fact-checker' },
    ],
  },
  {
    id: 'watts',
    name: 'Watts',
    space: 'living',
    added: '2027-01-01',
    blurb: 'What does it cost to leave it on?',
    why: 'Once you can read a label and a bill, you know what to turn off first.',
    tips: ['A unit is 1,000 watts for one hour.', 'Minutes first: 6 minutes is a tenth of an hour.', 'It takes both: a lot of watts, and a lot of time.'],
    module: 'planet/energy',
    icon: '<path d="M9 3.5V8M15 3.5V8M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0zM12 17v3.5"/>',
    skills: wattSkills,
    round: 6,
    seconds: 60,
    sources: [
      { name: 'Ofgem, Energy price cap and standing charges explained', url: 'https://www.ofgem.gov.uk/information-consumers/energy-advice-households/energy-price-cap-explained' },
      { name: 'Ofgem, Energy price cap unit rates and standing charges', url: 'https://www.ofgem.gov.uk/information-consumers/energy-advice-households/energy-price-cap-unit-rates-and-standing-charges' },
    ],
  },
  words('living', WORDS_ICON),

  // ---------------------------------------------------------------- business
  {
    id: 'profit',
    name: 'Profit',
    space: 'business',
    added: '2026-12-31',
    blurb: 'Prices, costs and stalls: are you making any money?',
    why: 'Many small businesses are busy and still lose money. These are the sums that show you which kind you have.',
    tips: ['Work out the profit on one before you do anything else.', 'A stall, a website and your own time are costs too.', 'Use a calculator. Everybody does.'],
    module: 'starting/pricing',
    icon: '<path d="M4 19.500h16"/><path d="M6.5 16.500v-4M11 16.500V9M15.5 16.500V5.5"/><path d="M18.2 8l1.8-2.500L21.8 8" transform="translate(-1 0)"/>',
    skills: profitSkills,
    round: 5,
    seconds: 90,
  },
  {
    id: 'founder',
    name: 'Founder',
    space: 'business',
    added: '2026-12-31',
    blurb: 'You run it, so you decide. What would you do?',
    why: 'Most first businesses run into the same handful of moments. It is cheaper to meet them here first.',
    tips: ['Ask what you know, and what you are guessing.', 'Try it small before you do it big.', 'If money or friends are involved, write it down.'],
    module: 'starting/testing',
    icon: '<path d="M4.5 9.500V19h15V9.5"/><path d="M3.5 9.500L5.5 5h13l2 4.500a2.1 2.1 0 0 1-4.2 0 2.1 2.1 0 0 1-4.3 0 2.1 2.1 0 0 1-4.3 0 2.1 2.1 0 0 1-4.2 0z"/><path d="M9.5 14.800l1.8 1.7 3.2-3.4"/>',
    skills: founderSkills,
    round: 5,
    seconds: 45,
    sources: [
      { name: 'GOV.UK, Set up a business', url: 'https://www.gov.uk/set-up-business' },
      { name: 'CMA, Fake reviews guidance', url: 'https://www.gov.uk/government/publications/fake-reviews' },
      { name: 'Camuffo and others, A Scientific Approach to Entrepreneurial Decision-Making (2024)', url: 'https://openaccess.city.ac.uk/id/eprint/32437' },
    ],
  },
  words('business', WORDS_ICON),

  // ---------------------------------------------------------------- media
  {
    id: 'labels',
    name: 'Labels',
    space: 'media',
    added: '2026-12-31',
    blurb: 'An advert, an opinion, a report or a joke?',
    why: 'They all look alike in a feed. In the UK, only around half of people could say for sure that a creator\'s advert was one.',
    tips: ['Ask what it wants you to do next.', 'Best, worst, should: words like these are somebody\'s view.', 'Look at who posted it before you decide.'],
    module: 'influence/ads',
    icon: '<path d="M4 6.8C4 5.3 5.3 4 6.8 4h4.7c.7 0 1.4.3 1.9.8l6 6c1.1 1.1 1.1 2.8 0 3.9l-4.7 4.7c-1.1 1.1-2.8 1.1-3.9 0l-6-6c-.5-.5-.8-1.2-.8-1.9z"/><circle cx="8.6" cy="8.6" r="1.3"/><path d="M11.8 14.3l2.5-2.5"/>',
    skills: labelsSkills,
    round: 5,
    seconds: 45,
    sources: [
      { name: 'Advertising Standards Authority, Influencer ads should be clearly labelled (2026)', url: 'https://www.asa.org.uk/news/public-want-influencer-ads-to-be-clearly-labelled-new-research-shows.html' },
      { name: 'GOV.UK, Social media endorsements', url: 'https://www.gov.uk/government/publications/social-media-endorsements-guide-for-influencers/social-media-endorsements-being-transparent-with-your-followers' },
    ],
  },
  {
    id: 'charts',
    name: 'Charts',
    space: 'media',
    added: '2026-12-31',
    blurb: 'It looks twice as big. Is it?',
    why: 'Adverts, news and politicians all use charts, averages and risks. The numbers can be right, and still give you the wrong idea.',
    tips: ['Look at where the scale starts before you look at the bars.', 'When something doubles, ask from what, to what.', 'Use a calculator. Everybody does.'],
    module: 'facts/numbers',
    icon: '<path d="M5 4v15.5h15"/><path d="M8.5 8h9M8.5 12h5M8.5 16h7.5"/>',
    skills: chartsSkills,
    round: 5,
    seconds: 90,
  },
  {
    id: 'headlines',
    name: 'Headlines',
    space: 'media',
    added: '2026-12-31',
    blurb: 'You know what happened. Which headline is fair?',
    why: 'Many people read the headline and nothing else. Knowing how they stretch a story helps you to see it when you don\'t know the facts.',
    tips: ['Check that it has the same numbers in it as the story.', 'Ask what the person really did: said, asked, or "slammed"?', 'If two things go together, one didn\'t have to cause the other.'],
    module: 'facts/sharing',
    icon: '<path d="M4 5.5h12.5V18c0 1.1.9 2 2 2H6c-1.1 0-2-.9-2-2z"/><path d="M16.5 9.5H20.5V18c0 1.1-.9 2-2 2"/><path d="M7 9h6.5M7 12.5h6.5M7 16h4"/>',
    skills: headlinesSkills,
    round: 5,
    seconds: 45,
    sources: [
      { name: 'Full Fact, Misinformation toolkit', url: 'https://fullfact.org/toolkit/getting-started-with-the-misinformation-toolkit/' },
    ],
  },
  words('media', WORDS_ICON),

  // ---------------------------------------------------------------- parenting
  {
    id: 'safety',
    name: 'Safety',
    space: 'parenting',
    added: '2026-12-31',
    blurb: 'A child is hurt or ill. What do you do first?',
    why: 'In a real emergency there is no time to look it up. Going over it when you are calm helps you to remember.',
    tips: ['If you are ever unsure, call 111. If it is an emergency, call 999.', 'Picture your own kitchen, stairs and bathroom.', 'It is practice, not a first aid course. Do one of those too, if you can.'],
    module: 'parent-newborn/safety',
    icon: '<path d="M12 3.5l7 2.8v5.2c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.3z"/><path d="M12 8.5v6.5M8.7 11.7h6.6"/>',
    skills: safetySkills,
    round: 5,
    seconds: 45,
    sources: [
      { name: 'NHS, Baby and toddler safety', url: 'https://www.nhs.uk/baby/first-aid-and-safety/safety/baby-and-toddler-safety/' },
      { name: 'NHS, How to stop a child from choking', url: 'https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-stop-a-child-from-choking/' },
      { name: 'NHS, Burns and scalds', url: 'https://www.nhs.uk/conditions/burns-and-scalds/' },
      { name: 'NHS, High temperature in children', url: 'https://www.nhs.uk/conditions/fever-in-children/' },
      { name: 'NHS, Head injury', url: 'https://www.nhs.uk/conditions/minor-head-injury/' },
      { name: 'NHS, Poisoning', url: 'https://www.nhs.uk/conditions/poisoning/' },
      { name: 'NHS, Safer sleep', url: 'https://www.nhs.uk/baby/caring-for-a-newborn/reduce-the-risk-of-sudden-infant-death-syndrome/' },
      { name: 'Child Accident Prevention Trust, Button batteries', url: 'https://capt.org.uk/button-battery-safety/' },
    ],
  },
  words('parenting', WORDS_ICON),

  // ---------------------------------------------------------------- driving
  {
    id: 'theory',
    name: 'Theory',
    space: 'driving',
    added: '2027-01-01',
    blurb: 'Practise for your theory test, or see how much you remember.',
    why: 'We wrote these from the Highway Code, so they are not the questions in the real test. Learn the rule, and you can answer any question about it.',
    tips: ['Read all of the answers before you choose.', 'When you miss one, read the rule that it came from.', 'Take the free mock tests on GOV.UK as well.'],
    module: 'learner/theory',
    icon: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 8.5l1.2 1.2 2-2.3M8.5 14.5l1.2 1.2 2-2.3M14 9h2M14 15h2"/>',
    skills: theorySkills,
    round: 10,
    seconds: 60,
    mock: { from: { theory: 36, signs: 14 }, seconds: 57 * 60, pass: 43 },
    sources: [
      { name: 'The Highway Code', url: 'https://www.gov.uk/guidance/the-highway-code' },
      { name: 'GOV.UK, Theory test for cars', url: 'https://www.gov.uk/theory-test' },
      { name: 'GOV.UK, Free mock tests', url: 'https://www.gov.uk/take-practice-theory-test' },
      { name: 'Open Government Licence', url: 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/' },
    ],
  },
  {
    id: 'signs',
    name: 'Signs',
    space: 'driving',
    added: '2027-01-01',
    blurb: 'Road signs, lights and lines. What is each one telling you?',
    why: 'Useful on foot and on a bike too, and there are always some in the theory test.',
    tips: ['Circles give orders. Triangles warn you. Rectangles tell you things.', 'A red ring means no. A blue circle means you must.', 'The thickest line on a sign is the road that goes first.'],
    module: 'learner/theory',
    icon: '<path d="M12 4l8 14H4zM12 9.5v4M12 15.8v.1"/>',
    skills: signsSkills,
    round: 8,
    seconds: 30,
    sources: [
      { name: 'The Highway Code, Traffic signs', url: 'https://www.gov.uk/guidance/the-highway-code/traffic-signs' },
      { name: 'Open Government Licence', url: 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/' },
    ],
  },
  {
    id: 'stopping',
    name: 'Stopping',
    space: 'driving',
    added: '2027-01-01',
    blurb: 'How far it takes to stop, and what going faster really saves.',
    why: 'The theory test asks about it. More than that, it shows you what 10 miles an hour can do.',
    tips: ['You move before you brake, so count that too.', 'Double it in the rain. On ice, times it by ten.', 'Think of a car as about 4 metres long.'],
    module: 'rules/gaps',
    icon: '<path d="M4 17a8 8 0 1 1 16 0M12 17l4-5.5M7 17h.1M17 17h.1"/>',
    skills: stoppingSkills,
    round: 5,
    seconds: 75,
    sources: [{ name: 'The Highway Code, rule 126', url: 'https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158' }],
  },
  {
    id: 'hazards',
    name: 'Hazards',
    space: 'driving',
    added: '2027-01-01',
    blurb: 'Watch the road, and spot what is about to go wrong.',
    why: 'It is the other half of the theory test: seeing trouble while there is still time to do something about it.',
    tips: ['Look far ahead, then near, then in between.', 'Ask what each person wants to do next.', 'If you can\'t see round something, think that somebody is there.'],
    module: 'hazards/looking',
    icon: '<path d="M2.8 12S6.3 5.8 12 5.8 21.2 12 21.2 12 17.7 18.2 12 18.2 2.8 12 2.8 12z"/><path d="M12 9v3.4M12 15v.1"/>',
    skills: hazardsSkills,
    round: 6,
    seconds: 45,
    sources: [
      { name: 'The Highway Code, rules 204 to 225', url: 'https://www.gov.uk/guidance/the-highway-code/road-users-requiring-extra-care-204-to-225' },
      { name: 'GOV.UK, Hazard perception test', url: 'https://www.gov.uk/theory-test/hazard-perception-test' },
      { name: 'Crundall, 2016: predicting a hazard', url: 'https://irep.ntu.ac.uk/id/eprint/26275/' },
    ],
  },
  {
    id: 'priority',
    name: 'Priority',
    space: 'driving',
    added: '2027-01-01',
    blurb: 'A junction from above. Who goes first?',
    why: 'At a junction, everybody has to agree on whose turn it is. Once you know, you have time to look.',
    tips: ['Look at the lines across your lane first.', 'At a roundabout, ask who is on the right.', 'Having the right to go is no use if they have not seen you.'],
    module: 'rules/junctions',
    icon: '<path d="M9 21v-6H3M15 21v-6h6M9 3v6H3M15 3v6h6"/><path d="M12 19v-2M12 7V5M5 12h2M17 12h2"/>',
    skills: prioritySkills,
    round: 6,
    seconds: 45,
    sources: [
      { name: 'The Highway Code, Using the road', url: 'https://www.gov.uk/guidance/the-highway-code/using-the-road-159-to-203' },
      { name: 'The Highway Code, General rules', url: 'https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158' },
      { name: 'Open Government Licence', url: 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/' },
    ],
  },
  {
    id: 'repairs',
    name: 'Repairs',
    space: 'driving',
    added: '2027-01-01',
    blurb: 'A noise, a light, a puddle. What is wrong, and can you drive it?',
    why: 'Knowing which ones can wait saves you money. Knowing which ones can\'t may save more than that.',
    tips: ['Ask what changed since it last worked.', 'Red light or brakes: stop first, and think after.', 'Start with whatever is cheapest to check.'],
    module: 'car/warnings',
    garage: true,
    icon: '<path d="M14.5 6.2a4 4 0 0 0-5.2 5.1L3.8 16.8a2 2 0 0 0 2.9 2.9l5.5-5.5a4 4 0 0 0 5.1-5.2l-2.5 2.5-2.4-.5-.5-2.4z"/>',
    skills: repairsSkills,
    round: 6,
    seconds: 45,
    sources: [
      { name: 'The Highway Code, annex 6', url: 'https://www.gov.uk/guidance/the-highway-code/annex-6-vehicle-maintenance-safety-and-security' },
      { name: 'RAC, What is dripping from your car', url: 'https://www.rac.co.uk/drive/advice/know-how/car-leaking-how-to-identify-liquid-dripping-from-your-car-and-what-to-do/' },
      { name: 'RAC, Car maintenance', url: 'https://www.rac.co.uk/drive/advice/car-maintenance/' },
    ],
  },
  {
    id: 'upkeep',
    name: 'Upkeep',
    space: 'driving',
    added: '2027-01-01',
    blurb: 'What a car really costs: fuel, loans, tyres, and a whole year.',
    why: 'The price of the car is the small part. Work out the rest first, and it can\'t surprise you.',
    tips: ['Turn a year into a month: divide by 12.', 'Count both ways on a trip.', 'With a loan, add up all of it before you say yes.'],
    module: 'car/costs',
    icon: '<path d="M3.5 15.5v-3l2-4.5h8l2.5 4.5h1.5a2 2 0 0 1 2 2v1h-3M6 15.5h7.5"/><circle cx="6.5" cy="16.5" r="1.9"/><circle cx="15" cy="16.5" r="1.9"/><path d="M18 4.2a2 2 0 0 0-3 1.7V9M14 7h3M14 9.5h4.5"/>',
    skills: upkeepSkills,
    round: 5,
    seconds: 90,
  },
  words('driving', WORDS_ICON),

  // ---------------------------------------------------------------- skills
  {
    id: 'handover',
    name: 'Handover',
    space: 'skills',
    added: '2027-01-01',
    blurb: 'Would you give this job to AI, check it, or do it yourself?',
    why: 'Knowing when to use AI is worth more than knowing how. Most mistakes start here.',
    tips: ['Ask what happens if it is wrong.', 'Ask if you could tell that it was wrong.', 'If the point is to learn, or to mean it, do it yourself.'],
    module: 'machines/limits',
    icon: '<path d="M4 8.5h11M12 5.5l3 3-3 3M20 15.5H9M12 12.5l-3 3 3 3"/>',
    skills: handoverSkills,
    round: 5,
    seconds: 45,
    sources: [
      { name: 'MIT Sloan, What AI is good and bad at', url: 'https://mitsloan.mit.edu/ideas-made-to-matter/working-definitions/what-is-jagged-ai-frontier' },
      { name: 'Wharton, AI and learning', url: 'https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education' },
    ],
  },
  {
    id: 'code',
    name: 'Code',
    space: 'skills',
    added: '2027-01-01',
    blurb: 'Follow a small program, and say what it does.',
    why: 'It is in plain words, and the thinking is the same in every language. You need it to check what AI builds for you.',
    tips: ['Go one line at a time, and write down X.', '"More than 10" does not include 10.', 'Look for bugs at the edges.'],
    module: 'building/testing',
    icon: '<path d="M8.5 8L4.5 12l4 4M15.5 8l4 4-4 4M13.3 6l-2.6 12"/>',
    skills: codeSkills,
    round: 5,
    seconds: 75,
  },
  words('skills', WORDS_ICON),

  // ---------------------------------------------------------------- equality
  {
    id: 'fairness',
    name: 'Fairness',
    space: 'equality',
    added: '2026-12-31',
    blurb: 'What the law says, and what helps in the moment.',
    why: 'It is hard to think of the right words when something unfair happens in front of you. Having tried before helps.',
    tips: ['Start with the person it happened to.', 'A calm question often works better than an argument.', 'You are not on your own: Acas and others give free advice.'],
    module: 'racism/everyday',
    icon: '<path d="M12 4.5v15M7 19.5h10M5 8h14M5 8l-2.3 5.5a2.7 2.7 0 0 0 4.6 0zM19 8l-2.3 5.5a2.7 2.7 0 0 0 4.6 0z"/>',
    skills: fairnessSkills,
    round: 5,
    seconds: 45,
    sources: [
      { name: 'Acas, Discrimination and the law', url: 'https://www.acas.org.uk/discrimination-and-the-law' },
      { name: 'Acas, Harassment at work', url: 'https://www.acas.org.uk/harassment-at-work' },
      { name: 'Acas, Tribunal time limits', url: 'https://www.acas.org.uk/employment-tribunal-time-limits' },
      { name: 'GOV.UK, Disability rights', url: 'https://www.gov.uk/rights-disabled-person' },
      { name: 'Neighbourhood Watch, The 5Ds', url: 'https://ourwatch.org.uk/5Ds' },
    ],
  },
  words('equality', WORDS_ICON),
];

/** A space's games. */
export const gamesIn = (space: SpaceId): Game[] => games.filter((game) => game.space === space);
/** The day's mix is drawn from these: the practical ones, which suit everybody from 13. */
export const mixed = games.filter((game) => ['work', 'money', 'business'].includes(game.space) && !isWords(game.id));

export const gameOf = (id: GameId): Game => games.find((g) => g.id === id)!;

export const LEVELS: Record<Level, string> = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
export const levels: Level[] = [1, 2, 3];

const made: Partial<Record<GameId, { at: Record<Level, string[]>; make: (skill: string, level: Level, seed: string) => Question }>> = {
  patterns: { at: patternLevels, make: (skill, level, seed) => makePattern(skill, level, randomFrom(seed), seed) },
  numbers: { at: numberLevels, make: (skill, level, seed) => makeNumber(skill, level, randomFrom(seed), seed) },
  checking: { at: checkLevels, make: (skill, level, seed) => makeCheck(skill, level, randomFrom(seed), seed) },
  rota: { at: rotaLevels, make: (skill, level, seed) => makeRota(skill, level, randomFrom(seed), seed) },
  budget: { at: budgetLevels, make: (skill, level, seed) => makeBudget(skill, level, randomFrom(seed), seed) },
  deals: { at: dealLevels, make: (skill, level, seed) => makeDeal(skill, level, randomFrom(seed), seed) },
  payslip: { at: payslipLevels, make: (skill, level, seed) => makePayslip(skill, level, randomFrom(seed), seed) },
  odds: { at: oddsLevels, make: (skill, level, seed) => makeOdds(skill, level, randomFrom(seed), seed) },
  profit: { at: profitLevels, make: (skill, level, seed) => makeProfit(skill, level, randomFrom(seed), seed) },
  charts: { at: chartsLevels, make: (skill, level, seed) => makeChart(skill, level, randomFrom(seed), seed) },
  stopping: { at: stoppingLevels, make: (skill, level, seed) => makeStopping(skill, level, randomFrom(seed), seed) },
  upkeep: { at: upkeepLevels, make: (skill, level, seed) => makeUpkeep(skill, level, randomFrom(seed), seed) },
  watts: { at: wattLevels, make: (skill, level, seed) => makeWatts(skill, level, randomFrom(seed), seed) },
  fridge: { at: fridgeLevels, make: (skill, level, seed) => makeFridge(skill, level, randomFrom(seed), seed) },
  trades: { at: tradesLevels, make: (skill, level, seed) => makeTrade(skill, level, randomFrom(seed), seed) },
  code: { at: codeLevels, make: (skill, level, seed) => makeCode(skill, level, randomFrom(seed), seed) },
};

type Written = { id: string; skill: string; level: Level; build: (seed: string) => Question };
const shuffled = <T>(items: T[], seed: string) => randomFrom(seed).shuffle(items);
/** Written questions with their answers in a new order each time. */
const choices = (bank: ChoiceQuestion[]): Written[] => bank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed) => ({ ...q, options: shuffled(q.options, `${q.id}/${seed}`) }) }));
/** Never shown already in the right order. */
function jumbled(length: number, seed: string): number[] {
  const inOrder = Array.from({ length }, (_, i) => i);
  for (let i = 0; ; i++) {
    const out = shuffled(inOrder, `${seed}/${i}`);
    if (out.some((n, at) => n !== at)) return out;
  }
}

export const written: Partial<Record<GameId, Written[]>> = {
  reading: readingBank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: () => q })),
  inbox: inboxBank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed) => ({ ...q, shown: jumbled(q.items.length, `${q.id}/${seed}`) }) })),
  customers: choices(customerBank),
  emails: choices(emailBank),
  signals: choices(signalBank),
  safety: choices(safetyBank),
  fairness: choices(fairnessBank),
  reframe: choices(reframeBank),
  founder: choices(founderBank),
  labels: choices(labelsBank),
  headlines: choices(headlinesBank),
  theory: choices(theoryBank),
  signs: signs.map((sign) => ({ id: `signs-${sign.id}`, skill: sign.skill, level: sign.level, build: (seed) => signQuestion(sign, seed) })),
  priority: choices(priorityBank),
  repairs: choices(repairsBank),
  // Some are a road that moves, and some a still one with answers.
  hazards: hazardsBank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed) => {
    const made = q.build();
    return made.kind === 'choice' ? { ...made, options: shuffled(made.options, `${q.id}/${seed}`) } : made;
  } })),
  pitch: choices(pitchBank),
  stories: choices(storiesBank),
  // Hand it over, check it, or do it yourself: always in the same order.
  handover: handoverBank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: () => q })),
  rescue: [
    ...rescueOrders.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed: string): Question => ({ ...q, shown: jumbled(q.items.length, `${q.id}/${seed}`) }) })),
    ...choices(rescueChoices),
  ],
  // Scam, genuine or can't tell: always in the same order.
  detective: detectiveBank.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: () => q })),
  interview: [
    ...interviewOrders.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed: string): Question => ({ ...q, shown: jumbled(q.items.length, `${q.id}/${seed}`) }) })),
    // "Which part is missing?" keeps its order: Situation, Task, Action, Result.
    ...interviewChoices.map((q) => ({ id: q.id, skill: q.skill, level: q.level, build: (seed: string): Question => (q.skill === 'missing' ? q : { ...q, options: shuffled(q.options, `${q.id}/${seed}`) }) })),
  ],
};

/** What a full practice test is, in a line. */
export const mockText = ({ mock }: Game): string => `${Object.values(mock!.from).reduce((a, b) => a + b, 0)} questions in ${mock!.seconds / 60} minutes. You need ${mock!.pass}.`;
/** Every question of a full practice test, in a new order each time. */
export function mockOf(game: Game, seed: string): Question[] {
  const r = randomFrom(`mock/${seed}`);
  // A few from every topic, as in the real one: one from each in turn, until there are enough.
  const spread = (list: Written[], n: number) => {
    const topics = r.shuffle([...new Set(list.map((q) => q.skill))]).map((skill) => r.shuffle(list.filter((q) => q.skill === skill)));
    return Array.from({ length: Math.max(...topics.map((topic) => topic.length)) }, (_, i) => topics.flatMap((topic) => topic.slice(i, i + 1))).flat().slice(0, n);
  };
  return r.shuffle(Object.entries(game.mock!.from).flatMap(([from, n]) => spread(written[from as GameId]!, n).map((q) => q.build(seed))));
}

/** The skills a game practises at a level. */
export const skillsAt = (game: GameId, level: Level): string[] => isWords(game) ? wordSkills(game) : [...new Set(made[game]?.at[level] ?? written[game]!.filter((q) => q.level === level).map((q) => q.skill))];

/** A question made fresh from a seed: the same seed is always the same question. */
export function makeQuestion(game: GameId, skill: string, level: Level, seed: string): Question {
  if (isWords(game)) return makeWord(game, skill, level, randomFrom(`${game}/${skill}/${level}/${seed}`), `${game}/${skill}/${level}/${seed}`);
  const maker = made[game];
  if (maker) return maker.make(skill, level, `${game}/${skill}/${level}/${seed}`);
  const pool = written[game]!;
  const fit = pool.filter((q) => q.level === level && q.skill === skill);
  const list = fit.length ? fit : pool.filter((q) => q.level === level);
  return randomFrom(seed).pick(list).build(seed);
}

/** A question in words, to be read aloud: before the answer, then what comes after it. */
export function spoken(q: Question): string[] {
  const out = [...(q.scene ?? [])];
  if (q.table) out.push(q.table.caption + '.', ...q.table.rows.map((row) => `${row.map((cell, i) => (i ? `${q.table!.head[i]}: ${cell}` : cell)).join(', ')}.`));
  if (q.program) out.push(`${q.program.caption}.`, ...q.program.lines.map((line, i) => `Line ${i + 1}: ${line}.`));
  if (q.chart) out.push(...chartInWords(q.chart));
  if (q.chat) out.push(...q.chat.lines.map((line) => `${line.from === 'me' ? 'You' : q.chat!.with.split(',')[0]}: ${line.text}`));
  // A wide picture shows what the scene has already said.
  if (q.picture && !q.picture.wide) out.push(q.picture.says);
  if (q.figures) out.push(...q.figures.items.map((f) => `${describe(f)}.`));
  if (q.kind === 'rota') out.push(...q.clues.map((c) => c.text));
  out.push(q.ask);
  if (q.kind === 'choice') out.push(...q.options.map((o) => `${o.text ?? describe(o.figure!)}.`.replace(/([.!?])\.$/, '$1')));
  if (q.kind === 'check') out.push(...q.rows.map((row) => `${row.label}. Original: ${row.original}. Copy: ${row.copy}.`));
  if (q.kind === 'order') out.push(...q.shown.map((i) => q.items[i].text));
  return out;
}
