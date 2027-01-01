// "Hazards": a road from the driver's seat. In most of them it moves, and you press as soon
// as something starts to go wrong, which is what the real test asks. It is marked the same
// way, from 5 down to 0, and the answer shows the first sign that was there to see. In the
// others, the picture is still, and you say what could happen next: research on hazard tests
// finds that experienced drivers do better at this than new ones, and it doesn't come down to
// how fast they can press (Crundall, 2016), so nobody has to race.
//
// Every scene is ours, drawn by src/lib/driving/road.ts. The clips in the real test are not
// ours to use, and GOV.UK has some to practise with.

import { stillOf } from '../driving/layers';
import {
  ball, beacon, blink, brakes, bus, busBlink, busStop, carBack, carFront, carSide, child, cyclist, cyclistSide, dashes, dog, door, film, hedge, house, inOrder, lamp, LEFT, lights, lorry, lorryBack, person, puddle, pushchair, seenAt, sideRoad, stopLine, tree, van, zebra,
  type Drive, type Thing,
} from '../driving/road';
import type { ChoiceQuestion, HazardQuestion, Level, Option } from './types';

export const hazardsSkills: Record<string, string> = {
  people: 'People who step out',
  cars: 'Cars that move into your way',
  bikes: 'Bikes',
  ahead: 'What happens further ahead',
};

/** What a street is lined with, as far as you can see. */
function street(length: number, o: { houses?: boolean; from?: number; skip?: [number, number] } = {}): Thing[] {
  const out: Thing[] = [];
  const walls = ['#e8d3b4', '#d9a98c', '#dfe3e5', '#c9b6a2', '#e9c9b0'], doors = ['#2f6690', '#a3262d', '#2f7a68', '#7b52c7'];
  const clear = (far: number) => !o.skip || far < o.skip[0] || far > o.skip[1];
  for (let far = o.from ?? 24, i = 0; far < length; far += 17, i++) {
    if (o.houses !== false && clear(far)) out.push(house(walls[i % 5], doors[i % 4])({ far, side: -12 }));
    if (o.houses !== false) out.push(house(walls[(i + 2) % 5], doors[(i + 1) % 4], i % 2 ? '#7d6a63' : '#a6624f')({ far: far + 6, side: 13 }));
    if (clear(far + 9)) out.push(i % 2 ? lamp({ far: far + 9, side: LEFT - 1.6 }) : tree()({ far: far + 9, side: -7.4 }));
    out.push(tree(i % 2 ? '#5aa56d' : '#4f9a63')({ far: far + 13, side: 8.2 }));
  }
  return out;
}
/** On, off, on, off. */
const blinking = (from: number, to: number): [number, number][] => Array.from({ length: Math.floor(to - from) + 1 }, (_, i) => [from + i, from + i + 0.5]);
const PARKED = -2.8;

interface Clip {
  id: string;
  level: Level;
  skill: string;
  /** What to know before it starts. */
  scene: string;
  drive: Drive;
  /** The danger grows from here to there, in seconds. */
  from: number;
  to: number;
  /** What it turned out to be, and what to do. */
  what: string;
  act: string;
  /** The first sign of it, when it could be seen, and where: how far along, to the right of you and off the ground, and how big a ring to put round it. */
  clue: string;
  at: number;
  ring: [far: number, side: number, up: number, size: number];
}

