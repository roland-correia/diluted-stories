// The garage: a car to look inside, one part at a time (the Garage tab in Driving). Pick a
// way of looking at the car, then a part: the picture zooms in to it, and it is drawn cut
// open, with the same four things said about each in the same order. Somebody who finds a
// wall of text hard gets one part at a time, a picture and a few lines.
//
// What the examiner may ask in a driving test ("show me, tell me") is kept with the part it
// is about, in our own words, so it is learned where it makes sense.
//
// The drawings are in garage-art.ts. Prices are UK averages from the RAC, looked up on the
// date below. test/garage.test.ts in platform/good-call checks that every part is complete.

export interface Asked {
  ask: string;
  say: string;
}

export interface Part {
  id: string;
  /** One word. */
  name: string;
  /** What is on its drawing, for anyone who can't see it. */
  looks: string;
  does: string;
  check: string;
  watch: string;
  cost?: string;
  /** What an examiner may ask about it. */
  test?: Asked[];
  /** The warning light that belongs to it (lamps in pictures.ts). */
  lamp?: string;
  /** Other words people use for it, for Search. */
  also: string;
  /** Where to learn more: "group/module". */
  module?: string;
}

export interface Bay {
  id: string;
  /** One word, like every name. */
  name: string;
  looks: string;
  parts: Part[];
  /** Where each part is on the drawing. */
  spots: Record<string, [number, number]>;
}

/** What is said about a part, in this order, every time. */
export const SAID: { key: 'does' | 'check' | 'watch' | 'cost'; label: string }[] = [
  { key: 'does', label: 'What it does' },
  { key: 'check', label: 'Check it' },
  { key: 'watch', label: 'Watch for' },
  { key: 'cost', label: 'What it costs' },
];
export const ASKED = 'In your driving test';

export const PRICED_ON = '2027-01-01';

