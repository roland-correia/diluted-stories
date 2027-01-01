// "Stopping": how far a car goes before it stands still, and what going faster really gets you.
// The distances are the Highway Code's typical ones (rule 126), for a dry road and an alert driver.

import { fromDraft, type Draft } from './numbers';
import type { Random } from './random';
import type { ChoiceQuestion, Level } from './types';

export const stoppingSkills: Record<string, string> = {
  think: 'Before you brake',
  total: 'The whole distance',
  faster: 'Ten miles an hour more',
  rain: 'Rain and ice',
  see: 'What you can see',
  trip: 'The time you save',
};

export const stoppingLevels: Record<Level, string[]> = {
  1: ['think', 'total', 'faster'],
  2: ['total', 'faster', 'rain', 'trip'],
  3: ['rain', 'see', 'trip', 'total'],
};

/** By speed in mph: metres before the foot reaches the brake, then metres of braking. */
export const DISTANCES: Record<number, [think: number, brake: number]> = { 20: [6, 6], 30: [9, 14], 40: [12, 24], 50: [15, 38], 60: [18, 55], 70: [21, 75] };
const SPEEDS = Object.keys(DISTANCES).map(Number);
const all = (mph: number) => DISTANCES[mph][0] + DISTANCES[mph][1];
const metres = (n: number) => `${n} metres`;
const minutes = (n: number) => (n === 1 ? '1 minute' : `${n} minutes`);

