// Living's lessons (src/lib/lessons.ts): one for each of its modules. What they say is from the
// NHS, GOV.UK, the Food Standards Agency and the London Fire Brigade, read on 1 January 2027. Prices and
// free treatment are England's, and the police rules are for England and Wales, unless it says so.

import type { Lesson } from '../lessons';

export const livingLessons: Record<string, Lesson> = {
  // ---------------------------------------------------------------- health
  'health/doctor': {
    opener: ['You can sign up with a doctor for free, and ask to be seen on your own.', 'You don\'t have to be ill first. It\'s easier when you aren\'t.'],
    sections: [
      {
        heading: 'Signing up',
        points: [
          { term: 'Where.', text: 'Pick a surgery near where you live now. You can look them up by postcode on the NHS website.' },
          { term: 'How.', text: 'Online, or with a paper form from reception. It takes about 15 minutes. If you\'re under 16, a parent or carer usually does it.' },
          { term: 'Then.', text: 'From 13, you can ask for the NHS App. It lets you book, and ask for medicine again.' },
        ],
      },
      {
        heading: 'What you say stays private',
        text: 'The doctor only tells somebody else if they think you, or another person, could be badly hurt. They\'ll try to tell you first.',
        after: 'From 16, you decide about your own treatment. Under 16, you can too, if the doctor thinks that you understand it.',
      },
      {
        heading: 'Things you can say',
        items: ['"I\'d like to be seen on my own, please."', '"I\'ve written it down, as I find this hard to say."', '"Could you say that again in plainer words?"', '"What should I do if it doesn\'t get better?"'],
      },
    ],
    habit: { name: 'A note for the doctor', text: 'I\'ll keep a note on my phone with what\'s wrong, when it started, and my three questions.' },
  },
  'health/pharmacy': {
    opener: ['A pharmacist has spent years learning about medicines. You can walk in and talk to one.', 'No appointment, and no charge for the advice.'],
    sections: [
      {
        heading: 'What they can treat in England',
        table: {
          head: ['What', 'For whom'],
          rows: [
            ['Earache', 'Ages 1 to 17'],
            ['Sore throat', 'From 5'],
            ['Infected insect bites, and impetigo, a skin infection', 'From 1'],
            ['Blocked, painful sinuses', 'From 12'],
            ['A simple urine infection', 'Women from 16 to 64'],
            ['Shingles', 'From 18'],
          ],
        },
        after: 'They can give you medicine for these without a doctor, if you need it. Ask for a private room if you\'d rather not talk at the counter.',
      },
      {
        heading: 'What it costs',
        points: [
          { term: 'England.', text: '£9.90 for each medicine. It\'s free under 16, and from 16 to 18 if you\'re in full-time education.' },
          { term: 'Scotland, Wales and Northern Ireland.', text: 'Free for everybody.' },
          { term: 'If you need a lot.', text: 'A certificate covers everything: £32.05 for three months, or £114.50 for a year.' },
        ],
      },
      {
        heading: 'Three rules',
        items: ['Only take medicine that was meant for you.', 'Finish it, or ask before you stop.', 'Read the leaflet. Ask if it makes you sleepy.'],
      },
    ],
    habit: { name: 'Ask there first', text: 'Next time I have a sore throat or a bite, I\'ll ask at a pharmacy before I ring the doctor.' },
  },
  'health/teeth': {
    opener: ['NHS dentists are free until you turn 18, and until 19 if you\'re still in full-time education.', 'After that you pay, so the year before is a good time to go.'],
    sections: [
      {
        heading: 'Every day',
        points: [
          { term: 'Twice.', text: 'Once just before you go to sleep, and one other time. About two minutes each.' },
          { term: 'Fluoride.', text: 'Look for 1,350 ppm or more on the tube.' },
          { term: 'The brush.', text: 'Electric or not, both work. What matters is reaching every side of every tooth.' },
        ],
      },
      {
        heading: 'Who to ask',
        table: {
          head: ['You have', 'Go to'],
          rows: [
            ['A tooth that hurts', 'A dentist. A GP can\'t treat teeth'],
            ['Bad pain, and no dentist', '111 online, or call 111'],
            ['Swelling near your eye or neck, or trouble breathing or swallowing', 'A&E'],
            ['Teeth that don\'t fit together', 'A dentist, who can send you to have braces'],
          ],
        },
      },
      {
        heading: 'If you pay',
        text: 'In England, a check-up with an NHS dentist is £27.90, and a filling is £76.60. Ask what it\'ll cost before they start. If money is tight, ask about the NHS Low Income Scheme.',
      },
    ],
    habit: { name: 'Last thing at night', text: 'I\'ll brush just before I get into bed, and eat nothing after it.' },
  },
  'health/urgent': {
    opener: ['There are five places to go, and only one of them is for emergencies.', 'If you don\'t know which, 111 will tell you, at any time of night.'],
    sections: [
      {
        heading: 'Where to go',
        table: {
          head: ['When', 'Where'],
          rows: [
            ['Somebody could die', '999'],
            ['You aren\'t sure, and it can\'t wait', '111 online, or call 111'],
            ['A sprain, a cut, or maybe a broken bone', 'An urgent treatment centre'],
            ['A sore throat, a bite, an everyday illness', 'A pharmacy'],
            ['Something that won\'t go away', 'Your doctor'],
          ],
        },
      },
      {
        heading: 'Always 999',
        mark: 'dot',
        items: ['Chest pain that doesn\'t go away.', 'A face that drops on one side, a weak arm, or muddled speech.', 'Somebody who isn\'t breathing, or won\'t wake up.', 'Heavy bleeding that won\'t stop.', 'A stiff neck, or a rash that doesn\'t fade when you press it.'],
      },
      {
        heading: 'If it\'s your mind',
        text: 'You can call 111 and choose the mental health option. If you might hurt yourself now, call 999. You won\'t be wasting anybody\'s time.',
      },
    ],
    habit: { name: 'Look it up once', text: 'I\'ll find my nearest urgent treatment centre tonight, and save when it\'s open.' },
  },
  // ---------------------------------------------------------------- kitchen
  'kitchen/storing': {
    opener: ['Most food poisoning at home comes down to two things: how warm it was, and what it touched.', 'A fridge at 5°C and a box at the bottom take care of a lot of it.'],
    sections: [
      {
        heading: 'Where it goes',
        table: {
          head: ['Shelf', 'What'],
          rows: [
            ['Top and middle', 'Cooked food, leftovers, and things you eat as they are'],
            ['Bottom', 'Raw meat and fish, in a closed box'],
            ['Drawers', 'Fruit, vegetables and salad'],
            ['Freezer, at -18°C', 'Anything you won\'t get to in time'],
          ],
        },
      },
      {
        heading: 'Leftovers',
        points: [
          { term: 'Cool it.', text: 'In small, shallow boxes, and in the fridge within one to two hours. For rice, one.' },
          { term: 'Eat it.', text: 'Within two days. Rice, the next day.' },
          { term: 'Heat it.', text: 'Until it\'s steaming all the way through, and only once.' },
        ],
      },
    ],
    habit: { name: 'Boxes out first', text: 'When I cook too much, I\'ll put the rest in boxes before I sit down to eat.' },
  },
  'kitchen/dates': {
    opener: ['There are two kinds of date on food. One is about safety, and the other is about taste.', 'Know which is which, and you\'ll waste less and be ill less.'],
    sections: [
      {
        heading: 'Two dates',
        table: {
          head: ['It says', 'It means'],
          rows: [
            ['Use by', 'Not safe after this day, even if it smells fine'],
            ['Best before', 'Past its best. Look at it, smell it and decide'],
          ],
        },
        after: '"Display until" is for the shop. You can ignore it.',
      },
      {
        heading: 'How to buy more time',
        points: [
          { term: 'Freeze it.', text: 'Any time up to midnight on the use-by date. Write on the bag what it is, and when.' },
          { term: 'Cook it.', text: 'By the use-by date. Then you have two more days in the fridge.' },
          { term: 'Thaw it.', text: 'In the fridge, and use it within 24 hours.' },
        ],
      },
      {
        heading: 'If you have an allergy',
        text: 'Fourteen things have to be pointed out in the list of ingredients, often in bold: nuts, milk, eggs, sesame and more. "Vegan" doesn\'t mean safe for a milk or egg allergy.',
      },
    ],
    habit: { name: 'The front of the shelf', text: 'When I unpack my shopping, I\'ll move whatever goes off first to the front.' },
  },
  'kitchen/cooking': {
    opener: ['Three meals you can cook well will feed you for years.', 'Here is how to make them without getting ill, or setting fire to anything.'],
    sections: [
      {
        heading: 'Is it done?',
        table: {
          head: ['Food', 'Look for'],
          rows: [
            ['Chicken and pork', 'No pink, clear juice, steaming hot'],
            ['Burgers, sausages and kebabs', 'The same, right through to the middle'],
            ['A steak', 'Brown on every side. The middle can be pink'],
            ['Anything you\'re warming up', 'Steam from the middle, and not only the edges'],
          ],
        },
        after: 'With a thermometer: 70°C in the middle, for two minutes.',
      },
      {
        heading: 'Clean as you go',
        items: ['Wash your hands for raw meat, before and after.', 'Cut the vegetables first, and the meat last.', 'Never wash raw chicken.', 'Use a clean plate for the cooked food.'],
      },
      {
        heading: 'If a pan catches fire',
        items: ['No water.', 'Turn off the heat, if you can reach it.', 'Get everyone out, and shut the door.', 'Call 999.'],
        ordered: true,
        after: 'Most fires at home start in the kitchen. If you walk away, turn it off.',
      },
    ],
    habit: { name: 'One new dinner', text: 'Once a week, I\'ll cook one thing that I haven\'t made before.' },
  },
  // ---------------------------------------------------------------- house
  'house/damp': {
    opener: ['Mould needs one thing: water that stays.', 'Some of that is steam, and some is a leak. It matters which.'],
    sections: [
      {
        heading: 'Whose job is it?',
        table: {
          head: ['You', 'Your landlord'],
          rows: [
            ['Open a window, or use the fan, when you cook or wash', 'Leaks, gutters and broken pipes'],
            ['Put lids on pans, and dry washing in one room', 'A fan that doesn\'t work, or isn\'t there'],
            ['Leave a gap between furniture and the wall', 'Heating that doesn\'t work'],
            ['Tell them early, in writing', 'Finding the cause, and not blaming you for living there'],
          ],
        },
      },
      {
        heading: 'Your health',
        text: 'Damp and mould can affect your breathing, your skin and your eyes. Babies, older people and anyone with asthma are at most risk. If you live with one of them, say so when you write.',
      },
      {
        heading: 'If nobody does anything',
        text: 'Keep your messages and photos, and go on paying the rent. Then ask your council\'s housing team to look. They can make a landlord act.',
      },
    ],
    habit: { name: 'Ten minutes of air', text: 'After each shower, I\'ll shut the bathroom door and leave the window or the fan on.' },
  },
  'house/gas': {
    opener: ['You can smell a gas leak. You can\'t smell carbon monoxide.', 'So one of them needs your nose, and the other needs an alarm.'],
    sections: [
      {
        heading: 'If you smell gas',
        items: ['Open the doors and windows.', 'Leave lights, plugs and switches alone. No flames.', 'Go outside.', 'Ring 0800 111 999. It\'s free, day and night.'],
        ordered: true,
      },
      {
        heading: 'Carbon monoxide',
        points: [
          { term: 'What it is.', text: 'A poisonous gas from things that burn: boilers, cookers, fires and barbecues.' },
          { term: 'How it feels.', text: 'A headache, feeling dizzy, sick, weak or confused. It eases off when you go out.' },
          { term: 'What to do.', text: 'Get out, and get medical help. Don\'t go back in until somebody has checked.' },
        ],
      },
      {
        heading: 'In a rented home',
        text: 'Your landlord has to have the gas checked each year, and give you a copy. In England, they also have to fit a carbon monoxide alarm in any room with a boiler or a fire, but not for a gas cooker.',
      },
    ],
    habit: { name: 'Save the number', text: 'I\'ll put 0800 111 999 in my phone as "Gas emergency".' },
  },
  'house/fire': {
    opener: ['A smoke alarm and a way out. Almost everything about fire comes back to those two.', 'Both take less than a minute to check.'],
    sections: [
      {
        heading: 'Before you go to sleep',
        items: ['Cooker off.', 'Heaters off, and nothing drying on them.', 'Candles out.', 'Chargers unplugged, and not under a pillow.', 'Doors shut, and the way out clear.'],
        ordered: true,
      },
      {
        heading: 'Plugs',
        points: [
          { term: 'Straight into the wall.', text: 'Heaters, kettles, toasters, hair straighteners and tumble dryers.' },
          { term: 'Fine on an extension.', text: 'Lamps, chargers, a television and a laptop.' },
          { term: 'Never.', text: 'One extension lead plugged into another.' },
        ],
      },
      {
        heading: 'If there\'s a fire',
        items: ['Shout, and get everybody out.', 'Stay low, where there\'s less smoke.', 'Shut doors behind you.', 'Call 999 when you\'re outside.', 'Don\'t go back in for anything.'],
        ordered: true,
        after: 'In a big block of flats, the plan may be different. It should be on a sign near the door.',
      },
    ],
    habit: { name: 'Test it on the first', text: 'On the first of each month, I\'ll press the button on the smoke alarm.' },
  },
  // ---------------------------------------------------------------- travel
  'travel/passport': {
    opener: ['More holidays are lost to a date in a passport than to the weather.', 'Look at yours before you book, and not the night before.'],
    sections: [
      {
        heading: 'For most of Europe',
        points: [
          { term: 'The start date.', text: 'Less than 10 years before the day you arrive.' },
          { term: 'The end date.', text: 'At least three months after the day you leave.' },
          { term: 'At the border.', text: 'They may take your fingerprints and a photo. It\'s free, and there\'s nothing to do beforehand.' },
        ],
        after: 'Every country has its own rules. Look yours up under "foreign travel advice" on GOV.UK.',
      },
      {
        heading: 'What it costs',
        table: {
          head: ['Who', 'Online', 'On paper'],
          rows: [
            ['16 and over', '£102', '£115.50'],
            ['Under 16', '£66.50', '£80'],
          ],
        },
        after: 'Start at GOV.UK. Other sites charge more for the same passport.',
      },
      {
        heading: 'The form for Europe that isn\'t here yet',
        text: 'The EU plans to ask visitors to apply online before they go, for about €20. It\'s called ETIAS, and it hasn\'t started. Anyone who sells you one now is a scammer.',
      },
    ],
    habit: { name: 'Two dates in my phone', text: 'I\'ll put my passport\'s end date in my calendar, with a reminder nine months before.' },
  },
  'travel/cover': {
    opener: ['You don\'t buy travel insurance for a lost suitcase. You buy it for a hospital.', 'It starts working on the day you buy it.'],
    sections: [
      {
        heading: 'What it can cost without it',
        table: {
          head: ['What happened', 'The bill'],
          rows: [
            ['A broken leg in Spain', '£25,000 or more'],
            ['A quad bike accident in Greece', '£80,000 or more'],
            ['A stomach bug in the USA', '£150,000 or more'],
          ],
        },
        after: 'These are the government\'s own examples, with a flight home.',
      },
      {
        heading: 'The free card',
        text: 'The GHIC is a free card from the NHS. In the EU and a few other countries, you get treated like somebody who lives there. It doesn\'t pay for private hospitals, mountain rescue or getting you home.',
      },
      {
        heading: 'Read these four lines first',
        items: ['Does it cover everywhere that you\'re going, and every day?', 'Have I told them about my health, including my mental health?', 'Does it cover what I want to do there?', 'What does it say about alcohol?'],
        ordered: true,
      },
    ],
    habit: { name: 'The same day', text: 'When I book a trip, I\'ll buy the insurance before I close the laptop.' },
  },
  'travel/abroad': {
    opener: ['Things go wrong on good holidays too.', 'Ten minutes before you go makes most of them fixable.'],
    sections: [
      {
        heading: 'Before you go',
        items: ['A photo of my passport and my insurance, kept online.', 'A second way to pay, in a different bag.', 'The local emergency number. In the EU, it\'s 112.', 'Somebody at home who knows where I\'m staying.'],
        ordered: true,
      },
      {
        heading: 'If it goes wrong',
        table: {
          head: ['What', 'First'],
          rows: [
            ['Something is stolen', 'The local police, and a written report'],
            ['Your passport has gone', 'GOV.UK, for an emergency travel document'],
            ['You\'re ill or hurt', 'The emergency number, then your insurer'],
            ['You\'re arrested', 'Ask them to tell the British embassy'],
          ],
        },
      },
      {
        heading: 'What an embassy can\'t do',
        text: 'It can help you find a lawyer, a doctor or an interpreter, and tell your family. It can\'t get you out of prison, pay your bills or change that country\'s laws.',
      },
    ],
    habit: { name: 'Three photos', text: 'Before my next trip, I\'ll save photos of my passport, my tickets and my insurance.' },
  },
  // ---------------------------------------------------------------- law
  'law/stops': {
    opener: ['Being stopped can be frightening, even when you\'ve done nothing wrong.', 'It helps to know what they have to tell you.'],
    sections: [
      {
        heading: 'Two different things',
        table: {
          head: ['They ask you questions', 'They want to search you'],
          rows: [
            ['You don\'t have to answer', 'You can\'t refuse, if they have good reasons'],
            ['Staying quiet isn\'t a reason to arrest you, by itself', 'It isn\'t an arrest'],
            ['You can ask if you\'re free to go', 'You can ask for a copy of the record'],
          ],
        },
      },
      {
        heading: 'Before a search, they have to tell you',
        items: ['Their name and police station.', 'What they expect to find.', 'Why they want to search you.', 'The law that lets them.', 'How you can get a record of it.'],
      },
      {
        heading: 'What keeps you safe',
        points: [
          { term: 'Keep your hands where they can see them.', text: 'Move slowly, and say what you\'re doing.' },
          { term: 'Stay polite, even if they aren\'t.', text: 'You\'re not giving in. You\'re keeping the record on your side.' },
          { term: 'Remember the details.', text: 'The time, the place, and the number on their shoulder.' },
        ],
        after: 'This is the law in England and Wales. Scotland and Northern Ireland have their own.',
      },
    ],
    habit: { name: 'Three questions', text: 'I\'ll learn three questions: "Why?", "Am I free to go?" and "Can I have a copy of the record?"' },
  },
  'law/arrest': {
    opener: ['Being arrested doesn\'t mean that you\'re guilty. It means they want to ask you about something.', 'You have rights from the first minute.'],
    sections: [
      {
        heading: 'At the police station, you can',
        items: ['Have a solicitor, for free.', 'Have somebody told where you are.', 'See a doctor or a nurse, if you feel ill.', 'Read the rules that the police have to follow.', 'Have an interpreter.'],
      },
      {
        heading: 'If you\'re under 18',
        points: [
          { term: 'It starts at 10.', text: 'In England and Wales, you can be arrested from that age. Until you\'re 18, it\'s a youth court that deals with you.' },
          { term: 'An adult has to be there.', text: 'A parent, a carer, a relative, a social worker or a trained volunteer.' },
          { term: 'You can talk to them in private.', text: 'They look after you. They can\'t give you legal advice, so you need the solicitor as well.' },
          { term: 'You\'re kept away from adults.', text: 'You should never share a cell with one.' },
        ],
      },
      {
        heading: 'The words they\'ll say',
        text: 'You can stay quiet. But if you leave something out now, and bring it up later in court, it can count against you. That\'s why you ask for the solicitor first. They know when to speak, and when not to.',
        after: 'They can usually keep you for up to 24 hours. Then they have to charge you or let you go. This is for England and Wales.',
      },
    ],
    habit: { name: 'One sentence', text: 'I\'ll remember one sentence: "I\'d like the duty solicitor, please."' },
  },
  'law/voice': {
    opener: ['Voting is one day. There are all the others too.', 'You can do most of this at any age.'],
    sections: [
      {
        heading: 'Who decides what?',
        table: {
          head: ['About', 'Ask'],
          rows: [
            ['Bins, parks, libraries and many buses', 'Your local councillor'],
            ['Laws, tax and the whole country', 'Your MP'],
            ['Schools and hospitals in Scotland, Wales or Northern Ireland', 'Your MSP, MS or MLA'],
            ['Your college or your job', 'A student or staff rep'],
          ],
        },
      },
      {
        heading: 'A letter that works',
        items: ['Where you live, so that they know you\'re one of theirs.', 'What has happened to you, in three sentences.', 'The one thing that you want them to do.', 'When you need an answer by.'],
        ordered: true,
      },
      {
        heading: 'A petition to Parliament',
        points: [
          { term: 'To start.', text: 'One clear thing that the government or Parliament can do, and five people who agree.' },
          { term: '10,000 names.', text: 'The government has to answer.' },
          { term: '100,000 names.', text: 'It may be talked about in Parliament.' },
        ],
        after: 'It stays open for six months.',
      },
    ],
    habit: { name: 'One letter', text: 'This month, I\'ll write to one person about one thing that I\'d like to change.' },
  },
  // ---------------------------------------------------------------- planet
  'planet/energy': {
    opener: ['You pay for energy in units, and a unit is one kilowatt-hour.', 'Once you know that, a bill is easy to read.'],
    sections: [
      {
        heading: 'What is a unit?',
        text: 'It\'s 1,000 watts for one hour. Look for the watts on the label: 2,000 W is 2 kW. Then multiply it by the hours. A 2 kW heater for three hours uses 6 units.',
        after: 'In January 2027, a unit of electricity was about 33p at most, if you pay by Direct Debit. The cap changes every three months.',
      },
      {
        heading: 'Hot costs more',
        table: {
          head: ['Ten minutes of', 'Uses about'],
          rows: [
            ['An electric shower (9\u00a0kW)', '1.5 units'],
            ['An oven or a dryer (2.5\u00a0kW)', '0.4 units'],
            ['A TV (100\u00a0W)', '0.02 units'],
            ['An LED bulb (9\u00a0W)', '0.0015 units'],
          ],
        },
      },
      {
        heading: 'What\'s on the bill?',
        points: [
          { term: 'The unit rate.', text: 'What you pay for each unit that you use.' },
          { term: 'The standing charge.', text: 'What you pay every day, even if you use nothing.' },
          { term: 'The cap.', text: 'The most that they can charge for those two. It isn\'t a limit on your bill.' },
        ],
        after: 'That\'s how it works in England, Scotland and Wales. Northern Ireland has its own rules.',
      },
    ],
    habit: { name: 'Watts times hours', text: 'Before I leave something on, I\'ll look at its label, and work out what an hour costs.' },
  },
  'planet/waste': {
    opener: ['The best thing to do with something is to keep using it.', 'The bin is the last place for it, and not the first.'],
    sections: [
      {
        heading: 'In this order',
        ordered: true,
        items: ['Can I keep it, or mend it?', 'Can I sell it, lend it or give it away?', 'Can I recycle it?', 'Only then, the bin.'],
      },
      {
        heading: 'What goes where?',
        table: {
          head: ['You have', 'Put it'],
          rows: [
            ['Paper, card, tins, bottles and jars', 'In the recycling'],
            ['Food', 'In the food waste'],
            ['Batteries, vapes, chargers and earbuds', 'Back to a shop, or at a recycling point'],
            ['A drinking glass or a mirror', 'In the rubbish, wrapped up. It isn\'t the same glass as a jar.'],
            ['Plastic marked "compostable"', 'Wherever your council says'],
          ],
        },
        after: 'This is for England. Each council has a page that tells you more.',
      },
      {
        heading: 'Why not batteries?',
        text: 'If one is crushed in a lorry, it can start a fire. Any shop that sells vapes has to take old ones back.',
      },
    ],
    habit: { name: 'The battery bag', text: 'I\'ll keep one bag for dead batteries and old cables, and take it with me when I go shopping.' },
  },
  'planet/climate': {
    opener: ['The world is getting warmer, and people are the cause.', 'That\'s settled. What we do about it isn\'t.'],
    sections: [
      {
        heading: 'What\'s happening?',
        points: [
          { term: 'We burn coal, oil and gas.', text: 'That puts carbon dioxide in the air.' },
          { term: 'It acts like a blanket.', text: 'It keeps in heat that would have gone back to space.' },
          { term: 'The world warms up.', text: 'By more than 1 °C so far. It means more heatwaves, heavier rain and higher seas.' },
        ],
      },
      {
        heading: 'Some choices are bigger than others',
        table: {
          head: ['Going one kilometre', 'Makes about'],
          rows: [
            ['By train in the UK', '31 g'],
            ['In a petrol car, on your own', '162 g'],
            ['On a flight inside the UK', '229 g'],
          ],
        },
        after: 'With food, what you eat matters far more than how far it came.',
      },
      {
        heading: 'If it feels like too much',
        items: ['Feeling worried makes sense. You\'re paying attention.', 'Stop the videos for today.', 'Pick one thing, and do it with someone.', 'If the worry doesn\'t go away, talk to somebody you trust.'],
      },
    ],
    habit: { name: 'One thing, with someone', text: 'This month, I\'ll do one thing for the climate with somebody else.' },
  },

  // ---------------------------------------------------------------- arriving
  // From GOV.UK, the NHS, UKCISA, Ofcom and Citizens Advice, read on 2 January 2027.
  'arriving/papers': {
    opener: ['New to the UK? Most of what you need is online now, and most of it is free.', 'Be careful with anyone who wants money to "sort it out" for you.'],
    sections: [
      {
        heading: 'Your first month',
        points: [
          { term: 'Your eVisa.', text: 'A record of your visa, kept online. Set up your account on GOV.UK, and check that it\'s right. It\'s free.' },
          { term: 'A share code.', text: 'You make one in that account. It lets an employer or a landlord see what you\'re allowed to do.' },
          { term: 'A National Insurance number.', text: 'For tax. Apply online once you\'re looking for work. You may have one already: look in your account first.' },
          { term: 'A doctor.', text: 'In England, anyone can sign up with a GP for free, without ID or proof of address.' },
        ],
      },
      {
        heading: 'Working on a student visa',
        table: {
          head: ['You study', 'In term time, you can work'],
          rows: [
            ['For a degree, or higher', 'Up to 20 hours a week'],
            ['For something below a degree', 'Up to 10 hours a week'],
            ['Somewhere that isn\'t allowed to let you', 'Not at all'],
          ],
        },
        after: 'A week runs from Monday to Sunday, and all of your jobs count together. Your visa says what yours is. Your college can explain it.',
      },
    ],
    habit: { name: 'One folder', text: 'I\'ll keep my papers in one folder on my phone, and a copy somewhere else.' },
  },
  'arriving/bills': {
    opener: ['The first bills come fast, and some of them aren\'t yours to pay.', 'Ten minutes on day one can save you hundreds of pounds.'],
    sections: [
      {
        heading: 'Who pays what?',
        points: [
          { term: 'Gas and electricity.', text: 'From the day that you get the keys. Photograph the meters before you do anything else.' },
          { term: 'Council Tax.', text: 'Nothing, if everybody there is a full-time student. You have to tell the council, and prove it.' },
          { term: 'A TV Licence.', text: '£180 a year, if you watch live TV or use BBC iPlayer. You don\'t need one only for YouTube or Netflix.' },
          { term: 'Broadband.', text: 'Ask how long the contract is. If you\'re there for nine months, don\'t sign for twenty-four.' },
        ],
      },
      {
        heading: 'Before you sign a phone contract',
        items: ['What does it cost over the whole contract?', 'How much does it go up by, and when?', 'What does it cost to leave early?', 'Would a phone and a SIM on their own be cheaper?'],
        ordered: true,
        after: 'A company has to show you any rise in pounds and pence before you sign.',
      },
    ],
    habit: { name: 'The day I move in', text: 'I\'ll photograph every meter and every mark before I unpack a single box.' },
  },
  'arriving/home': {
    opener: ['Missing home is what happens when you have somewhere worth missing.', 'It comes in waves, and for most people the waves get smaller.'],
    sections: [
      {
        heading: 'How it often goes',
        table: {
          head: ['When', 'What it can feel like'],
          rows: [
            ['At first', 'Everything is new, and it\'s exciting.'],
            ['A little later', 'You\'re confused, tired and on your own. Small things upset you.'],
            ['Then', 'You\'re cross with the place, and home looks perfect.'],
            ['After a while', 'You know which bus to take, and somebody knows your name.'],
          ],
        },
        after: 'Not everybody goes through all of them, or in that order.',
      },
      {
        heading: 'What helps',
        points: [
          { term: 'A bit of home.', text: 'A photo on the wall, a meal that you know, your own music.' },
          { term: 'A bit of here.', text: 'One thing that happens every week, with the same people.' },
          { term: 'Some calls, not all evening.', text: 'Ring home often enough to feel better, and not so often that you\'re never here.' },
          { term: 'Somebody to tell.', text: 'A tutor, a warden, or the university\'s advisers. They see it every autumn.' },
        ],
        after: 'If you feel low most days for more than two weeks, see a doctor.',
      },
    ],
    habit: { name: 'One thing a week, here', text: 'I\'ll go to one thing every week where I\'ll see the same people again.' },
  },

  // -------------------------------------------------------------- health, and the house
  // From the World Health Organization, the NHS, the UK Health Security Agency, nidirect and
  // Shelter, read on 2 January 2027.
  'health/senses': {
    opener: ['Loud sound does its harm slowly, and it doesn\'t hurt.', 'The hearing that you lose that way doesn\'t come back.'],
    sections: [
      {
        heading: 'How loud is too loud?',
        table: {
          head: ['As loud as', 'Safe for, each week'],
          rows: [
            ['A doorbell, 80 decibels', '40 hours'],
            ['Shouting, 90 decibels', '4 hours'],
            ['A hair dryer, 100 decibels', '20 minutes'],
          ],
        },
        after: 'Many phones can tell you how loud your headphones are.',
      },
      {
        heading: 'Eye tests',
        text: 'In England, they\'re free if you\'re under 16, or if you\'re 16, 17 or 18 and in full-time education. You can get help with the cost of glasses as well. Ask when you book.',
      },
      {
        heading: 'Don\'t wait',
        points: [
          { term: 'Call 999 or go to A&E.', text: 'You suddenly can\'t see. Or your ears are ringing after a bang on the head, or along with sudden hearing loss.' },
          { term: 'Call 111.', text: 'You suddenly can\'t hear as well, or an eye is red and hurts.' },
          { term: 'See a GP.', text: 'The ringing keeps coming back, or it\'s stopping you from sleeping.' },
        ],
      },
    ],
    habit: { name: 'Sixty percent', text: 'I\'ll set my headphones to 60% or less, and leave them there.' },
  },
  'house/cleaning': {
    opener: ['Used one at a time, most cleaning products are safe.', 'Mixed together, some of them make a poisonous gas.'],
    sections: [
      {
        heading: 'Never mix bleach with',
        mark: 'no',
        items: ['Toilet cleaner, drain cleaner or anything for limescale', 'Vinegar', 'Anything with ammonia in it, like some glass cleaners', 'Any other cleaning product'],
        after: 'Breathed some in? Get into fresh air, and call 111. If it\'s hard to breathe, call 999.',
      },
      {
        heading: 'The signs on the label',
        table: {
          head: ['The sign', 'What it\'s telling you'],
          rows: [
            ['A hand being burned', 'It can burn your skin and your eyes. Wear gloves.'],
            ['A flame', 'It catches fire easily. Keep it away from heat.'],
            ['An exclamation mark', 'It can irritate your skin, or harm you if you swallow it.'],
            ['A skull', 'It can kill. Even a little is dangerous.'],
            ['A fish and a tree', 'It harms rivers and wildlife. Don\'t pour it away.'],
          ],
        },
      },
      {
        heading: 'If somebody swallows some',
        text: 'Call 999. Don\'t make them sick, and don\'t give them anything to eat or drink. Keep the bottle with you, so that you can say what it was.',
      },
    ],
    habit: { name: 'One at a time', text: 'When I clean, I\'ll use one product, and put the lid on before I get another one out.' },
  },
  'house/pests': {
    opener: ['Having pests doesn\'t mean that you\'re dirty.', 'They come in through a gap, in a bag, or inside a sofa.'],
    sections: [
      {
        heading: 'What have you got?',
        table: {
          head: ['You see', 'It could be'],
          rows: [
            ['Itchy bites in a line, and brown spots on the bed', 'Bedbugs'],
            ['Small dark droppings, and scratching at night', 'Mice'],
            ['Tiny insects that jump, and a pet that can\'t stop scratching', 'Fleas'],
          ],
        },
      },
      {
        heading: 'If you rent',
        points: [
          { term: 'Write today.', text: 'Tell your landlord, and send photos.' },
          { term: 'Who pays?', text: 'Your landlord, if the pests were there before you, or got in through something broken.' },
          { term: 'Nothing\'s happening?', text: 'Complain to the council. They can come and look.' },
          { term: 'Keep paying your rent.', text: 'If you stop, you could lose your home.' },
        ],
        after: 'These are the rules in England.',
      },
      {
        heading: 'Bedbugs',
        items: ['Wash bedding and clothes at 60°C. Then put them in a hot dryer for 30 minutes.', 'Put what you can\'t wash in a bag, in the freezer, for two to three weeks.', 'Ask the council or a pest control company. It\'s very hard to do on your own.'],
      },
    ],
    habit: { name: 'Look first', text: 'Before I bring something second-hand indoors, I\'ll look in every seam.' },
  },
};
