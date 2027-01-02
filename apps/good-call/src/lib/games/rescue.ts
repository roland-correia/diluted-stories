// "Rescue": first aid for the people around you, one emergency at a time. Some questions ask
// what to do, and some ask what comes first. Everything here follows St John Ambulance's own
// advice, or the NHS's (the pages are in the game's sources). It is practice, not a qualification.

import type { ChoiceQuestion, Level, OrderQuestion } from './types';
import { bankOf } from './written';

const steps: { id: string; level: Level; scene: string; items: [text: string, why: string][]; tip: string }[] = [
  {
    id: 'hot-oil', level: 1,
    scene: 'Hot oil has splashed on to your arm at the cooker.',
    items: [
      ['Move away from the heat, and turn it off.', 'You can\'t help yourself, or anybody else, while there is more hot oil about.'],
      ['Hold it under cool running water for 20 minutes, and take off your watch.', 'Cooling it is what stops the damage. The watch comes off before your arm swells.'],
      ['Lay cling film over it.', 'It keeps the burn clean, and only goes on once it is cool.'],
    ],
    tip: 'Safe, cool, cover.',
  },
  {
    id: 'cut-leg', level: 1,
    scene: 'A friend has a deep cut on their leg, and it is bleeding heavily.',
    items: [
      ['Press hard on it with a clean cloth.', 'Slowing the bleeding comes before everything else.'],
      ['Call 999 on speaker, and keep pressing.', 'Now help is coming, and your hands haven\'t moved.'],
      ['Lay them down with their legs raised, and keep them warm.', 'Losing blood can lead to shock, and this helps.'],
    ],
    tip: 'Press, call, lay them down.',
  },
  {
    id: 'shop-floor', level: 2,
    scene: 'A woman has collapsed in a shop. She isn\'t moving.',
    items: [
      ['Check that it is safe, then shout and tap her shoulders.', 'You find out if she can respond, without getting hurt yourself.'],
      ['Tilt her head back, and look for normal breathing for up to 10 seconds.', 'This decides what you do next. Gasping now and then doesn\'t count.'],
      ['Call 999 on speaker, and send someone for a defibrillator.', 'She isn\'t breathing normally, so you need help on its way before you start.'],
      ['Push hard and fast on the centre of her chest.', 'Once you start, you don\'t stop until someone takes over.'],
    ],
    tip: 'Check, breathing, call, push.',
  },
  {
    id: 'stuck-food', level: 2,
    scene: 'An adult at your table is choking.',
    items: [
      ['Ask if they are choking, and tell them to cough.', 'If they can cough, that works better than anything you can do.'],
      ['Give up to five sharp blows between the shoulder blades.', 'This is for when coughing hasn\'t worked. Check their mouth after each one.'],
      ['Give up to five sharp pulls, in and up, above the belly button.', 'Next, if the blows didn\'t shift it.'],
      ['Call 999, then go back to blows and pulls.', 'Keep going until it clears, or help comes.'],
    ],
    tip: 'Cough, blows, thrusts, call.',
  },
  {
    id: 'asleep-on-the-stairs', level: 3,
    scene: 'You find a neighbour lying on the landing. He doesn\'t answer, and he is breathing normally.',
    items: [
      ['Roll him on to his side, and tilt his head back.', 'It keeps his airway open, and lets anything in his mouth drain out.'],
      ['Call 999.', 'Someone who can\'t be woken always needs an ambulance.'],
      ['Stay, and keep checking that he is breathing.', 'It can change quickly. If it does, tell the call handler.'],
    ],
    tip: 'On their side, call, stay.',
  },
  {
    id: 'shaking-stops', level: 3,
    scene: 'A classmate has fallen to the floor, and is jerking all over.',
    items: [
      ['Look at the time, and move hard things out of the way.', 'How long it lasts matters, and so does not hitting a chair leg.'],
      ['Put something soft under their head.', 'It protects them without holding them down.'],
      ['When the jerking stops, check their breathing and roll them on to their side.', 'If they are breathing, this keeps their airway clear while they come round.'],
      ['Stay with them until they are fully awake.', 'It can take up to half an hour, and people are often confused at first.'],
    ],
    tip: 'Time it, protect them, then on their side. Call 999 if it is their first, or lasts more than five minutes.',
  },
];

export const rescueOrders: Omit<OrderQuestion, 'shown'>[] = steps.map((s) => ({
  kind: 'order',
  id: `rescue/${s.id}`,
  game: 'rescue',
  skill: 'order',
  level: s.level,
  scene: [s.scene],
  ask: 'What order would you do these in?',
  slots: s.items.length === 3 ? ['First', 'Next', 'Last'] : ['First', 'Next', 'After that', 'Last'],
  items: s.items.map(([text, why]) => ({ text, why })),
  method: [s.tip],
}));

