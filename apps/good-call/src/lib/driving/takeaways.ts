// The key words of each driving module, and what to remember from it (src/lib/takeaways.ts).

import type { Takeaways } from '../takeaways';

const word = (term: string, meaning: string) => ({ term, meaning });
const from = (from: string, text: string) => ({ from, text });

export const drivingTakeaways: Record<string, Takeaways> = {
  'learner/licence': {
    words: [word('Provisional licence', 'The licence that lets you learn. You can apply from 15 years and 9 months.'), word('DVLA', 'The office that keeps the records of drivers and cars in England, Scotland and Wales.')],
    learned: [from('twenty-metres', 'You have to be able to read a number plate from 20 metres.'), from('moved-in-june', 'Move house, tell DVLA. It is free.'), from('an-expensive-licence', 'Go to GOV.UK yourself. Other sites charge more.')],
  },
  'learner/lessons': {
    words: [word('L plates', 'Red letters on the front and back that show a learner is driving. In Wales, they can be a D.'), word('ADI', 'An approved driving instructor: somebody who has passed the tests to teach.'), word('Stalling', 'When the engine stops because you lifted the clutch too fast. Everybody does it.')],
    learned: [from('your-cousin-offers', 'Whoever sits with you must be 21 or over, with a licence for three years.'), from('the-pink-badge', 'Green badge: qualified. Pink badge: training. No badge: no money.'), from('only-sunny-streets', 'Practise the roads that worry you while somebody is beside you.')],
  },
  'learner/theory': {
    words: [word('Hazard perception', 'The part of the theory test with films. You press when a danger starts to develop.'), word('Mock test', 'A practice test, set out like the real one.')],
    learned: [from('the-same-mock', 'A score counts only when the questions are new.'), from('clicking-everything', 'Press when you would lift your foot. Not all the time.'), from('hard-to-read', 'Ask for extra time and a voiceover when you book.')],
  },
  'learner/test': {
    words: [word('Examiner', 'The person who sits beside you in the test, and marks how safely you drive.'), word('Independent driving', 'The part of the test where you follow signs or a sat nav by yourself.')],
    learned: [from('the-first-mistake', 'You can pass with mistakes. Drive the next bit well.'), from('left-or-right', 'The wrong way, done safely, is not a fault.')],
  },
  'rules/speed': {
    words: [word('National speed limit', 'The limit when no number is shown: 60 on a single road and 70 on a dual carriageway, for a car.'), word('Dual carriageway', 'A road with something down the middle that keeps the two directions apart.')],
    learned: [from('no-signs', 'Street lights and no signs: 30 in England and Scotland, 20 in Wales.'), from('only-ten-over', 'At 40, it takes three cars longer to stop than at 30.'), from('eight-minutes-late', 'Going faster saves very little. Ringing ahead saves more.')],
  },
  'rules/gaps': {
    words: [word('Stopping distance', 'How far you go from seeing a danger to standing still.'), word('Thinking distance', 'How far you go before your foot reaches the brake.'), word('Tailgating', 'Driving too close to the car in front to be able to stop.')],
    learned: [from('two-seconds', 'Two seconds when it is dry. Four when it is wet.'), from('into-your-gap', 'Somebody took your gap? Make it again.'), from('tyres-and-tarmac', 'In a queue, stop where you can see tyres and tarmac.')],
  },
  'rules/junctions': {
    words: [word('Priority', 'Whose turn it is. It tells you who should go, and not who will.'), word('Box junction', 'Yellow criss-cross lines. Stay out until your way out is clear.'), word('Emerge', 'To come out of a side road onto another road.')],
    learned: [from('its-indicator-is-on', 'Watch the wheels, and not the indicator.'), from('the-yellow-box', 'Look for your space on the far side first.'), from('lights-change-on-you', 'Over the line already? See them stop, then finish your turn.')],
  },
  'rules/roundabouts': {
    words: [word('Mini-roundabout', 'A small one, painted on the road. You go round the circle, and not over it.'), word('Exit', 'A road that leaves the roundabout. Count them as you go round.')],
    learned: [from('the-third-exit', 'Going right: right lane, right signal, then left to leave.'), from('everybody-stops', 'If everybody stops, go slowly, and only when somebody lets you.')],
  },
  'rules/overtaking': {
    words: [word('Overtaking', 'Going past somebody who is moving the same way as you.'), word('Merging in turn', 'In slow traffic, one car from each lane goes at a time, like a zip.')],
    learned: [from('behind-the-tractor', 'If you have to ask whether there is time, there isn\'t.'), from('parked-on-your-side', 'If it is on your side, you wait.'), from('the-lane-ends', 'In slow traffic, use the lane to its end, then take turns.')],
  },
  'rules/motorways': {
    words: [word('Slip road', 'The road that takes you onto a motorway, or off it.'), word('Hard shoulder', 'The strip at the left edge, for emergencies only.'), word('Smart motorway', 'One where the signs can change the limit, and close lanes.')],
    learned: [from('missed-the-exit', 'Missed it? Go to the next one.'), from('the-red-cross', 'Red X: get out of that lane.'), from('the-middle-lane', 'Keep left unless you are overtaking.')],
  },
  'rules/parking': {
    words: [word('Dropped kerb', 'A low part of the pavement, for wheelchairs and prams. Never park across one.'), word('Blue Badge', 'A badge that lets disabled people park closer to where they are going.')],
    learned: [from('two-minutes-by-the-school', 'Zigzags are there so that children can be seen.'), from('nose-down-the-hill', 'Downhill: reverse gear, wheels to the kerb.'), from('reversing-out', 'Reverse in, drive out.')],
  },
  'rules/nations': {
    words: [word('R plate', 'In Northern Ireland, a sign on the car that shows its driver has just passed.'), word('Graduated licence', 'A licence that comes in steps: a wait, a logbook, and some limits for new drivers.')],
    learned: [from('which-rules', 'Northern Ireland has its own rules for learners. nidirect has them.'), from('the-amber-r', 'L for learning. R for just passed.'), from('a-day-in-edinburgh', 'Scotland\'s drink limit is lower. The safe amount is none.')],
  },
  'signs/shapes': {
    words: [word('Order', 'A sign that you must obey. Most of them are circles.'), word('Warning', 'A sign that tells you what is ahead. Most of them are triangles.')],
    learned: [from('the-sign-you-dont-know', 'Triangles warn. Circles order. Rectangles inform.'), from('red-ring-or-blue', 'Red ring: don\'t. Blue circle: do.')],
  },
  'signs/lights': {
    words: [word('Amber', 'The orange light in the middle. On its own, it means stop.'), word('Filter arrow', 'A green arrow that lets you go one way while others wait.')],
    learned: [from('amber-ahead', 'Amber means stop, and not hurry.'), from('red-and-amber', 'Red and amber still means stop. Green comes next.'), from('the-lights-are-out', 'No lights means nobody has priority.')],
  },
  'signs/markings': {
    words: [word('Hazard line', 'Long white dashes with short gaps, down the middle. They warn of danger ahead.'), word('Studs', 'Small lights set into the road, which shine back at your headlights.')],
    learned: [from('two-white-lines', 'Solid line on your side: stay behind.'), from('the-long-dashes', 'More paint, more danger.')],
  },
  'signs/signals': {
    words: [word('Arm signal', 'A sign that a driver, a rider or a police officer makes with an arm.'), word('School crossing patrol', 'The person with a round sign on a pole, who stops cars for children.')],
    learned: [from('the-officers-arm', 'A police officer beats a green light.'), from('the-thumbs-up', 'Flashing headlights mean "I\'m here", and not "go".'), from('blue-lights-behind-you', 'Signal, find a safe place, stop, engine off.')],
  },
  'people/feet': {
    words: [word('Right of way', 'Whose turn it is. It tells you who should go, and not who will.'), word('Far-hand reach', 'Opening a car door with the hand furthest from it, so that you turn and look.')],
    learned: [from('it-should-stop', "Know it's your turn, and still check they've seen you."), from('the-car-door', 'Far hand, turn, look, open.'), from('home-in-the-dark', 'No lights, no ride. Walk it home.')],
  },
  'people/crossings': {
    words: [word('Belisha beacon', 'The orange ball on a striped pole at a zebra crossing.'), word('Puffin', 'A crossing with lights that can see whether people are still on it.'), word('Toucan', 'A crossing that two can use: people walking, and people on bikes.')],
    learned: [from('waiting-at-the-stripes', 'Somebody waiting at a zebra? It\'s their turn.'), from('its-flashing-amber', 'Flashing amber: go only if it\'s empty.'), from('the-crossing-isnt-empty', 'Turning in or out? People on foot go first.')],
  },
  'people/riders': {
    words: [word('Filtering', 'When a motorbike rides between slow lines of cars. It is legal.'), word('Blind spot', 'The part of the road that your mirrors can\'t show you. Look over your shoulder for it.')],
    learned: [from('round-the-bend', 'Pass a horse at 10 mph or less, with two metres to spare.'), from('the-wobble', 'A look over the shoulder is a signal.'), from('between-the-queues', 'Look for the bike before you look for the gap.')],
  },
  'people/giants': {
    words: [word('Articulated lorry', 'A long lorry that bends in the middle.'), word('Swing out', 'When a long vehicle moves one way first, so that it can turn the other.')],
    learned: [from('the-lorry-swings-right', 'The space beside a turning lorry is for the lorry.'), from('the-bus-wants-out', 'Near a bus stop, expect feet.'), from('sirens-at-a-red-light', 'Make room when it is safe. Never through a red light.')],
  },
  'hazards/looking': {
    words: [word('Hazard', 'Anything that could make you change speed or direction.'), word('Developing hazard', 'One that is starting to happen now, so you have to act.')],
    learned: [from('a-ball-in-the-road', 'Ask what comes next. Ball, then child.'), from('feet-under-the-van', 'Look under, over and through things.'), from('the-steamed-up-car', 'Find the one thing that could change.')],
  },
  'hazards/weather': {
    words: [word('Aquaplaning', 'When tyres ride up on water and lose touch with the road.'), word('Black ice', 'Ice that is so clear that the road only looks wet.')],
    learned: [from('it-comes-down-fast', 'Only go as fast as you could stop in what you can see.'), from('the-steering-goes-light', 'Light steering in the rain: feet off, hands still.'), from('a-hole-in-the-ice', 'Clear all the glass before you go.')],
  },
  'hazards/night': {
    words: [word('Dipped headlights', 'Your normal headlights, which point down at the road.'), word('Full beam', 'Your brightest headlights. Only for dark roads, with nobody in front.')],
    learned: [from('full-beam-at-you', 'Dazzled? Look left, slow down.'), from('when-to-dip', 'Dip for anyone in front of you.')],
  },
  'hazards/country': {
    words: [word('Passing place', 'A wide spot on a narrow lane, where two cars can get past each other.'), word('Blind bend', 'One that you can\'t see round.')],
    learned: [from('one-lane-two-cars', 'Whoever is nearest to the gap goes back, and uphill comes first.'), from('sixty-says-the-sign', 'The sign says the most. The bend says how much.')],
  },
  'hazards/focus': {
    words: [word('Hands-free', 'Using a phone without holding it. It is legal, and it still takes your mind off the road.'), word('Designated driver', 'The one who agrees not to drink, and takes everybody home.')],
    learned: [from('her-phone-lights-up', 'Take the phone job away from the driver.'), from('he-seems-all-right', 'You can always say no to a lift.'), from('five-in-the-car', 'Fill your car slowly.'), from('six-hours-later', 'You can still be over the limit the next morning.')],
  },
  'hazards/temper': {
    words: [word('Road rage', 'Losing your temper with another driver, and acting on it.'), word('Panic attack', 'A sudden rush of fear, with a fast heart and short breath. It feels dangerous, and it passes.')],
    learned: [from('hes-getting-out', 'Stay in, lock up, leave.'), from('after-the-argument', 'Calm first, then keys.'), from('heart-going-fast', 'Get to a safe place, then let it pass.')],
  },
  'car/checks': {
    words: [word('Dipstick', 'The metal stick that shows how much oil there is.'), word('Coolant', 'The coloured water that keeps the engine from getting too hot.')],
    learned: [from('the-dipstick', 'Flat ground, cool engine, wipe, dip, read.'), from('steam-from-the-bonnet', 'Never open a hot cap.')],
  },
  'car/tyres': {
    words: [word('Tread', 'The pattern cut into a tyre. It pushes water away so that the tyre can grip.'), word('Tyre pressure', 'How much air is in it. Check it when the tyre is cold.')],
    learned: [from('the-twenty-pence-test', 'If you can see the edge of a 20p, get the tyre checked.'), from('a-bump-on-the-side', 'A bump on the side means a new tyre.')],
  },
  'car/warnings': {
    words: [word('Brake pads', 'The parts that press on the brake to slow the wheel. They wear out.'), word('ABS', 'Anti-lock brakes. They stop the wheels from locking when you brake hard.')],
    learned: [from('the-red-oil-can', 'Red means stop.'), from('the-amber-engine', 'Amber: book it in. Flashing: stop.'), from('it-pulls-to-the-left', 'Brakes should be firm, quiet and straight.')],
  },
  'car/loads': {
    words: [word('Headrest', 'The top part of your seat. It protects your neck if you\'re hit from behind.'), word('Booster', 'A seat that lifts a child up, so that the belt sits in the right place.')],
    learned: [from('the-box-on-the-back-seat', 'Anything loose in a car can hit you.'), from('your-nephew-is-six', 'Under 14, the driver answers for the seat or the belt.')],
  },
  'car/electric': {
    words: [word('Range', 'How far a car can go on what is left in its battery.'), word('Rapid charger', 'The fastest kind, often by a main road. It fills most of the battery in under an hour or so.')],
    learned: [from('nineteen-miles-left', 'Plan to arrive with some left.'), from('nobody-heard-you', 'In a quiet car, act as if nobody knows you\'re there.')],
  },
  'car/costs': {
    words: [word('MOT', 'The yearly safety test for a car that is three years old or more.'), word('Fronting', "Saying that someone else is the main driver to get cheaper insurance. It's fraud."), word('Black box', 'A device that tells the insurer how you drive. It can make insurance cheaper.')],
    learned: [from('twelve-hundred-pounds', 'Look up the insurance before you choose the car.'), from('in-mums-name', 'Tell the insurer the truth, or they may not pay.'), from('the-little-black-box', 'Compare the rules as well as the price.')],
  },
  'car/buying': {
    words: [word('Log book', 'Also called the V5C. It says who looks after the car, and where.'), word('MOT history', 'Every test a car has had, with its faults and its miles. It\'s free on GOV.UK.')],
    learned: [from('three-years-of-mots', 'Look up the car\'s past before you go to see it.'), from('viewing-in-the-rain', 'See it where it lives, in the light, with the log book.'), from('the-garage-finds-more', 'Ask what\'s wrong, how soon, and how much in writing.')],
  },
  'trouble/breakdowns': {
    words: [word('Hazard lights', 'All four orange lights flashing together, to warn people that you have stopped.'), word('Hard shoulder', 'The strip at the left edge of a motorway, for emergencies only.')],
    learned: [from('the-hard-shoulder', 'Out on the left, behind the barrier, then ring.'), from('first-one-there', 'Ring 999, warn others, stay. Leave their helmet on.'), from('smoke-from-the-bonnet', 'Smoke: stop, out, away, 999. Leave the bonnet shut.')],
  },
  'trouble/crashes': {
    words: [word('Third party', 'Anyone in a crash who isn\'t you. The law says your insurance has to cover them.'), word('Excess', 'The part of a repair that you pay yourself before the insurance pays the rest.')],
    learned: [from('nobody-saw', 'Stop, leave your details, or tell the police within a day.'), from('say-sorry-or-not', 'Names, plates, photos, insurer. Every time.'), from('three-days-later', 'After a crash, you make the calls.')],
  },
  'trouble/aid': {
    words: [word('CPR', 'Pressing on somebody\'s chest to keep their blood moving when their heart has stopped.'), word('Defibrillator', 'A machine that can restart a heart. It tells you what to do, so anyone can use it.')],
    learned: [from('hes-not-breathing', 'Not breathing? 999, then press.'), from('she-says-shes-fine', '"I\'m fine" isn\'t a check-up.')],
  },
  'trouble/rails': {
    words: [word('Level crossing', 'A place where a road goes across a railway.'), word('Half barrier', 'A gate that only closes one side of the road. Never drive round it.')],
    learned: [from('stuck-on-the-crossing', 'Get out, get clear, then ring.'), from('still-flashing', 'Lights still flashing means there is still a train.'), from('fire-in-the-tunnel', 'Smoke in a tunnel: leave the car, and follow the signs.')],
  },
  'better/first': {
    words: [word('Penalty points', 'Marks on your licence for breaking the rules. New drivers lose it at six.'), word('P plates', 'Green letters that show you have just passed. You don\'t have to use them.')],
    learned: [from('your-first-two-years', 'In the first two years, one phone in your hand can end it.'), from('two-in-the-morning', 'Leave the late-night drives until you have had more practice.'), from('the-slip-road', 'Scared of motorways? Book one more lesson, on one.')],
  },
  'better/aware': {
    words: [word('Commentary driving', 'Saying out loud what you can see and what you will do about it.'), word('Pass Plus', 'At least six hours of extra lessons after your test, on roads that lessons often miss.')],
    learned: [from('say-what-you-see', 'What can I see, what could it do, what will I do?'), from('five-near-misses', 'After a near miss, ask what the first clue was.')],
  },
  'better/smooth': {
    words: [word('Engine braking', 'Slowing down by lifting your foot, without using the brake.'), word('Coasting', 'Rolling along in neutral, or with the clutch down. You have less control, so don\'t.')],
    learned: [from('red-light-far-away', 'Look far ahead, and let the car do the slowing.'), from('the-empty-roof-box', 'Weight, wind and heavy feet cost you money.')],
  },
  'better/trips': {
    words: [word('Micro-sleep', 'Falling asleep for a few seconds without noticing. At 70 mph, that is 31 metres a second.'), word('Services', 'A place to stop beside a motorway, with toilets, food and fuel.')],
    learned: [from('two-hours-to-go', 'If you have lost a mile, stop.'), from('turn-around-says-the-phone', 'Gone wrong? Stop first, then look.'), from('on-the-other-side', 'Every time you set off: which side?')],
  },
};
