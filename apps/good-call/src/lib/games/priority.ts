// "Priority": a junction seen from above, and the question that matters most at one: who goes
// first? The answers follow the Highway Code, and each says which rule. The drawings are ours
// (src/lib/driving/junction-art.ts).

import { ambulance, arrow, box, bus, car, cyclist, giveWay, going, goes, HALF, L, label, narrow, ring, roads, round, roundabout, sign, signal, stopLine, straight, tram, view, waits, walker, zebraAcross, X, Y } from '../driving/junction-art';
import { signs } from './signs';
import type { ChoiceQuestion, Level } from './types';

export const prioritySkills: Record<string, string> = {
  side: 'Side roads',
  cross: 'Crossroads and lights',
  round: 'Roundabouts',
  people: 'People, bikes and buses',
  narrow: 'Narrow roads',
};

type Reply = [text: string, why: string];
interface Meeting {
  id: string;
  level: Level;
  skill: string;
  art: string;
  /** What is in the picture, for anyone who can't see it. */
  says: string;
  ask: string;
  best: Reply;
  wrong: [Reply, Reply];
  /** What to remember. */
  rule: string;
  /** Where it says so. */
  from: string;
}

const signArt = (id: string) => signs.find((s) => s.id === id)!.svg;
const WHO = 'Who goes first?';
const T = roads(['W', 'E', 'S']);
const X4 = roads(['N', 'E', 'S', 'W']);
const SIDE = roads(['N', 'S', 'E']);
const SIDE_LEFT = roads(['N', 'S', 'W']);