export const rescueChoices: ChoiceQuestion[] = bankOf('rescue', 'What should you do?', [
  {
    id: 'nosebleed', level: 1, skill: 'act',
    scene: 'Your little cousin has a nosebleed.',
    best: ['Sit her down, lean her forward, and pinch the soft part of her nose for 10 to 15 minutes', 'Leaning forward lets the blood come out, not go down her throat. Holding on without checking gives it time to seal.'],
    okay: ['Give her a tissue, and tell her to hold it there', 'She will need the tissue. It is the pinching that stops it.'],
    risky: ['Tip her head back', 'The blood runs down her throat, and could block her airway or make her sick.'],
    tip: 'Forward, not back. If it lasts longer than 15 minutes, go to A&E.',
  },
  {
    id: 'faint', level: 1, skill: 'act',
    scene: 'It is hot in assembly. The person beside you says that they feel faint.',
    best: ['Help them to lie down, and raise their legs a little', 'It gets blood back to their head. When they feel better, help them sit up slowly.'],
    okay: ['Open a window', 'Fresh air helps. They could still fall, though, so get them down first.'],
    risky: ['Walk them quickly to the door', 'If they faint on the way, they will fall a long way on to something hard.'],
    tip: 'Down first, legs up, then slowly back up.',
  },
  {
    id: 'cold-swimmer', level: 1, skill: 'leave',
    scene: 'Someone is struggling in a lake. You can swim well.',
    ask: 'What should you not do?',
    best: ['Jump in after them', 'Cold water can overpower strong swimmers too, and then there are two people to save.'],
    risky: [
      ['Shout to them to float on their back', 'You should do this. Floating gives them time to get their breath back.'],
      ['Throw them something that floats', 'You should do this. A ring, a ball or even an empty bottle gives them something to hold.'],
    ],
    tip: 'Stay out. Call 999, tell them to float, and throw something.',
  },
  // ---------------------------------------------------------------- medium
  {
    id: 'droopy-face', level: 2, skill: 'spot',
    scene: 'Your grandad\'s face has dropped on one side, and his words are coming out jumbled.',
    ask: 'What could it be?',
    best: ['A stroke. Call 999 now', 'Face, arms, speech, time: any one of the signs is enough. The sooner he is treated, the more of him can be saved.'],
    okay: ['He needs a doctor. Ring the surgery', 'He does need a doctor, much faster than that. This is a 999 call.'],
    risky: ['He is tired. Let him lie down for an hour', 'That is an hour of damage. Even if it goes away, he needs to be seen.'],
    tip: 'FAST: face, arms, speech, time to call 999.',
  },
  {
    id: 'allergic', level: 2, skill: 'act',
    scene: 'After a bite of cake, your friend\'s lips swell up, and she is struggling to breathe. She has an adrenaline pen in her bag.',
    best: ['Help her to use the pen straight away, then call 999', 'This is a severe allergic reaction, and adrenaline is what treats it. The instructions are on the side of the pen.'],
    okay: ['Call 999, and wait to be told what to do', 'They will tell you to use the pen. Every minute counts, so use it now and call straight after.'],
    risky: ['Give her an allergy tablet, and see if it settles', 'Tablets are far too slow for this. She could stop breathing first.'],
    tip: 'Trouble breathing after an allergy: pen, 999, and say "anaphylaxis".',
  },
  {
    id: 'holding-down', level: 2, skill: 'leave',
    scene: 'A man on the bus is having a seizure.',
    ask: 'What should you not do?',
    best: ['Hold him still, or put something in his mouth', 'Both can injure him. He can\'t swallow his tongue, and he can\'t control the movements.'],
    risky: [
      ['Move bags and hard things away from him', 'You should do this. It keeps him from being hurt.'],
      ['Time how long it goes on', 'You should do this. More than five minutes means a 999 call.'],
    ],
    tip: 'Protect, don\'t hold.',
  },
  {
    id: 'inhaler', level: 2, skill: 'act',
    scene: 'A teammate is wheezing badly after a run. He has asthma, and his blue inhaler is in his bag.',
    best: ['Sit him down, and help him to take his inhaler', 'Sitting up makes breathing easier, and the blue one works within minutes. If it isn\'t helping, call 999.'],
    okay: ['Get him to sit still until it passes', 'Sitting is right. The inhaler is what opens his airways, so get that too.'],
    risky: ['Lie him down flat, with his legs up', 'It is harder to breathe lying down.'],
    tip: 'Sit up, inhaler, and 999 if it isn\'t easing, or he hasn\'t got one.',
  },
  {
    id: 'low-sugar', level: 2, skill: 'spot',
    scene: 'Your friend has diabetes, and takes insulin. He is sweaty, shaking and muddled, and he can still swallow.',
    ask: 'What does he need?',
    best: ['Something sugary to drink, like juice', 'These are signs of low blood sugar. Juice brings it up fast, and he should check again in 10 to 15 minutes.'],
    okay: ['A sandwich and a sit down', 'Food comes next, to keep it up. On its own, it is too slow.'],
    risky: ['A diet cola', 'There is no sugar in it, so nothing will change, and he will get worse.'],
    tip: 'Sugar first, then food. If he passes out, give him nothing by mouth, and call 999.',
  },
  // ---------------------------------------------------------------- hard
  {
    id: 'seizure-in-a-wheelchair', level: 3, skill: 'act',
    scene: 'A girl in a wheelchair is having a seizure. Her belt is done up.',
    best: ['Put the brakes on, leave the belt done up, and support her head', 'The belt stops her falling. Something soft behind her head keeps it from getting knocked.'],
    okay: ['Move the tables and chairs away from her', 'That helps. Put the brakes on first, though, so that the chair can\'t roll.'],
    risky: ['Undo the belt, and lift her down to the floor', 'You could both get hurt. She is safer where she is, unless the chair itself is in danger.'],
    tip: 'Brakes on, belt on, head held. Time it.',
  },
  {
    id: 'up-and-about', level: 3, skill: 'leave',
    scene: 'A boy had a very bad allergic reaction. He used his adrenaline pen, and he feels much better. The ambulance is on its way.',
    ask: 'What should you not do?',
    best: ['Let him get up and walk about', 'Standing or walking can be dangerous now, even when he feels well. He stays down until help comes.'],
    risky: [
      ['Keep his second pen ready', 'You should do this. If he is no better five minutes after the first, he needs it.'],
      ['Let him sit up slowly, if it is hard to breathe', 'You can do this. He just mustn\'t stand.'],
    ],
    tip: 'Feeling better isn\'t the end of it. Stay down, and go to hospital.',
  },
  {
    id: 'live-wire', level: 3, skill: 'leave',
    scene: 'Your brother has had an electric shock from a broken lamp. His hand is still on it.',
    ask: 'What should you not do?',
    best: ['Grab him, to pull him away', 'The electricity would go through you as well. Then nobody is left to help.'],
    risky: [
      ['Turn the power off at the wall', 'You should do this first. It is the safest way to break the contact.'],
      ['Call 999 once he is clear of it', 'You should do this. An electric shock can hurt someone on the inside.'],
    ],
    tip: 'Power off first. Then help.',
  },
  {
    id: 'chest-pain', level: 3, skill: 'spot',
    scene: 'A teacher is pale and sweating, with a tight pain in her chest that is spreading to her arm.',
    ask: 'What should you do?',
    best: ['Call 999, and help her to sit on the floor with her knees bent', 'It could be a heart attack. Sitting on the floor, leaning on something, takes the strain off her heart.'],
    okay: ['Ask someone to drive her to hospital', 'An ambulance can start treating her as soon as it arrives. In a car, nobody can.'],
    risky: ['Take her outside for a walk and some air', 'Walking makes her heart work harder, just when it can\'t.'],
    tip: 'Chest pain that spreads, with sweating: call 999 and keep them still.',
  },
  {
    id: 'knocked-head', level: 3, skill: 'spot',
    scene: 'Your friend banged her head at football ten minutes ago. She seemed fine. Now she is confused, and keeps asking what the score is.',
    ask: 'What should you do?',
    best: ['Call 999, and stay with her', 'Getting confused after a bang on the head can mean that her brain is hurt. It needs looking at now, even though she seemed fine.'],
    okay: ['Sit her down with something cold on the bump', 'That is right for a mild knock. Being confused makes it more than that.'],
    risky: ['Let her play on, as long as she feels up to it', 'A second knock could be far worse. Nobody goes back on until they have been checked.'],
    tip: 'Confused, very sleepy or being sick after a bang on the head: call 999.',
  },
  {
    id: 'too-much-to-drink', level: 3, skill: 'leave',
    scene: 'Someone at a party has drunk far too much. He is lying on the floor and won\'t wake up, but he is breathing.',
    ask: 'What should you not do?',
    best: ['Leave him to sleep it off', 'His body is still taking in the alcohol, so he can get worse. He could choke if he is sick.'],
    risky: [
      ['Roll him on to his side', 'You should do this. It keeps his airway clear if he is sick.'],
      ['Call 999', 'You should do this. Someone who won\'t wake up needs an ambulance.'],
    ],
    tip: 'Won\'t wake? On his side, call 999, and stay.',
  },
]);