export const bays: Bay[] = [
  {
    id: 'outside',
    name: 'Outside',
    looks: 'A small pink car from the side, in a garage',
    spots: { boot: [42, 94], fuel: [57, 140], tyres: [82, 192], seats: [146, 96], mirrors: [188, 118], windscreen: [204, 78], lights: [284, 136], brakes: [238, 180] },
    parts: [
      {
        id: 'tyres',
        name: 'Tyres',
        looks: 'A tyre from the front, and a 20p coin standing in one of its grooves. The rim of the coin is hidden',
        does: 'They grip the road. Each one touches it with a patch about as big as your hand.',
        check: 'Once a week, when they\'re cold. Check the air, look for cuts and bumps, and stand a 20p in a groove.',
        watch: 'More wear on one edge, or a bump on the side. A tyre with a bump needs changing before you drive.',
        cost: 'It depends on the size, which is written on the side of the tyre. Less than 1.6 mm of tread is against the law.',
        test: [
          { ask: 'How do you check the air in your tyres?', say: 'The right number is in the handbook. Use a good gauge, when the tyres are cold. Don\'t forget the spare, and put the caps back on.' },
          { ask: 'How do you check that a tyre is safe to use?', say: 'No cuts or bulges, and at least 1.6 mm of tread across the middle three quarters, all the way round.' },
        ],
        lamp: 'tyre',
        also: 'tyre tread wheel pressure puncture flat 20p',
        module: 'car/tyres',
      },
      {
        id: 'brakes',
        name: 'Brakes',
        looks: 'A metal disc inside a wheel, and the same disc from the side with a pad squeezing it from each side',
        does: 'Two pads squeeze a metal disc that turns with the wheel. The rubbing slows the car down.',
        check: 'Press them gently as you set off. The pedal should feel firm, and the car should stop in a straight line.',
        watch: 'A squeal means that the pads are getting thin. Grinding means that they\'re worn out, so don\'t drive it.',
        cost: 'About £130 for the front pads. If the discs are worn as well, it\'s £150 to £250 more on a small car.',
        test: [{ ask: 'How do you check that the brakes work before a journey?', say: 'They shouldn\'t feel spongy or slack. Test them as you set off. The car shouldn\'t pull to one side.' }],
        lamp: 'brake',
        also: 'brake pads discs squeal grinding',
        module: 'car/warnings',
      },
      {
        id: 'lights',
        name: 'Lights',
        looks: 'The front of a car, with its beam pointing down at the road, and then straight ahead',
        does: 'They help you to see, and to be seen. Dipped ones point down, so that they don\'t dazzle anyone.',
        check: 'Turn them all on, and walk round the car. Wipe them clean while you\'re there.',
        watch: 'One that\'s dimmer than the other, or an indicator that blinks faster than usual. Often, it\'s only a bulb.',
        cost: 'A bulb is one of the cheapest things to change. On some newer cars, you have to change the whole light.',
        test: [
          { ask: 'How do you check your headlights and tail lights?', say: 'Turn them on, with the ignition on if it needs it, and walk round the car.' },
          { ask: 'As you drive, show how you turn on your dipped headlights.', say: 'Find the switch before you set off. A green light shows that they\'re on.' },
          { ask: 'How do you check your brake lights?', say: 'Press the brake, and look for the glow in a window behind you, or ask somebody to look.' },
        ],
        also: 'headlights bulb beam tail lights dipped',
        module: 'hazards/night',
      },
      {
        id: 'windscreen',
        name: 'Windscreen',
        looks: 'A windscreen with rain on it, two wipers going across it, and a small chip in the glass',
        does: 'It gives you a clear view. Each wiper pushes the rain away with a thin rubber blade.',
        check: 'Wipe the blades with a cloth, and look for chips when the glass is clean.',
        watch: 'Streaks or smears. The blades need changing once or twice a year.',
        cost: 'Have a chip mended while it\'s small. More than 10 mm in front of the driver, or 40 mm elsewhere, can fail the MOT.',
        also: 'wipers wiper blades chip crack glass window',
        module: 'hazards/weather',
      },
      {
        id: 'mirrors',
        name: 'Mirrors',
        looks: 'A car from above. Green shows what its mirrors can see, and red shows where another car is hidden',
        does: 'They show you what\'s behind you and beside you. The glass on the sides is usually curved, so things look further away than they are.',
        check: 'Set them before you move. You want a thin slice of your own car, and the road behind it.',
        watch: 'The places that no mirror shows, called blind spots. Look over your shoulder before you pull out or change lanes.',
        also: 'mirror blind spot wing mirror',
        module: 'hazards/looking',
      },
      {
        id: 'fuel',
        name: 'Fuel',
        looks: 'A green petrol nozzle going into a car, and a black diesel one beside it',
        does: 'Petrol or diesel goes in here. The one that your car needs is written inside the flap.',
        check: 'Read the flap, then the nozzle. Then fill.',
        watch: 'The wrong one. Don\'t start the engine, or even turn on the ignition. Tell the staff, and call for help.',
        cost: 'Driving fast, a roof box and soft tyres all use more of it.',
        lamp: 'fuel',
        also: 'petrol diesel pump wrong fuel fill up',
        module: 'better/smooth',
      },
      {
        id: 'seats',
        name: 'Seats',
        looks: 'Somebody sitting in a car seat, with a headrest behind their head and a belt across them',
        does: 'The belt holds you in a crash, and the headrest stops your head from being thrown back.',
        check: 'The headrest as high as your eyes, and close to your head. The belt flat, over your shoulder and low on your hips.',
        watch: 'A belt that\'s torn or twisted, or that doesn\'t lock when you pull it hard.',
        test: [{ ask: 'How do you make sure that your headrest is set correctly?', say: 'The hard part should be at least as high as your eyes, or the top of your ears. Have it as close to your head as is comfortable.' }],
        lamp: 'belt',
        also: 'seat belt seatbelt headrest head restraint child seat',
        module: 'car/loads',
      },
      {
        id: 'boot',
        name: 'Boot',
        looks: 'An open boot with a spare wheel, a red warning triangle and a bright jacket in it',
        does: 'It carries the heavy things, and whatever will help you when you\'re stuck.',
        check: 'Heavy things go low down, against the back seats. Find out if you have a spare wheel, or only a repair kit.',
        watch: 'Anything loose on the back seat or the shelf. In a crash, it keeps going.',
        also: 'trunk spare wheel triangle luggage jack',
        module: 'car/loads',
      },
    ],
  },
  {
    id: 'bonnet',
    name: 'Bonnet',
    looks: 'A car from the front with its bonnet open, and the parts of the engine inside',
    spots: { fluid: [52, 82], belt: [91, 122], washer: [51, 178], alternator: [104, 181], engine: [160, 104], oil: [164, 184], battery: [257, 92], coolant: [257, 148] },
    parts: [
      {
        id: 'engine',
        name: 'Engine',
        looks: 'An engine cut open, with four pistons going up and down, a spark above them and oil below',
        does: 'Fuel and air go in, a spark sets fire to them, and the push turns the wheels. It happens thousands of times a minute.',
        check: 'Listen to it start when it\'s cold. It should start easily, and run evenly.',
        watch: 'Shaking, losing power, or an engine light that flashes. Stop where it\'s safe, and call for help.',
        cost: 'A full service is about £170 to £300 for most cars. That\'s the yearly check that helps it to last.',
        lamp: 'engine',
        also: 'motor piston spark plugs service cylinder',
        module: 'car/checks',
      },
      {
        id: 'oil',
        name: 'Oil',
        looks: 'A long metal stick with two marks near the end. The oil comes to between them',
        does: 'It covers the moving parts of the engine, so that metal doesn\'t rub on metal.',
        check: 'On flat ground, with a cool engine. Wipe the stick, dip it and read it. Between the marks is good.',
        watch: 'A red oil light. Stop, and turn the engine off at once. Even a short drive can ruin it.',
        cost: 'A bottle to top it up is cheap. A new engine costs thousands.',
        test: [{ ask: 'How do you check that the engine has enough oil?', say: 'Find the dipstick, and check that the oil comes to between the two marks.' }],
        lamp: 'oil',
        also: 'dipstick engine oil top up oil change',
        module: 'car/checks',
      },
      {
        id: 'coolant',
        name: 'Coolant',
        looks: 'A tank of green liquid with two lines on it, joined to a radiator with a fan',
        does: 'It runs round the hot engine, then through the radiator, where the air cools it.',
        check: 'Look at the tank from the outside. It should be between the two lines.',
        watch: 'The needle going up, or steam. Stop and wait. Never open the cap while it\'s hot.',
        test: [{ ask: 'How do you check that the engine has enough coolant?', say: 'Find the tank, and look for the high and low marks on it. Say how you would top it up.' }],
        lamp: 'hot',
        also: 'radiator antifreeze overheating water temperature steam',
        module: 'car/checks',
      },
      {
        id: 'battery',
        name: 'Battery',
        looks: 'A car battery with a red end for plus and a black end for minus',
        does: 'It starts the engine, and runs the lights and the radio while the engine is off.',
        check: 'Most last three to five years. Find out how old yours is.',
        watch: 'An engine that turns slowly on a cold morning, or only a click. Somebody can help you to jump start it.',
        cost: 'About £60 to £200. The old one can\'t go in the bin, as it has acid in it, so ask the shop to take it.',
        lamp: 'battery',
        also: 'flat battery jump start jump leads dead 12v wont start',
        module: 'trouble/breakdowns',
      },
      {
        id: 'fluid',
        name: 'Fluid',
        looks: 'A foot pedal pushing yellow liquid along a pipe to the brake on a wheel',
        does: 'This is brake fluid. When you press the pedal, it carries the push to the wheels.',
        check: 'It should be between the two lines on its tank. If it\'s low, ask a garage why. It may be leaking.',
        watch: 'A pedal that feels soft, or goes down further than before. Don\'t drive it.',
        cost: 'About £90 or more to change it, which most cars need every two years.',
        test: [{ ask: 'How do you check that you have enough brake fluid?', say: 'Find its tank, and check the level against the high and low marks.' }],
        lamp: 'brake',
        also: 'brake fluid hydraulic spongy pedal',
        module: 'car/checks',
      },
      {
        id: 'washer',
        name: 'Washer',
        looks: 'A bottle of blue liquid, with a pipe that sprays it onto the windscreen',
        does: 'It sprays the windscreen clean. By law, it has to work.',
        check: 'Fill it to the top with screen wash. Plain water freezes.',
        watch: 'No spray. It may be empty, frozen or blocked.',
        test: [{ ask: 'As you drive, show how you wash the front and the back windscreen.', say: 'Find the switches while you\'re parked, so that you don\'t have to look for them.' }],
        lamp: 'washer',
        also: 'screen wash screenwash windscreen washer spray',
        module: 'car/checks',
      },
      {
        id: 'alternator',
        name: 'Alternator',
        looks: 'A round metal part, turned by a belt, with a cable to the battery',
        does: 'The engine turns it, and it makes electricity. That\'s what charges the battery as you drive.',
        check: 'You can\'t see much. The battery light should go out when the engine starts.',
        watch: 'The battery light coming on as you drive, or headlights that go dim. The car will soon stop.',
        cost: 'About £440, and from £250 to £800.',
        lamp: 'battery',
        also: 'charging fault dim lights generator',
        module: 'car/warnings',
      },
      {
        id: 'belt',
        name: 'Belt',
        looks: 'A toothed belt around two wheels, one large and one small',
        does: 'It keeps the parts of the engine in time with each other. Some cars have a chain instead.',
        check: 'Find out when it was last changed. Most need it every 50,000 to 100,000 miles, or every five to ten years.',
        watch: 'There is often no warning. If it snaps, it can wreck the engine.',
        cost: 'About £430. Always ask about it before you buy a used car.',
        also: 'timing belt cambelt cam belt timing chain',
        module: 'car/buying',
      },
    ],
  },
  {
    id: 'dashboard',
    name: 'Dashboard',
    looks: 'The view from the driver\'s seat: a steering wheel, dials, a gear stick, a handbrake and three pedals',
    spots: { heater: [62, 110], hazards: [123, 122], stalks: [176, 128], dials: [196, 82], warnings: [248, 82], steering: [232, 152], gears: [124, 172], handbrake: [70, 208], pedals: [228, 218] },
    parts: [
      {
        id: 'warnings',
        name: 'Warnings',
        looks: 'Twelve lights on a dashboard: most are red or amber, and a few are green or blue',
        does: 'The colour tells you what to do. Red: stop when it\'s safe. Amber: get it checked soon. Green or blue: something is switched on.',
        check: 'They come on as you start the car, and then they go out.',
        watch: 'One that stays on. Look it up in the handbook before you guess.',
        test: [
          { ask: 'How would you know that something was wrong with the anti-lock brakes?', say: 'Their warning light would come on.' },
          { ask: 'How do you turn on the rear fog lights, and when would you?', say: 'With the headlights on, use the switch, and check that its light comes on. Only when you can\'t see 100 metres ahead.' },
        ],
        also: 'warning lights dashboard symbols lamp abs airbag',
        module: 'car/warnings',
      },
      {
        id: 'dials',
        name: 'Dials',
        looks: 'Two dials with moving needles: the speed in miles an hour, and how fast the engine is turning',
        does: 'One shows your speed. The other shows how fast the engine is turning, in thousands of turns a minute.',
        check: 'A quick look, often. Don\'t stare at them.',
        watch: 'The second needle getting near the red. Change up a gear.',
        also: 'speedometer rev counter speedo revs',
        module: 'rules/speed',
      },
      {
        id: 'steering',
        name: 'Steering',
        looks: 'A steering wheel with a hand on each side, turning a little each way',
        does: 'It turns the front wheels. A motor or a pump helps you, so that it feels light.',
        check: 'Hands on each side, like a clock at quarter to three.',
        watch: 'It goes heavy, shakes or pulls to one side. Have it looked at straight away.',
        test: [
          { ask: 'How do you check that the power steering works?', say: 'Press gently on the wheel while you start the engine. You should feel it move a little.' },
          { ask: 'As you drive, show how you sound the horn.', say: 'It\'s usually in the middle of the wheel. Find it before you set off.' },
        ],
        also: 'steering wheel power steering horn',
        module: 'learner/lessons',
      },
      {
        id: 'pedals',
        name: 'Pedals',
        looks: 'Three pedals. From the left: clutch, brake and accelerator',
        does: 'From the left: clutch, brake, accelerator. An automatic or an electric car has no clutch.',
        check: 'The same foot does the brake and the accelerator. That way, you can\'t press both at once.',
        watch: 'A brake pedal that feels soft, or sinks. Don\'t drive it. And never let a bottle roll under there.',
        also: 'clutch accelerator gas pedal automatic',
        module: 'learner/lessons',
      },
      {
        id: 'gears',
        name: 'Gears',
        looks: 'A gear stick moving between numbers 1 to 5 and the letter R',
        does: 'Low gears are strong but slow, for setting off and for hills. High gears are for speed, and use less fuel.',
        check: 'Press the clutch all the way down before you move the stick.',
        watch: 'Grinding, or a gear that jumps out by itself. Get it checked.',
        also: 'gear stick gearstick manual change gear reverse',
        module: 'better/smooth',
      },
      {
        id: 'handbrake',
        name: 'Handbrake',
        looks: 'A lever being pulled up, with a cable that goes to the back wheel',
        does: 'It holds the car still while you\'re parked. Many newer cars have a button instead.',
        check: 'Pull it up firmly. On a hill, leave the car in gear as well.',
        watch: 'A car that creeps on a slope, or a lever that comes up much further than it did.',
        lamp: 'brake',
        also: 'parking brake hand brake hill',
        module: 'rules/parking',
      },
      {
        id: 'stalks',
        name: 'Stalks',
        looks: 'Two sticks behind a steering wheel. Moving the left one makes an arrow flash',
        does: 'One works the indicators, and usually the headlights. The other works the wipers.',
        check: 'In a car that you don\'t know, find both before you set off. On some, they\'re the other way round.',
        watch: 'Indicators that stay on after you have turned. Other drivers will believe them.',
        test: [
          { ask: 'How do you change to full beam, and how do you know that it\'s on?', say: 'Use the switch, with the ignition on if it needs it. A blue light comes on.' },
          { ask: 'How do you check your indicators?', say: 'Turn them on, with the ignition on if it needs it, and walk round the car.' },
        ],
        lamp: 'indicator',
        also: 'indicators indicator full beam switch blinkers',
        module: 'signs/signals',
      },
      {
        id: 'heater',
        name: 'Heater',
        looks: 'A windscreen with mist on it, and warm air blowing up to clear it',
        does: 'It blows warm, dry air at the glass, so that the mist clears.',
        check: 'Find three buttons: the front, the back, and the air conditioning, which dries the air.',
        watch: 'Setting off while you can\'t see out. Wait until all the glass is clear.',
        test: [
          { ask: 'As you drive, show how you clear mist from the front window.', say: 'Warm air, aimed at the glass, with the fan up.' },
          { ask: 'As you drive, show how you heat the back window.', say: 'It has its own button, with a picture of a window and wavy lines.' },
          { ask: 'As you drive, show how you open and close a side window.', say: 'Know where the switch is, so that you don\'t have to look down.' },
        ],
        also: 'demister demist steamed up fan air conditioning mist',
        module: 'hazards/weather',
      },
      {
        id: 'hazards',
        name: 'Hazards',
        looks: 'A button with a red triangle on it, and a car with all four indicators flashing',
        does: 'All four indicators flash at once, to warn people that you have stopped and are in the way.',
        check: 'Find the red triangle before you need it.',
        watch: 'Using them as an excuse to park where you shouldn\'t. While you\'re moving, they\'re only for warning people behind you on a motorway or a fast dual carriageway.',
        also: 'hazard lights red triangle button',
        module: 'trouble/breakdowns',
      },
    ],
  },
  {
    id: 'underneath',
    name: 'Underneath',
    looks: 'A car from below, with a pipe along the middle from the engine to the back',
    spots: { exhaust: [60, 120], converter: [152, 120], suspension: [72, 72], rack: [206, 166], gearbox: [242, 80], clutch: [262, 116] },
    parts: [
      {
        id: 'exhaust',
        name: 'Exhaust',
        looks: 'A box cut open, with gas going round its walls and out of a pipe at the back',
        does: 'It takes hot gas from the engine to the back of the car, and makes it quieter on the way.',
        check: 'Listen. It should sound the same as it did last month.',
        watch: 'Louder, rattling or hanging down. The gas is poisonous, so get a leak mended soon.',
        cost: 'About £135 to mend.',
        also: 'silencer fumes loud car smoke',
        module: 'car/warnings',
      },
      {
        id: 'converter',
        name: 'Converter',
        looks: 'A metal box with a honeycomb inside. Dark gas goes in, and cleaner gas comes out',
        does: 'It cleans the gas before it leaves the car. Its full name is a catalytic converter.',
        check: 'The MOT tests what comes out of the exhaust every year.',
        watch: 'A car that\'s suddenly very loud. Thieves cut these off for the metals inside.',
        cost: 'About £510, and over £1,000 for some cars.',
        lamp: 'engine',
        also: 'catalytic converter cat emissions stolen theft',
        module: 'car/costs',
      },
      {
        id: 'clutch',
        name: 'Clutch',
        looks: 'Two round plates. One turns with the engine, and the other moves across to join it',
        does: 'It joins the engine to the wheels. When you press the pedal, it lets go, so that you can change gear.',
        check: 'Let the pedal up slowly, and find the place where the car starts to pull.',
        watch: 'An engine that gets louder while the car doesn\'t get faster. The clutch is slipping.',
        cost: 'About £670, and from £500. Resting your foot on the pedal wears it out sooner.',
        also: 'clutch slipping biting point',
        module: 'car/costs',
      },
      {
        id: 'gearbox',
        name: 'Gearbox',
        looks: 'A small wheel with teeth, turning a large one',
        does: 'A small wheel turning a big one gives you strength. The other way round gives you speed. An automatic chooses for you.',
        check: 'Look for drips on the ground where you park.',
        watch: 'Whining, or a gear that won\'t go in. Have it looked at early, as it\'s dear to replace.',
        also: 'transmission automatic gearbox oil leak',
        module: 'car/warnings',
      },
      {
        id: 'suspension',
        name: 'Suspension',
        looks: 'A wheel going over a bump, with a green spring between it and the car',
        does: 'The springs take the bumps, and the shock absorbers stop the car from bouncing afterwards.',
        check: 'Push down hard on one corner, and let go. It should come up and stay there.',
        watch: 'A car that keeps bouncing, or knocks over bumps.',
        cost: 'About £400 for a pair of shock absorbers.',
        also: 'shock absorbers springs bounce knocking potholes',
        module: 'car/warnings',
      },
      {
        id: 'rack',
        name: 'Rack',
        looks: 'A bar between the two front wheels. A small toothed wheel slides it left and right',
        does: 'It turns the steering wheel\'s movement into a push to the left or to the right.',
        check: 'On a straight, flat road, the car should go straight.',
        watch: 'A knock when you turn, or a tyre that wears on one edge. The wheels may need lining up.',
        also: 'steering rack wheel alignment tracking',
        module: 'car/tyres',
      },
    ],
  },
  {
    id: 'electric',
    name: 'Electric',
    looks: 'An electric car from the side, plugged in, with a long battery under its floor and a motor at the front',
    spots: { charging: [57, 138], pack: [158, 161], motor: [238, 138], slowing: [274, 196] },
    parts: [
      {
        id: 'pack',
        name: 'Battery',
        looks: 'A wide, flat tray full of small round batteries, with a cable to the motor',
        does: 'Lots of small batteries, joined together under the floor. It\'s one of the heaviest parts of the car.',
        check: 'Look in the handbook for how full to charge it each day. Often, it isn\'t all the way.',
        watch: 'Fewer miles in the cold, and at motorway speed. That\'s normal.',
        cost: 'Most have a guarantee of about eight years. On a used car, ask how much of it is left.',
        also: 'ev battery range electric car battery miles',
        module: 'car/electric',
      },
      {
        id: 'motor',
        name: 'Motor',
        looks: 'A wheel with red and blue magnets on it, spinning inside a ring of copper coils',
        does: 'Electricity makes magnets pull a wheel round and round. It has very few parts that wear out.',
        check: 'There\'s no oil to check. It still needs tyres, brakes, screen wash and an MOT.',
        watch: 'All its power comes at once, and it\'s quiet. Go gently, and look out for people on foot.',
        cost: 'A hybrid has a motor and an engine, so it needs the care of both.',
        also: 'electric motor ev hybrid automatic',
        module: 'car/electric',
      },
      {
        id: 'charging',
        name: 'Charging',
        looks: 'A charger on a wall, with a cable going into the side of a car',
        does: 'A cable fills the battery, at home or at a public charger.',
        check: 'A rapid charger takes about half an hour to an hour. A plug in the wall takes a whole night or more.',
        watch: 'A cable across a path. Somebody could trip over it.',
        cost: 'Home is usually the cheapest place. Rapid chargers on main roads cost the most.',
        also: 'ev charger charge point plug in rapid cable',
        module: 'car/electric',
      },
      {
        id: 'slowing',
        name: 'Slowing',
        looks: 'A turning wheel sending electricity back to a battery',
        does: 'When you lift your foot, the wheels turn the motor. That slows the car, and charges the battery a little.',
        check: 'Try it somewhere quiet first. On some cars, it slows you down a lot.',
        watch: 'Other drivers may not expect it. Lift your foot gently, and check your mirrors first.',
        also: 'regenerative braking regen one pedal',
        module: 'car/electric',
      },
    ],
  },
];