const meetings: Meeting[] = [
  // ---------------------------------------------------------------- side roads
  {
    id: 'give-way', level: 1, skill: 'side',
    art: view(T, giveWay('S'), goes('A', 'E', 'W'), goes('You', 'S', 'W', { signal: 'left' })),
    says: 'You are on a side road, turning left onto a main road. Car A is on the main road, coming from your right.',
    ask: WHO,
    best: ['Car A, and you wait', 'The broken lines across your road mean give way. You need a gap that is big enough to join.'],
    wrong: [['You, as you are turning left', 'You would pull out right in front of it. You both want the same lane.'], ['You, if you got there first', "It doesn't matter who got there first. It matters whose road it is."]],
    rule: 'Lines across your lane mean that the other road goes first.', from: 'rule 172',
  },
  {
    id: 'right-across', level: 1, skill: 'side',
    art: view(SIDE, giveWay('E'), goes('A', 'N', 'S'), goes('You', 'S', 'E', { signal: 'right' })),
    says: 'You are turning right into a side road. Car A is coming towards you, going straight on.',
    ask: WHO,
    best: ['Car A, as you would cut across it', 'Wait in the middle of the road until there is a safe gap.'],
    wrong: [['You, if you signal in good time', "A signal asks. It doesn't give you the right to go."], ['You, as it should slow down for you', 'You are crossing its lane. It is not crossing yours.']],
    rule: 'Turning right, you cross a lane. Whoever is in it goes first.', from: 'rule 180',
  },
  {
    id: 'walker-corner', level: 1, skill: 'side',
    art: view(SIDE_LEFT, giveWay('W'), goes('You', 'S', 'W', { signal: 'left' }), walker(104, Y + 52)),
    says: 'You are turning left into a side road. Somebody is waiting on the pavement to cross it.',
    ask: WHO,
    best: ['The person, even though they are still on the pavement', 'Anybody crossing, or waiting to cross, the road that you turn into goes before you.'],
    wrong: [['You, until they step into the road', 'That was the old rule. Since 2022, you give way while they wait, too.'], ['You, as you are bigger', 'It works the other way. Whoever can do the most harm takes the most care.']],
    rule: 'Turning? Look for feet at the corner.', from: 'rule 170',
  },
  {
    id: 'their-signal', level: 2, skill: 'side',
    art: view(T, giveWay('S'), goes('A', 'E', 'S', { signal: 'left' }), goes('You', 'S', 'W', { signal: 'left' })),
    says: 'You are waiting to turn left. Car A comes from your right, with its left indicator on, as if it will turn into your road.',
    ask: 'When do you go?',
    best: ['Once you see that it has started to turn', "It may have forgotten that the light is on, or be going to the next road."],
    wrong: [['Now, as its signal says that it will turn', "Plenty of crashes start like this. Look at its wheels and its speed."], ['Once it flashes its lights at you', 'A flash only means that it is there.']],
    rule: 'Believe the wheels, and not the light.', from: 'rule 170',
  },
  {
    id: 'bike-inside', level: 2, skill: 'side',
    art: view('<path d="M96 0H120V240H96Z" fill="#a8534d"/>', SIDE_LEFT, giveWay('W'), goes('You', 'S', 'W', { signal: 'left' }), cyclist(108, 206), arrowUp(108, 182, 56)),
    says: 'You are turning left. Somebody on a bike is in the cycle lane on your left, going straight on.',
    ask: WHO,
    best: ['The bike. Turn in behind it', "It's going straight on, and you would cut across it."],
    wrong: [['You, as you are in front', "You're level with it, and it can't stop as you turn across."], ['You, if you turn quickly enough', 'You would be guessing its speed. Bikes are often faster than they look.']],
    rule: 'Left mirror, left shoulder, then left turn.', from: 'rule H3',
  },
  {
    id: 'stop-empty', level: 2, skill: 'side',
    art: view(T, stopLine('S'), sign(signArt('stop-sign'), 74, 164), goes('You', 'S', 'E', { signal: 'right' })),
    says: 'You come to a stop sign and a solid line. The main road looks empty.',
    ask: 'What must you do?',
    best: ['Stop at the line, and then look', "It's the law, every time. Somebody put the sign there because it is hard to see."],
    wrong: [['Slow down, and go if it is clear', 'That is for a give way sign. This one means stop.'], ['Stop only if a car is coming', "You may not see it until you've stopped."]],
    rule: 'Stop means that the wheels are still.', from: 'rule 171',
  },
  {
    id: 'two-gaps', level: 3, skill: 'side',
    art: view(T, giveWay('S'), goes('A', 'W', 'E'), car('B', 290, Y + L, 270), goes('You', 'S', 'E', { signal: 'right' })),
    says: 'You are turning right onto a main road. Car A is coming from your left, and car B from your right is further away.',
    ask: 'What are you waiting for?',
    best: ['A gap on both sides at once', "You cross B's lane to get into A's. Look right, left, and right again."],
    wrong: [['A gap on the right, and then a gap on the left', "You'd be stuck across the road, in front of B."], ['Somebody to stop, and wave you out', "They can't see what is behind them. Nor can you."]],
    rule: 'If you have to rush to fit into it, the gap is too small.', from: 'rule 170',
  },
  {
    id: 'no-lines', level: 3, skill: 'side',
    art: view(X4, goes('A', 'E', 'W'), goes('You', 'S', 'N')),
    says: 'You come to a crossroads on a small road. There are no signs, no lights and no lines across any of the roads. Car A is coming from the right.',
    ask: WHO,
    best: ['Nobody does, so slow down and be ready to stop', 'With no lines and no signs, no road is the main one. Look both ways, and let it go if it is close.'],
    wrong: [['You, as you are going straight on', 'So is car A. Its driver may be thinking the same thing.'], ['Car A, as the right always goes first', "That's for roundabouts. Here, it might wait for you, so look at what it does."]],
    rule: 'No lines: nobody has the right to go.', from: 'rule 146',
  },

  // ---------------------------------------------------------------- crossroads and lights
  {
    id: 'green-right', level: 1, skill: 'cross',
    art: view(X4, signal(112, 178, ['green']), signal(208, 56, ['green']), goes('A', 'N', 'W', { signal: 'right' }), goes('You', 'S', 'N')),
    says: 'Your light is green, and you are going straight on. Car A faces you with a green light too, and is signalling right.',
    ask: WHO,
    best: ['You, but watch it in case it turns', "It has to wait for you, as it crosses your lane. Be ready if it doesn't."],
    wrong: [['Car A, as it has to cross the road', 'That is why it waits.'], ['Whoever moves first', 'Then, you could both move at once.']],
    rule: 'Going straight on comes before turning right.', from: 'rule 180',
  },
  {
    id: 'still-crossing', level: 1, skill: 'cross',
    art: view(straight, `<path d="M${X - HALF} 90H${X + HALF}M${X - HALF} 130H${X + HALF}" stroke="#fff" stroke-width="3" stroke-dasharray="4 5"/>`, signal(112, 154, ['green']), walker(164, 110), car('You', X - L, 192, 0)),
    says: 'Your light has just turned green. Somebody is still in the middle of the crossing.',
    ask: WHO,
    best: ['The person, until they are across', 'Some people need longer. Green means go if the way is clear, and it isn\'t.'],
    wrong: [['You, as green means go', 'Only if the way is clear.'], ['You, if you go slowly round them', "They may step back, and you'd frighten them."]],
    rule: 'Green means that you may go, if the way is clear.', from: 'rule 198',
  },
  {
    id: 'yellow-box', level: 2, skill: 'cross',
    art: view(X4, box, signal(112, 178, ['green']), car('A', X - L, 57, 0, { brake: true }), car('B', X - L, 6, 0, { brake: true }), car('You', X - L, 200, 0)),
    says: 'Your light is green, and you are going straight on. There is a yellow box in front of you. Cars A and B have stopped just after it.',
    ask: 'Do you go?',
    best: ['No. Wait behind the line until there is room', 'If you stop on the box, nobody else can cross when their light changes.'],
    wrong: [['Yes, as your light is green', 'Green means go if the way is clear. There is nowhere to go to.'], ['Yes, as they will have moved on by the time you get there', 'You are guessing. If they have not, you get a fine in many towns.']],
    rule: 'You need a way out before you go in.', from: 'rule 174',
  },
  {
    id: 'both-right', level: 2, skill: 'cross',
    art: view(X4, signal(112, 178, ['green']), signal(208, 56, ['green']), car('A', X + L, 44, 180, { signal: 'right' }), car('You', X - L, 194, 0, { signal: 'right' })),
    says: 'You are turning right, and car A, which faces you, is turning right as well. Both lights are green.',
    ask: 'What is the safest way past each other?',
    best: ['Go round behind each other', 'You each keep the other on your right. Then, both of you can see what is coming.'],
    wrong: [['Turn in front of each other', "It's allowed, and sometimes the lines make you. But each of you hides what is behind the other."], ['One of you reverses', "Never reverse into a main road. There's room for both of you."]],
    rule: 'Right side to right side, if there is room.', from: 'rule 181',
  },
  {
    id: 'box-right', level: 3, skill: 'cross',
    art: view(X4, box, signal(112, 178, ['green']), goes('A', 'N', 'S'), car('You', X - 14, Y + 4, 0, { signal: 'right' })),
    says: 'Your light is green, and you want to turn right. Your road out is clear, but car A is coming towards you. You are in the yellow box.',
    ask: 'Is it all right to wait there?',
    best: ['Yes. Only the cars coming towards you are stopping you', 'It is the one time that you can wait in a yellow box.'],
    wrong: [['No, as you must never stop in a yellow box, whatever the reason', 'There is one exception, and this is it.'], ['Yes, for as long as you like', 'Only while cars are coming, and only if the road that you want is clear.']],
    rule: 'Turning right, with a clear way out: you may wait in the box.', from: 'rule 174',
  },
  {
    id: 'lights-dead', level: 3, skill: 'cross',
    art: view(X4, signal(112, 178, []), signal(208, 56, []), goes('A', 'W', 'E'), goes('You', 'S', 'N')),
    says: 'You come to a crossroads. None of the traffic lights are working. Car A is coming from the left.',
    ask: WHO,
    best: ['Nobody does, so go very carefully', 'Treat it as a junction with no signs. Look at every road, and be ready to stop.'],
    wrong: [['You, as the last light that you saw was green', "That was for a different moment. Now, nobody knows whose turn it is."], ['Whoever is on the wider road', 'They may think so. It is not a rule, so watch them.']],
    rule: 'No lights means no turns.', from: 'rule 176',
  },

  // ---------------------------------------------------------------- roundabouts
  {
    id: 'round-right', level: 1, skill: 'round',
    art: view(roundabout(), going('A', 112), round('A', 142, 262), waits('You', 'S')),
    says: 'You are waiting to go onto a roundabout. Car A is already on it, coming round from your right.',
    ask: WHO,
    best: ['Car A, as it comes from your right', 'Let it go past, and then look right again.'],
    wrong: [['You, as it has to let people on', 'The ones already on it go first.'], ['You, if you are only going left', 'Your road is part of its way round. Wait for it.']],
    rule: 'At a roundabout, give way to the right.', from: 'rule 185',
  },
  {
    id: 'round-left', level: 1, skill: 'round',
    art: view(roundabout(), waits('A', 'W'), waits('You', 'S')),
    says: 'You are waiting to go onto a roundabout. Nobody is on it. Car A is waiting at the road on your left.',
    ask: WHO,
    best: ['You, as you are on its right', 'It gives way to you, and nobody is on your right.'],
    wrong: [['Car A, as it is on the left', "Left is the wrong way round. It's the right that counts."], ['Nobody, until somebody waves', 'Then, you would both sit there. Look right, and go if it is clear.']],
    rule: 'Look right. If it is clear, go.', from: 'rule 185',
  },
  {
    id: 'round-signal', level: 2, skill: 'round',
    art: view(roundabout(), waits('You', 'S'), round('You', 200, 400)),
    says: 'You want the last road before you would be back where you started: the one on your right.',
    ask: 'How do you signal?',
    best: ['Right as you come up to it, then left after the road before yours', 'Everybody can tell where you are going, both times.'],
    wrong: [['Left all the way round', 'People would think that you leave at the first road, and pull out.'], ['Not at all, as everybody has to go round it in the same way anyway', 'Then nobody knows when it is safe to go.']],
    rule: 'Right to go round to the right. Left to leave.', from: 'rule 186',
  },
  {
    id: 'mini', level: 2, skill: 'round',
    art: view(roundabout(true), waits('A', 'E'), waits('You', 'S')),
    says: 'It is a mini-roundabout: a white circle painted on the road. You and car A, on your right, get there together.',
    ask: WHO,
    best: ['Car A, as it is on your right', 'It works just like a big one. Go round the circle, too, and not over it.'],
    wrong: [['You, as it is only a circle of paint', "Paint counts. It's the law to go round it if you can."], ['Whoever is going straight on', 'Where you are going makes no difference here.']],
    rule: 'Small circle, same rule: give way to the right.', from: 'rule 188',
  },
  {
    id: 'three-wait', level: 3, skill: 'round',
    art: view(roundabout(), waits('A', 'E'), waits('B', 'N'), waits('You', 'S')),
    says: 'Three cars wait at a roundabout: you at the bottom, car A on your right, and car B at the top. The road on the left is empty.',
    ask: WHO,
    best: ['Car B, as nobody is on its right', 'You wait for A, and A waits for B. B has an empty road on its right.'],
    wrong: [['Car A, as it is on your right', 'You do wait for it. But B is on its right.'], ['You, as your road is the longest', 'It makes no difference. A is on your right.']],
    rule: 'Ask it for each car: who is on its right?', from: 'rule 185',
  },
  {
    id: 'round-bike', level: 3, skill: 'round',
    art: view(roundabout(), arrow(`M${ring(262)[0]} ${ring(262)[1]}Q96 ${Y + L} 38 ${Y + L}`, [38, Y + L], 270, '#ff7d92'), cyclist(...ring(222, 58)), going('You', 158)),
    says: 'You are on a roundabout, about to leave at the next road. Somebody on a bike is ahead of you in the left lane, and may be going all the way round.',
    ask: 'What do you do?',
    best: ['Stay behind the bike until you know where it is going', "Bikes may stay on the left all the way round. If you go past it to leave, you'd cut across it."],
    wrong: [['Go past it quickly, and then turn off', 'That is how people on bikes get hit at roundabouts.'], ['Sound your horn, so that it gets out of your way', "It's where it should be."]],
    rule: 'A bike on the left of a roundabout may go to any road.', from: 'rule 186',
  },

  // ---------------------------------------------------------------- people, bikes and buses
  {
    id: 'zebra-wait', level: 1, skill: 'people',
    art: view(straight, zebraAcross(92), `<circle cx="116" cy="82" r="8" fill="#ff9d1c" stroke="#1c1f22" stroke-width="2"/><circle cx="204" cy="130" r="8" fill="#ff9d1c" stroke="#1c1f22" stroke-width="2"/>`, walker(104, 112), car('You', X - L, 192, 0)),
    says: 'You come to a zebra crossing. Somebody is standing on the pavement beside it, waiting.',
    ask: WHO,
    best: ['The person, so you stop', 'You should stop for somebody who is waiting, and you must stop for somebody who is on it.'],
    wrong: [['You, until they put a foot on it', 'They may be waiting to see if you stop.'], ['You, if you wave to say thank you', "Waving doesn't make it safe, and they may not see you."]],
    rule: 'At a zebra, slow down as soon as you see the stripes.', from: 'rule 195',
  },
  {
    id: 'bus-out', level: 2, skill: 'people',
    art: view(straight, bus(X - 18, 90, true), car('You', X - L, 200, 0)),
    says: 'A bus is at a stop in front of you. Its right indicator starts to flash.',
    ask: WHO,
    best: ['The bus, if you can slow down safely', "It's full of people, and it can't see well beside it. Look for anybody crossing in front of it, too."],
    wrong: [['You, as long as you can get past it in time', 'It may pull out as you do, and there is a lane coming the other way.'], ['You, as it is not moving yet', 'It is about to. That is what the light says.']],
    rule: 'Let a bus out if it is safe to.', from: 'rule 223',
  },
  {
    id: 'tram', level: 2, skill: 'people',
    art: view(roads(['N', 'E', 'S', 'W']), tram(Y + L), giveWay('S'), car('You', X - L, 204, 0)),
    says: 'Tram tracks cross your road. A tram is coming from the right.',
    ask: WHO,
    best: ['The tram, always', "It can't steer round you, and it needs a long way to stop."],
    wrong: [['You, if you can beat it', 'Never race a tram.'], ['Whoever has the wider road', 'A tram goes first on any road.']],
    rule: 'Trams go first. Look both ways, as they are quiet.', from: 'rule 302',
  },
  {
    id: 'siren-red', level: 3, skill: 'people',
    art: view(X4, signal(112, 178, ['red']), stopLine('S'), goes('A', 'W', 'E'), car('You', X - L, 184, 0), ambulance(X - L, 237)),
    says: 'You are first at a red light. An ambulance with its siren on comes up behind you. Car A is crossing in front.',
    ask: 'What do you do?',
    best: ['Stay behind the line until your light changes, or there is a safe way to move over', "You still have to obey the light. The ambulance's driver is trained to find a way round."],
    wrong: [['Go through the red light, slowly, so that there is room for it to get past you', 'You could be hit from the side, and you can be fined for it.'], ['Reverse, to give it some room', "It's right behind you."]],
    rule: 'Help if you can do it safely, and within the law.', from: 'rule 219',
  },

  // ---------------------------------------------------------------- narrow roads
  {
    id: 'parked-mine', level: 1, skill: 'narrow',
    art: view(straight, car('', X - 19, 112, 0), goes('A', 'N', 'S'), car('You', X - L, 202, 0)),
    says: 'A car is parked on your side of the road. Car A is coming towards you on the other side.',
    ask: WHO,
    best: ['Car A, so you wait behind the parked one', "The parked car is on your side, so you're the one who has to cross over."],
    wrong: [['You, as you are closer to it', 'You would be on the wrong side of the road, with A coming at you.'], ['Both of you, if you breathe in', 'A door could open as well. Leave room.']],
    rule: 'If it is on your side, you wait.', from: 'rule 163',
  },
  {
    id: 'parked-theirs', level: 2, skill: 'narrow',
    art: view(straight, car('', X + 19, 112, 180), car('A', X + L, 36, 180), car('You', X - L, 202, 0)),
    says: 'A car is parked on the other side of the road. Car A is coming towards you, behind it.',
    ask: WHO,
    best: ['You, but be ready in case it pulls out', "It's on A's side, so A should wait. Not everybody does."],
    wrong: [['Car A, as it has to get past something', 'That is why it waits.'], ['You, so speed up before it moves', "It may not have seen you. Going first isn't the same as going fast."]],
    rule: 'Going first is no use if they have not seen you.', from: 'rule 163',
  },
  {
    id: 'sign-wait', level: 2, skill: 'narrow',
    art: view(straight, `<path d="M${X - HALF} 64L${X - 12} 80V136L${X - HALF} 152Z" fill="#8fc79a"/>`, sign(signArt('give-priority'), 62, 132, 54), goes('A', 'N', 'S'), car('You', X - L, 204, 0)),
    says: 'The road gets narrow. On your side is a round sign with a red ring, and a small red arrow beside a big black one. Car A is coming the other way.',
    ask: WHO,
    best: ['Car A. The sign says that you wait', 'You are the red arrow, and red means stop. A round sign with a red ring gives you an order.'],
    wrong: [['You, as your arrow is red, so it is important', 'Red is never good news on a road sign.'], ['Whoever gets there first', 'The sign has already decided.']],
    rule: 'Red arrow waits. On a blue sign, the big white arrow is you, and you go.', from: 'the page on traffic signs',
  },
  {
    id: 'passing-left', level: 1, skill: 'narrow',
    art: view(narrow('left'), car('A', 160, 34, 180), car('You', 160, 200, 0)),
    says: 'The road is only wide enough for one car. There is a wider place on your left. Car A is coming.',
    ask: 'What do you do?',
    best: ['Pull into it, and let car A go past', "It's on your left, so you're the one who can use it."],
    wrong: [['Keep going, as car A has to reverse', "It has nowhere closer than you do."], ['Stop where you are, and wait', 'Then, you are both stuck.']],
    rule: 'If it is on your left, go into it.', from: 'rule 155',
  },
  {
    id: 'passing-right', level: 3, skill: 'narrow',
    art: view(narrow('right'), car('A', 160, 30, 180), car('You', 160, 204, 0)),
    says: 'The road is only wide enough for one car. There is a wider place on your right. Car A is coming.',
    ask: 'What do you do?',
    best: ['Stop across from it, so that car A can use it', "It's on A's left. If you drove into it, you would be on the wrong side."],
    wrong: [['Pull into it yourself', "You'd go across its path to get there. Both of you could pick the same side."], ['Drive past it, and meet car A further on', 'Then, one of you would have to reverse.']],
    rule: 'On your right, wait beside it. On your left, go into it.', from: 'rule 155',
  },
  {
    id: 'up-hill', level: 3, skill: 'narrow',
    art: view(narrow('left'), car('A', 160, 34, 180), car('You', 160, 200, 0), `<path d="M240 196V60M228 78L240 56L252 78" fill="none" stroke="#1c1f22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`, label('Down', 240, 212), label('Up', 240, 38)),
    says: 'You are driving up a steep road that is wide enough for one car. Car A is coming down.',
    ask: 'Who should give way, if they can?',
    best: ['Car A, as you are coming up', "It's harder to set off again when you're going uphill."],
    wrong: [['You, as it is harder to stop going down', "It's true that it takes longer to stop. That's why A should go slowly."], ['You, as the place to pass is on your left', 'You can still use it, to be kind. But A should give way if it can.']],
    rule: 'Coming up goes first.', from: 'rule 155',
  },
  {
    id: 'zip', level: 3, skill: 'narrow',
    art: view(
      `<path d="M106 240V0H160V96L214 150V240Z" fill="#4a4f55"/><path d="M160 240V104" stroke="#fff" stroke-width="2.4" stroke-dasharray="11 9"/>${[[168, 88], [182, 102], [196, 116], [210, 130]].map(([x, y]) => `<path d="M${x - 6} ${y + 6}L${x} ${y - 9}L${x + 6} ${y + 6}Z" fill="#ff7a1a" stroke="#1c1f22" stroke-width="1.6"/>`).join('')}`,
      car('', 133, 40, 0, { brake: true }), car('A', 133, 122, 0, { brake: true }), car('B', 133, 200, 0, { brake: true }), car('You', 184, 196, 0, { signal: 'left' }),
    ),
    says: 'The right lane closes at some road works. Everybody is crawling. You are in the right lane, and cars A and B are in the left one.',
    ask: 'How do you join?',
    best: ['Go in between A and B, one from each lane in turn', 'It is called merging in turn. Using both lanes makes the queue shorter.'],
    wrong: [['Wait until the left lane is empty', "It won't be. Everybody behind you would be stuck."], ['Stop as soon as you see the sign, a mile back', 'That leaves a whole lane empty, and the queue twice as long.']],
    rule: 'Crawling: take turns. Going fast: move over early.', from: 'rule 134',
  },
];

/** A dashed arrow up the picture, for a bike. */
function arrowUp(x: number, from: number, to: number): string {
  return `<path d="M${x} ${from}V${to}" stroke="#1c1f22" stroke-width="6" opacity="0.5" stroke-linecap="round"/><path d="M${x} ${from}V${to}" stroke="#ffd400" stroke-width="3.6" stroke-dasharray="7 6" stroke-linecap="round"/><path d="M-7 5L0 -7L7 5Z" fill="#ffd400" stroke="#1c1f22" stroke-width="1.4" transform="translate(${x} ${to})"/>`;
}

export const priorityBank: ChoiceQuestion[] = meetings.map((m) => ({
  kind: 'choice',
  id: `priority-${m.id}`,
  game: 'priority',
  skill: m.skill,
  level: m.level,
  scene: [m.says],
  picture: { svg: m.art, says: 'The same junction, seen from above', wide: true },
  ask: m.ask,
  options: [
    { text: m.best[0], why: m.best[1], call: 'best' },
    ...m.wrong.map(([text, why]) => ({ text, why, call: 'risky' as const })),
  ],
  method: [m.rule, `Read more in the Highway Code: ${m.from}.`],
}));