const clips: Clip[] = [
  {
    id: 'ball', level: 1, skill: 'people', scene: 'You are driving at 20 mph, past some houses. It is after school.',
    from: 3.25, to: 6.25,
    what: 'A child ran out after a ball.', act: 'Ease off as soon as you see the ball, and be ready to stop.',
    clue: 'A ball rolled out between two parked cars. Where there is a ball, there is often a child.', at: 4, ring: [54, -1.2, 0.35, 19],
    drive: {
      seconds: 9, speed: [[0, 6.5], [6.5, 6.5], [8, 0], [9, 0]],
      things: inOrder(street(95), dashes(95), carBack('#4f86c6')({ far: 36, side: PARKED }), carBack('#d8dcdf')({ far: 49.5, side: PARKED }), carBack('#7d8790')({ far: 60, side: PARKED }), ball({ far: 54, side: [[0, -3.4], [3.25, -3.4], [6, 2.6], [7.5, 4.4]], seen: [[3.25, 9]] }), child({ coat: '#ff8a1f' })({ far: 54.5, side: [[0, -4], [4.5, -4], [6.5, -0.6], [9, -0.4]], seen: [[4.5, 9]] })),
    },
  },
  {
    id: 'zebra', level: 1, skill: 'people', scene: 'You are coming up to a zebra crossing in a town.',
    from: 3, to: 6,
    what: 'Somebody on the pavement turned, and stepped onto the crossing.', act: 'Slow down as soon as you see the stripes, and stop while they are still waiting.',
    clue: 'They stopped walking along the pavement, and turned to face the road.', at: 3.5, ring: [51, -4.8, 0.95, 30],
    drive: {
      seconds: 9, speed: [[0, 6.5], [5.5, 6.5], [7.25, 0], [9, 0]],
      things: inOrder(street(92), dashes(92, 9, [44, 56]), zebra(49), beacon({ far: 53, side: LEFT - 0.4 }), beacon({ far: 48, side: 5.9 }), person({ coat: '#7b52c7', skin: 1 })({ far: [[0, 62], [3, 51], [9, 51]], side: [[0, -5.6], [3, -5.2], [4.5, -4.3], [5.25, -3.8], [9, 2.4]] })),
    },
  },
  {
    id: 'bus', level: 1, skill: 'cars', scene: 'There is a bus at a stop ahead of you.',
    from: 3, to: 6,
    what: 'The bus pulled out in front of you.', act: 'Let it out if you can do it safely. Look for people who have just got off, too.',
    clue: 'Its right indicator started to flash.', at: 3.25, ring: [42, -1.3, 0.9, 25],
    drive: {
      seconds: 9, speed: [[0, 6.5], [5, 6.5], [6.25, 2], [9, 3.5]],
      things: inOrder(street(95), dashes(95), busStop({ far: 47, side: LEFT - 0.9 }), bus({ far: [[0, 42], [4.75, 42], [6.5, 46], [9, 58]], side: [[0, -2.4], [4.75, -2.4], [7, -0.1], [9, 0]] }), busBlink({ far: [[0, 41.9], [4.75, 41.9], [6.5, 45.9], [9, 57.9]], side: [[0, -2.4], [4.75, -2.4], [7, -0.1], [9, 0]], seen: blinking(3, 7) })),
    },
  },
  {
    id: 'brakes', level: 1, skill: 'ahead', scene: 'You are following a car through a town.',
    from: 2.25, to: 5.25,
    what: 'The car in front had to stop, as the one ahead of it was waiting to turn right.', act: 'Look past the car in front. Then, you can slow down gently, before it does.',
    clue: 'Two cars ahead, a right indicator started to flash.', at: 2.5, ring: [53, 1.5, 0.75, 20],
    drive: {
      seconds: 9, speed: [[0, 6.5], [5.25, 6.5], [7, 0], [9, 0]],
      things: inOrder(
        street(95), dashes(95),
        carBack('#4f86c6')({ far: [[0, 37], [2.5, 53], [4, 57], [9, 57]], side: [[0, 0], [1.5, 0], [3, 1.1]] }),
        blink('right')({ far: [[0, 36.9], [2.5, 52.9], [4, 56.9], [9, 56.9]], side: [[0, 0], [1.5, 0], [3, 1.1]], seen: blinking(2.25, 9) }),
        carBack('#e7b93c')({ far: [[0, 19], [3.75, 43.5], [5.5, 48.5], [9, 48.5]], side: -0.3 }),
        brakes({ far: [[0, 18.9], [3.75, 43.4], [5.5, 48.4], [9, 48.4]], side: -0.3, seen: [[3.75, 9]] }),
      ),
    },
  },
  {
    id: 'pull-out', level: 2, skill: 'cars', scene: 'There are cars parked on your left.',
    from: 2.5, to: 5.5,
    what: 'One of the parked cars pulled out.', act: 'Look for a driver in each parked car, and for lights. Leave room for a door, as well.',
    clue: 'Its right indicator came on while it was still parked.', at: 2.5, ring: [43, -2, 0.8, 21],
    drive: {
      seconds: 9, speed: [[0, 6.5], [4.75, 6.5], [6.5, 2], [9, 4]],
      things: inOrder(
        street(95), dashes(95),
        carBack('#d8dcdf')({ far: 29, side: PARKED }), carBack('#7d8790')({ far: 36, side: PARKED }), carBack('#4f86c6')({ far: 50, side: PARKED }), carBack('#c56a5a')({ far: 57, side: PARKED }),
        carBack('#2f9e8f')({ far: [[0, 43], [4.25, 43], [6.5, 47], [9, 58]], side: [[0, PARKED], [4.25, PARKED], [6.5, -0.2], [9, 0]] }),
        blink('right')({ far: [[0, 42.9], [4.25, 42.9], [6.5, 46.9], [9, 57.9]], side: [[0, PARKED], [4.25, PARKED], [6.5, -0.2], [9, 0]], seen: blinking(2.5, 6.5) }),
      ),
    },
  },
  {
    id: 'bike-out', level: 2, skill: 'bikes', scene: 'Somebody is riding a bike ahead of you.',
    from: 2.5, to: 5.25,
    what: 'They moved out to get past a parked car.', act: 'Stay behind until they are past it. Then, leave at least 1.5 metres as you go by.',
    clue: 'They looked over their shoulder. There was a parked car in their way.', at: 2.75, ring: [31, -2, 1.5, 21],
    drive: {
      seconds: 9, speed: [[0, 6.5], [4.25, 6.5], [5.5, 4], [9, 4]],
      things: inOrder(
        street(95), dashes(95), carBack('#4f86c6')({ far: 45, side: PARKED }),
        ...[false, true].map((look) => cyclist(look)({ far: [[0, 20], [9, 56]], side: [[0, -2.1], [3.5, -2.1], [5, -0.3], [7.5, -0.3], [9, -1.6]], seen: look ? [[2.5, 3.75]] : [[0, 2.25], [4, 9]] })),
      ),
    },
  },
  {
    id: 'side-road', level: 2, skill: 'cars', scene: 'There is a road on the left that you can not see into.',
    from: 3.25, to: 6,
    what: 'A car came out of the side road without stopping.', act: 'Ease off near any side road, and have your foot over the brake.',
    clue: 'The front of it came past the hedge, and it was not slowing down.', at: 4, ring: [49, -5.8, 0.7, 26],
    drive: {
      seconds: 9, speed: [[0, 6.5], [5.5, 6.5], [7.25, 0], [9, 0]],
      things: inOrder(
        street(95, { skip: [36, 58] }), dashes(95), sideRoad(46), hedge({ far: 36, side: -8.6 }), hedge({ far: 42, side: -8.6 }), hedge({ far: 57, side: -8.6 }),
        carSide('#d94f4f')({ far: 49, side: [[0, -16], [2, -13], [5.75, -2.2], [7.25, 0.4], [9, 3.4]], seen: [[2.75, 9]] }),
      ),
    },
  },
  {
    id: 'door', level: 2, skill: 'people', scene: 'You are going past some parked cars.',
    from: 2.25, to: 5.25,
    what: 'The driver opened the door, and got out into the road.', act: 'Leave a door and a bit more as you go past parked cars. If you can\'t, slow down.',
    clue: 'Its brake lights came on for a moment. Somebody was inside, and might be about to get out.', at: 2.75, ring: [45, PARKED, 0.8, 35],
    drive: {
      seconds: 9, speed: [[0, 6.5], [5.25, 6.5], [7, 0], [9, 0]],
      things: inOrder(
        street(95), dashes(95), carBack('#7d8790')({ far: 53, side: PARKED }), carBack('#4f86c6')({ far: 45, side: PARKED }), brakes({ far: 44.9, side: PARKED, seen: [[2.25, 3.25]] }),
        door({ far: 44.8, side: PARKED, seen: [[4, 9]] }), person({ coat: '#2f7a68', skin: 2, hair: '#20170f' })({ far: 45.5, side: [[0, -2], [4.75, -2], [6, -0.9], [9, -0.6]], seen: [[4.75, 9]] }),
      ),
    },
  },
  {
    id: 'lights', level: 2, skill: 'ahead', scene: 'The lights ahead have been green for a while.',
    from: 3, to: 5.5,
    what: 'The lights changed to red before you got there.', act: 'A light that has been green for a long time is about to change. Ease off, and be ready.',
    clue: 'The amber came on. Somebody had been waiting to cross, too, which is a hint that it would change soon.', at: 3.25, ring: [51, LEFT - 0.5, 2.5, 30],
    drive: {
      seconds: 9, speed: [[0, 6.5], [5, 6.5], [7.5, 0], [9, 0]],
      things: inOrder(
        street(95), dashes(95, 9, [46, 58]), stopLine(48), person({ coat: '#e7b93c', skin: 1 })({ far: 53, side: [[0, -5.5], [6.5, -5.4], [9, -1.5]] }),
        lights('green')({ far: 51, side: LEFT - 0.5, seen: [[0, 2.75]] }), lights('amber')({ far: 51, side: LEFT - 0.5, seen: [[3, 4.5]] }), lights('red')({ far: 51, side: LEFT - 0.5, seen: [[4.75, 9]] }),
      ),
    },
  },
  {
    id: 'overtaking', level: 3, skill: 'ahead', scene: 'You are on a country road. A lorry is coming the other way.',
    from: 2, to: 4.75,
    what: 'A car behind the lorry pulled out to overtake, on your side of the road.', act: 'Slow down, and keep to the left. Give them room to get back in, even though they are wrong.',
    clue: 'A strip of red showed beside the lorry, as the car moved out to look.', at: 2.5, ring: [88.5, 1.6, 0.8, 20],
    drive: {
      seconds: 8, speed: [[0, 6.5], [4.5, 6.5], [6, 2.5], [8, 4]], ground: '#a9c985',
      things: inOrder(
        street(110, { houses: false }), dashes(110), hedge({ far: 30, side: -8 }), hedge({ far: 44, side: -8 }), hedge({ far: 58, side: -8 }), hedge({ far: 72, side: -8 }), hedge({ far: 38, side: 11.5 }), hedge({ far: 54, side: 11.5 }), hedge({ far: 70, side: 11.5 }),
        carFront('#e5352b')({ far: [[0, 102], [2, 91], [4.5, 64], [8, 30]], side: [[0, 3.4], [1.75, 3.4], [3, 0.5], [4.5, 0.5], [5.75, 3.4], [8, 3.5]] }),
        lorry({ far: [[0, 96], [8, 54]], side: 3.5 }),
      ),
    },
  },
  {
    id: 'pushchair', level: 3, skill: 'people', scene: 'There is a van parked on the left. You can not see past it.',
    from: 3, to: 5.75,
    what: 'Somebody was crossing from behind the van, with a pushchair in front of them.', act: 'Slow down for anything that you can not see round. Move out a little, if it is clear.',
    clue: 'The front of the pushchair came out first. They could not see you yet.', at: 3.5, ring: [47.5, -1.4, 0.5, 25],
    drive: {
      seconds: 9, speed: [[0, 6.5], [5.5, 6.5], [7, 0], [9, 0]],
      things: inOrder(
        street(95), dashes(95), van('#f0f2f3')({ far: 44, side: -2.7 }), carBack('#7d8790')({ far: 55, side: PARKED }),
        pushchair({ far: 47.5, side: [[0, -3.4], [2.75, -3.1], [3.75, -1.2], [4.75, -0.9], [7, 1.1], [9, 3]] }), person({ coat: '#c94f7c', skin: 2 })({ far: 47.6, side: [[0, -4.6], [2.75, -4.3], [3.75, -2.4], [4.75, -2.1], [7, -0.1], [9, 1.8]] }),
      ),
    },
  },
  {
    id: 'dog', level: 3, skill: 'people', scene: 'You are driving past a park. It is on your right.',
    from: 3.25, to: 6,
    what: 'A dog ran across the road, and its owner ran after it.', act: 'Look at both pavements, and not only the one beside you. After one thing crosses, look for the next.',
    clue: 'The dog was not on a lead, and it turned towards the road.', at: 3.5, ring: [51, 4.6, 0.4, 20],
    drive: {
      seconds: 9, speed: [[0, 6.5], [5.75, 6.5], [7.25, 0], [9, 0]],
      things: inOrder(
        street(95, { houses: false }), house('#d9a98c', '#2f6690')({ far: 30, side: -12 }), house('#dfe3e5', '#a3262d')({ far: 48, side: -12 }), house('#e8d3b4', '#2f7a68')({ far: 66, side: -12 }), dashes(95),
        dogLeft({ far: 51, side: [[0, 6.6], [3.25, 5.8], [6.5, -1.6], [7.5, -5]] }), person({ coat: '#2f6690', left: true, run: true, skin: 0 })({ far: 52, side: [[0, 7.4], [4.5, 7], [7, 2.6], [9, 2.2]] }),
      ),
    },
  },
  {
    id: 'gap', level: 3, skill: 'bikes', scene: 'Cars are queuing on the other side of the road. Your side is clear.',
    from: 3.25, to: 5.75,
    what: 'Somebody on a bike came through a gap in the queue.', act: 'Go slowly past a queue, even if your own side is empty. Look for gaps, as people cross through them.',
    clue: 'A car had stopped to leave a gap, and a wheel came out of it.', at: 3.75, ring: [48, 1.5, 0.9, 30],
    drive: {
      seconds: 9, speed: [[0, 6.5], [5.5, 6.5], [7, 0], [9, 0]],
      things: inOrder(
        street(95), dashes(95), ...[['#4f86c6', 22], ['#d8dcdf', 28.5], ['#c56a5a', 35], ['#7d8790', 41.5], ['#2f9e8f', 55], ['#e7b93c', 61.5], ['#4f86c6', 68]].map(([colour, far]) => carFront(colour as string)({ far: far as number, side: 3.5 })),
        cyclistSide({ far: 48, side: [[0, 6.4], [2.5, 5.4], [4, 1.5], [5.75, -0.6], [7.5, -5]] }),
      ),
    },
  },
];

