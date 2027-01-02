// Living's articles (src/lib/articles/types.ts says what each part is for). General guidance,
// not medical or legal advice. NHS costs and housing rules are England's unless they say so.

import type { Article } from './types';

const day = '2027-01-01';

export const living: Article[] = [
  {
    id: 'first-week-in-your-own-place',
    icon: 'key',
    title: 'Your first week in your own place: ten small jobs',
    summary: 'None of these takes more than ten minutes, and each one saves you money, an argument or a very bad night.',
    also: 'moving out moved council tax broadband',
    spaces: ['living', 'money'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'On the first day',
        list: ['Photograph every room, and every mark, before you unpack. It is how you get your deposit back.', 'Photograph the gas, electricity and water meters. You only pay from today.', 'Press the button on every smoke alarm.', 'Find the tap that turns off all of the water, and the box with the electricity switches. Ask, if you can\'t see them.'],
      },
      {
        heading: 'In the first few days',
        list: ['Find out who supplies the gas and electricity, and give them your meter photos.', 'Sign up with a doctor nearby. You don\'t have to be ill.', 'Tell your bank, your employer and the DVLA your new address.', 'Sign up to vote, if you are 16 or over. It takes about five minutes.'],
      },
      {
        heading: 'Council Tax',
        text: ['If everybody in the home is a full-time student, there is none to pay. If a bill comes, don\'t ignore it: tell the council, and they will cancel it.', 'If one of you isn\'t a student, there will be a bill, and it may be smaller.'],
      },
      {
        heading: 'Do I need a TV Licence?',
        text: ['You need one to watch live TV on any channel or app, or to use BBC iPlayer. It is £180 a year. You don\'t need one only to watch YouTube videos or other things on demand.', 'If you share a home and signed one agreement together, one licence covers all of you. If you each have your own agreement, and watch in your own room, you need your own.'],
      },
      {
        heading: 'Talk about it early',
        text: ['If you share, spend ten minutes on three things: who pays which bill, how you split the cleaning, and how you will tell each other when something annoys you. It is an easy chat in week one, and a hard one in week ten.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Council Tax for full-time students', url: 'https://www.gov.uk/council-tax/discounts-for-full-time-students' },
      { name: 'GOV.UK: TV Licence', url: 'https://www.gov.uk/find-licences/tv-licence' },
      { name: 'GOV.UK: Register to vote', url: 'https://www.gov.uk/register-to-vote' },
      { name: 'NHS: Signing up with a GP', url: 'https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/' },
    ],
    module: 'house/fire',
    game: 'stories',
  },
  {
    id: 'seeing-a-doctor-on-your-own',
    icon: 'message',
    title: 'Seeing a doctor on your own: what to say, and who finds out',
    summary: 'You can go alone, even if you are under 16. Here is how to book, what to write down first, and when they would have to tell somebody.',
    spaces: ['living', 'wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Booking it',
        text: ['Ring, go in, or use the NHS App, which you can have from 13. You can say, "I would like to see somebody on my own, please." You can ask for a man or a woman, and for a longer appointment if there is a lot to say.', 'They may ask what it is about, so that they can send you to the right person. "It\'s private" is a fine answer.'],
      },
      {
        heading: 'Write this down first',
        list: ['What is wrong, and when it started.', 'What makes it better, and what makes it worse.', 'Anything you take, including vitamins.', 'The two or three things you most want to ask.'],
        after: 'Put the hardest one first. Lots of people leave it until they are at the door.',
      },
      {
        heading: 'If you can\'t say it out loud',
        text: ['Write it in your phone, and hand it over. Doctors see this every day. You can also bring a friend.'],
      },
      {
        heading: 'Who finds out?',
        text: ['Your parents don\'t have to know, even if you are under 16. The doctor may ask if you would like to tell them, and can help you to do it.', 'They only pass it on without your say so if they think that you, or somebody else, could be badly hurt. They should talk to you about it first, if they can.'],
      },
      {
        heading: 'Who decides?',
        text: ['From 16, you can say yes to your own treatment. Before that, you can too, if the doctor is sure that you understand what it means. For bigger things, they will want an adult you trust to be part of it.'],
      },
      {
        heading: 'Before you leave',
        list: ['Ask what happens next, and when.', 'Ask what to do if it gets worse.', 'If you didn\'t understand something, say so. It is their job to put it in plain words.'],
      },
    ],
    sources: [
      { name: 'NHS: What to ask your doctor', url: 'https://www.nhs.uk/nhs-services/gps/what-to-ask-your-doctor/' },
      { name: 'NHS: Consent and young people', url: 'https://www.nhs.uk/tests-and-treatments/consent-to-treatment/children/' },
      { name: 'Care Quality Commission: Under-16s and doctors', url: 'https://www.cqc.org.uk/guidance-providers/gps/gp-mythbusters/gp-mythbuster-8-gillick-competency-fraser-guidelines' },
      { name: 'NHS: Who can use the NHS App', url: 'https://www.nhs.uk/nhs-app/nhs-app-help-and-support/getting-started-with-the-nhs-app/who-can-use-the-nhs-app/' },
    ],
    module: 'health/doctor',
  },
  {
    id: 'mould-what-to-write',
    icon: 'drop',
    title: 'Mould at home: what to write, and who to write to',
    summary: 'Mould can make you ill, and a landlord can\'t just blame your showers. A message you can copy, and what to do if nothing happens.',
    spaces: ['living', 'money'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Start with proof',
        text: ['Take photos with the date on them, before you clean anything. Write down where it is, when you first saw it, and if anybody has a cough, asthma or a new baby.'],
      },
      {
        heading: 'A message you can copy',
        text: ['"Hello. There is mould in [the bedroom, on the outside wall]. I first saw it on [date], and the photos are attached. [Somebody here has asthma.] Please can you find out what is causing it, and tell me by [a week from today] when somebody will come?"'],
        after: 'Send it in writing, even if you have told them on the phone.',
      },
      {
        heading: 'If they say it is your fault',
        text: ['Steam from cooking, showers and wet washing does add to it, so open a window and use the fan. But people have to wash and cook. The government\'s advice to landlords is to find the cause, and not to blame how people live.'],
      },
      {
        heading: 'Council or housing association home',
        list: ['If it is an emergency, they have to look at it and make it safe within 24 hours.', 'If it is serious, they have ten working days to look into it, and then five to make it safe.', 'You don\'t have to know which one it is. Report it, and they have to decide.'],
        after: 'This is Awaab\'s Law, in England. It is named after a two-year-old boy who died because of the mould in his home.',
      },
      {
        heading: 'Renting from a private landlord',
        text: ['They still have to keep the home safe to live in. If they don\'t answer, ask your council for the environmental health team. They can come and look, and they can make a landlord put it right.'],
      },
      {
        heading: 'What not to do',
        donts: ['Stop paying the rent. You could lose your home.', 'Paint over it. It comes back.', 'Scrub a big patch yourself. Cleaning throws it into the air.'],
        dos: ['Keep every message.', 'Get free advice from Shelter or Citizens Advice.', 'See a doctor if you can\'t shake off a cough.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Damp and mould, for landlords', url: 'https://www.gov.uk/government/publications/damp-and-mould-understanding-and-addressing-the-health-risks-for-rented-housing-providers' },
      { name: 'GOV.UK: Awaab\'s Law, for tenants', url: 'https://www.gov.uk/government/publications/awaabs-law-guidance-for-tenants-in-social-housing/awaabs-law-guidance-for-tenants-in-social-housing' },
      { name: 'GOV.UK: Repairs in private renting', url: 'https://www.gov.uk/private-renting/repairs' },
      { name: 'Shelter: Damp and mould', url: 'https://england.shelter.org.uk/housing_advice/repairs/damp_and_mould_in_rented_homes' },
    ],
    module: 'house/damp',
  },
  {
    id: 'before-you-book-a-trip',
    icon: 'passport',
    title: 'Before you book a trip: the boring ten minutes',
    summary: 'Most ruined holidays are ruined at a desk in the airport. Five things to look at before you pay for anything.',
    also: 'visa visas spain france italy europe eu etias ees holiday abroad interrailing interrail passport flight flying jet lag jetlag time zone',
    spaces: ['living'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Two dates in your passport',
        list: ['When it was made: under ten years before the day you arrive.', 'When it runs out: at least three months after the day you leave.'],
        after: 'That is for Spain, France, Italy and most of Europe. Other countries have their own rules, so look yours up on GOV.UK.',
      },
      {
        heading: 'Your name',
        text: ['The name on the ticket has to match the passport, letter for letter. Put in the name on the passport, even if nobody calls you that.'],
      },
      {
        heading: 'Something new at the border',
        text: ['Most of Europe now takes your photo and fingerprints when you arrive. It is free, and it is done at the border. Leave more time for the queue.', 'Later on, you will also need an online permit, called ETIAS, for about 20 euros. It hasn\'t started yet. Any website that sells you one now is a scam.'],
      },
      {
        heading: 'Insurance, on the same day',
        text: ['Buy it when you book. Then it can also help if you are too ill to go. GOV.UK says that a broken leg in Spain can cost more than £25,000, and a stomach bug in an American hospital more than £150,000.', 'Tell them about any illness that you have, and anything risky you plan to do. If you leave it out, they may not pay.'],
      },
      {
        heading: 'If you are under 18',
        text: ['Going with a friend\'s family, or with one parent? Take a letter from the parent who isn\'t going, with their phone number and the dates. You may be asked for it.'],
      },
      {
        heading: 'Medicine',
        text: ['Keep it in the box, with your name on it, in your hand luggage. Some medicines that are normal here are banned in other countries, so look it up first.'],
      },
      {
        heading: 'If you\'re flying a long way',
        text: ['You may have jet lag for a few days, because your body clock is still at home. Drink plenty of water on the way. When you land, get outside in the daylight, and stay up until it\'s night there.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Travel advice by country', url: 'https://www.gov.uk/foreign-travel-advice' },
      { name: 'GOV.UK: The EU\'s new border checks', url: 'https://www.gov.uk/guidance/eu-entryexit-system' },
      { name: 'GOV.UK: Travel insurance', url: 'https://www.gov.uk/guidance/foreign-travel-insurance' },
      { name: 'GOV.UK: Taking a child abroad', url: 'https://www.gov.uk/permission-take-child-abroad' },
      { name: 'GOV.UK: Travelling with medicine', url: 'https://www.gov.uk/take-medicine-in-or-out-uk' },
      { name: 'NHS: Jet lag', url: 'https://www.nhs.uk/conditions/jet-lag/' },
    ],
    module: 'travel/passport',
  },
  {
    id: 'the-first-hour-abroad',
    icon: 'globe',
    title: 'When it goes wrong abroad: the first hour',
    summary: 'Robbed, hurt or stuck without a passport? What to do first, and in what order. Save this before you go.',
    spaces: ['living'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'If somebody is hurt',
        text: ['Call 112 anywhere in the EU. It is free, and often somebody speaks English. Everywhere else, look up the number before you go.', 'Ask for a public hospital, and show your free health card, the GHIC. Ring your insurance as soon as you can, and before you agree to anything big.'],
      },
      {
        heading: 'If you have been robbed',
        list: ['Get somewhere safe, with people in it.', 'Ring your bank, and have your cards blocked.', 'Lock your phone from somebody else\'s.', 'Go to the police, and ask for a report on paper. Your insurance will want it.'],
      },
      {
        heading: 'If your passport has gone',
        text: ['Report it straight away, on GOV.UK. Then it can\'t be used by anybody else. You can apply for an emergency travel document, which gets you home.'],
      },
      {
        heading: 'If somebody has attacked you',
        text: ['You can ring the British embassy at any time, day or night. From anywhere in the world, the number is +44 20 7008 5000. They can help you with the police, a doctor and a lawyer, and can tell your family if you want them to.', 'If you want it looked into, most countries need you to report it before you leave.'],
      },
      {
        heading: 'What the embassy can\'t do',
        text: ['They can\'t pay your bills, get you out of prison or find out who did it. They can find people who can help.'],
      },
      {
        heading: 'Do this tonight',
        text: ['Put photos of your passport, your insurance and your tickets somewhere that you can get to without your phone. Email them to yourself, and to somebody at home.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Victims of crime abroad', url: 'https://www.gov.uk/guidance/victim-of-crime-abroad' },
      { name: 'GOV.UK: Emergency travel documents', url: 'https://www.gov.uk/emergency-travel-document' },
      { name: 'NHS: The free health card', url: 'https://www.nhs.uk/using-the-nhs/healthcare-abroad/apply-for-a-free-uk-global-health-insurance-card-ghic/' },
      { name: 'GOV.UK: Travel checklist', url: 'https://www.gov.uk/guidance/foreign-travel-checklist' },
    ],
    module: 'travel/abroad',
    game: 'stories',
  },
  {
    id: 'how-to-get-something-changed',
    icon: 'flag',
    title: 'How to get something changed, when you are too young to vote',
    summary: 'A broken street light, a bus that was cut, a law that you hate. Who decides, and what makes them listen.',
    also: 'petition campaign politics',
    spaces: ['living', 'media'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Find out who decides',
        list: ['Bins, parks, street lights and planning: your council.', 'School rules: the head, and then the governors.', 'Laws, schools and the NHS in England: your MP. Scotland, Wales and Northern Ireland decide many of these for themselves.'],
        after: 'Ask the wrong person, and the best you can get is a polite no.',
      },
      {
        heading: 'Write to one person',
        text: ['You don\'t have to be 18 to write to a councillor or an MP. They work for everybody who lives there. Put your address in, because they only deal with people from their area.'],
      },
      {
        heading: 'A letter that works',
        list: ['One problem, in one sentence.', 'What it does to you, with a real example.', 'One thing that you want them to do.', 'When you would like to hear back.'],
        after: 'Half a page is plenty. Your own words beat anything you have copied.',
      },
      {
        heading: 'Petitions',
        text: ['You can sign one to Parliament if you are British, or if you live here. You don\'t have to be old enough to vote. It needs five supporters to begin, and it stays open for six months. At 10,000 names, the government has to answer. At 100,000, it may be debated.', 'For something local, a petition to your council works with far fewer names.'],
      },
      {
        heading: 'Protest',
        text: ['You have a right to protest peacefully, and the police can set limits on where and when. Go with people you know, tell somebody at home, and leave early if it starts to turn ugly.'],
      },
      {
        heading: 'If they say no',
        text: ['Ask why, and what would change their mind. Then come back with more people. Plenty of things that changed were turned down the first time.'],
      },
    ],
    sources: [
      { name: 'UK Parliament: How petitions work', url: 'https://petition.parliament.uk/help' },
      { name: 'GOV.UK: Find your councillors', url: 'https://www.gov.uk/find-your-local-councillors' },
      { name: 'UK Parliament: Find your MP', url: 'https://members.parliament.uk/FindYourMP' },
      { name: 'Liberty: Your right to protest', url: 'https://www.libertyhumanrights.org.uk/advice_information/right-to-protest/' },
    ],
    module: 'law/voice',
  },
  {
    id: 'five-dinners-one-shop',
    icon: 'pan',
    title: 'Five dinners from one small shop, if you can hardly cook',
    summary: 'One bag of food, one pan, and five dinners that share the same things. Nothing is left over to go off.',
    also: 'recipes meals cheap healthy eating how to boil an egg boiled eggs',
    spaces: ['living', 'money'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'The bag',
        list: ['Onions, garlic, carrots and a bag of spinach.', 'Eggs and cheese.', 'Two tins of tomatoes, one of beans and one of chickpeas.', 'Pasta, rice and wraps.', 'Something to make it taste good: curry powder, and a stock cube.'],
      },
      {
        heading: 'Start every one the same way',
        text: ['Cut up an onion, and cook it gently in a little oil for eight minutes, until it is soft. Add the garlic for the last one. That is how nearly every good dinner begins.'],
      },
      {
        heading: 'The five',
        list: ['Pasta: a tin of tomatoes on the onion for 15 minutes, with cheese on top.', 'Curry: curry powder, chickpeas and the other tin of tomatoes, with a big handful of spinach at the end. Have it with rice.', 'Omelette: three eggs, cheese, and whatever is left of the spinach.', 'Wraps: the beans, squashed in the pan with a little curry powder, with cheese and grated carrot.', 'Soup: carrots, an onion and a stock cube, boiled until they are soft, and mashed.'],
        after: 'Too tired for any of them? Boil two eggs. Cover them with cold water, and heat it until it bubbles. Then it\'s four minutes for a soft yolk, or eight for a hard one.',
      },
      {
        heading: 'Make more, once',
        text: ['Make twice as much curry, and freeze half of it. That is a dinner for a night when you can\'t face cooking.'],
      },
      {
        heading: 'Keep it safe',
        list: ['Put leftovers in the fridge within two hours, and eat them within two days.', 'Put rice in the fridge within an hour, and eat it the next day.', 'Heat leftovers up once, until they steam all the way through.'],
      },
      {
        heading: 'If money is very tight',
        text: ['You aren\'t the only one. Citizens Advice, your school or your college can send you to a food bank, and they won\'t judge you.'],
      },
    ],
    sources: [
      { name: 'Food Standards Agency: Cooking and leftovers', url: 'https://www.gov.uk/government/publications/cooking-your-food/cooking-your-food' },
      { name: 'Food Standards Agency: Rice, dates and the sniff test', url: 'https://www.gov.uk/government/publications/home-food-fact-checker/home-food-fact-checker' },
      { name: 'NHS: Cheap and healthy recipes', url: 'https://www.nhs.uk/healthier-families/recipes/' },
      { name: 'British Egg Information Service: How to boil an egg', url: 'https://www.egginfo.co.uk/how-to-boil-an-egg' },
    ],
    module: 'kitchen/cooking',
    game: 'fridge',
  },
  {
    id: 'laundry-without-the-disasters',
    icon: 'tag',
    title: 'Laundry, without the disasters: how to read the label',
    summary: 'Five small pictures tell you everything. Learn them once, and nothing will shrink, or turn pink, again.',
    also: 'washing machine clothes wash tumble dryer shrink',
    spaces: ['living'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'The five pictures',
        list: ['A tub of water: washing. The number is the hottest it can be.', 'A triangle: bleach.', 'A square: drying. With a circle inside, it is for the tumble dryer.', 'An iron: ironing. More dots mean hotter.', 'A circle on its own: dry cleaning, by a professional.'],
        after: 'A cross through any of them means don\'t.',
      },
      {
        heading: 'The small print',
        list: ['A line under the tub: a gentler wash. Two lines: gentler still.', 'A hand in the tub: wash it by hand.'],
      },
      {
        heading: 'Three piles',
        text: ['Dark, light, and anything new and bright. New clothes lose the most colour, so wash them with dark things the first few times. If you only have enough for one wash, use 30 degrees.'],
      },
      {
        heading: 'What ruins clothes',
        list: ['Wool in a hot wash or a tumble dryer. It shrinks, and you can\'t undo it.', 'A tissue in a pocket. Look first.', 'Too full. Leave a hand\'s width at the top, or nothing gets clean.', 'Too much powder. It stays in the cloth, and makes it stiff.'],
      },
      {
        heading: 'Drying it',
        text: ['A load of wet washing puts a lot of water into the air, and that is how mould starts. Dry it outside if you can. Inside, open a window, and shut the door to the other rooms.', 'Hang things up as soon as the wash ends. If you forget, and it smells, wash it again.'],
      },
    ],
    sources: [
      { name: 'Ginetex: What the care symbols mean', url: 'https://www.ginetex.net/GB/labelling/care-symbols.asp' },
      { name: 'GOV.UK: Damp and mould at home', url: 'https://www.gov.uk/government/publications/damp-and-mould-understanding-and-addressing-the-health-risks-for-rented-housing-providers' },
    ],
    module: 'house/damp',
  },
  {
    id: 'what-uses-the-most-electricity',
    icon: 'plug',
    title: 'What uses the most electricity at home? It isn\'t your charger',
    summary: 'What ten everyday things cost to run in January 2027, and the one rule that lets you work out the rest.',
    spaces: ['living', 'money'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'The rule',
        text: ['Hot costs more. Anything that heats air, water or food uses far more than anything with a screen or a light.'],
      },
      {
        heading: 'What it costs',
        list: ['A shower of ten minutes, if it\'s electric: 49p.', 'An electric heater for an hour: up to 82p.', 'A tumble dryer for an hour: up to 82p.', 'An oven for an hour: up to 69p. It turns itself off and on, so it\'s often less.', 'An air fryer for 20 minutes: up to 22p.', 'A kettle for three minutes: 5p.', 'A TV or a games console for an hour: 4p.', 'A laptop for an hour: under 2p.', 'A light bulb for three hours: 1p.'],
        after: 'This uses typical sizes, and 33p for each unit of electricity. Yours will be a bit different.',
      },
      {
        heading: 'Work out your own',
        text: ['Find the watts on the label, and divide by 1,000. Multiply that by the hours, and then by what you pay for a unit. A 2,000 W heater for three hours: 2 x 3 x 33p is £1.98.'],
      },
      {
        heading: 'The ones that never stop',
        text: ['A fridge isn\'t strong, but it\'s always on. So it still adds up. Keep the door shut, and don\'t put hot food in it.'],
      },
      {
        heading: 'What is worth doing',
        dos: ['Take a few minutes off an electric shower.', 'Dry clothes on a rack by an open window, if you can.', 'Boil the water that you need, and no more.', 'Cook two things while the oven is hot.'],
        donts: ['Worry about phone chargers. They cost next to nothing.', 'Sit in the cold. If you can\'t afford to heat your home, call your supplier and ask for a payment plan.'],
      },
      {
        heading: 'The part that you can\'t cut',
        text: ['There\'s also a charge for every day, even if you use nothing. In January 2027, it was about 55p for electricity and 30p for gas.'],
      },
    ],
    sources: [
      { name: 'Centre for Sustainable Energy: How much electricity am I using?', url: 'https://www.cse.org.uk/advice/how-much-electricity-am-i-using/' },
      { name: 'Ofgem: Energy price cap unit rates and standing charges', url: 'https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges' },
    ],
    module: 'planet/energy',
    game: 'watts',
  },
  {
    id: 'which-climate-choices-matter-most',
    icon: 'grow',
    title: 'Which choices make the most difference to the climate?',
    summary: 'Some small things take a lot of effort and change very little. A few big ones do most of the work.',
    also: 'fast fashion clothes second hand charity shop vinted carbon footprint',
    spaces: ['living'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'First, it isn\'t all on you',
        text: ['Governments and big companies decide how electricity is made, and if there\'s a bus. You didn\'t cause this on your own, and you can\'t fix it on your own. But some choices do count, and it helps to know which.'],
      },
      {
        heading: 'How you travel',
        list: ['A kilometre by train in the UK makes about 31 grams of greenhouse gas.', 'The same in an average petrol car, on your own, makes 162.', 'The same on a flight inside the UK makes 229.'],
        after: 'With four people in the car, it\'s about 40 grams each, and close to the train.',
      },
      {
        heading: 'What you eat',
        list: ['A kilo of beef makes about 60 kilos of greenhouse gas.', 'Lamb and cheese make more than 20.', 'Pork makes 7, and chicken makes 6.', 'Peas make 1.'],
        after: 'You don\'t have to give anything up. Chicken in place of beef, once a week, is a real change.',
      },
      {
        heading: 'What matters less than people think',
        text: ['How far your food came. For most foods, transport is less than a tenth of the total. For beef, it\'s about half of one percent. What it is matters more than where it\'s from.'],
      },
      {
        heading: 'What you buy',
        text: ['Nearly everything takes energy to make. Keeping your phone for another year, or buying a second-hand coat, means that one fewer has to be made. It\'s also cheaper.', 'So before you buy a new top, look at what you already have, and then in a charity shop.'],
      },
      {
        heading: 'What only works together',
        text: ['Ask your school to change one thing, such as the lunch menu or the lights. Write to your councillor or your MP. When you can, vote. One person asking can change what 1,000 people do.'],
      },
    ],
    sources: [
      { name: 'Our World in Data: Which form of transport has the smallest carbon footprint?', url: 'https://ourworldindata.org/travel-carbon-footprint' },
      { name: 'Our World in Data: Food, what you eat and where it is from', url: 'https://ourworldindata.org/food-choice-vs-eating-local' },
      { name: 'Climate Change Committee: What is climate change?', url: 'https://www.theccc.org.uk/what-is-climate-change/' },
      { name: 'Met Office: What is climate change?', url: 'https://www.metoffice.gov.uk/weather/climate-change/what-is-climate-change' },
    ],
    module: 'planet/climate',
  },
  {
    id: 'new-to-the-uk',
    icon: 'train',
    title: 'New to the UK: your first month, in order',
    summary: 'Your visa is online, a doctor is free to sign up with, and you can start work before your tax number comes. Here is what to do first.',
    also: 'international student evisa share code immigration national insurance moving to england arriving',
    spaces: ['living', 'work'],
    minAge: 16,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Week one: your papers',
        list: ['Make your UKVI account on GOV.UK, or sign in to it. Your visa is kept there, as an eVisa. It costs nothing.', 'Check your name, the dates, and whether you are allowed to work.', 'Learn to make a share code. An employer or a landlord can use it to check what you are allowed to do.'],
        after: 'Nobody needs money from you to do any of this.',
      },
      {
        heading: 'Week one: a doctor',
        text: ['In England, anyone can sign up with a GP for free. You don\'t need ID, proof of address or proof of your immigration status. Do it while you are well. If a surgery says no, ask them why, and show them the NHS page.'],
      },
      {
        heading: 'Week two: money',
        text: ['Ask your college for a letter that proves where you live, as many banks want one. If you can\'t get a normal account, ask for a basic bank account. It has no monthly fee and no overdraft, and your wages can go into it.'],
      },
      {
        heading: 'Week two: work',
        text: ['You need a National Insurance number for tax. Look in your UKVI account first, as you may have one. If not, apply online. It can take four weeks, and you can start work before it comes.', 'On a student visa, many people can work up to 20 hours a week in term time. Below degree level, it is usually 10. Some can\'t work at all. Check yours before you say yes to a shift.'],
      },
      {
        heading: 'Week three: bills',
        text: ['Full-time students in a house with only other full-time students don\'t pay Council Tax, but you have to tell the council. Photograph the gas and electricity meters on your first day. You need a TV Licence only for live TV and BBC iPlayer.'],
      },
      {
        heading: 'Week four: people',
        text: ['By now the excitement may have worn off. Feeling lost, tired or cross with the whole country is so common that it has a name: culture shock. Advisers for students from abroad say to join something that happens every week, cook the food you miss, and not ring home every single evening.', 'It passes for most people. If it doesn\'t, tell a tutor or a doctor.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: eVisas', url: 'https://www.gov.uk/evisa' },
      { name: 'GOV.UK: Apply for a National Insurance number', url: 'https://www.gov.uk/apply-national-insurance-number' },
      { name: 'UKCISA: Student work', url: 'https://www.ukcisa.org.uk/student-advice/working/student-work/' },
      { name: 'UKCISA: Facing culture shock', url: 'https://www.ukcisa.org.uk/student-advice/life-in-the-uk/facing-culture-shock/' },
      { name: 'NHS: Signing up with a GP', url: 'https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/' },
      { name: 'Citizens Advice: Getting a bank account', url: 'https://www.citizensadvice.org.uk/debt-and-money/banking/getting-a-bank-account/' },
      { name: 'GOV.UK: Council Tax for full-time students', url: 'https://www.gov.uk/council-tax/discounts-for-full-time-students' },
    ],
    module: 'arriving/papers',
  },
  {
    id: 'jury-service',
    icon: 'hall',
    title: 'Called for jury service? What happens, and what you can claim',
    summary: 'You have 7 days to answer, it usually lasts up to 10 working days, and your employer has to let you go. This is how it works in England and Wales.',
    also: 'court summons juror trial jury duty',
    spaces: ['living', 'work'],
    minAge: 18,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Why you?',
        text: ['Names are picked at random from the list of people who can vote. Twelve people listen to a criminal trial, and decide together whether the person did it. You don\'t need to know anything about the law. Explaining it is the judge\'s job.'],
      },
      {
        heading: 'When the letter comes',
        list: ['Answer within 7 days, and say whether you can go.', 'Give your employer a copy.', 'If you have an exam, a booked trip or an operation, say so when you answer, and suggest three other dates in the next year. You can only change it once.'],
      },
      {
        heading: 'How long it takes',
        text: ['Usually up to 10 working days. Most days run from about 10am to 5:30pm. If your trial is short, you may be asked to sit on another. If it is likely to be longer, they will tell you.'],
      },
      {
        heading: 'Your job',
        text: ['Your employer has to let you have the time off. They can ask you to put it off, if it would do real harm to the business. They don\'t have to pay you. If they sack you for going, you may be able to claim for unfair dismissal.'],
      },
      {
        heading: 'What you can claim',
        list: ['Up to £64.95 a day for lost pay and care, if you are there for more than 4 hours.', 'Up to £32.47 a day, if it is 4 hours or less.', '£5.71 a day for food and drink.', 'What it costs you to get there and back.'],
        after: 'Those are the limits for the first 10 days. You are paid after it ends, so keep every ticket.',
      },
      {
        heading: 'What you can\'t do',
        list: ['Talk about the trial with anyone else until it has finished.', 'Tell anyone what was said in the jury room, ever. That includes your family.', 'Post about it, even afterwards. You could be fined, or sent to prison.'],
        after: 'Some trials are hard to hear. Tell the court staff if you are struggling, and talk to a doctor or Samaritans, on 116 123, if it stays with you.',
      },
    ],
    sources: [
      { name: 'GOV.UK: Jury service', url: 'https://www.gov.uk/jury-service' },
      { name: 'GOV.UK: Discussing the trial', url: 'https://www.gov.uk/jury-service/discussing-the-trial' },
      { name: 'GOV.UK: Asking to change the date', url: 'https://www.gov.uk/jury-service/delaying-or-being-excused-from-jury-service' },
      { name: 'GOV.UK: What you can claim if you are an employee', url: 'https://www.gov.uk/jury-service/what-you-can-claim-if-youre-an-employee' },
    ],
    module: 'law/voice',
  },
  {
    id: 'late-flight-or-train',
    icon: 'bag',
    title: 'Flight or train late? What you can ask for',
    summary: 'Food while you wait, a hotel if it\'s overnight, and sometimes hundreds of pounds. Most people never ask. Here is how.',
    also: 'flight delayed cancelled delay compensation delay repay train refund airport strike',
    spaces: ['living', 'money'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'While you wait for a flight',
        text: ['The airline has to look after you, whatever caused the delay. That means food and drink, and a hotel if you are stuck overnight. It starts after 2 hours for a short flight, 3 for a medium one and 4 for a long one. If nobody offers, ask. If nobody helps, keep your receipts and claim later.'],
      },
      {
        heading: 'If you land more than 3 hours late',
        text: ['You may get money too, if it was the airline\'s fault, like a technical problem. Bad weather doesn\'t count.'],
        list: ['Under 1,500km: £220.', '1,500km to 3,500km: £350.', 'Over 3,500km: £260, or £520 if you are 4 hours late or more.'],
        after: 'It is the same amount whatever your ticket cost.',
      },
      {
        heading: 'If it\'s cancelled, or 5 hours late',
        text: ['Cancelled? You can choose your money back, or another flight to where you were going. If a flight is 5 hours late or more, you don\'t have to take it, and you can have your money back.'],
      },
      {
        heading: 'Trains',
        text: ['Look for "Delay Repay" on your train company\'s site. Most give you some of your fare back for a delay, whatever the reason. Some start at 15 minutes. If your train is cancelled and you don\'t travel, whoever sold you the ticket has to refund it, without a fee.'],
      },
      {
        heading: 'How to claim',
        list: ['Keep your ticket, and take a photo of the board.', 'Claim from the airline or the train company, on its own site. It is free.', 'You don\'t need a company that wants a share.'],
      },
    ],
    sources: [
      { name: 'Civil Aviation Authority: Delays', url: 'https://www.caa.co.uk/passengers-and-public/resolving-travel-problems/delays-and-cancellations/delays/' },
      { name: 'Citizens Advice: If your flight is delayed or cancelled', url: 'https://www.citizensadvice.org.uk/consumer/holiday-cancellations-and-compensation/if-your-flights-delayed-or-cancelled/' },
      { name: 'National Rail: Compensation and refunds', url: 'https://www.nationalrail.co.uk/help-and-assistance/compensation-and-refunds/' },
    ],
    module: 'travel/cover',
  },
  {
    id: 'noisy-neighbours',
    icon: 'shout',
    title: 'Noisy neighbours: what to try, and in what order',
    summary: 'Banging on the wall feels good for a second. These steps are slower, and they work better.',
    also: 'neighbour loud music barking dog noise complaint party upstairs landlord',
    spaces: ['living'],
    minAge: 16,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Talk first',
        text: ['Go round when it is quiet, not in the middle of it. Lots of people have no idea how much you can hear. If you don\'t want to knock, write a short note, and stick to the facts.'],
      },
      {
        heading: 'What to say',
        text: ['"Hi, I\'m in the flat below. I can hear your music at night, and I\'m up at six. Could you turn it down after eleven?"'],
      },
      {
        heading: 'If that doesn\'t work',
        list: ['Ask the other neighbours. If it bothers them too, say so together.', 'Do they rent? You can complain to their landlord.', 'Try mediation. Somebody from outside helps you both to agree. Your council or housing association may offer it.'],
      },
      {
        heading: 'Then the council',
        text: ['Councils have to look into noise that is bad enough to be a "statutory nuisance". If it is, they can order the person to stop. Breaking that order can mean a fine of up to £5,000. Write down dates and times before you ring, so that you have something to show them.'],
      },
      {
        heading: 'When to call the police',
        text: ['If a neighbour is violent, or is threatening or harassing you, call the police. In danger? Call 999.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Resolving neighbour disputes', url: 'https://www.gov.uk/how-to-resolve-neighbour-disputes' },
    ],
    module: 'renting/living',
  },
  {
    id: 'three-small-jobs',
    icon: 'mend',
    title: 'Three small jobs that nobody showed you',
    summary: 'A light bulb, a blocked sink and a shirt for an interview. Each takes about ten minutes, and you don\'t have to be handy.',
    also: 'change light bulb lightbulb unblock unblocking blocked sink plunger drain iron ironing shirt creases diy unblock a toilet blocked toilet plunger',
    spaces: ['living'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Change a light bulb',
        list: ['Turn the power off. At the fuse box is safest. If it\'s a lamp, pull the plug out.', 'Wait until the old bulb is cold.', 'Stand on a steady stepladder, not on a chair.', 'Two little pins on the bulb? Push it in, turn it to the left, and it comes out. Like a screw? Just turn it to the left.', 'Put the new one in, turn it to the right, and put the power back on.'],
        after: 'Take the old one to the shop with you, so that you buy the same kind.',
      },
      {
        heading: 'Unblock a sink or a toilet',
        list: ['Scoop most of the water out.', 'Pour in hot water. Not boiling, because that can damage plastic pipes.', 'Still blocked? Put a plunger over the hole, and push it up and down five to ten times.', 'Pour in more hot water, and see if it drains.'],
        after: 'For a toilet, don\'t keep flushing, or it can overflow. Use a toilet plunger, which has an extra rim, and keep it under the water. Never mix drain cleaner with anything else. If you rent, and none of this works, tell your landlord.',
      },
      {
        heading: 'Iron a shirt',
        list: ['Look at the label. If you aren\'t sure, start with a cool iron.', 'Collar first, and the underside before the top.', 'Then the shoulders, the cuffs and the sleeves.', 'The front and the back last. Go around the buttons, not over them.', 'Hang it up straight away, and unplug the iron.'],
        after: 'Is there a stain? Don\'t iron over it. The heat can make it stay.',
      },
      {
        heading: 'When to stop',
        text: ['Call somebody who knows what they\'re doing if a light sparks or smells of burning, if water is coming through a ceiling, or if anything to do with gas is wrong.'],
      },
    ],
    sources: [
      { name: 'Home Group: How to change a light bulb', url: 'https://www.homegroup.org.uk/manage-my-home/renters/maintenance-and-repairs/diy-and-how-to-guides/how-to-change-a-standard-lightbulb' },
      { name: 'WaterSafe: How to unblock a sink', url: 'https://www.watersafe.org.uk/advice/common_plumbing_questions1/drainage/how-to-unblock-sink/' },
      { name: 'Toolstation: How to unblock a toilet', url: 'https://www.toolstation.com/help-and-advice/how-to-guides/how-to-unblock-a-toilet' },
      { name: 'Moss: How to iron your shirt', url: 'https://help.moss.co.uk/support/solutions/articles/77000577988-how-to-iron-your-shirt' },
    ],
    module: 'house/cleaning',
  },
  {
    id: 'leaving-care',
    icon: 'door',
    title: 'Leaving care: what the council has to do for you',
    summary: 'If you\'ve been in care, you may have a right to an adviser, a plan, money for your first home and help until you\'re 25.',
    also: 'care leaver foster care looked after personal adviser pathway plan care home social worker leaving care grant',
    spaces: ['living', 'money'],
    minAge: 16,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Are you one?',
        text: ['You should get the full help if you were in care for 13 weeks or more between the ages of 14 and 16, and that includes at least one day after you turned 16. Foster care and children\'s homes both count.', 'Were you in care for less than that, when you were 16 or 17? The council still has to find out what help you need.'],
      },
      {
        heading: 'What they have to give you',
        list: ['A personal adviser, until you\'re 21. You can ask to keep them until you\'re 25.', 'A written plan for leaving care. It\'s called a pathway plan, and it has to be looked at again at least every six months.', 'Help to find somewhere safe to live.', 'Money to set up your first home.', 'Help with the costs of studying, training and work.'],
      },
      {
        heading: 'Extra money for studying',
        list: ['£1,200 a year, if you stay at school or college. Ask them about the 16 to 19 bursary.', '£2,000 from the council, if you go to uni.', '£1,000 or £3,000, if you do an apprenticeship.'],
      },
      {
        heading: 'Can I stay where I am?',
        text: ['If you\'re in foster care, and you and your carer both want it, the council has to help you to stay on after you\'re 18. It might be until you\'re 21, or until you finish studying.'],
      },
      {
        heading: 'If nobody\'s told you any of this',
        text: ['Ring your council, and ask for the leaving care team. You can also ask for an advocate. That\'s somebody who\'s on your side, explains your rights, and comes to meetings with you.'],
        after: 'These are the rules in England. They\'re a little different in Scotland, Wales and Northern Ireland.',
      },
    ],
    sources: [
      { name: 'GOV.UK: Leaving foster or local authority care', url: 'https://www.gov.uk/leaving-foster-or-local-authority-care' },
      { name: 'GOV.UK: The 16 to 19 bursary', url: 'https://www.gov.uk/1619-bursary-fund' },
    ],
    module: 'renting/finding',
  },
  {
    id: 'somebody-has-a-knife',
    icon: 'warning',
    title: 'Somebody you know is carrying a knife',
    summary: 'What to do if you see one, what the law says, how to talk to a friend, and who you can tell without giving your name.',
    also: 'knife crime knives stabbing stabbed blade weapon gang gangs carrying fearless crimestoppers',
    spaces: ['living'],
    minAge: 13,
    quiet: true,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'If you see one now',
        text: ['Get away from it, and take your friends with you. Then call 999. Don\'t try to take it off anybody.'],
      },
      {
        heading: 'What the law says',
        list: ['You can\'t carry most knives in public without a good reason, like your job.', 'Being scared isn\'t a good reason in law.', 'An adult can go to prison for up to four years, just for having it on them.', 'It doesn\'t matter whose it is. Carrying it for a friend is against the law too.'],
      },
      {
        heading: 'Does it keep you safer?',
        text: ['It can feel that way. But most people your age don\'t carry one, whatever it looks like online. A knife can be taken from you, and used on you. And it can turn a row into something that nobody can take back.'],
      },
      {
        heading: 'What you can say to a friend',
        list: ['"I don\'t want to lose you."', '"Has something happened? Are you scared?"', '"Who could we tell about that, together?"'],
        after: 'Pick a calm time, when it\'s only the two of you, and when they don\'t have it with them. If it doesn\'t feel safe, don\'t.',
      },
      {
        heading: 'Who to tell',
        text: ['Any adult that you trust: a parent, a teacher, a youth worker. You can also tell Fearless, online. They don\'t ask for your name. If it\'s happening now, it\'s 999.'],
        after: 'You may be afraid of getting your friend into trouble. Telling somebody may be what keeps them alive.',
      },
    ],
    sources: [
      { name: 'GOV.UK: Selling, buying and carrying knives', url: 'https://www.gov.uk/buying-carrying-knives' },
      { name: 'Department for Education: What schools teach about safety', url: 'https://www.gov.uk/government/publications/relationships-education-relationships-and-sex-education-rse-and-health-education' },
      { name: 'Lancashire Police: Knives and the law', url: 'https://lancashire.police.uk/help-advice/safer-communities/knife-crime/knives-and-the-law' },
      { name: 'No Knives Better Lives: Young people', url: 'https://noknivesbetterlives.com/young-people/' },
      { name: 'Fearless: Tell them what you know', url: 'https://crimestoppers-uk.org/fearless' },
    ],
    module: 'law/stops',
  },
  {
    id: 'getting-home-at-night',
    icon: 'moon',
    title: 'Getting home at night, and if somebody is following you',
    summary: 'What to do if you think that you\'re being followed, and four small things to sort out before you go out.',
    also: 'followed followed home walking alone stalked stalker being unsafe street dark late night taxi minicab self defence personal safety',
    spaces: ['living', 'relationships'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'If you think that somebody\'s following you',
        list: ['Cross the road. Turn and look at who\'s there.', 'Still behind you? Keep moving, and don\'t go home.', 'Go where there are people: a shop, a garage, a bus with a driver.', 'Tell somebody there, "I\'m being followed."', 'If a car pulls up next to you, turn round and go the other way.', 'If you\'re in danger, call 999.'],
        after: 'Trust the feeling. You don\'t have to be sure, and nobody will mind if you were wrong.',
      },
      {
        heading: 'If you can\'t speak',
        text: ['Call 999 from your mobile. If you can, whisper, cough or tap the screen. When a voice asks you to press 55, press it, and you\'ll be put through to the police.', 'Pressing 55 doesn\'t tell them where you are. Stay on the line, and answer them any way you can.'],
      },
      {
        heading: 'Before you go out',
        list: ['Work out how you\'ll get home, and have a second way.', 'Tell somebody where you\'ll be, and when you\'ll be back.', 'Charge your phone.', 'Take the busy, well-lit way, even if it\'s longer.'],
      },
      {
        heading: 'On the way',
        text: ['Take out at least one earphone, so that you can hear. Keep your phone in a pocket. Don\'t take a lift from somebody that you don\'t know well. Use a licensed taxi, or a minicab that you booked.'],
      },
      {
        heading: 'If it keeps happening',
        text: ['When the same person keeps turning up, following you or messaging you, it can be stalking, and it\'s a crime. Write down each time. Tell an adult or the police on 101, or ring the National Stalking Helpline on 0808 802 0300, on weekdays.'],
        after: 'If somebody follows you, it\'s their fault. It\'s never about what you wore, or how late it was.',
      },
    ],
    sources: [
      { name: 'ProtectUK: Security away from home', url: 'https://www.protectuk.police.uk/security-away-home' },
      { name: 'University of Kent: If you think that you are being followed', url: 'https://www.kent.ac.uk/commercial-services-estates/security/situational-awareness' },
      { name: 'Norwich City Council: The Silent Solution', url: 'https://www.norwich.gov.uk/housing-and-community-safety/apply-housing-housing-advice-and-homelessness/domestic-abuse-and/silent-solution' },
      { name: 'Suzy Lamplugh Trust: Stalking help and advice', url: 'https://www.suzylamplugh.org/stalking-help-and-advice' },
    ],
    module: 'respect/harassment',
  },
  {
    id: 'cheaper-buses-and-trains',
    icon: 'cards',
    title: 'Pay less for buses and trains',
    summary: 'A £2 cap on many buses in England, free buses in Scotland if you\'re under 22, and half-price trains at 16 and 17.',
    also: 'railcard bus pass saver student travel discount ticket tickets cheap fare fares season advance',
    spaces: ['living', 'money'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Buses',
        list: ['England: a single costs £2 at the most on the routes that have joined in. It runs until 31 December 2027.', 'Scotland: free if you live there and you\'re under 22. You need a Young Scot or National Entitlement Card first.', 'Anywhere: ask the bus company about young people\'s fares and day tickets.'],
      },
      {
        heading: 'Trains, if you\'re 16 or 17',
        text: ['The 16-17 Saver costs £35 for a year, and takes half off. It works at any time of day, and on season tickets too. If you take the train to school or college, look at this one first.'],
      },
      {
        heading: 'Trains, if you\'re 16 to 25',
        text: ['The 16-25 Railcard costs £35 for a year or £80 for three, and takes a third off. Older full-time students can have one too. Before 10am on weekdays there\'s a lowest fare of £12, except in July and August, on public holidays and on Advance tickets.'],
      },
      {
        heading: 'Is a card worth it?',
        list: ['With a third off, £35 comes back once you\'ve spent about £105 on tickets.', 'With half off, it comes back at £70.', 'Look up one trip that you really make, and count how often you make it.'],
      },
      {
        heading: 'Before you buy a ticket',
        list: ['For a long trip, look for an Advance ticket. They\'re often cheaper, and they can go on sale up to 12 weeks ahead.', 'An Advance ticket is only for the train that you chose.', 'Carry your railcard every time. You need it with your ticket.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: £2 national bus fare cap', url: 'https://www.gov.uk/guidance/2-national-bus-fare-cap' },
      { name: 'Transport Scotland: Under 22s free bus travel', url: 'https://www.transport.gov.scot/concessionary-travel/under-22s-free-bus-travel/' },
      { name: 'Railcard: 16-17 Saver', url: 'https://www.railcard.co.uk/16-17-saver/' },
      { name: 'Railcard: 16-25 Railcard', url: 'https://www.railcard.co.uk/16-25-railcard/' },
      { name: 'National Rail: Advance tickets', url: 'https://www.nationalrail.co.uk/tickets-railcards-and-offers/ticket-types/advance-tickets/' },
    ],
  },
  {
    id: 'the-lights-have-gone-out',
    icon: 'bulb',
    title: 'The lights have gone out: what to do, in order',
    summary: 'First find out if it\'s only your home. Then it\'s either a switch to push up, or a free number to call.',
    also: 'power cut electricity off blackout outage tripped trip switch fuse box fusebox reset circuit breaker consumer unit no lights 105 torch',
    spaces: ['living'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Look out of the window',
        text: ['Are the street lights on? Are the neighbours\' lights on? Then it\'s only your home. If everything is dark, it\'s a power cut.'],
      },
      {
        heading: 'If it\'s only you',
        list: ['Find the fuse box. It\'s usually near the electricity meter.', 'Look for a switch that isn\'t in line with the others.', 'Unplug what was on, then push that switch back up.', 'Plug things in again, one at a time. If it goes off again, the last one is faulty. Leave it unplugged.'],
        after: 'It\'s often a light bulb that\'s blown, a kettle, or too much on at once.',
      },
      {
        heading: 'Stop, and get somebody',
        list: ['The switch won\'t stay up.', 'There\'s a burning smell, or a scorch mark.', 'There\'s water near it. Never touch a switch if you\'re standing in water.', 'It\'s an old box with no switches.'],
        after: 'If you rent, call your landlord. If not, call a registered electrician. If there\'s smoke or fire, get out and call 999.',
      },
      {
        heading: 'If it\'s everybody',
        list: ['Call 105. It\'s free in England, Scotland and Wales. In Northern Ireland, it\'s 03457 643643.', 'Turn off the oven, the iron and any heater.', 'Use a torch, not candles.', 'Keep the fridge and the freezer shut. They\'ll stay cold for a few hours.', 'Put on layers, and check on your neighbours.'],
        after: 'Off for more than four hours? Throw away what was in the fridge. For the freezer, it\'s 24 hours. Stay well away from any power line that has come down, because electricity can jump.',
      },
      {
        heading: 'Ten minutes now',
        text: ['Find your fuse box while the lights are on. Put a torch where you could find it in the dark, and charge a power bank.', 'Is somebody at home ill, disabled, pregnant or very young? Ask your energy supplier to put them on the Priority Services Register. It\'s free, and it means help sooner.'],
      },
    ],
    sources: [
      { name: 'GOV.UK Prepare: Power cuts', url: 'https://prepare.campaign.gov.uk/be-informed-about-hazards/power-cuts/' },
      { name: 'GOV.UK: Food after a power cut', url: 'https://www.gov.uk/after-flood' },
      { name: 'City of York Council: Trip switches', url: 'https://york.gov.uk/ResetTripSwitch' },
      { name: 'Notting Hill Genesis: Resetting a trip switch', url: 'https://www.nhg.org.uk/help-and-advice/resetting-a-trip-switch' },
      { name: 'Ofgem: Priority Services Register', url: 'https://www.ofgem.gov.uk/information-consumers/energy-advice-households/join-your-suppliers-priority-services-register' },
    ],
    module: 'house/fire',
  },
  {
    id: 'a-witness-in-court',
    icon: 'ask',
    title: 'Asked to be a witness in court? What happens, and who helps',
    summary: 'You aren\'t in trouble. Somebody can show you round first, sit with you on the day, and ask for a screen if you\'re frightened.',
    also: 'witness trial evidence testify statement victim judge court video link give going to',
    spaces: ['living'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Who tells you what to do',
        text: ['If the prosecution has asked you, it\'s a witness care officer. If the person on trial has asked you, it\'s their lawyer. Keep that person\'s number.', 'You\'ll get a date, or two to four weeks to keep free. In that case, they tell you one working day before. If you can\'t make it, say so straight away.'],
      },
      {
        heading: 'Go and look first',
        text: ['You can visit the court before the trial, to see where everybody sits. In London, ask Victim Support. In the rest of England and Wales, ask the Citizens Advice Witness Service. They can also come to your home to answer questions, and somebody will be there on the day.'],
      },
      {
        heading: 'What you can ask for',
        list: ['A video link, if the court is far away or hard for you to get to.', 'Somebody to translate, or a sign language interpreter.', 'A ramp, a hearing loop, or papers in large print.', 'Help with getting there.'],
        after: 'Ask the person from the first part, and ask early.',
      },
      {
        heading: 'If you\'re under 18, or scared',
        text: ['There are extra things a court can do. You may be able to sit behind a screen, so that you and the person on trial can\'t see each other. Under 18, you\'ll usually be filmed first, and then answer questions by video on the day. The judge decides, so tell the police or your witness care officer what worries you.'],
      },
      {
        heading: 'Outside England and Wales',
        text: ['Scotland and Northern Ireland have their own courts, and their own people to help you. GOV.UK has links to both.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Going to court as a victim or witness', url: 'https://www.gov.uk/going-to-court-victim-witness' },
      { name: 'CPS: Special measures', url: 'https://www.cps.gov.uk/legal-guidance/special-measures' },
      { name: 'GOV.UK: Young witness booklet', url: 'https://www.gov.uk/government/publications/young-witness-booklet-for-12-to-17-year-olds' },
    ],
    module: 'law/voice',
  },
  {
    id: 'button-tie-and-stain',
    icon: 'spray',
    title: 'A button, a tie and a stain: three more small jobs',
    summary: 'For the morning when something goes wrong with what you\'re wearing. Ten minutes each, and no sewing machine.',
    also: 'sew sewing needle thread mend clothes necktie knot tie a how to tie stains removal remove wine blood grass shirt interview',
    spaces: ['living'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Sew on a button',
        list: ['Thread the needle, pull the two ends level, and tie them in a knot.', 'Hold the button in place. Push the needle up from the back, through one hole.', 'Go down through the other hole, and up again, about eight times. Four holes? Do each pair.', 'Bring the needle out between the button and the cloth, and wrap the thread around a few times.', 'Push it through to the back, tie a knot, and cut.'],
        after: 'Leave it a little loose. The button needs room for the cloth that goes under it.',
      },
      {
        heading: 'Tie a tie',
        list: ['Hang it round your neck, with the wide end about 30 centimetres lower.', 'Wide end over the narrow end, round the back, and over the front again.', 'Push the wide end up through the gap at your neck.', 'Bring it down through the loop at the front.', 'Hold the narrow end, and slide the knot up.'],
        after: 'The tip should reach your belt. Too short or too long? Start again with the wide end higher or lower. Everybody does.',
      },
      {
        heading: 'Get a stain out',
        list: ['Look at the label first, and try it on a part that nobody sees.', 'Blood: soak it in cold water and salt. Hot water sets it.', 'Red wine or tomato sauce: rub in some washing-up liquid, and rinse.', 'Grass: washing-up liquid and bicarbonate of soda, mixed to a paste. Rinse it off.', 'Then wash it on a cool cycle.'],
        after: 'Is it still there? Do it again before you dry it or iron it, because heat can make it stay.',
      },
    ],
    sources: [
      { name: 'LoveCrafts: How to sew on a button', url: 'https://www.lovecrafts.com/en-gb/c/article/how-to-sew-on-button' },
      { name: 'Charles Tyrwhitt: How to tie a tie', url: 'https://www.charlestyrwhitt.com/uk/editorial-style-tips/how-to-tie-a-four-in-hand-knot.html' },
      { name: 'Which?: How to get rid of stains', url: 'https://www.which.co.uk/news/article/how-to-get-rid-of-common-stains-tried-and-tested-reader-tips-a8OiT2r3jgV9' },
    ],
    module: 'house/cleaning',
  },
  {
    id: 'flood-warning',
    icon: 'shield',
    title: 'A flood warning: what each one means, and what to do',
    summary: 'There are three kinds, and the last one means that lives are at risk. What to do before, during and after.',
    also: 'flood flooding flooded storm heavy rain river burst water in house floodline sandbags weather',
    spaces: ['living'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'The three warnings in England',
        list: ['Flood alert: it could happen. Get ready.', 'Flood warning: it\'s expected. Act now.', 'Severe flood warning: lives are at risk. Do what the emergency services say.'],
        after: 'You can get them by text, phone or email. Look up "check for flooding" on GOV.UK. Scotland, Wales and Northern Ireland have their own.',
      },
      {
        heading: 'If it\'s coming',
        list: ['Move people, pets and medicine upstairs, or to higher ground.', 'Turn off the gas, electricity and water, if it\'s safe. Never touch a switch if you\'re standing in water.', 'Charge your phone, and take a charger.', 'Is somebody in danger? Call 999.'],
      },
      {
        heading: 'Stay out of the water',
        text: ['Don\'t walk, cycle or drive through it. It can hide open drains, and it may have sewage in it. Floodline is open day and night, on 0345 988 1188.'],
      },
      {
        heading: 'Afterwards',
        list: ['Don\'t go back in until the emergency services say that it\'s safe.', 'Leave the gas, electricity and water off until somebody has checked them.', 'Take photos of the damage, and of how high the water came.', 'Throw away any food that the water touched.', 'If you rent, tell your landlord. Repairs are their job.'],
        after: 'Nowhere to stay? Call your council. They can help you to find somewhere.',
      },
    ],
    sources: [
      { name: 'GOV.UK: What to do in a flood', url: 'https://www.gov.uk/help-during-flood' },
      { name: 'GOV.UK: Flood alerts and warnings', url: 'https://check-for-flooding.service.gov.uk/what-to-do-in-a-flood' },
      { name: 'GOV.UK: What to do after a flood', url: 'https://www.gov.uk/after-flood' },
    ],
    module: 'house/fire',
  },
];
