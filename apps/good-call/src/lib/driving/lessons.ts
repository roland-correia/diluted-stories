// The lessons of the Driving space. Every rule here is in the Highway Code or on GOV.UK, in
// our own words. They hold for England, Scotland and Wales unless they say otherwise.
// One idea to a card, and a picture where a picture is quicker than a sentence.

import type { Lesson } from '../lessons';

export const drivingLessons: Record<string, Lesson> = {
  // ------------------------------------------------------------------ learner
  'learner/licence': {
    opener: ['You can apply for a provisional licence at 15 years and 9 months, and drive a car from 17.', 'You need the licence before you can have a lesson, practise, or book a test.'],
    sections: [
      {
        heading: 'What it costs, and when',
        table: {
          head: ['Step', 'What to know'],
          rows: [
            ['Provisional licence', '£34 online, or £43 by post. From 15 years and 9 months.'],
            ['Theory test', '£23. From your 17th birthday.'],
            ['Driving test', '£62 in the week. £75 in the evening or at the weekend.'],
          ],
        },
        after: 'You can start at 16 if you get the higher rate of the mobility part of PIP, a disability benefit. Book each one on GOV.UK yourself, as other sites can charge more.',
      },
      {
        heading: 'Keep it right',
        points: [
          { term: 'Your eyes.', text: 'You must be able to read a number plate from 20 metres, with your glasses on if you need them.' },
          { term: 'Your address.', text: 'Tell DVLA when you move. It is free.' },
          { term: 'Your health.', text: 'Tell DVLA about anything that affects how safely you can drive. Having ADHD, autism or anxiety doesn\'t stop you from learning.' },
        ],
      },
    ],
    habit: { name: 'The number plate', text: 'Next time I walk past a parked car, I\'ll take ten big steps past the next one, turn round, and see if I can read its plate.' },
  },
  'learner/lessons': {
    opener: ['There is no number of hours that you have to do. You are ready when you can drive without help, on any road.', 'Short lessons, close together, work better for most people than one long one a month.'],
    sections: [
      {
        heading: 'Who can sit beside you?',
        points: [
          { term: 'An instructor.', text: 'Green badge: qualified. Pink badge: still training. No badge: they can\'t charge you.' },
          { term: 'Somebody you know.', text: 'They must be 21 or over, and have had their licence for three years. You need insurance for that car, and L plates.' },
          { term: 'On a motorway.', text: 'Only with a qualified instructor, in a car with two sets of pedals.' },
        ],
      },
      {
        heading: 'If you learn in a different way',
        points: [
          { term: 'Ask for one thing at a time.', text: '"Could you tell me one step, then wait?" A good instructor will.' },
          { term: 'Left and right.', text: 'If they get mixed up, try "your side" and "my side".' },
          { term: 'See it first.', text: 'Ask them to draw the junction before you drive it.' },
          { term: 'Same start, every time.', text: 'Seat, mirrors, belt, breathe. Doing it in the same order helps you to settle.' },
        ],
      },
      {
        heading: 'What have you not tried yet?',
        items: ['Rain', 'The dark', 'A fast road', 'A country lane', 'A town that you don\'t know', 'A busy car park'],
        ordered: true,
        after: 'Each one you haven\'t done is a good next lesson.',
      },
    ],
    habit: { name: 'Three lines after', text: 'After each lesson, I\'ll write down one thing that went well, one that didn\'t, and what to try next time.' },
  },
  'learner/theory': {
    opener: ['The theory test has two parts, on the same day. You have to pass both.', 'It asks whether you know the road. It doesn\'t ask how quickly you can read.'],
    sections: [
      {
        heading: 'The two parts',
        points: [
          { term: 'Questions.', text: '50 of them, in 57 minutes. You need 43.' },
          { term: 'Hazard clips.', text: '14 short films of a road. Press when something starts to become a danger. You need 44 out of 75.' },
          { term: 'Your pass lasts two years.', text: 'Take your driving test before it runs out.' },
        ],
      },
      {
        heading: 'Help you can ask for',
        points: [
          { term: 'To hear it.', text: 'Each question can be read out to you through headphones.' },
          { term: 'More time.', text: 'For dyslexia, and for other reasons too. Ask when you book, and be ready to show why you need it.' },
          { term: 'Somebody with you.', text: 'A sign language interpreter, or a lip speaker.' },
        ],
      },
      {
        heading: 'Make it stay in your head',
        items: ['Answer first, then look it up. Trying to remember is what makes it stick.', 'Do ten minutes a day, and not two hours on Sunday.', 'Go back to the ones you missed, a few days later.', 'Say why each answer is right, out loud, in your own words.'],
        after: 'GOV.UK has free mock tests and three practice clips. We wrote our own questions, so you won\'t meet them in the test. You have to know the rule, and not the answer.',
      },
    ],
    habit: { name: 'Ten a day', text: 'I\'ll do ten theory questions when I have five spare minutes, and read up on the ones I miss.' },
  },
  'learner/test': {
    opener: ['You drive for about 35 minutes. You don\'t have to be perfect. You have to be safe.', 'The examiner isn\'t trying to catch you out. They watch for the same things your instructor does.'],
    sections: [
      {
        heading: 'What happens, in order',
        items: ['Read a number plate from 20 metres.', 'Answer one question about the car, such as how to check the tyres.', 'Drive, on all kinds of road except motorways.', 'Follow a sat nav or the signs by yourself for some of it.', 'Do one reversing exercise, such as parking in a bay.', 'Show one thing while you drive, such as washing the windscreen.'],
      },
      {
        heading: 'What counts as a fault',
        table: {
          head: ['Kind', 'What it means'],
          rows: [
            ['Small', 'Not dangerous. You can have up to 15.'],
            ['Serious', 'It could have been dangerous. One is a fail.'],
            ['Dangerous', 'Somebody was in danger. One is a fail.'],
          ],
        },
        after: 'Going the wrong way isn\'t a fault. Neither is asking them to say it again.',
      },
      {
        heading: 'If your mind goes blank',
        points: [
          { term: 'Breathe out.', text: 'Longer than you breathe in. It slows your heart down.' },
          { term: 'Say what you see.', text: '"Red light, one car, somebody waiting." It brings you back to the road.' },
          { term: 'Next one.', text: 'Whatever just happened is over. Only the next junction counts.' },
        ],
      },
    ],
    habit: { name: 'Then the next one', text: 'When I make a mistake in a lesson, I\'ll say "next one", and put my eyes back on the road.' },
  },

  // ------------------------------------------------------------------ rules
  'rules/speed': {
    opener: ['The limit is the most you can do on a good day. It isn\'t a target.', 'If you don\'t see a sign, look for street lights.'],
    sections: [
      {
        heading: 'With no signs, in a car',
        table: {
          head: ['Where', 'Limit'],
          rows: [
            ['Street lights, in England and Scotland', '30 mph'],
            ['Street lights, in Wales', '20 mph'],
            ['No lights, one lane each way', '60 mph'],
            ['Dual carriageways and motorways', '70 mph'],
          ],
        },
        after: 'A dual carriageway has something down the middle to keep the two sides apart. It\'s that, and not the number of lanes.',
      },
      {
        heading: 'What going faster gets you',
        text: 'Ten miles at 60 takes ten minutes. At 70, it takes eight and a half. But at 70 you need 23 more metres to stop, which is about six cars.',
      },
      {
        heading: 'Slower than the limit',
        mark: 'dot',
        items: ['Near a school, or an ice cream van', 'In rain, fog, ice or the dark', 'On a bend, or over the top of a hill', 'Where people could step out between parked cars'],
      },
    ],
    habit: { name: 'What\'s the limit?', text: 'When I\'m in a car, I\'ll ask myself what the limit is, and how I know.' },
  },
  'rules/gaps': {
    opener: ["You don't choose how long it takes to stop. You choose how fast you're going when you need to.", "It starts before you touch the brake. At 30 mph, you've gone two cars' lengths by the time you react."],
    sections: [
      {
        heading: 'How far it takes to stop',
        table: {
          head: ['At', 'On a dry road'],
          rows: [
            ['20 mph', '12 metres. Three cars.'],
            ['30 mph', '23 metres. Six cars.'],
            ['40 mph', '36 metres. Nine cars.'],
            ['50 mph', '53 metres. Thirteen cars.'],
            ['60 mph', '73 metres. Eighteen cars.'],
            ['70 mph', '96 metres. Twenty-four cars.'],
          ],
        },
        after: "These are the Highway Code's typical distances. In the wet, at least double them. On ice, it can be ten times as far.",
      },
      {
        heading: 'Keep your gap',
        points: [
          { term: 'Dry.', text: 'Two seconds. Count from when the car in front passes a sign.' },
          { term: 'Wet.', text: 'Four seconds or more.' },
          { term: 'Ice.', text: 'Up to ten times as much. Better still, go another day.' },
          { term: 'In a queue.', text: 'Stop where you can see tyres and tarmac.' },
        ],
      },
    ],
    habit: { name: 'Count to two', text: "When I'm in a car, I'll pick a sign and count the gap to the one in front." },
  },
  'rules/junctions': {
    opener: ['Most junctions are the same four steps. Look in your mirrors, signal, slow down, look.', 'People walking come first when you turn into a road, or out of one.'],
    sections: [
      {
        heading: 'What each one tells you',
        pictures: [
          { art: 'sign-stop-sign', term: 'Stop', text: 'Wheels still, at the line, every time.' },
          { art: 'sign-give-way', term: 'Give way', text: 'Let the main road go first. Stop if you need to.' },
          { art: 'sign-crossroads', term: 'Crossroads', text: 'Roads from both sides. With no lines, nobody goes first.' },
          { art: 'sign-box', term: 'Yellow box', text: 'Stay out until your way out is clear.' },
        ],
      },
      {
        heading: 'Turning right',
        items: ['Mirrors, then signal.', 'Move to just left of the middle of the road.', 'Wait for a gap that\'s big enough to cross without rushing.', 'Look at the road you\'re turning into. Is anyone crossing?', 'Turn without cutting the corner.'],
        after: 'In a yellow box, you can wait to turn right if it\'s only the traffic coming towards you that is stopping you.',
      },
    ],
    habit: { name: 'Who goes first?', text: 'At the next few junctions, as a passenger or on foot, I\'ll say who goes first before it happens.' },
  },
  'rules/roundabouts': {
    opener: ['Give way to the right, and go round to the left. Everything else is choosing a lane and telling people.', 'Think of the exits as a clock. You come in at 6. Anything past 12 is a right turn.'],
    sections: [
      {
        heading: 'Which lane, which signal?',
        table: {
          head: ['You want', 'Do this'],
          rows: [
            ['The first exit, on the left', 'Left lane. Signal left all the way.'],
            ['An exit ahead', 'Left lane, unless the signs say something else. Signal left when you\'ve passed the exit before yours.'],
            ['An exit on the right, or back the way you came', 'Right lane. Signal right, then left when you\'ve passed the exit before yours.'],
          ],
        },
        after: 'Arrows and words on the road beat all of this. Look for them early.',
      },
      {
        heading: 'Two that catch people out',
        pictures: [
          { art: 'sign-mini-roundabout', term: 'Mini', text: 'Go round the white circle, and not over it. There isn\'t time for long signals.' },
          { art: 'sign-roundabout', term: 'Bigger ones', text: 'Bikes and horses may stay in the left lane all the way round. Don\'t cut across them.' },
        ],
      },
    ],
    habit: { name: 'Count the exits', text: 'Before each roundabout, I\'ll count which exit it is, and say the lane out loud.' },
  },
  'rules/overtaking': {
    opener: ['Overtaking is the one thing on the road that you never have to do.', 'You need enough clear road for you, and for somebody you can\'t see yet.'],
    sections: [
      {
        heading: 'Don\'t, if',
        items: ['You can\'t see far enough: a bend, a hill, a dip or a bridge', 'There\'s a junction, a crossing or a school', 'The line nearest you is solid white', 'You\'d have to go over the limit', 'The car behind you is already passing you'],
        ordered: true,
      },
      {
        heading: 'How much room to leave',
        table: {
          head: ['You are passing', 'Leave'],
          rows: [
            ['A bike, up to 30 mph', 'At least 1.5 metres. More if you\'re faster.'],
            ['A horse', 'At least 2 metres, at 10 mph or less.'],
            ['Somebody walking in the road', 'At least 2 metres, and go slowly.'],
            ['A lorry or a bus', 'Plenty. Hang back first, so that you can see past it.'],
          ],
        },
      },
      {
        heading: 'Meeting somebody',
        points: [
          { term: 'Parked cars on your side.', text: 'You wait.' },
          { term: 'Parked cars on both sides.', text: 'Nobody goes first. Slow down, and find a space.' },
          { term: 'A lane that ends.', text: 'In slow traffic, take turns at the end of it.' },
        ],
      },
    ],
    habit: { name: 'Do I need to?', text: 'Before I pass anyone, I\'ll ask how many minutes it would save.' },
  },
  'rules/motorways': {
    opener: ['Motorways feel scary, and for each mile they are some of our safest roads.', 'Everybody is going the same way. What matters is space, and looking a long way ahead.'],
    sections: [
      {
        heading: 'Joining, staying, leaving',
        points: [
          { term: 'Joining.', text: 'Use the slip road to match the speed of the left lane. Find your gap early. The people on the motorway go first.' },
          { term: 'Staying.', text: 'Left lane. Use the others to overtake, then come back.' },
          { term: 'Leaving.', text: 'Signal at 300 yards. Slow down on the slip road, and not before it.' },
          { term: 'If you miss it.', text: 'Go to the next one. Never stop, and never reverse.' },
        ],
      },
      {
        heading: 'Signs over your head',
        pictures: [
          { art: 'sign-lane-closed', term: 'Red X', text: 'This lane is closed. Get out of it, as soon as it\'s safe.' },
          { art: 'sign-countdown', term: 'Three lines', text: '300 yards to your exit. Then two, then one.' },
          { art: 'sign-sos-area', term: 'Orange SOS', text: 'A safe place to stop in an emergency.' },
        ],
        after: 'A number in a red ring is the limit right now, and the law.',
      },
    ],
    habit: { name: 'Back to the left', text: 'Each time I\'ve passed somebody, I\'ll check if I can move back to the left.' },
  },
  'rules/parking': {
    opener: ['If you wonder whether you can stop here, look at the lines first and the signs second.', 'You can be in a legal space and still be in the way. Ask who can\'t see past you.'],
    sections: [
      {
        heading: 'What the lines say',
        table: {
          head: ['You see', 'It means'],
          rows: [
            ['Two yellow lines', 'No waiting, at any time.'],
            ['One yellow line', 'No waiting at the times on the sign.'],
            ['Red lines', 'No stopping, even for a minute.'],
            ['White zigzags', 'A crossing. Never stop on them.'],
            ['Yellow zigzags', 'A school. Don\'t stop, even to drop somebody off.'],
          ],
        },
      },
      {
        heading: 'Never here',
        mark: 'no',
        items: ['Within 10 metres of a junction', 'On a bend, or near the top of a hill', 'Across a dropped kerb', 'At a bus stop', 'On the pavement, in London or Scotland. Anywhere else, think about a wheelchair or a pram'],
      },
      {
        heading: 'On a hill',
        points: [
          { term: 'Facing up.', text: 'First gear, and wheels turned away from the kerb.' },
          { term: 'Facing down.', text: 'Reverse gear, and wheels turned towards the kerb.' },
          { term: 'Automatic.', text: 'Use P, and turn the wheels as well.' },
        ],
      },
    ],
    habit: { name: 'Look back once', text: 'When I\'ve parked, I\'ll look back at the car and ask: could a wheelchair get past?' },
  },
  'rules/nations': {
    opener: ['One Highway Code covers England, Scotland and Wales. Northern Ireland has its own.', 'Most of it is the same. These are the parts that catch people out.'],
    sections: [
      {
        heading: 'What changes',
        table: {
          head: ['Where', 'What\'s different'],
          rows: [
            ['Scotland', 'The drink-drive limit is lower. Parking on a pavement is banned.'],
            ['Wales', 'A street with lights is 20 mph, unless signs say something else. Signs are in Welsh and English, and learners can show a D plate.'],
            ['Northern Ireland', 'New drivers show an R plate. From October 2026, new learners have a six-month wait and a logbook.'],
          ],
        },
      },
      {
        heading: 'Learning in Northern Ireland',
        points: [
          { term: 'Before the test.', text: 'If your first car licence starts on or after 1 October 2026, you wait six months. You also finish a training programme, and keep a logbook.' },
          { term: 'After it.', text: 'R plates for two years. They are blue on white for six months, then white on blue.' },
          { term: 'At night, for six months.', text: 'If you\'re under 24, you can take only one passenger aged 14 to 20 between 11pm and 6am. Close family don\'t count.' },
          { term: 'If you started before then.', text: 'The older rules last until the end of March 2027: amber R plates, and 45 mph for a year.' },
        ],
        after: 'nidirect has the full rules, and the few people who don\'t have to wait.',
      },
    ],
    habit: { name: 'Which country?', text: 'When I see a driving tip online, I\'ll check which part of the UK it\'s about.' },
  },

  // ------------------------------------------------------------------ signs
  'signs/shapes': {
    opener: ['There are hundreds of signs, and you don\'t have to learn them one at a time.', 'The shape tells you what kind it is. The colour tells you the rest.'],
    sections: [
      {
        heading: 'Three shapes',
        pictures: [
          { art: 'sign-limit-30', term: 'Circle: an order', text: 'Red ring: you mustn\'t. Blue: you must.' },
          { art: 'sign-children', term: 'Triangle: a warning', text: 'Something ahead could hurt somebody.' },
          { art: 'sign-hospital', term: 'Rectangle: information', text: 'Where things are, and what to expect.' },
        ],
      },
      {
        heading: 'Two that break the pattern',
        pictures: [
          { art: 'sign-stop-sign', term: 'Eight sides', text: 'Stop. You\'d know it from behind, or under snow.' },
          { art: 'sign-give-way', term: 'Upside down', text: 'Give way. It\'s the only triangle that points down.' },
        ],
      },
      {
        heading: 'What the colours of big signs mean',
        pictures: [
          { art: 'sign-motorway', term: 'Blue', text: 'Motorways.' },
          { art: 'sign-green-sign', term: 'Green', text: 'Main roads.' },
          { art: 'sign-brown-sign', term: 'Brown', text: 'Places to visit.' },
        ],
      },
    ],
    habit: { name: 'Shape first', text: 'For the next three signs I pass, I\'ll say the shape, then what it wants from me.' },
  },
  'signs/lights': {
    opener: ['Red, red and amber, green, amber, red. They always change in that order.', 'Only one of those four means go.'],
    sections: [
      {
        heading: 'What each one means',
        pictures: [
          { art: 'sign-light-red', term: 'Red', text: 'Stop behind the line.' },
          { art: 'sign-light-red-amber', term: 'Red and amber', text: 'Still stop. Get ready.' },
          { art: 'sign-light-green', term: 'Green', text: 'Go, if the way is clear.' },
          { art: 'sign-light-amber', term: 'Amber', text: 'Stop, unless you\'re over the line, or it would cause a crash.' },
        ],
      },
      {
        heading: 'Lights that are different',
        pictures: [
          { art: 'sign-green-arrow', term: 'Green arrow', text: 'You can go that way, whatever the other lights say.' },
          { art: 'sign-twin-red', term: 'Two flashing reds', text: 'Stop. A train, a bridge or a fire engine is coming.' },
          { art: 'pelican', term: 'Flashing amber', text: 'At a pelican crossing. Go only if nobody is on it.' },
        ],
      },
      {
        heading: 'If they aren\'t working',
        text: 'Nobody has priority. Slow right down, look every way, and be ready to stop for somebody who hasn\'t noticed.',
      },
    ],
    habit: { name: 'What comes next?', text: 'While I wait at a red light, on foot or in a car, I\'ll say which light comes next.' },
  },
  'signs/markings': {
    opener: ['The road is talking to you all the time, in paint.', 'One idea covers nearly all of it: the more paint there is, the more care you need.'],
    sections: [
      {
        heading: 'Down the middle',
        pictures: [
          { art: 'sign-hazard-line', term: 'Long dashes', text: 'A hazard is coming.' },
          { art: 'sign-solid-line', term: 'Solid on your side', text: 'Don\'t cross it to overtake.' },
          { art: 'sign-broken-line', term: 'Broken on your side', text: 'You may cross it, if it\'s safe.' },
        ],
      },
      {
        heading: 'Across the road, and at the edge',
        pictures: [
          { art: 'sign-give-way-lines', term: 'Two dashed lines', text: 'Give way here.' },
          { art: 'sign-zigzag', term: 'Zigzags', text: 'A crossing. No parking, and no overtaking the car at the front.' },
          { art: 'sign-box', term: 'Yellow box', text: 'Keep it clear.' },
          { art: 'sign-double-yellow', term: 'Two yellow lines', text: 'No waiting, at any time.' },
        ],
      },
      {
        heading: 'Studs that shine at night',
        table: {
          head: ['Colour', 'Where it is'],
          rows: [
            ['White', 'Between lanes, or the middle of the road'],
            ['Red', 'The left edge. Don\'t cross it'],
            ['Amber', 'The edge by the middle of a dual carriageway or motorway'],
            ['Green', 'The edge at a slip road or a lay-by'],
          ],
        },
        after: 'So on a motorway: red on your left, amber on your right. If it\'s the other way round, you\'re facing the wrong way.',
      },
    ],
    habit: { name: 'Read the paint', text: 'On my next trip, I\'ll look for a place where the white dashes get longer, and find out why.' },
  },
  'signs/signals': {
    opener: ['People can tell you things that lights can\'t. Some of them, you have to obey.', 'A police officer, a traffic officer and a school crossing patrol all come before a green light.'],
    sections: [
      {
        heading: 'From a police officer',
        pictures: [
          { art: 'police-stop-front', term: 'Arm up, palm to you', text: 'Stop, if you\'re in front of them.' },
          { art: 'police-stop-behind', term: 'Arm out to the side', text: 'Stop, if you\'re behind them.' },
          { art: 'police-stop-both', term: 'Both', text: 'Stop, on both sides.' },
          { art: 'police-come', term: 'Waving', text: 'Come on.' },
        ],
      },
      {
        heading: 'From a driver\'s window',
        pictures: [
          { art: 'arm-right', term: 'Straight out', text: 'I\'m turning right, or moving right.' },
          { art: 'arm-left', term: 'Round and round', text: 'I\'m turning left, or moving left.' },
          { art: 'arm-slow', term: 'Up and down', text: 'I\'m slowing down.' },
        ],
        after: 'They\'re rare now. You\'ll see them if somebody\'s lights have failed, and from horse riders and cyclists.',
      },
      {
        heading: 'Your own',
        points: [
          { term: 'Indicators.', text: 'In time for people to use them, and off again after.' },
          { term: 'Horn.', text: 'Only to say "I\'m here". Not in a built-up area between 11.30pm and 7am, and not when you\'re stopped.' },
          { term: 'Flashing headlights.', text: 'They also mean "I\'m here", and nothing else.' },
          { term: 'Hazard lights.', text: 'When you\'ve stopped and you\'re in the way. They don\'t make bad parking legal.' },
        ],
      },
    ],
    habit: { name: 'Signal for somebody', text: 'Each time I signal, I\'ll notice who it\'s for, even when I think nobody is there.' },
  },

  // ------------------------------------------------------------------ people
  'people/feet': {
    opener: ['The person who can do the most harm has the most to look out for. It has been in the Highway Code since 2022.', 'A lorry looks out for a car, a car looks out for a bike, and a bike looks out for somebody walking.'],
    sections: [
      {
        heading: 'If you are on foot or on a bike',
        points: [
          { term: 'Crossing a side road.', text: 'Drivers turning in should give way to you. Check that they have seen you.' },
          { term: 'In the dark.', text: 'A white light at the front of your bike, and a red one at the back. It is the law.' },
          { term: 'Near a lorry.', text: "If you can't see its mirrors, the driver can't see you. Don't go up the inside." },
          { term: 'No pavement.', text: 'Walk on the right, so that you can see what is coming towards you.' },
        ],
      },
      {
        heading: 'Getting out of a car',
        text: 'Open the door with your far hand, the one that\'s furthest from it. Your whole body turns, and you look back without having to remember to.',
      },
    ],
    habit: { name: 'The far hand', text: "Every time I get out of a car, I'll open the door with the hand that's furthest from it." },
  },
  'people/crossings': {
    opener: ['There are six main kinds. You can tell them apart by who uses them, and by the lights.', 'At every one: slow down early, don\'t overtake, and never stop on it.'],
    sections: [
      {
        heading: 'No lights',
        pictures: [
          { art: 'zebra', term: 'Zebra', text: 'Stripes and orange balls. Give way to anyone waiting, and you must stop once they\'re on it.' },
          { art: 'parallel', term: 'Parallel', text: 'A zebra with a strip for bikes. Give way to both.' },
          { art: 'island', term: 'Island', text: 'Not a crossing. You don\'t have to stop, and somebody may still step out.' },
        ],
      },
      {
        heading: 'With lights',
        pictures: [
          { art: 'pelican', term: 'Pelican', text: 'After red comes flashing amber. Go only if it\'s empty.' },
          { art: 'puffin', term: 'Puffin', text: 'It watches people, and keeps your light red until they\'re across.' },
          { art: 'toucan', term: 'Toucan', text: 'Two can cross: people walking, and people on bikes.' },
          { art: 'equestrian', term: 'Equestrian', text: 'For horse riders. The button is high up. Some people call it a pegasus.' },
        ],
        after: 'Puffin, toucan and equestrian crossings change like normal traffic lights. Only the pelican flashes.',
      },
      {
        heading: 'With a person',
        pictures: [{ art: 'patrol', term: 'School patrol', text: 'When the sign is up, you must stop, and wait until they have gone back.' }],
      },
    ],
    habit: { name: 'Name it', text: 'I\'ll name the next three crossings I use. If it has lights, I\'ll watch what comes after red.' },
  },
  'people/riders': {
    opener: ['A car door, a pothole or a fly in the eye can move a rider a metre. Leave room for all three.', 'You often see a motorbike late because it\'s narrow, and it seems further away than it is.'],
    sections: [
      {
        heading: 'How much room?',
        table: {
          head: ['You are passing', 'Leave'],
          rows: [
            ['Someone on a bike', 'At least 1.5 metres, at up to 30 mph. More if you are going faster.'],
            ['A motorbike', 'As much as you would for a car.'],
            ['A horse', 'At least 2 metres, at 10 mph or less. No horn.'],
          ],
        },
      },
      {
        heading: 'What they may be telling you',
        points: [
          { term: 'A look over the shoulder.', text: 'They\'re about to move out.' },
          { term: 'Riding in the middle of the lane.', text: 'It\'s allowed, and it\'s often the safest place. Wait.' },
          { term: 'Two bikes side by side.', text: 'Allowed as well. It can make them quicker to pass than a long line.' },
          { term: 'A rider\'s hand going up and down.', text: 'Slow down. The horse is nervous.' },
        ],
      },
    ],
    habit: { name: 'Look twice for bikes', text: 'Before any car I\'m in pulls out, I\'ll look twice: once for cars, and once for bikes.' },
  },
  'people/giants': {
    opener: ['If you can\'t see a lorry\'s mirrors, its driver can\'t see you.', 'Big vehicles can\'t stop or turn like a car. Give them the space they need, and you\'ll be safer too.'],
    sections: [
      {
        heading: 'What to expect',
        table: {
          head: ['Vehicle', 'Look out for'],
          rows: [
            ['A long lorry', 'It swings out before it turns. Stay behind, and never go up the side.'],
            ['A bus', 'Let it pull out when it\'s safe. People cross in front of it.'],
            ['A tram', 'It\'s quiet, it\'s fast, and it can\'t steer. It goes first.'],
            ['A tractor', 'It turns into fields without much warning.'],
            ['Flashing amber lights', 'Something slow: a gritter, a wide load or a breakdown truck.'],
          ],
        },
      },
      {
        heading: 'Blue lights behind you',
        items: ['Don\'t panic, and don\'t brake hard.', 'Look ahead for somewhere with room.', 'Move over, or keep going until you can.', 'Don\'t go through a red light, or up onto the kerb.', 'Wait. There may be another one.'],
        after: 'Green flashing lights are a doctor on the way to an emergency.',
      },
    ],
    habit: { name: 'Find the mirrors', text: 'Next time I\'m near a lorry, on foot, on a bike or in a car, I\'ll look for its mirrors first.' },
  },

  // ------------------------------------------------------------------ hazards
  'hazards/looking': {
    opener: ['A hazard is anything that could make you change speed or direction.', 'Good drivers don\'t react faster. They see it sooner.'],
    sections: [
      {
        heading: 'Three questions',
        items: ['What can I see?', 'What can\'t I see?', 'What could change?'],
        ordered: true,
        after: 'The second one is the one that most people forget. A parked van, a bend and a bush are all hiding something.',
      },
      {
        heading: 'Clues',
        table: {
          head: ['You see', 'Expect'],
          rows: [
            ['A ball', 'A child, running after it'],
            ['A bus at a stop', 'People crossing in front of it'],
            ['Wheels turned out', 'A parked car about to move'],
            ['Brake lights, three cars ahead', 'Everybody stopping'],
            ['Mud on the road', 'A tractor round the bend'],
            ['Bins out on the pavement', 'A bin lorry, and people behind it'],
          ],
        },
      },
      {
        heading: 'Still, or moving?',
        points: [
          { term: 'It\'s there.', text: 'A parked car. A bend. You notice it.' },
          { term: 'It\'s developing.', text: 'The parked car\'s door opens. You act. This is the moment that the clips in the theory test are about.' },
        ],
      },
    ],
    habit: { name: 'What could change?', text: 'From the passenger seat, I\'ll pick one thing ahead and say what it could do next.' },
  },
  'hazards/weather': {
    opener: ['Bad weather changes two things: what you can see, and how well you can stop.', 'The answer to both is the same. Slow down, and leave more room.'],
    sections: [
      {
        heading: 'What to do',
        table: {
          head: ['Weather', 'Do this'],
          rows: [
            ['Rain', 'Double your gap. Headlights on if you need your wipers on.'],
            ['Standing water', 'If the steering goes light, ease off. Don\'t brake hard.'],
            ['Fog', 'Dipped headlights. Fog lights only if you can\'t see 100 metres.'],
            ['Ice and snow', 'Ten times the gap. High gear, and everything gently.'],
            ['Wind', 'Hold the wheel firmly past bridges and lorries. Leave bikes more room.'],
            ['Low sun', 'Slow down. If you can\'t see, stop.'],
          ],
        },
      },
      {
        heading: 'If you start to slide',
        items: ['Take your feet off the pedals, gently.', 'Look where you want to go.', 'Steer that way. If the back slides right, steer right.'],
        after: 'If your car has anti-lock brakes and you need to stop now, press hard and keep pressing. It will judder. That\'s normal.',
      },
      {
        heading: 'Is it worth going?',
        text: 'The safest drive in snow or a flood is the one you don\'t make. Never drive into water if you can\'t tell how deep it is. Moving water can carry a car away.',
      },
    ],
    habit: { name: 'Wipers on, lights on', text: 'When the wipers go on, I\'ll check that the headlights are on too.' },
  },
  'hazards/night': {
    opener: ['At night, you can only stop for what your lights can show you.', 'Dipped headlights show you much less road than full beam, so slow down when you dip.'],
    sections: [
      {
        heading: 'Which lights, and when',
        pictures: [
          { art: 'lamp-dipped', term: 'Dipped', text: 'In the dark, and in rain or fog. They point down, so they don\'t dazzle.' },
          { art: 'lamp-main', term: 'Full beam', text: 'On dark roads, with nobody in front of you.' },
          { art: 'lamp-fog', term: 'Rear fog', text: 'Only if you can\'t see 100 metres. Then off again.' },
        ],
      },
      {
        heading: 'See and be seen',
        points: [
          { term: 'Dazzled?', text: 'Look at the left edge of the road, and slow down.' },
          { term: 'In a queue.', text: 'Use the handbrake, and take your foot off the brake. Your brake lights shine in somebody\'s face.' },
          { term: 'Parking.', text: 'Face the same way as the traffic.' },
          { term: 'Clean glass.', text: 'A dirty windscreen turns every light into a star.' },
        ],
      },
    ],
    habit: { name: 'Clean it tonight', text: 'The next time I\'m in a car at night, I\'ll notice whether the glass is clean, inside as well.' },
  },
  'hazards/country': {
    opener: ['More people are killed on country roads than on any other kind of road.', 'The sign says 60. The road often says 30.'],
    sections: [
      {
        heading: 'Slow in, steady out',
        items: ['See the bend early: look at the trees, the lamp posts and the signs.', 'Slow down on the straight part.', 'Pick your gear.', 'Go round at a steady speed.', 'Speed up gently when you can see the way out.'],
      },
      {
        heading: 'Narrow lanes',
        points: [
          { term: 'On your left?', text: 'Pull into the passing place.' },
          { term: 'On your right?', text: 'Wait opposite it.' },
          { term: 'On a hill?', text: 'Let the one who is coming up go first.' },
          { term: 'Never park in one.', text: 'Somebody will need it.' },
        ],
      },
      {
        heading: 'What could be round the corner',
        pictures: [
          { art: 'sign-bend-right', term: 'A bend', text: 'It\'s often tighter than it looks.' },
          { art: 'sign-double-bend', term: 'Then another', text: 'Save some slowing down for it.' },
          { art: 'sign-narrows', term: 'Less road', text: 'Something wide may be coming.' },
        ],
      },
    ],
    habit: { name: 'Can I stop in that?', text: 'On each bend, I\'ll ask: could we stop in the road that I can see?' },
  },
  'hazards/focus': {
    opener: ["Most of driving is paying attention. Everything that takes it away counts, even if it's legal.", "You can help before you can drive. The person in the passenger seat changes how safe the car is."],
    sections: [
      {
        heading: 'What takes it away',
        points: [
          { term: 'A phone in your hand.', text: "Against the law, even at the lights. It's six points and a £200 fine." },
          { term: 'Hands-free.', text: 'Legal, and it still takes your mind off the road.' },
          { term: 'Drink.', text: 'Any amount makes you slower. Scotland has a lower limit than England and Wales.' },
          { term: 'Drugs, and some medicines.', text: 'Read the label, or ask a pharmacist.' },
          { term: 'Being tired.', text: "If you're sleepy, stop somewhere safe. On long drives, take 15 minutes every two hours." },
        ],
      },
      {
        heading: 'What to say from the passenger seat',
        items: ['"I\'ll read it to you."', '"Can we stop? I need the loo."', '"I feel sick. Could you slow down?"', '"I\'m going to get a lift with my dad."'],
        after: 'You don\'t have to win an argument. You only have to get home.',
      },
    ],
    habit: { name: 'Phone out of reach', text: "When I get in the front of a car, I'll offer to look after the driver's phone." },
  },
  'hazards/temper': {
    opener: ['You can\'t choose how other people drive. You can choose how long you stay near them.', 'When you\'re angry, upset or frightened, you see less and decide faster. That\'s how bodies work, and it passes.'],
    sections: [
      {
        heading: 'Somebody is angry with you',
        items: ['Don\'t look back at them, and don\'t answer.', 'Let them go past.', 'If they get out, lock the doors and leave when it\'s safe.', 'If they follow you, don\'t go home. Drive to a police station, or somewhere busy.', 'In danger? Call 999.'],
      },
      {
        heading: 'You are the angry one',
        points: [
          { term: 'Give them a reason.', text: '"Maybe they\'re lost. Maybe they\'re on the way to a hospital." It doesn\'t have to be true to calm you down.' },
          { term: 'Drop back.', text: 'The more space there is, the less it feels like a fight.' },
          { term: 'Stop for five minutes.', text: 'It\'s what the Highway Code suggests too.' },
        ],
      },
      {
        heading: 'If panic comes',
        items: ['Breathe out slowly, for longer than you breathe in.', 'Loosen your hands on the wheel.', 'Say three things that you can see.', 'Signal, and stop at the next safe place.', 'Stay there until it has passed.'],
        after: 'If it keeps happening, tell your GP. There\'s good help for panic, and you have to tell DVLA if it affects how safely you drive.',
      },
    ],
    habit: { name: 'Out for longer', text: 'When I feel tense in a car, I\'ll breathe in for four, and out for six, three times.' },
  },

  // ------------------------------------------------------------------ car
  'car/checks': {
    opener: ['You don\'t have to be good with cars. You have to look at five things, once a week.', 'A car on flat ground, with a cool engine. That\'s all you need to start.'],
    sections: [
      {
        heading: 'Five minutes a week',
        table: {
          head: ['Look at', 'What you want to see'],
          rows: [
            ['Oil', 'Between the two marks on the stick'],
            ['Coolant', 'Between the two lines on its tank. Only open it cold'],
            ['Brake fluid', 'Between the two lines. If it\'s low, ask a garage why'],
            ['Screen wash', 'Topped up. It\'s the law to have some'],
            ['Lights', 'All working. Use a shop window to see your own brake lights'],
          ],
        },
        after: 'And the tyres, which have a module of their own.',
      },
      {
        heading: 'How to read the oil',
        items: ['Pull out the stick, and wipe it clean.', 'Push it all the way in, and pull it out again.', 'Look where the oil comes to.', 'If it\'s low, add a little, wait, and check again.'],
        after: 'Use the kind of oil that the handbook names. Some newer cars have no stick, and show it on the screen.',
      },
    ],
    habit: { name: 'Sunday five', text: 'On the day I fill up, I\'ll check one more thing: oil, water, lights, wash or tyres.' },
  },
  'car/tyres': {
    opener: ['The part of each tyre that touches the road is about as big as your hand. Those four hands do all your stopping.', 'The law says 1.6 mm of tread. Many experts say to change them at 3.'],
    sections: [
      {
        heading: 'Three checks',
        points: [
          { term: 'Tread.', text: 'Put a 20p in the groove. If you can see its outer edge, have the tyre measured.' },
          { term: 'Pressure.', text: 'Once a week, when they\'re cold. The right number is in the handbook, and often inside the driver\'s door.' },
          { term: 'Damage.', text: 'Look for cuts, bumps and nails. A bump on the side means a new tyre.' },
        ],
      },
      {
        heading: 'What the wear tells you',
        table: {
          head: ['Worn here', 'Usually means'],
          rows: [
            ['Down the middle', 'Too much air'],
            ['On both edges', 'Too little air'],
            ['On one edge', 'The wheels need lining up'],
          ],
        },
      },
      {
        heading: 'If one bursts',
        text: 'Hold the wheel firmly, and don\'t brake hard. Let the car slow down by itself, and roll to the side.',
      },
    ],
    habit: { name: 'A coin in the car', text: 'I\'ll keep a 20p in the car, and check one tyre each week.' },
  },
  'car/warnings': {
    opener: ['You don\'t need to know every light. Look at the colour first.', 'Red: stop. Amber: soon. Green or blue: it\'s only telling you that something is on.'],
    sections: [
      {
        heading: 'Red: stop when it\'s safe',
        pictures: [
          { art: 'lamp-oil', term: 'Oil', text: 'Engine off. Don\'t drive on.' },
          { art: 'lamp-hot', term: 'Too hot', text: 'Engine off. Wait. Leave the cap alone.' },
          { art: 'lamp-brake', term: 'Brakes', text: 'Is the handbrake off? If so, stop.' },
          { art: 'lamp-battery', term: 'Battery', text: 'It isn\'t charging. The car may cut out.' },
        ],
      },
      {
        heading: 'Amber: get it checked soon',
        pictures: [
          { art: 'lamp-engine', term: 'Engine', text: 'Book it in. If it flashes, stop.' },
          { art: 'lamp-abs', term: 'Anti-lock brakes', text: 'Leave more room until it\'s fixed.' },
          { art: 'lamp-tyre', term: 'Tyre', text: 'Stop and look. One is low.' },
        ],
      },
      {
        heading: 'With your ears, hands and nose',
        table: {
          head: ['You notice', 'It may be'],
          rows: [
            ['A squeal when you brake', 'Worn brake pads'],
            ['It pulls to one side', 'A brake fault, or a tyre pressure'],
            ['The pedal feels soft', 'Air or a leak in the brakes. Don\'t drive'],
            ['Knocking over bumps', 'Something loose underneath'],
            ['A smell of burning or petrol', 'Stop, and get out'],
          ],
        },
      },
    ],
    habit: { name: 'Watch them go out', text: 'Each time a car starts, I\'ll watch the lights come on, and check that the red ones go out.' },
  },
  'car/loads': {
    opener: ['In a crash at 30, anything loose keeps going at 30.', 'The driver answers for everyone under 14. Everyone else answers for themselves.'],
    sections: [
      {
        heading: 'Who wears what',
        table: {
          head: ['Who', 'What they need'],
          rows: [
            ['A baby facing backwards', 'Never in front of an airbag that\'s switched on'],
            ['Under 12, and under 135 cm', 'The right seat or booster for them'],
            ['12 or over, or 135 cm and taller', 'A seat belt'],
            ['A dog', 'A belt harness, a crate or a guard'],
          ],
        },
      },
      {
        heading: 'Things',
        points: [
          { term: 'Heavy ones.', text: 'Low down, in the boot, against the seats.' },
          { term: 'Tall ones.', text: 'Not where they block your mirror.' },
          { term: 'On the roof.', text: 'The car tips more on bends, and uses more fuel.' },
          { term: 'A full car.', text: 'The tyres may need more air, and the headlights may need to point lower.' },
        ],
      },
      {
        heading: 'Your head',
        text: 'The top of your headrest should be at least as high as your eyes, or the tops of your ears, and close to the back of your head. It protects your neck if somebody hits you from behind.',
      },
    ],
    habit: { name: 'Nothing loose', text: 'Before we set off, I\'ll look at the back seat and the shelf, and move whatever could fly.' },
  },
  'car/electric': {
    opener: ['An electric car has no oil, no gears and no exhaust. Most of the rest is the same.', 'You still need tyres, brakes, screen wash, tax, insurance and an MOT.'],
    sections: [
      {
        heading: 'Charging',
        table: {
          head: ['Where', 'How long'],
          rows: [
            ['A plug in the wall', 'A whole night or more'],
            ['A home charger', 'Overnight, and usually the cheapest'],
            ['A public charger in a street or car park', 'A few hours'],
            ['A rapid charger on a main road', 'About half an hour to an hour, and it costs more'],
          ],
        },
        after: 'The times depend on the car and the battery. Don\'t leave the cable where somebody could trip over it.',
      },
      {
        heading: 'What eats the battery',
        mark: 'dot',
        items: ['Speed, more than anything else', 'Cold weather', 'The heater. Heated seats use much less', 'A roof box, or a heavy load'],
      },
      {
        heading: 'What feels different',
        points: [
          { term: 'It\'s quiet.', text: 'People on foot may not hear you.' },
          { term: 'It\'s quick.', text: 'All the power comes at once. Go gently at first.' },
          { term: 'It slows by itself.', text: 'Lifting your foot charges the battery. Many cars put the brake lights on for you.' },
        ],
      },
    ],
    habit: { name: 'Arrive with some left', text: 'For any long trip, I\'ll pick where we\'d stop to charge or fill up before we set off.' },
  },
  'car/costs': {
    opener: ['The price on the windscreen is the part you pay once. The rest comes back every year.', 'For most new drivers, insurance is the biggest bill by far.'],
    sections: [
      {
        heading: 'What you have to have',
        table: {
          head: ['By law', 'What to know'],
          rows: [
            ['Insurance', 'Before you drive it anywhere, even home'],
            ['Tax', 'Most cars from 2017 or later are £200 a year. Older ones depend on the engine'],
            ['MOT', 'Once a year, when it\'s three years old. £54.85 at most, and repairs are extra'],
          ],
        },
        after: 'Tax doesn\'t move to the new owner. When you buy a car, you have to tax it yourself.',
      },
      {
        heading: 'What you need to keep it going',
        mark: 'dot',
        items: ['Petrol, diesel or electricity', 'A service, about once a year', 'Tyres and brakes, as they wear out', 'Parking', 'Something put by for the day it goes wrong'],
      },
      {
        heading: 'Cheaper insurance, honestly',
        points: [
          { term: 'Pick the car for it.', text: 'Get a quote before you buy. A small engine usually helps.' },
          { term: 'Add somebody with experience.', text: 'If they really will drive it sometimes. Saying that it\'s mainly theirs when it\'s yours is fraud.' },
          { term: 'Think about a black box.', text: 'Read what it counts first.' },
          { term: 'Pay for the year, if you can.', text: 'Paying monthly usually costs more.' },
          { term: 'Look early.', text: 'Compare a few weeks before you need it.' },
        ],
      },
    ],
    habit: { name: 'The quote comes first', text: 'Before I look at a car, I\'ll get an insurance quote for that model.' },
  },
  'car/buying': {
    opener: ['A bad car can look lovely. Its past is harder to hide.', 'Look it up before you go to see it. It\'s free, and it takes five minutes.'],
    sections: [
      {
        heading: 'Before you go',
        items: ['Look up its MOT history on GOV.UK.', 'Check that the details match the ones DVLA holds.', 'Get an insurance quote.', 'Pay for a history check, to see if it\'s stolen, written off or still being paid for.'],
      },
      {
        heading: 'When you see it',
        points: [
          { term: 'Where.', text: 'At the address in the log book, in daylight and in the dry.' },
          { term: 'The log book.', text: 'Also called the V5C. No log book, no sale.' },
          { term: 'Cold.', text: 'Ask them not to warm it up. A cold start shows problems.' },
          { term: 'On the road.', text: 'Listen, brake, and turn the wheel all the way. You need insurance to try it.' },
          { term: 'Time.', text: 'You can always sleep on it. If they say you can\'t, that\'s your answer.' },
        ],
      },
      {
        heading: 'From a garage, or from a person?',
        table: {
          head: ['You buy from', 'If it goes wrong'],
          rows: [
            ['A dealer', 'You have rights. In the first 30 days, you can send back a car that is faulty'],
            ['Somebody selling their own', 'It only has to be theirs, safe to drive, and as they described it. Check harder'],
          ],
        },
      },
    ],
    habit: { name: 'Look up the plate', text: 'I\'ll look up the MOT history of a car that I know, to see how it works.' },
  },

  // ------------------------------------------------------------------ trouble
  'trouble/breakdowns': {
    opener: ['When a car stops somewhere it shouldn\'t, the people matter and the car doesn\'t.', 'Know what to do before you need it, because you won\'t be able to think.'],
    sections: [
      {
        heading: 'If the car stops',
        items: ['Get as far left as you can, and put the hazard lights on.', 'Everyone gets out by the side that is furthest from the traffic.', 'Stand well back, behind a barrier if there is one.', 'Ring for help. On a motorway, the orange phones tell them where you are.'],
        ordered: true,
        after: "On a fast road, if you can't get out safely, stay in with your seat belts on, and call 999.",
      },
      {
        heading: 'If someone is hurt',
        points: [
          { term: 'Keep it safe.', text: 'Hazard lights on. Ask people to turn off their engines, and not to smoke.' },
          { term: 'Call 999.', text: 'Say where you are, and how many people are hurt.' },
          { term: 'Don\'t move them.', text: 'Only if they are in danger where they are. Leave a helmet on.' },
          { term: 'Stay.', text: 'Talk to them until help comes.' },
        ],
      },
      {
        heading: 'Worth having in the boot',
        items: ['A warning triangle. On other roads, put it 45 metres back. Never use one on a motorway', 'A bright jacket', 'A torch', 'Water, and something warm to wear', 'A way to charge your phone'],
        ordered: true,
      },
    ],
    habit: { name: 'Where would we stand?', text: "Next time I'm on a motorway, I'll look for where we'd wait if the car stopped." },
  },
  'trouble/crashes': {
    opener: ['If you\'re in a crash, the law says that you stop. However small it is.', 'You don\'t have to decide whose fault it was. That\'s a job for the insurers.'],
    sections: [
      {
        heading: 'In this order',
        items: ['Stop, hazard lights on, engine off.', 'Is anyone hurt? Call 999.', 'Move to somewhere safe.', 'Swap details.', 'Take photos.', 'Tell your insurer, even if you don\'t want to claim.'],
        ordered: true,
      },
      {
        heading: 'What to write down',
        table: {
          head: ['About', 'Get'],
          rows: [
            ['The other driver', 'Name, address, phone number and insurer'],
            ['The cars', 'Number plates, makes and colours'],
            ['The place', 'The road, the time and the weather. Photos from both ends'],
            ['Anyone who saw it', 'A name and a number'],
          ],
        },
        after: 'If nobody swapped details, or somebody was hurt, tell the police within 24 hours.',
      },
      {
        heading: 'Later that week',
        points: [
          { term: 'You may feel it then.', text: 'Shock hides pain. See a doctor if your neck, head or back starts to hurt.' },
          { term: 'Strangers may ring.', text: 'Hang up. Your insurer never needs them.' },
          { term: 'It may stay with you.', text: 'Bad dreams and being nervous in cars are common. If they don\'t ease off in a few weeks, tell your GP. The charity Brake has free support.' },
        ],
      },
    ],
    habit: { name: 'A note in the car', text: 'I\'ll put a pen and a note in the glove box: name, address, plate, insurer, photos.' },
  },
  'trouble/aid': {
    opener: ['You may be the first one there. You don\'t have to be an expert to keep somebody alive.', 'Look after yourself first. If you get hit as well, nobody gets help.'],
    sections: [
      {
        heading: 'The order to do it in',
        items: ['Danger: is it safe for you to go near?', 'Response: talk to them, and touch their shoulders.', 'Airway: tip their head back, if they don\'t answer.', 'Breathing: look, listen and feel for ten seconds.', 'Call 999, on speaker.'],
        ordered: true,
        after: 'The person on the phone will tell you what to do next, step by step.',
      },
      {
        heading: 'Then',
        table: {
          head: ['They are', 'Do this'],
          rows: [
            ['Not breathing', 'Press in the middle of the chest, 5 to 6 cm deep, about twice a second. Send somebody for a defibrillator'],
            ['Breathing, but not awake', 'Keep their airway open. Only move them if you have to'],
            ['Bleeding a lot', 'Press hard on it with something clean. Don\'t pull anything out'],
            ['Burned', 'Cool water, for at least 20 minutes'],
            ['Talking, but pale or confused', 'Keep them warm and still. Nothing to eat or drink'],
          ],
        },
      },
      {
        heading: 'Anyone can use a defibrillator',
        text: 'It\'s in a box on a wall, often outside a shop or a station. 999 can tell you where the nearest one is, and how to open it. It talks you through it, and it won\'t give a shock to somebody who doesn\'t need one.',
      },
    ],
    habit: { name: 'Find the nearest one', text: 'This week, I\'ll find out where the nearest defibrillator to my home is.' },
  },
  'trouble/rails': {
    opener: ['A train can\'t steer, and it can take a mile or more to stop.', 'Level crossings are safe if you never try to beat one.'],
    sections: [
      {
        heading: 'At a level crossing',
        pictures: [
          { art: 'sign-level-crossing', term: 'A gate ahead', text: 'There\'s a barrier. Be ready to stop.' },
          { art: 'sign-train', term: 'A train ahead', text: 'No barrier. Look and listen.' },
          { art: 'sign-twin-red', term: 'Two flashing reds', text: 'Stop, always. If they keep flashing, another train is coming.' },
        ],
      },
      {
        heading: 'If you break down on one',
        items: ['Get everyone out, and off the track.', 'Use the railway phone. They can stop the trains.', 'Move the car only if they tell you there\'s time.', 'If the lights or the alarm start, get clear at once.'],
        ordered: true,
      },
      {
        heading: 'Trams and tunnels',
        points: [
          { term: 'Trams.', text: 'They go first. Never drive between a stopped tram and the kerb, and take care on wet rails.' },
          { term: 'Going into a tunnel.', text: 'Headlights on, sunglasses off, and leave a bigger gap.' },
          { term: 'Stopped in one.', text: 'Leave 5 metres, turn the engine off, and listen for messages.' },
          { term: 'Smoke.', text: 'Leave the car with the key in it, and follow the signs out.' },
        ],
      },
    ],
    habit: { name: 'Find the phone', text: 'At the next level crossing, I\'ll look for the phone, and the sign that says where you are.' },
  },

  // ------------------------------------------------------------------ better
  'better/first': {
    opener: ['Passing means that you can drive safely. It doesn\'t mean that you\'re good at it yet.', 'As many as one new driver in five has some kind of crash in the first year. That gets better quickly, if you give it time.'],
    sections: [
      {
        heading: 'Your first two years',
        points: [
          { term: 'Six points, and it\'s gone.', text: 'You lose your licence, and have to pass both tests again.' },
          { term: 'A phone is six.', text: 'Once is enough.' },
          { term: 'No insurance is six to eight.', text: "Check that you're covered before you borrow anyone's car." },
        ],
      },
      {
        heading: 'Give yourself a softer start',
        table: {
          head: ['For a while', 'Because'],
          rows: [
            ['One friend, not four', 'More people in the car means less of your mind on the road.'],
            ['Home before midnight', 'The worst crashes with new drivers often happen between midnight and 6am.'],
            ['Everyone wears a belt', 'Nearly three in ten of the young drivers who die in crashes are not wearing one.'],
            ['One more lesson', 'Motorways, or the dark, with someone beside you who can teach.'],
          ],
        },
      },
    ],
    habit: { name: 'Belts first', text: "I won't start the engine until I've seen that everyone has a belt on." },
  },
  'better/aware': {
    opener: ['The best drivers look boring. Nothing surprises them, because they saw it coming.', 'You can practise without a car. The passenger seat is a great classroom.'],
    sections: [
      {
        heading: 'Say what you see',
        items: ['What can I see? "Parked van, zebra crossing."', 'What could happen? "Somebody could step out."', 'What will I do? "Foot off, cover the brake."'],
        after: 'Two minutes is plenty at first. If you run out of words, you\'ve probably stopped looking.',
      },
      {
        heading: 'After a near miss',
        points: [
          { term: 'What was the first clue?', text: 'There nearly always was one.' },
          { term: 'What did I do that helped?', text: 'Keep doing it.' },
          { term: 'What would I change?', text: 'Pick one thing, and not five.' },
        ],
      },
      {
        heading: 'If you want to go further',
        table: {
          head: ['What', 'Good to know'],
          rows: [
            ['Pass Plus', 'At least six hours, with an instructor who is registered for it. Town, country, night, all weathers, dual carriageways and motorways'],
            ['An advanced test', 'IAM RoadSmart and RoSPA both run them, often with volunteers who go out with you'],
            ['One more lesson', 'The cheapest of the three. Ask for the thing that you avoid'],
          ],
        },
        after: 'Some councils help with the cost of Pass Plus, and some insurers take money off. Ask yours before you pay.',
      },
    ],
    habit: { name: 'Two minutes out loud', text: 'On my next trip, I\'ll say what I see out loud for two minutes, even from the passenger seat.' },
  },
  'better/smooth': {
    opener: ['Driving smoothly is safer, cheaper and kinder to everybody in the car.', 'It\'s mostly one skill: looking further ahead.'],
    sections: [
      {
        heading: 'Use less fuel',
        points: [
          { term: 'Lift off early.', text: 'In gear, with your foot off, most cars use next to no fuel.' },
          { term: 'Change up sooner.', text: 'Use the highest gear that the engine is happy in.' },
          { term: 'Slow down a little.', text: 'On a motorway, 60 uses less than 70.' },
          { term: 'Look after the tyres.', text: 'Soft tyres drag.' },
          { term: 'Lose the weight, and the wind.', text: 'Take off the roof box, and empty the boot.' },
          { term: 'Turn it off.', text: 'If you\'ll be still for more than a couple of minutes, switch off the engine.' },
        ],
      },
      {
        heading: 'The cup of tea test',
        text: 'Imagine a full cup of tea on the dashboard. Speed up, brake and turn so that it wouldn\'t spill. Your passengers will notice.',
        after: 'Never roll along in neutral to save fuel. You lose some control, and it doesn\'t save any.',
      },
    ],
    habit: { name: 'The cup of tea', text: 'For one trip, I\'ll drive, or watch somebody drive, as if there were a full cup on the dashboard.' },
  },
  'better/trips': {
    opener: ['A long drive goes wrong the night before, when you don\'t sleep.', 'Plan the stops, and not only the route.'],
    sections: [
      {
        heading: 'Before you set off',
        items: ['Look at the map, so that you know the big roads.', 'Set the sat nav while you\'re parked.', 'Check the tyres, the oil, the wash and the fuel.', 'Choose where you\'ll stop: 15 minutes, every two hours.', 'Tell somebody when you should arrive.'],
        ordered: true,
      },
      {
        heading: 'If you feel sleepy',
        points: [
          { term: 'What works.', text: 'Stop somewhere safe. Have a drink with caffeine, and a nap of about 15 minutes.' },
          { term: 'What doesn\'t.', text: 'Open windows and loud music. They hide it for a few minutes.' },
          { term: 'The worst hours.', text: 'Midnight to 6am, and the middle of the afternoon.' },
        ],
      },
      {
        heading: 'Driving abroad',
        minAge: 18,
        items: ['Check how old you have to be. It\'s 18 in most of Europe.', 'Ask your insurer what you\'re covered for.', 'Look up the rules: limits, lights, and what you have to carry in the car.', 'Put a note on the dashboard that says which side to drive on.', 'Take your licence, your insurance and the car\'s log book.'],
      },
    ],
    habit: { name: 'Two hours, then stop', text: 'On any long trip, I\'ll say where we\'re stopping before we leave.' },
  },
};