/** The dog going the other way. */
function dogLeft(at: Pick<Thing, 'far' | 'side' | 'seen'>): Thing {
  const other = dog(at);
  return { ...other, box: [320 - other.box[0] - other.box[2], ...other.box.slice(1)] as Thing['box'], art: `<g transform="translate(320 0) scale(-1 1)">${other.art}</g>` };
}

const ringAt = ([x, y]: [number, number], r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#1c1f22" stroke-width="7"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ffd400" stroke-width="4"/>`;

const buildClip = (clip: Clip): HazardQuestion => {
  const layers = film(clip.drive);
  const [far, side, up, size] = clip.ring;
  return {
    kind: 'hazard',
    id: `hazards-${clip.id}`,
    game: 'hazards',
    skill: clip.skill,
    level: clip.level,
    scene: [clip.scene],
    ask: 'Press as soon as something starts to go wrong.',
    film: layers,
    seconds: clip.drive.seconds,
    from: clip.from,
    to: clip.to,
    what: clip.what,
    method: [`The first sign: ${clip.clue[0].toLowerCase()}${clip.clue.slice(1)}`, clip.act],
    reveal: { svg: stillOf(layers, clip.at, ringAt(seenAt(clip.drive, clip.at, far, side, up), size)), says: `The road, stopped at the first sign. ${clip.clue}`, name: 'The first sign', wide: true },
  };
};

// ------------------------------------------------------------------ what could happen next?

type Reply = [text: string, why: string];
interface Still {
  id: string;
  level: Level;
  skill: string;
  things: Thing[];
  ground?: string;
  says: string;
  best: Reply;
  wrong: [Reply, Reply];
  tip: string;
}
const HERE = 60;
const stills: Still[] = [
  {
    id: 'ice-cream', level: 1, skill: 'people',
    things: inOrder(street(HERE), dashes(HERE), van('#ff9ec4')({ far: 20, side: 3.7 }), child({ coat: '#2f9e8f', skin: 1 })({ far: 21, side: -4.5 }), person({ coat: '#e7b93c', skin: 2, left: true })({ far: 21.5, side: 5.5 })),
    says: 'An ice-cream van is parked on the right. A child is standing on the pavement on the left, looking at it.',
    best: ['The child runs across to the van', 'They are looking at the ice cream, and not at you.'],
    wrong: [['The van drives off, so the road is clear', "Somebody is buying from it. It isn't going anywhere yet."], ['Nothing, as the child is on the pavement', 'They are one step away from the road.']],
    tip: 'Ask what somebody wants, and what is in between.',
  },
  {
    id: 'bins', level: 1, skill: 'people',
    things: inOrder(street(HERE), dashes(HERE), lorryBack('#4f9a63')({ far: 15, side: -1.7 }), person({ coat: '#d8f032', skin: 0, left: true })({ far: 21, side: 5.8 })),
    says: 'A big lorry has stopped on the left to collect the bins. Somebody in a bright jacket is on the other side of the road.',
    best: ['Somebody walks out from in front of the lorry', "They're busy, and they can't see you past it. You can't see them, either."],
    wrong: [['The lorry reverses quickly', 'It would go slowly, and you would hear it beep.'], ['The lights ahead turn green', 'There are none here.']],
    tip: 'If you can not see round it, think that somebody is there.',
  },
  {
    id: 'puddle', level: 2, skill: 'bikes',
    things: inOrder(street(HERE), dashes(HERE), puddle(1.5)({ far: 18, side: -2.3 }), cyclist()({ far: 13.5, side: -2 })),
    says: 'Somebody is riding a bike ahead of you. There is a deep puddle in front of them.',
    best: ['They move out to go round the puddle', 'There may be a deep hole under it, so they will go round. Hang back until they have.'],
    wrong: [['They ride through it, and stay where they are', "They can't tell how deep it is. Most people won't risk it."], ['They stop to let you past', "They don't have to, and may not know that you are there."]],
    tip: 'Look at the road through the eyes of the person on the bike.',
  },
  {
    id: 'off-the-bus', level: 2, skill: 'people',
    things: inOrder(street(HERE), dashes(HERE), busStop({ far: 21, side: LEFT - 0.9 }), bus({ far: 19, side: -2.2 }), person({ coat: '#7b52c7', skin: 1 })({ far: 19.5, side: -4.7 }), person({ coat: '#2f9e8f', skin: 2 })({ far: 24, side: -5.1 })),
    says: 'A bus has stopped on the left, and people are getting off. It is not signalling.',
    best: ['Somebody crosses the road in front of the bus', "They've just got off, and the bus hides them from you."],
    wrong: [['The bus sets off, as it has been there for a while', "It isn't signalling yet. People are still getting off."], ['Everybody waits until you have gone past', 'Somebody always wants to get home.']],
    tip: 'Look under and in front of a bus for feet.',
  },
  {
    id: 'lost', level: 2, skill: 'cars',
    things: inOrder(street(HERE, { skip: [18, 34] }), dashes(HERE), sideRoad(22), hedge({ far: 19, side: -9 }), carBack('#c56a5a')({ far: 12, side: 0 }), blink('left')({ far: 11.9, side: 0 })),
    says: 'The car in front is going slowly. Its left indicator has been on past two turnings. There is another one on the left.',
    best: ['It brakes hard, or turns, without much warning', "The driver may be lost, or looking for a number on a door. Leave a bigger gap."],
    wrong: [['It turns left here, for certain', 'It has gone past two already, so you can not be sure.'], ['It speeds up, as it has seen you', "It's looking for a place, and not at you."]],
    tip: 'Slow, and not sure: give them room.',
  },
  {
    id: 'mud', level: 3, skill: 'cars', ground: '#a9c985',
    things: inOrder(street(HERE, { houses: false }), dashes(HERE), hedge({ far: 14, side: -8.2 }), hedge({ far: 20, side: -8.2 }), hedge({ far: 34, side: -8.2 }), hedge({ far: 40, side: -8.2 }), hedge({ far: 16, side: 11.5 }), hedge({ far: 24, side: 11.5 }), hedge({ far: 32, side: 11.5 }), sideRoad(25, 5), mud(1.3)({ far: 21, side: -2.4 }), mud(1.7)({ far: 23.6, side: -1.2 }), mud(1.2)({ far: 26, side: 1 })),
    says: 'You are on a country road with high hedges. There is mud on the road, and a gap in the hedge on the left.',
    best: ['A tractor comes out of the gap', 'The mud fell off its wheels. It has been in and out today.'],
    wrong: [['The road ends', 'You can see that it goes on.'], ['Somebody comes to clean the road', 'They may, one day. What matters is what left the mud.']],
    tip: 'The road tells you what has been on it.',
  },
  {
    id: 'looking-away', level: 3, skill: 'cars',
    things: inOrder(street(HERE, { skip: [14, 34] }), dashes(HERE), sideRoad(18), hedge({ far: 26, side: -9 }), carSide('#4f86c6')({ far: 21, side: -5.3 })),
    says: 'A car is waiting at a side road on the left. Its driver is looking the other way, and the car is rolling forward.',
    best: ["It pulls out, as the driver hasn't seen you", 'They are looking for a gap on the other side, and it is already moving.'],
    wrong: [['It waits for you, as you are on the main road', "It should. But it's moving, and they haven't looked your way."], ['It reverses', 'Its wheels are going forwards.']],
    tip: 'Watch the wheels. They move before the car seems to.',
  },
  {
    id: 'swing', level: 3, skill: 'bikes',
    things: inOrder(street(HERE, { skip: [18, 36] }), dashes(HERE), sideRoad(23), hedge({ far: 19, side: -9.4 }), lorryBack('#dfe5e8', true)({ far: 15, side: 1.1 }), cyclist()({ far: 10.5, side: -1.7 })),
    says: 'A long lorry is signalling left, but it has moved out to the right. Somebody on a bike ahead of you is coming up on its left.',
    best: ['It swings left, across the gap where the bike is', 'A long lorry has to go wide to get round the corner. Its driver may not see the bike. Stay well back.'],
    wrong: [['It turns right, as it is over to the right', 'Believe the light this time. It needs the room to turn left.'], ['It stops, to let you both go by on the left', 'That gap is about to close. Never go into it.']],
    tip: 'Never go up the left side of a lorry that may turn left. That goes for you on a bike, as well.',
  },
];

function mud(wide: number) {
  return (at: Pick<Thing, 'far' | 'side' | 'seen'>): Thing => {
    const patch = puddle(wide)(at);
    return { ...patch, art: patch.art.replaceAll('#9cc3d6', '#7a5a3a') };
  };
}

const buildStill = (q: Still): ChoiceQuestion => {
  const options: Option[] = [{ text: q.best[0], why: q.best[1], call: 'best' }, ...q.wrong.map(([text, why]) => ({ text, why, call: 'risky' as const }))];
  return {
    kind: 'choice',
    id: `hazards-${q.id}`,
    game: 'hazards',
    skill: q.skill,
    level: q.level,
    picture: { svg: stillOf(film({ seconds: 1, speed: [[0, 0]], ground: q.ground, things: q.things })), says: "The same road, from the driver's seat", wide: true },
    scene: [q.says],
    ask: 'What could happen next?',
    options,
    method: [q.tip],
  };
};

/** The questions, each built only when it is asked, as the pictures take some working out. */
export const hazardsBank: { id: string; skill: string; level: Level; build: () => HazardQuestion | ChoiceQuestion }[] = [
  ...clips.map((clip) => ({ id: `hazards-${clip.id}`, skill: clip.skill, level: clip.level, build: () => buildClip(clip) })),
  ...stills.map((q) => ({ id: `hazards-${q.id}`, skill: q.skill, level: q.level, build: () => buildStill(q) })),
];

// ------------------------------------------------------------------ marking

/** Pressing more often than this is guessing, and scores nothing, as in the real test. */
export const TOO_MANY = 8;

/** From 5 for the first moments of the danger down to 1 for the last, and 0 outside it. */
export function hazardPoints(q: HazardQuestion, presses: number[]): number {
  if (presses.length > TOO_MANY) return 0;
  const first = presses.find((t) => t >= q.from && t < q.to);
  return first === undefined ? 0 : 5 - Math.floor(((first - q.from) / (q.to - q.from)) * 5);
}