export const parts: (Part & { bay: string })[] = bays.flatMap((bay) => bay.parts.map((part) => ({ ...part, bay: bay.id })));
export const partById = (id: string) => parts.find((part) => part.id === id);

export const garageSources: { name: string; url: string }[] = [
  { name: 'The Highway Code: Vehicle maintenance, safety and security', url: 'https://www.gov.uk/guidance/the-highway-code/annex-6-vehicle-maintenance-safety-and-security' },
  { name: 'GOV.UK: Car "show me, tell me" questions', url: 'https://www.gov.uk/government/publications/car-show-me-tell-me-vehicle-safety-questions' },
  { name: 'GOV.UK: MOT inspection manual, what you can see', url: 'https://www.gov.uk/guidance/mot-inspection-manual-for-private-passenger-and-light-commercial-vehicles/3-visibility' },
  { name: 'RAC: Car maintenance', url: 'https://www.rac.co.uk/drive/advice/car-maintenance/' },
  { name: 'RAC: What to do after putting in the wrong fuel', url: 'https://www.rac.co.uk/drive/advice/know-how/wrong-fuel-recovery/' },
  { name: 'RAC: The costs of running an electric car', url: 'https://www.rac.co.uk/drive/electric-cars/running/the-costs-of-running-an-electric-car/' },
];