const makers: Record<string, (level: Level, r: Random) => Draft> = {
  think(_level, r) {
    const mph = r.pick(SPEEDS);
    const [think, brake] = DISTANCES[mph];
    return {
      scene: ['It takes a moment to see a danger and move your foot. In that time, a car goes about 3 metres for every 10 mph.'],
      ask: `How far do you go at ${mph} mph before you start to brake?`,
      right: { text: metres(think), why: `${mph} mph is ${mph / 10} lots of 10, and ${mph / 10} × 3 is ${think}.` },
      wrong: [
        { text: metres(think + brake), why: 'This is the whole distance, with the braking added.' },
        { text: metres(mph / 10), why: `This is ${mph} ÷ 10. Each of those is 3 metres.` },
        { text: metres(think + 6), why: 'This is how far you would go at 20 mph more.' },
        { text: metres(mph), why: 'The speed and the distance are not the same number.' },
      ],
      method: [`${mph} ÷ 10 = ${mph / 10}.`, `${mph / 10} × 3 = ${think} metres.`, 'If you are tired, or on your phone, it is further.'],
    };
  },

  total(level, r) {
    const mph = r.pick(level === 1 ? [20, 30, 40, 50] : SPEEDS);
    const [think, brake] = DISTANCES[mph];
    const told = level === 1;
    const near = SPEEDS.filter((s) => s !== mph).sort((a, b) => Math.abs(a - mph) - Math.abs(b - mph) || a - b);
    return {
      scene: [told ? `At ${mph} mph, a car goes ${think} metres before you brake. Then it takes ${brake} metres to stop.` : `You are driving at ${mph} mph on a dry road.`],
      ask: told ? 'How far is that in all?' : 'About how far does it take you to stop?',
      right: { text: metres(think + brake), why: `${think} metres before you brake, and ${brake} metres of braking.` },
      wrong: told
        ? [
            { text: metres(brake), why: 'This is only the braking. You have already moved before that.' },
            ...(brake === think ? [] : [{ text: metres(brake - think), why: 'This takes one away from the other. You go through both.' }]),
            { text: metres(think + brake + 10), why: 'Check the sum again. This is 10 too many.' },
            { text: metres(think + brake + 4), why: 'Close. Add the tens first, then the rest.' },
          ]
        : near.slice(0, 3).map((s) => ({ text: metres(all(s)), why: `This is for ${s} mph.` })),
      method: [`Before you brake: ${think} metres.`, `Braking: ${brake} metres.`, `Together: ${think + brake} metres, or about ${Math.round((think + brake) / 4)} cars in a row.`],
    };
  },

  faster(level, r) {
    const at = r.int(0, level === 1 ? 2 : 4);
    const [slow, fast] = [SPEEDS[at], SPEEDS[at + 1]];
    const more = all(fast) - all(slow);
    return {
      scene: [`It takes ${all(slow)} metres to stop at ${slow} mph, and ${all(fast)} metres at ${fast} mph.`],
      ask: 'How much further is it, for 10 mph more?',
      right: { text: metres(more), why: `${all(fast)} take away ${all(slow)} is ${more}.` },
      wrong: [
        { text: metres(10), why: "It's 10 mph more, and that isn't the same as 10 metres more." },
        { text: metres(all(fast)), why: `This is the whole distance at ${fast} mph.` },
        { text: metres(more + 10), why: 'Check the sum. This is 10 too many.' },
        { text: metres(Math.max(1, more - 3)), why: 'Close. Count up from the smaller one to check.' },
      ],
      method: [`${all(fast)} − ${all(slow)} = ${more} metres.`, `It is about ${Math.round(more / 4)} ${Math.round(more / 4) === 1 ? 'car' : 'cars'} further.`, 'The faster you go, the more each extra 10 mph costs.'],
    };
  },

  rain(level, r) {
    const ice = level === 3;
    const mph = r.pick(ice ? [20, 30, 40] : [30, 40, 50, 60, 70]);
    const dry = all(mph);
    const right = dry * (ice ? 10 : 2);
    return {
      scene: [`At ${mph} mph, it takes ${dry} metres to stop on a dry road.`, ice ? 'On ice, it can be ten times as far.' : 'On a wet road, it takes at least twice as far.'],
      ask: ice ? 'How far could it be on ice?' : 'How far should you allow in the rain?',
      right: { text: metres(right), why: `${ice ? 'Ten times' : 'Twice'} ${dry} is ${right}.` },
      wrong: [
        { text: metres(dry), why: 'This is for a dry road.' },
        { text: metres(ice ? dry * 2 : dry + 10), why: ice ? 'This is for a wet road. Ice is far worse.' : 'It is twice as far, and not 10 metres more.' },
        { text: metres(ice ? dry + 10 : dry + DISTANCES[mph][0]), why: ice ? 'It is ten times as far, and not 10 metres more.' : "You need to double all of it, and not only the part before you brake." },
        { text: metres(ice ? dry * 5 : dry * 3), why: ice ? 'It can be twice as bad as this.' : 'It is at least twice as far. This is three times.' },
      ],
      method: [`${dry} × ${ice ? 10 : 2} = ${right} metres.`, ice ? `That is ${right >= 200 ? 'further than two football pitches' : 'longer than a football pitch'}. The safest thing to do is not to go.` : 'So leave at least four seconds, and not two.'],
    };
  },

  see(_level, r) {
    const at = r.int(1, 4);
    const mph = SPEEDS[at];
    const [least, most] = [all(mph), all(SPEEDS[at + 1]) - 1];
    const see = r.pick(Array.from({ length: most - least }, (_, i) => least + 1 + i).filter((n) => n % 5 === 0));
    return {
      scene: [`You come to some fog. You can only see ${see} metres ahead. The road is dry.`],
      ask: 'What is the fastest that still lets you stop in what you can see?',
      right: { text: `${mph} mph`, why: `At ${mph} mph, it takes ${least} metres to stop. At ${SPEEDS[at + 1]}, it takes ${all(SPEEDS[at + 1])}, which is too far.` },
      wrong: [
        { text: `${SPEEDS[at + 1]} mph`, why: `It takes ${all(SPEEDS[at + 1])} metres to stop at this speed. You would hit what you couldn't see.` },
        { text: `${SPEEDS[at - 1]} mph`, why: `It's safe, as it takes ${all(SPEEDS[at - 1])} metres. You could go a little faster.` },
        ...(SPEEDS[at + 2] ? [{ text: `${SPEEDS[at + 2]} mph`, why: `It takes ${all(SPEEDS[at + 2])} metres to stop at this speed.` }] : [{ text: '10 mph', why: 'Very safe. You could go faster, and still stop in time.' }]),
      ],
      method: [...SPEEDS.slice(at - 1, at + 2).map((s) => `${s} mph: ${all(s)} metres.`), 'In real fog, go slower still. The road is often wet.'],
    };
  },

  trip(level, r) {
    // Distances where both times are a whole number of minutes.
    const [slow, fast, unit] = r.pick([[30, 40, 2], [50, 60, 5], [60, 70, 7]] as const);
    const miles = unit * r.int(level === 2 ? 1 : 3, level === 2 ? 4 : 6);
    const [long, short] = [(miles * 60) / slow, (miles * 60) / fast];
    const saved = long - short;
    return {
      scene: [`A trip is ${miles} miles. At ${slow} mph, it takes ${minutes(long)}.`],
      ask: `How much time would you save at ${fast} mph?`,
      right: { text: minutes(saved), why: `At ${fast} mph, it takes ${minutes(short)}, and ${long} take away ${short} is ${saved}.` },
      wrong: [
        { text: minutes(10), why: 'It is 10 mph faster. It is not 10 minutes faster.' },
        { text: minutes(short), why: `This is how long the whole trip takes at ${fast} mph.` },
        { text: minutes(saved + 4), why: `Work out the faster time first: ${miles} miles at ${fast} mph.` },
        { text: minutes(saved + 2), why: `Work out the faster time first: ${miles} miles at ${fast} mph.` },
      ],
      method: [`Time at ${fast} mph: ${miles} ÷ ${fast} × 60 = ${minutes(short)}.`, `Saved: ${long} − ${short} = ${minutes(saved)}.`, `And to save it, you need ${all(fast) - all(slow)} metres more to stop.`],
    };
  },
};

export const makeStopping = (skill: string, level: Level, r: Random, id: string): ChoiceQuestion => fromDraft('stopping', skill, level, r, id, makers[skill](level, r));
