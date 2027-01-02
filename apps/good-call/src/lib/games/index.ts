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
//   signals, flags, fairness, flaws, safety, reframe, rescue, steps, clinic,
//   founder, labels, headlines, theory, signs, pitch, handover,
//   priority, repairs, hazards                                   written, with a reason for every answer
//   stories                                                      written, and each choice changes what comes next
//   words                                                        the key words from the modules
//   list.ts       every game's name, what it is for and its sources
//   skills.ts     what each one practises
//   shapes.ts     how a game's questions are put together from its file
//   banks.ts      the questions loaded so far, and how one is chosen or made
//   load.ts       one game at a time, for a page of the website
//   index.ts      all of them at once, for the app, the tests and building the website
//   practice.ts   what to ask next, how hard, and what comes back
//   record.ts     what is kept on the device
//   say.ts        questions in words, for listening
//   figures.ts    the drawings

import * as budget from './budget';
import * as charts from './charts';
import * as checking from './checking';
import * as clinic from './clinic';
import * as code from './code';
import * as customers from './customers';
import * as deals from './deals';
import * as detective from './detective';
import * as emails from './emails';
import * as fairness from './fairness';
import * as flags from './flags';
import * as flaws from './flaws';
import * as founder from './founder';
import * as fridge from './fridge';
import * as handover from './handover';
import * as hazards from './hazards';
import * as headlines from './headlines';
import * as inbox from './inbox';
import * as interview from './interview';
import * as labels from './labels';
import * as numbers from './numbers';
import * as odds from './odds';
import * as patterns from './patterns';
import * as payslip from './payslip';
import * as pitch from './pitch';
import * as priority from './priority';
import * as profit from './profit';
import * as reading from './reading';
import * as reframe from './reframe';
import * as repairs from './repairs';
import * as rescue from './rescue';
import * as steps from './steps';
import * as rota from './rota';
import * as safety from './safety';
import * as signals from './signals';
import * as signs from './signs';
import * as stopping from './stopping';
import * as stories from './stories';
import * as theory from './theory';
import * as trades from './trades';
import * as upkeep from './upkeep';
import * as watts from './watts';
import { addBank, writtenIn, type Written } from './banks';
import { shapes } from './shapes';
import type { GameId } from './types';

addBank('patterns', shapes.patterns(patterns));
addBank('numbers', shapes.numbers(numbers));
addBank('checking', shapes.checking(checking));
addBank('rota', shapes.rota(rota));
addBank('budget', shapes.budget(budget));
addBank('deals', shapes.deals(deals));
addBank('payslip', shapes.payslip(payslip));
addBank('odds', shapes.odds(odds));
addBank('profit', shapes.profit(profit));
addBank('charts', shapes.charts(charts));
addBank('stopping', shapes.stopping(stopping));
addBank('upkeep', shapes.upkeep(upkeep));
addBank('watts', shapes.watts(watts));
addBank('fridge', shapes.fridge(fridge));
addBank('trades', shapes.trades(trades));
addBank('code', shapes.code(code));
addBank('reading', shapes.reading(reading));
addBank('inbox', shapes.inbox(inbox));
addBank('customers', shapes.customers(customers));
addBank('emails', shapes.emails(emails));
addBank('signals', shapes.signals(signals));
addBank('safety', shapes.safety(safety));
addBank('fairness', shapes.fairness(fairness));
addBank('flaws', shapes.flaws(flaws));
addBank('flags', shapes.flags(flags));
addBank('reframe', shapes.reframe(reframe));
addBank('founder', shapes.founder(founder));
addBank('labels', shapes.labels(labels));
addBank('headlines', shapes.headlines(headlines));
addBank('theory', shapes.theory(theory));
addBank('signs', shapes.signs(signs));
addBank('priority', shapes.priority(priority));
addBank('repairs', shapes.repairs(repairs));
addBank('hazards', shapes.hazards(hazards));
addBank('pitch', shapes.pitch(pitch));
addBank('stories', shapes.stories(stories));
addBank('handover', shapes.handover(handover));
addBank('rescue', shapes.rescue(rescue));
addBank('steps', shapes.steps(steps));
addBank('clinic', shapes.clinic(clinic));
addBank('detective', shapes.detective(detective));
addBank('interview', shapes.interview(interview));

/** Every written question, by game. */
export const written = Object.fromEntries((Object.keys(shapes) as GameId[]).filter((game) => writtenIn(game)).map((game) => [game, writtenIn(game)!])) as Partial<Record<GameId, Written[]>>;

export * from './types';
export * from './list';
export { makeQuestion, mockOf, skillsAt } from './banks';
export { chartInWords, chartValue, describe, spoken } from './say';
export { randomFrom } from './random';
export { isWords, setWords, type SpaceWord } from './words';
