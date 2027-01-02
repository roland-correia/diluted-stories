// Loads the questions for the games about to be played, and no others: on the website, each
// game's file is fetched the first time it is needed. The app has them all (index.ts).

import { addBank, hasBank } from './banks';
import { shapes, type Filed } from './shapes';
import type { GameId } from './types';

export const files: { [G in Filed]: () => Promise<Parameters<(typeof shapes)[G]>[0]> } = {
  patterns: () => import('./patterns'),
  numbers: () => import('./numbers'),
  checking: () => import('./checking'),
  rota: () => import('./rota'),
  budget: () => import('./budget'),
  deals: () => import('./deals'),
  payslip: () => import('./payslip'),
  odds: () => import('./odds'),
  profit: () => import('./profit'),
  charts: () => import('./charts'),
  stopping: () => import('./stopping'),
  upkeep: () => import('./upkeep'),
  watts: () => import('./watts'),
  fridge: () => import('./fridge'),
  trades: () => import('./trades'),
  code: () => import('./code'),
  reading: () => import('./reading'),
  inbox: () => import('./inbox'),
  customers: () => import('./customers'),
  emails: () => import('./emails'),
  signals: () => import('./signals'),
  safety: () => import('./safety'),
  fairness: () => import('./fairness'),
  flaws: () => import('./flaws'),
  flags: () => import('./flags'),
  reframe: () => import('./reframe'),
  founder: () => import('./founder'),
  labels: () => import('./labels'),
  headlines: () => import('./headlines'),
  theory: () => import('./theory'),
  signs: () => import('./signs'),
  priority: () => import('./priority'),
  repairs: () => import('./repairs'),
  hazards: () => import('./hazards'),
  pitch: () => import('./pitch'),
  stories: () => import('./stories'),
  handover: () => import('./handover'),
  rescue: () => import('./rescue'),
  steps: () => import('./steps'),
  clinic: () => import('./clinic'),
  detective: () => import('./detective'),
  interview: () => import('./interview'),
};

async function one(game: GameId) {
  if (hasBank(game)) return;
  const id = game as Filed;
  // Each file goes with its own shape, which the types above make sure of.
  const shape = shapes[id] as (file: unknown) => ReturnType<(typeof shapes)[Filed]>;
  addBank(game, shape(await files[id]()));
}

/** Resolves once every one of them can be played. Rejects if one could not be fetched. */
export const load = async (games: GameId[]): Promise<void> => void (await Promise.all(games.map(one)));
