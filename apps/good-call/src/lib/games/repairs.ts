// "Repairs": something is wrong with the car. What is it, and is it safe to drive? Each one is
// about a part in the garage (src/lib/driving/garage.ts), whose drawing is shown with the
// answer. What to do about leaks, lights and noises follows the Highway Code (annex 6) and
// the RAC, listed with the game.

import { partArt } from '../driving/garage-art';
import { partById } from '../driving/garage';
import { stillOf } from '../driving/layers';
import { lamps } from '../driving/pictures';
import type { ChoiceQuestion, Level } from './types';

export const repairsSkills: Record<string, string> = {
  lights: 'Warning lights',
  noises: 'Noises',
  feels: 'How it drives',
  leaks: 'Drips and smells',
  before: 'Before you set off',
};

type Reply = [text: string, why: string];
interface Fault {
  id: string;
  level: Level;
  skill: string;
  /** The part it is about: its id in the garage. */
  part: string;
  /** The warning light that is on. */
  lamp?: string;
  scene: string;
  ask: string;
  best: Reply;
  wrong: [Reply, Reply];
  /** What to remember. */
  rule: string;
}

const WRONG = 'What is most likely wrong?';
const DO = 'What do you do?';

const faults: Fault[] = [
  // ---------------------------------------------------------------- warning lights
  {
    id: 'oil-light', level: 1, skill: 'lights', part: 'oil', lamp: 'oil',
    scene: 'This light comes on while you are driving home.', ask: DO,
    best: ["Stop as soon as it's safe, and turn off the engine", 'Without oil, metal rubs on metal. A few more minutes can wreck it.'],
    wrong: [['Drive home slowly, and top up the oil when you get there', 'Going slowly does not help. The engine may be ruined before you are home.'], ['Turn the engine off and on again while you drive', "You'd lose the help with your brakes and steering, and the oil would still be missing."]],
    rule: 'Red means stop when it is safe.',
  },
  {
    id: 'tyre-light', level: 1, skill: 'lights', part: 'tyres', lamp: 'tyre',
    scene: 'An amber light comes on. The car feels normal.', ask: DO,
    best: ['Stop somewhere safe soon, and look at the tyres', 'One of them is low on air. You may have a slow puncture.'],
    wrong: [['Brake hard, and get out where you are', 'It is amber, and the car feels fine. You have time to find a safe place.'], ['Carry on until it starts to feel strange', 'By then, the tyre may be flat, and you may not be able to steer.']],
    rule: 'Amber means get it checked soon.',
  },
  {
    id: 'blue-light', level: 1, skill: 'lights', part: 'stalks', lamp: 'main',
    scene: "It's dark, and a car coming towards you flashes its lights. You look down and see this.", ask: 'What are they telling you?',
    best: ["Your full beam is on, and they can't see", 'Blue means full beam. Change to dipped headlights before you meet anybody.'],
    wrong: [['You can go first, as they have stopped for you', "They're still coming. Never guess what a flash means."], ['Your headlights are off, so nobody can see you', 'They would be telling you that if this light and your headlights were off.']],
    rule: 'Blue or green only tells you that something is on. Ask if it should be.',
  },
  {
    id: 'fast-blink', level: 1, skill: 'lights', part: 'lights',
    scene: 'When you signal left, the light blinks slowly. When you signal right, it blinks twice as fast.', ask: WRONG,
    best: ['A bulb on the right has gone', "A quick blink is often the car's way of telling you. Walk round and see which one is dark."],
    wrong: [['The battery is running out on one side', 'There is one battery for all of them, so both sides would be the same.'], ['Nothing, as the right one is always faster', 'Both sides should blink at the same speed.']],
    rule: 'Walk round the car with the indicators on, once a week.',
  },
  {
    id: 'battery-light', level: 2, skill: 'lights', part: 'alternator', lamp: 'battery',
    scene: 'This comes on while you drive in the dark. Slowly, your headlights get dimmer.', ask: WRONG,
    best: ['The battery is not being charged as you drive', 'The alternator makes the electricity. Without it, the car runs the battery down, and then it stops.'],
    wrong: [['The bulbs are old, and need to be changed', "Two bulbs wouldn't fade together, and this light isn't about bulbs."], ["It's cold, and the lights will get brighter once it warms up", 'They will keep getting dimmer until the car stops.']],
    rule: 'Turn off what you can do without, such as the radio, and stop somewhere safe.',
  },
  {
    id: 'engine-flash', level: 2, skill: 'lights', part: 'engine', lamp: 'engine',
    scene: 'This light starts to flash. The car shakes, and has less power.', ask: DO,
    best: ["Stop where it's safe, and call for help", 'Flashing is worse than steady. Driving on can ruin other parts, which cost far more.'],
    wrong: [['Drive home, and book it in for next week', "You might do that for one that is steady, if the car feels normal. This one isn't."], ['Press the accelerator hard, to clear it out', 'It puts more strain on an engine that is already in trouble.']],
    rule: 'If it flashes, or the car feels wrong, treat it like a red one.',
  },
  {
    id: 'abs-light', level: 2, skill: 'lights', part: 'warnings', lamp: 'abs',
    scene: 'This light stays on after you start the car. The pedal feels normal.', ask: 'Can you still brake?',
    best: ['Yes, but the wheels could lock if you brake hard, so get it checked', 'The normal brakes still work. The part that stops a skid may not.'],
    wrong: [['No, as all of the brakes have stopped working, and only the handbrake is left', 'The pedal would feel wrong, and a red light would be on as well.'], ["Yes, so it can wait until the next MOT comes round", "You don't want to find out what is missing on a wet road."]],
    rule: 'Each light should come on as you start the car, and then go out.',
  },
  {
    id: 'brake-light', level: 3, skill: 'lights', part: 'fluid', lamp: 'brake',
    scene: 'The handbrake is off, but this stays on.', ask: DO,
    best: ["Don't drive it. Look at the brake fluid", "If it's low, it may be leaking. Without it, the pedal can't push on the brakes."],
    wrong: [['Pull the handbrake on and off until it goes out', "It may only be the switch. But you can't tell, and the other reason is no brakes."], ['Drive there, but leave a bigger gap than usual', 'A bigger gap is no help if the pedal goes to the floor.']],
    rule: 'Anything red that is about brakes: do not drive.',
  },
  {
    id: 'hot-light', level: 3, skill: 'lights', part: 'coolant', lamp: 'hot',
    scene: 'You are in a long queue on a hot day. This comes on, and there is steam.', ask: 'You have stopped somewhere safe. What next?',
    best: ['Engine off, wait for it to cool, and leave the cap alone', "The liquid inside is under pressure. Opening it can burn you badly."],
    wrong: [['Open the cap, so that the steam has somewhere to go', 'It can go in your face. Wait until it is cold.'], ['Pour cold water over the engine, until the steam stops', 'Hot metal can crack if you cool it suddenly.']],
    rule: 'Hot engine: stop, wait, and touch nothing.',
  },
  {
    id: 'no-lights', level: 3, skill: 'lights', part: 'warnings',
    scene: 'You turn on the ignition of a car that you might buy. The airbag light never comes on.', ask: 'What could that mean?',
    best: ['Somebody may be hiding a fault', 'It should come on, and then go out. If it never does, a bulb may have been taken out.'],
    wrong: [['The airbag is fine, as there is no warning', 'No light at all is a warning. You should see it for a few seconds.'], ["This car doesn't have any airbags in it", 'Nearly all cars do now. Look for the word on the steering wheel.']],
    rule: 'Look for the lights that are missing, as well as the ones that stay on.',
  },

  // ---------------------------------------------------------------- noises
  {
    id: 'squeal', level: 1, skill: 'noises', part: 'brakes',
    scene: 'There is a high squeal each time you brake.', ask: WRONG,
    best: ['The brake pads are getting thin', 'Many have a small piece of metal that squeals when it is time to change them.'],
    wrong: [['The tyres have too much air in them', "You wouldn't hear that each time you brake."], ['The engine needs some more oil', "That wouldn't change when you touch the brake."]],
    rule: 'A noise when you brake is about the brakes.',
  },
  {
    id: 'loud', level: 1, skill: 'noises', part: 'exhaust',
    scene: 'The car has got louder over a few weeks. Something rattles under the floor.', ask: WRONG,
    best: ['The exhaust has a hole in it, or is coming loose', 'It makes the engine quieter, so a hole lets the noise out. The gas is poisonous too.'],
    wrong: [['The gearbox is too full of oil', 'It would not get louder like this.'], ['The radio is broken, and it buzzes through the speakers', 'Turn it off, and listen again. It is still there.']],
    rule: 'Open a window if you smell fumes, and get it mended soon.',
  },
  {
    id: 'grinding', level: 2, skill: 'noises', part: 'brakes',
    scene: 'The squeal has gone. Now, it grinds when you brake, like metal on metal.', ask: DO,
    best: ["Stop driving it, and have the pads changed", 'The pads are worn out, so metal is rubbing on the disc. You need further to stop.'],
    wrong: [['Nothing, as the squeal has stopped', 'It got worse. There is nothing left to squeal.'], ['Brake more gently until your next service is due', 'Each time, it cuts into the disc. It costs more, and you may not stop.']],
    rule: 'Squeal: soon. Grind: now.',
  },
  {
    id: 'knock', level: 2, skill: 'noises', part: 'suspension',
    scene: 'There is a knock each time you go over a bump.', ask: 'Which part would you ask the garage to look at?',
    best: ['The suspension, where the springs are', 'It takes the bumps, so a worn part of it knocks when it moves.'],
    wrong: [['The clutch, which is down by your left foot', 'You would notice it when you change gear, and not on a bump.'], ['The battery, in case it has run flat', "A flat battery is quiet. The car wouldn't start."]],
    rule: 'Tell the garage when it happens: over bumps, when you turn, or as you brake.',
  },
  {
    id: 'overnight', level: 3, skill: 'noises', part: 'converter',
    scene: 'The car was fine last night. This morning, it starts with a roar.', ask: 'What has most likely happened?',
    best: ['Somebody has stolen a part of the exhaust', 'Thieves cut off the catalytic converter for the metals in it. It only takes them minutes.'],
    wrong: [['It got cold in the night, so the oil froze', 'Oil gets thicker in the cold, but it would not roar.'], ['The exhaust wore out slowly, as they all do', 'That gets louder over weeks. This was overnight.']],
    rule: 'Sudden is different from slow. Ring the police on 101, and your insurance.',
  },
  {
    id: 'whine', level: 3, skill: 'noises', part: 'gearbox',
    scene: 'There is a whine that changes with your speed, and third gear is hard to get into.', ask: WRONG,
    best: ['Something in the gearbox is wearing out', 'It may be low on oil. Seen early, that is much cheaper than a new gearbox.'],
    wrong: [['The handbrake is on a little', "It would feel slow, and smell hot. It wouldn't change the gears."], ['The wind, as one of the windows is open a little', "Wind doesn't make a gear hard to find."]],
    rule: 'Two clues together tell you more than one.',
  },

  // ---------------------------------------------------------------- how it drives
  {
    id: 'pulls', level: 1, skill: 'feels', part: 'tyres',
    scene: 'The road is straight and flat. The car keeps pulling to the left, and the wheel feels heavy.', ask: 'What do you check first?',
    best: ['The air in the tyres', "It's free, it's the most likely, and it's quick. If they're fine, ask about the brakes and the wheels."],
    wrong: [['The engine, for any damage', 'The engine moves the car. It does not turn it.'], ['The gears, one at a time', "They don't change which way you go."]],
    rule: 'Start with the thing that is cheapest to check.',
  },
  {
    id: 'creeps', level: 1, skill: 'feels', part: 'handbrake',
    scene: 'You park on a hill with the handbrake on. The car creeps.', ask: 'What do you do for now?',
    best: ['Leave it in gear, turn the wheels so that the kerb would stop it, and get it mended', 'The gear and the kerb hold it. Do that on any hill, even when the handbrake is good.'],
    wrong: [['Put a brick behind a wheel each time you park', "You'd forget it once. Somebody could be behind the car."], ['Pull it up even harder, and hope', 'If the cable is worn, that could snap it.']],
    rule: 'The MOT tests the handbrake, too.',
  },
  {
    id: 'soft-pedal', level: 2, skill: 'feels', part: 'fluid',
    scene: 'The brake pedal feels soft. It goes down further than it did last week.', ask: DO,
    best: ["Don't drive it. Have it looked at where it is", 'There may be air in the pipes, or a leak. The next time, it could go all the way down.'],
    wrong: [['Press it twice each time, and carry on', 'It works for a while. Then it does not, and you find out at a red light.'], ['Drive it to the garage on a motorway, to get there sooner', "You'd be going faster, with brakes that may not work."]],
    rule: 'A soft brake pedal means no driving.',
  },
  {
    id: 'bouncing', level: 2, skill: 'feels', part: 'suspension',
    scene: 'You go over a speed bump. The car bounces three or four times afterwards.', ask: WRONG,
    best: ['The shock absorbers are worn', 'They stop the bouncing. Without them, the tyres keep leaving the road.'],
    wrong: [['The springs are too new and strong', "New ones don't bounce on and on. The shock absorbers stop that."], ['The seats are too soft', 'The whole car is moving, and not only you.']],
    rule: 'Push down on one corner and let go. It should come up once, and stay.',
  },
  {
    id: 'slipping', level: 3, skill: 'feels', part: 'clutch',
    scene: 'Going up a hill, the engine gets louder and louder. The car does not go any faster.', ask: WRONG,
    best: ['The clutch is slipping', 'The engine is turning, but it has lost its grip on the wheels. It will get worse.'],
    wrong: [['The tyres are slipping on the road', 'You would feel it slide, and a light would flash.'], ['You are in a gear that is too high', 'Then the engine would go quiet and shake, and not get louder.']],
    rule: 'Rest your foot beside the pedal, and not on it, to make a clutch last.',
  },
  {
    id: 'edge-wear', level: 3, skill: 'feels', part: 'rack',
    scene: "You hit a deep pothole last month. Now, one tyre is smooth on its inside edge only.", ask: WRONG,
    best: ['The wheels are no longer lined up', 'One points slightly the wrong way, so its edge scrapes along. Have it lined up before you buy a new tyre.'],
    wrong: [['There was too much air in it', 'That wears out the middle, and not one edge.'], ['You brake too hard', 'That wears a patch of it, and not one edge all the way round.']],
    rule: 'Where a tyre is worn tells you why.',
  },

  // ---------------------------------------------------------------- drips and smells
  {
    id: 'clear-drip', level: 1, skill: 'leaks', part: 'heater',
    scene: "It's a hot day, and the air conditioning was on. Now there is clear water under the car. It has no smell.", ask: WRONG,
    best: ['Nothing. It is water from the air conditioning', 'It takes the damp out of the air, and lets it drip on the road.'],
    wrong: [['The engine is leaking oil', 'Oil is brown or black, and it feels slippery.'], ['The petrol tank has a small hole in it somewhere', 'You would smell it at once.']],
    rule: 'Clear, thin, and no smell: it is water.',
  },
  {
    id: 'hot-smell', level: 1, skill: 'leaks', part: 'handbrake',
    scene: "You've driven for five minutes. The car feels slow, and there is a hot smell from the back wheels.", ask: 'What do you check first?',
    best: ['If the handbrake is still on', 'Even a little is enough. The brakes rub all the way, and get very hot.'],
    wrong: [['If there is enough screen wash', "Running out of it doesn't slow the car, or smell."], ['If you need to fill up with fuel', "The car wouldn't feel slow until it stopped."]],
    rule: 'Before you move: is the red light out?',
  },
  {
    id: 'green-puddle', level: 2, skill: 'leaks', part: 'coolant',
    scene: 'There is a green puddle under the front of the car. It smells, so it is not water.', ask: 'What is it, and what do you do?',
    best: ['Coolant. Check its tank when the engine is cold, before you drive', "If it has run low, the engine will get too hot. Keep pets away from it, as it's poisonous."],
    wrong: [['Screen wash. Fill it up again, and go', "It may be coloured too, so look at both tanks. Don't drive until you know."], ['Rain that has run off a tree, so ignore it', "Rain has no colour, and it wouldn't smell."]],
    rule: 'Slide some white card under the car. The colour tells you what it is.',
  },
  {
    id: 'petrol-smell', level: 2, skill: 'leaks', part: 'fuel',
    scene: 'You open the car door, and there is a strong smell of petrol.', ask: DO,
    best: ["Don't start it. Keep away from it, and call for help", 'Petrol fumes can catch fire from one spark, even from the starter.'],
    wrong: [['Start it, and open all of the windows', 'Starting it makes sparks. That is the last thing you want.'], ['Wait, as it always smells like that after you fill up', 'A little, for a moment, at the pump. Not strongly, inside a parked car.']],
    rule: 'Petrol, burning rubber or an electrical smell: find out at once.',
  },
  {
    id: 'black-patch', level: 3, skill: 'leaks', part: 'oil',
    scene: 'Where you park each night, there is a dark brown patch. It feels slippery.', ask: 'What do you do before you drive?',
    best: ['Check the oil, and top it up if you need to', "It's probably a slow oil leak. Once the level is right, you can take it to a garage."],
    wrong: [['Nothing, unless the red light comes on', 'By the time that light comes on, the harm may be done.'], ['Put in twice as much oil as it needs', 'Too much is bad as well. It should be between the two marks.']],
    rule: 'Check the level, then mend the leak. Do both.',
  },
  {
    id: 'wheel-drip', level: 3, skill: 'leaks', part: 'fluid',
    scene: 'There is a wet, oily patch on the inside of one wheel. The brake pedal has started to feel soft.', ask: DO,
    best: ['Leave it parked. It looks like brake fluid', 'Two clues point the same way. If it runs out, you have no brakes.'],
    wrong: [['Wipe the wheel clean, and see if it comes back', 'You would be testing your brakes on the road.'], ['Top up the engine oil', 'Engine oil drips from the middle, and not from a wheel.']],
    rule: 'A drip by a wheel, with a soft pedal: do not drive.',
  },

  // ---------------------------------------------------------------- before you set off
  {
    id: 'click', level: 1, skill: 'before', part: 'battery',
    scene: 'You left the lights on all night. You turn the key, and hear only a click.', ask: WRONG,
    best: ['The battery is flat', 'It needs a lot of power to turn the engine. Somebody can jump start it for you.'],
    wrong: [['The engine has broken', 'Start with what changed: the lights were on all night.'], ["It's out of petrol", 'Then, the engine would turn, but not start.']],
    rule: 'Ask what has changed since it last worked.',
  },
  {
    id: 'coin', level: 1, skill: 'before', part: 'tyres',
    scene: 'You stand a 20p coin in the groove of a tyre. You can see all of its outer rim.', ask: 'What does it tell you?',
    best: ['The tyre may be worn too far to be legal', 'The rim is about as deep as the tread should be. Have it measured before you drive far.'],
    wrong: [['The tyre is nearly new, and has years left in it', "On a new one, the rim is hidden deep in the groove."], ['There is too much air in it', 'A coin measures the tread, and not the air.']],
    rule: 'Rim hidden: good. Rim showing: get it measured.',
  },
  {
    id: 'misty', level: 1, skill: 'before', part: 'heater',
    scene: "It's raining, and every window is misty. You're late.", ask: DO,
    best: ['Blow warm air at the glass, and wait until it is all clear', 'You have to be able to see out of all of them before you go.'],
    wrong: [['Wipe a hole in front of you with your sleeve, and go', 'You would miss whatever is at the side. And it will mist up again.'], ['Go, and let it clear as you drive', 'The first minute is when you pull out, and you need to see.']],
    rule: 'If you can see out of every window, you can go.',
  },
  {
    id: 'bulge', level: 2, skill: 'before', part: 'tyres',
    scene: 'There is a bump like half an egg on the side of a tyre. It has plenty of air.', ask: 'Can you drive on it?',
    best: ['No. Change it first', 'The inside is broken, and it could burst at any time.'],
    wrong: [['Yes, if you let a little air out of it', 'The air is not the problem. Less of it makes the tyre weaker.'], ['Yes, as long as you keep off the motorway', "It can burst at 30 as well. It's against the law on any road."]],
    rule: 'Cuts and bumps on the side of a tyre: do not drive.',
  },
  {
    id: 'wrong-fuel', level: 2, skill: 'before', part: 'fuel',
    scene: "You've just put petrol in a diesel car. You haven't started it.", ask: DO,
    best: ["Don't turn the key at all. Tell the staff, and call for help", 'While it stays in the tank, it can be drained. Once it goes round the engine, it costs far more.'],
    wrong: [['Fill the rest with diesel, to thin it out', 'The petrol would still go through the engine.'], ['Drive slowly to the nearest garage', 'That pumps it all the way round. It may be the end of the engine.']],
    rule: 'It happens to lots of people. What matters is not to start it.',
  },
  {
    id: 'dead-again', level: 3, skill: 'before', part: 'battery',
    scene: 'The battery was flat, so a friend helped you to start it. You drove for an hour. Next morning, it is flat again.', ask: DO,
    best: ['Have the battery and the alternator tested', 'Either it is too old to hold a charge, or nothing is charging it. A garage can tell you which.'],
    wrong: [['Drive for two hours next time', 'An hour should have been enough, so something else is wrong.'], ['Buy a new battery today, and hope', 'If the alternator is at fault, the new one will be flat soon, too.']],
    rule: 'Test before you pay for a part.',
  },
  {
    id: 'belt-proof', level: 3, skill: 'before', part: 'belt',
    scene: 'You find a car that you like. It has done 92,000 miles, and nobody knows if the timing belt was ever changed.', ask: 'What do you do?',
    best: ['Ask for proof, or allow for the cost of a new one', 'If it snaps, it can wreck the engine, and there is often no warning. A new one is about £430.'],
    wrong: [['Listen to the engine. If it sounds good, buy the car', "You can't hear it coming."], ['Wait for the MOT, as they test it', "They don't. It's behind a cover."]],
    rule: 'No proof means that it was not done.',
  },
];

export const repairsBank: ChoiceQuestion[] = faults.map((fault) => {
  const part = partById(fault.part)!;
  const lamp = fault.lamp ? lamps[fault.lamp] : undefined;
  return {
    kind: 'choice',
    id: `repairs-${fault.id}`,
    game: 'repairs',
    skill: fault.skill,
    level: fault.level,
    scene: [fault.scene],
    ask: fault.ask,
    ...(lamp ? { picture: { svg: lamp.svg, says: `${lamp.looks[0].toUpperCase()}${lamp.looks.slice(1)}.` } } : {}),
    options: [
      { text: fault.best[0], why: fault.best[1], call: 'best' },
      ...fault.wrong.map(([text, why]) => ({ text, why, call: 'risky' as const })),
    ],
    method: [fault.rule],
    reveal: { svg: stillOf(partArt[fault.part]), says: `${part.looks}.`, name: part.name, wide: true },
  };
});
