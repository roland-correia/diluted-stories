// Driving's articles (src/lib/articles/types.ts says what each part is for). The rules are from the
// Highway Code and GOV.UK, in our own words, and hold for England, Scotland and Wales unless they say so.

import type { Article } from './types';

const day = '2027-01-01';

export const driving: Article[] = [
  {
    id: 'theory-test-free',
    icon: 'exam',
    title: 'The theory test: what it costs, and what you can have free',
    summary: 'The test is £23. Practising can cost nothing: GOV.UK has free mock tests, and there is one here too.',
    spaces: ['driving'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What is in it',
        list: ['50 questions in 57 minutes. You need 43. You can mark one and come back to it.', '14 film clips, where you spot a danger as it starts. You need 44 out of 75.', 'You do both on the same day, and have to pass both.'],
        after: 'A pass lasts for two years. If you haven\'t passed your driving test by then, you take it again.',
      },
      {
        heading: 'When, and how much',
        text: ['You can take it from the day you turn 17. It is 16 if you get the higher rate of the mobility part of PIP, a disability benefit. You need a provisional licence first, which is £34 online.', 'The theory test is £23, and the driving test is £62 on a weekday. These are for England, Scotland and Wales. Northern Ireland has its own.'],
      },
      {
        heading: 'What is free',
        list: ['The Highway Code, on GOV.UK. It is one of the three books that the questions are based on.', 'Mock tests on GOV.UK, and three practice film clips.', 'Theory and Signs, here in Games, with a mock test of 50.'],
      },
      {
        heading: 'About our questions',
        text: ['We wrote them from the Highway Code. The real ones belong to the government, and nobody can copy them without a licence. So learn the reason, and not the answer.', 'We don\'t have film clips, so do the three on GOV.UK. The official apps have more, and you have to pay for those.'],
      },
      {
        heading: 'On the day',
        list: ['Take your photocard licence. Without it, you can\'t sit the test, and you lose the £23.', 'Be there 15 minutes early. If you are late, it is cancelled.', 'Your phone goes in a locker, switched off.'],
      },
      {
        heading: 'If reading is hard',
        text: ['Say so when you book. You can hear the questions through headphones. With proof, you can have extra time, or somebody to read them or put them in plainer words. A letter from a teacher can be enough.'],
      },
      {
        heading: 'If you don\'t pass',
        text: ['You can take it again after three full working days. Look at which part you missed, and work on that one.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Theory test for cars', url: 'https://www.gov.uk/theory-test' },
      { name: 'GOV.UK: Free mock tests and clips', url: 'https://www.gov.uk/take-practice-theory-test' },
      { name: 'GOV.UK: Driving test costs', url: 'https://www.gov.uk/driving-test-cost' },
      { name: 'DVSA: Making and selling theory test products', url: 'https://www.gov.uk/guidance/make-and-sell-driving-theory-test-revision-products' },
    ],
    module: 'learner/theory',
    game: 'theory',
  },
  {
    id: 'first-year-of-driving',
    icon: 'car',
    title: 'Your first year of driving: what goes wrong, and when',
    summary: 'As many as one new driver in five has some kind of crash in the first year. Here is when it happens, and what you can decide in advance.',
    spaces: ['driving'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Late at night',
        text: ['The Highway Code tells new drivers to stay off the road between midnight and 6am, unless they really have to drive. Many of the worst crashes happen then.', 'It also says to slow down for bends, because that is where new drivers often lose control.'],
      },
      {
        heading: 'With friends in the car',
        text: ['You are in charge of the car, and of them. Tell them that you need to concentrate. If somebody won\'t wear a seat belt, don\'t set off.', 'From 2021 to 2025, 29% of the young drivers who were killed were recorded as not wearing one.'],
      },
      {
        heading: 'Six points, and you start again',
        text: ['If you get six points in your first two years, you lose your licence. You have to pass both tests again to get it back.', 'Holding your phone at the wheel is six points in one go, and a £200 fine.'],
      },
      {
        heading: 'Say who really drives it',
        text: ['Insurance costs a lot for new drivers. Some people say that a parent is the main driver, to make it cheaper. It is called fronting, and it is fraud. It can leave you with no insurance at all.'],
      },
      {
        heading: 'Decide now',
        dos: ['Put your phone where you can\'t reach it.', 'Plan how everybody gets home before you go out.', 'Look into Pass Plus, which is extra training for new drivers.'],
        donts: ['Drive after any alcohol or drugs.', 'Race, or show off.', 'Drive tired because you said that you would.'],
      },
      {
        heading: 'If you are the passenger',
        text: ['You can always get out. "I feel sick, can you pull over?" works when "slow down" doesn\'t.'],
      },
    ],
    sources: [
      { name: 'The Highway Code: Safety code for new drivers', url: 'https://www.gov.uk/guidance/the-highway-code/annex-8-safety-code-for-new-drivers' },
      { name: 'GOV.UK: Using a phone when driving', url: 'https://www.gov.uk/using-mobile-phones-when-driving-the-law' },
      { name: 'Department for Transport: Younger and older car drivers, 2025', url: 'https://www.gov.uk/government/statistics/reported-road-casualties-great-britain-older-and-younger-driver-factsheets/reported-road-casualties-in-great-britain-younger-and-older-car-drivers-factsheet-2025' },
      { name: 'Motor Insurers\' Bureau: Parents of young drivers', url: 'https://www.mib.org.uk/learn-about-insurance/parents-of-young-drivers/' },
    ],
    module: 'better/first',
    game: 'hazards',
  },
  {
    id: 'every-crossing',
    icon: 'crossing',
    title: 'Zebra, pelican, puffin, toucan: every crossing, and how to use it',
    summary: 'Six kinds of crossing, and what each one means if you are walking, riding or driving. You need to know them long before you learn to drive.',
    spaces: ['driving'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'With no lights',
        list: ['Zebra: black and white stripes, and an orange ball on a pole. Cars should let you go if you are waiting, and have to stop once you are on it.', 'Parallel: a zebra with a strip beside it for bikes. The same rules, for both.'],
        after: 'Never step out just because it is your turn. Wait until the cars have stopped on both sides.',
      },
      {
        heading: 'With lights',
        list: ['Pelican: after red, the cars get a flashing amber. They can go only if nobody is on the crossing.', 'Puffin: it watches for people, and keeps the cars on red until you are across.', 'Toucan: for people walking and people on bikes, together.', 'Equestrian: for horse riders, with the button higher up. Some people call it a pegasus.'],
      },
      {
        heading: 'How to tell a puffin from a pelican',
        text: ['Look for the green person. At a pelican, it is across the road. At a puffin, it is next to the button, so that you look towards the traffic while you wait.', 'If the green person starts to flash at a pelican and you are already on the road, you still have time. If you haven\'t started, wait.'],
      },
      {
        heading: 'Side roads count too',
        text: ['Since 2022, the Highway Code says that drivers and cyclists should give way to somebody crossing a side road, or waiting to. Plenty of people don\'t know that yet. So look first, and go when you are sure that they have seen you.'],
      },
      {
        heading: 'If you drive',
        dos: ['Slow down as you come near one, even if it looks empty.', 'Look at both pavements, and not only at the stripes.', 'In a queue, leave the crossing clear.'],
        donts: ['Wave people across. Somebody else may not be stopping.', 'Overtake the car at the front.', 'Park on the zigzags.'],
      },
    ],
    sources: [
      { name: 'The Highway Code: Rules for pedestrians', url: 'https://www.gov.uk/guidance/the-highway-code/rules-for-pedestrians-1-to-35' },
      { name: 'The Highway Code: Using the road', url: 'https://www.gov.uk/guidance/the-highway-code/using-the-road-159-to-203' },
    ],
    module: 'people/crossings',
    game: 'signs',
  },
  {
    id: 'e-scooters',
    icon: 'scooter',
    title: 'E-scooters: where you can ride one, and what can happen',
    summary: 'Shops sell them to anyone, but you can\'t ride your own on a road, a pavement or in a park. Here is the law, in plain words.',
    spaces: ['driving'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Your own e-scooter',
        text: ['It is against the law to ride it on public land. That means roads, pavements, cycle lanes and parks.', 'You can ride it on private land, if whoever owns the land says yes.'],
      },
      {
        heading: 'What can happen',
        list: ['You could get a fine.', 'You could get penalty points on your licence.', 'The police could take the scooter away.'],
        after: 'Points matter even more when you are new. A new driver who reaches six in two years loses the licence.',
      },
      {
        heading: 'Hired ones are different',
        text: ['Some towns and cities in England have e-scooters that you can hire, as part of a government trial. You need at least a provisional licence, and the hire company sorts out the insurance.', 'You can use them on roads and in cycle lanes in that area. Not on pavements, and not on motorways.'],
      },
      {
        heading: 'If you do hire one',
        dos: ['Wear a helmet. It isn\'t the law, and it is your head.', 'Wear something bright.', 'Ride by yourself. One person on each scooter.'],
        donts: ['Ride after drinking. The drink-drive laws count.', 'Hold your phone.', 'Hang a bag from the handlebars.'],
      },
      {
        heading: 'If somebody is buying you one',
        text: ['Show them this first. A bike costs about the same as many of them, and you can ride it on almost any road except a motorway, at any age.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Using a rental e-scooter', url: 'https://www.gov.uk/guidance/e-scooter-trials-guidance-for-users' },
      { name: 'GOV.UK: Penalty points for new drivers', url: 'https://www.gov.uk/penalty-points-endorsements/new-drivers' },
    ],
    module: 'people/feet',
    game: 'signs',
  },
  {
    id: 'bike-on-the-road',
    icon: 'bike',
    title: 'On a bike: lights, lorries and where to ride',
    summary: 'What you have to have by law, where it is safest to ride, and the one place beside a lorry that you should never be.',
    spaces: ['driving'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What the law says',
        list: ['In the dark: a white light at the front, a red light at the back, and a red reflector.', 'Brakes that work.', 'Stop at red lights, like everybody else.', 'Stay off the pavement, unless a sign says that it is shared.'],
        after: 'A helmet isn\'t the law. The Highway Code says that you should wear one, done up, in the right size.',
      },
      {
        heading: 'Where to ride',
        text: ['On a quiet road, in slow traffic or near a junction, the middle of your lane is often best. People can see you, and they can\'t squeeze past.', 'On a faster road, keep at least half a metre from the edge, and further out if that is safer. Leave a car door\'s width when you pass parked cars.'],
      },
      {
        heading: 'Near a lorry or a bus',
        text: ['Don\'t go up the left side of one that could turn left. It may move right first, and then cut across. If you can\'t see its mirrors, the driver can\'t see you.', 'Hang back instead. You will lose ten seconds.'],
      },
      {
        heading: 'Before you turn',
        list: ['Look over your shoulder.', 'Signal, if you can keep your balance.', 'Move out when there is a gap.', 'Look again.'],
        after: 'At a busy junction, you can always get off and walk across. Nobody gives out prizes for bravery.',
      },
      {
        heading: 'Free help',
        text: ['Many councils and schools in the UK run cycle training that is free or cheap. In England, it is called Bikeability. Ask your school or look at your council\'s website.'],
      },
    ],
    sources: [
      { name: 'The Highway Code: Rules for cyclists', url: 'https://www.gov.uk/guidance/the-highway-code/rules-for-cyclists-59-to-82' },
      { name: 'Bikeability: Cycle training', url: 'https://www.bikeability.org.uk/' },
    ],
    module: 'people/riders',
    game: 'hazards',
  },
  {
    id: 'somebody-elses-car',
    icon: 'message',
    title: 'Getting a lift: how to speak up in somebody else\'s car',
    summary: 'You don\'t need a licence to make a car safer. Here is what to say when a driver is going too fast, is on their phone, or has been drinking.',
    spaces: ['driving'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Before you get in',
        text: ['Ask yourself three things. Have they had anything to drink, or taken anything? Is there a seat belt for everybody? Do I feel all right about this?', 'If one answer is wrong, don\'t get in. "I\'m getting picked up" is enough. You don\'t have to prove anything.'],
      },
      {
        heading: 'If they have been drinking',
        text: ['There is no number of drinks that is safe to drive on. It is different for every person, and it is still there the next morning.', 'Ring somebody. Most parents would much rather be woken up at 2am. It can help to agree that with them now: no questions until tomorrow.'],
      },
      {
        heading: 'If they are going too fast',
        text: ['Telling somebody off can make them drive worse. Try something that lets them slow down without losing face:'],
        list: ['"I feel sick. Can you take it easy?"', '"I\'m not in a hurry."', '"Can you pull in? I need the loo."'],
      },
      {
        heading: 'If they pick up their phone',
        text: ['Hold out your hand. "I\'ll do it. What do you want to say?" It is a small thing, and it works, because you have solved their problem too.'],
      },
      {
        heading: 'Your part',
        dos: ['Put your belt on, even in the back, even for two minutes.', 'Look after the music and the map.', 'Go quiet at junctions and roundabouts.'],
        donts: ['Show them something on your phone.', 'Dare them, or laugh when they show off.', 'Squeeze in one more person than there are belts.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: The drink drive limit', url: 'https://www.gov.uk/drink-drive-limit' },
      { name: 'GOV.UK: Seat belts, the law', url: 'https://www.gov.uk/seat-belts-law' },
      { name: 'The Highway Code: Safety code for new drivers', url: 'https://www.gov.uk/guidance/the-highway-code/annex-8-safety-code-for-new-drivers' },
    ],
    module: 'hazards/focus',
    game: 'theory',
  },
  {
    id: 'electric-cars-explained',
    icon: 'plug',
    title: 'Electric cars: what is different, and what isn\'t',
    summary: 'How long they take to charge, why winter makes them go less far, and what you still have to look after. No sales talk.',
    spaces: ['driving'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'How long does it take to charge?',
        list: ['From a normal plug: as much as 24 hours.', 'From a charger on your wall at home: about a night.', 'From a rapid charger on a main road: about half an hour to an hour.', 'From the fastest ones: under half an hour, if the car can take it.'],
        after: 'These are for most of a battery, and not all of it. The last part is always the slowest.',
      },
      {
        heading: 'Where you charge changes the price',
        text: ['Charging at home is usually the cheapest. Rapid chargers cost a lot more. So an electric car suits somebody with a place to park and a plug much better than somebody in a flat with neither.'],
      },
      {
        heading: 'Why they go less far in winter',
        text: ['Cold batteries hold less and charge more slowly. Keeping you warm uses power too. Many people warm the car up while it is still plugged in.'],
      },
      {
        heading: 'What feels different',
        list: ['There is no clutch, and no gears to change.', 'It pulls away quickly and quietly, so take care around people on foot.', 'Lifting your foot slows it down, and puts some power back in the battery.'],
        after: 'If you take your driving test in one, you get a licence for automatic cars only.',
      },
      {
        heading: 'What is just the same',
        text: ['Tyres, brakes, wipers, lights and screen wash still need looking after. You still pay car tax, need insurance, and have an MOT when it is three years old.'],
      },
    ],
    sources: [
      { name: 'RAC: How long it takes to charge', url: 'https://www.rac.co.uk/drive/electric-cars/charging/electric-car-charging-speeds/' },
      { name: 'RAC: How to drive an electric car', url: 'https://www.rac.co.uk/drive/electric-cars/running/how-to-drive-an-ev/' },
      { name: 'GOV.UK: Vehicle tax rates', url: 'https://www.gov.uk/vehicle-tax-rate-tables' },
    ],
    module: 'car/electric',
  },
  {
    id: 'seeing-a-crash',
    icon: 'health',
    title: 'You see a crash. What do you do?',
    summary: 'The first few minutes matter most, and the person who is there is often somebody like you. Here is what to do, in order.',
    spaces: ['driving', 'wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Stop and look first',
        text: ['Is it safe to go near? Look for cars that are still moving, for fuel, and for smoke. If you get hurt as well, you can\'t help anybody.', 'If you are in a car, stop somewhere safe and put the hazard lights on.'],
      },
      {
        heading: 'Ring 999',
        text: ['Say where you are, how many cars there are, and how many people are hurt. Put your phone on speaker. They will stay with you, and tell you what to do.', 'If you don\'t know where you are, the phone\'s map does. On a motorway, read out the number on the small blue or white posts at the side.'],
      },
      {
        heading: 'If somebody isn\'t breathing',
        text: ['Put your hands in the middle of their chest. Press down 5 to 6 centimetres, about twice a second, and don\'t stop. Send somebody for a defibrillator. It talks you through it.', 'More than 40,000 people a year have a cardiac arrest outside hospital in the UK, and fewer than one in ten live. Doing something is much better than doing nothing.'],
      },
      {
        heading: 'If they are breathing',
        dos: ['Talk to them, and tell them that help is coming.', 'Press hard on anything that is bleeding a lot.', 'Keep them warm.'],
        donts: ['Move them, unless they are in danger there.', 'Take off a motorbike helmet.', 'Give them food or drink.'],
      },
      {
        heading: 'Afterwards',
        text: ['You may shake, or cry, or feel nothing at all. Thinking about it for days is normal too. Tell somebody what you saw. If it doesn\'t ease in a few weeks, see your GP. The charity Brake helps people after a crash, for free.'],
      },
    ],
    sources: [
      { name: 'The Highway Code: First aid on the road', url: 'https://www.gov.uk/guidance/the-highway-code/annex-7-first-aid-on-the-road' },
      { name: 'GOV.UK: First aid in the theory test', url: 'https://www.gov.uk/government/news/new-theory-test-questions-aim-to-boost-cardiac-arrest-survival-rate' },
      { name: 'National Highways: Driving on motorways', url: 'https://nationalhighways.co.uk/safety/driving-on-our-roads/driving-on-motorways/' },
      { name: 'Brake: Help after a crash', url: 'https://www.brake.org.uk/how-we-help/get-help-if-a-crash-victim' },
    ],
    module: 'trouble/breakdowns',
    game: 'rescue',
  },
  {
    id: 'driving-test-nerves',
    icon: 'heart',
    title: 'Driving test nerves: a plan for the week before, and the day',
    summary: 'One in ten people who fail say that it was mostly nerves. You can practise for that part too, and it will help you long after the test.',
    spaces: ['driving'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Start with an honest question',
        text: ['Can you drive a whole lesson without your instructor telling you what to do? Can you pass a mock test? If so, you are ready, and the nerves are only nerves.', 'If not, move it. It is free if you do it at least 10 full working days before. You can only change a test twice, so choose the new date with care.'],
      },
      {
        heading: 'The week before',
        dos: ['Do a full mock test with your instructor, with no help.', 'Practise calming down in the car, and not only at home.', 'Go to bed on time for a few nights, and not just the last one.'],
        donts: ['Book it for the week of your exams.', 'Tell everybody the date, if that adds pressure.', 'Watch videos of people failing.'],
      },
      {
        heading: 'On the day',
        list: ['Eat something. Go easy on coffee and energy drinks.', 'Drive for an hour before, on roads that you know.', 'Take your provisional licence. Without it, there is no test.', 'Tell the examiner that you are nervous. They hear it every day.'],
      },
      {
        heading: 'When your mind goes blank',
        text: ['Breathe out slowly. Then say what you can see: "red light, one car, people waiting." It gives your mind a job, and it is the job that you are there to do.', 'You can ask the examiner to say it again. Going the wrong way is not a fault, if you do it safely.'],
      },
      {
        heading: 'When you make a mistake',
        text: ['You don\'t know how bad it was. Plenty of people pass after a mistake that they were sure had ended it, because you can have up to 15 small ones. Leave it behind you at that junction.'],
      },
      {
        heading: 'If you don\'t pass',
        text: ['You are in good company. In November 2026, 49 out of every 100 tests in Great Britain were fails. The examiner will tell you what went wrong, and you can take it again after 10 working days.'],
      },
    ],
    sources: [
      { name: 'Ready to Pass?: Driving test nerves', url: 'https://readytopass.campaign.gov.uk/driving-test-nerves/' },
      { name: 'Ready to Pass?: Are you ready?', url: 'https://readytopass.campaign.gov.uk/' },
      { name: 'GOV.UK: Driving test, cars', url: 'https://www.gov.uk/driving-test' },
    ],
    module: 'learner/test',
    game: 'priority',
  },
  {
    id: 'booking-your-driving-test',
    icon: 'calendar',
    title: 'Booking your driving test: the new rules, and the fake slots',
    summary: 'The rules changed in 2026. You have to book it yourself, you can change it only twice, and the "early slots" on social media are often a scam.',
    spaces: ['driving', 'money'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What changed',
        list: ['Only you can book your test. Your instructor can\'t do it for you.', 'You can change it twice. After that, you have to cancel and book again.', 'You can only move it to one of the three nearest test centres.', 'You can swap with another learner, and it counts as one of your two changes.'],
        after: 'This is for car tests in England, Scotland and Wales. Northern Ireland has its own system.',
      },
      {
        heading: 'So before you book',
        dos: ['Ask your instructor if you will be ready by then.', 'Ask for their reference number, so that the system can check if they are free.', 'Choose a centre where you really want to take it.'],
        donts: ['Book any date just to have one.', 'Book far away and hope to move it home.'],
      },
      {
        heading: 'Apps that look for cancellations',
        text: ['Some apps check the system over and over to find you an earlier test. That breaks the booking rules. If it is linked to your licence, your test can be cancelled, or you can be made to do everything by phone.', 'The free way is to look on GOV.UK yourself. Early in the morning, on a few different days, is as good as anything you can pay for.'],
      },
      {
        heading: 'The scam',
        text: ['Somebody posts a list of early slots, or offers to help. You comment, and they ask you to move to WhatsApp. Then they want your licence number, your theory certificate number, or money.', 'With your licence number and your booking reference, somebody could cancel your test. The slot that they sold you may never have existed.'],
      },
      {
        heading: 'If you have sent them something',
        text: ['Check your booking on GOV.UK. If you have paid, ring your bank straight away on 159, and say that it was a scam. Then report the post, so that it doesn\'t get somebody else.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Changes to booking rules in 2026', url: 'https://www.gov.uk/guidance/changes-to-driving-test-booking-rules-in-2026' },
      { name: 'Ready to Pass?: Booking apps and scams', url: 'https://readytopass.campaign.gov.uk/unofficial-driving-test-booking-apps-and-scams/' },
      { name: 'Stop Scams UK: Call 159', url: 'https://stopscamsuk.org.uk/159' },
    ],
    module: 'learner/test',
    game: 'detective',
  },
  {
    id: 'driving-and-your-brain',
    icon: 'bulb',
    title: 'Learning to drive with ADHD, autism or dyslexia',
    summary: 'Plenty of good drivers have all three. What changes is how you learn: smaller steps, more breaks, and an instructor who listens.',
    spaces: ['driving'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Do you have to tell anyone?',
        text: ['You don\'t usually need to tell DVLA when you are learning. You do have to tell them if it affects how safely you drive, or if a doctor says that it does. That counts for medicine too. Not telling them can mean a fine of up to £1,000. If you aren\'t sure, ask your doctor.', 'Tell your instructor as well. That one is up to you, and it makes everything easier.'],
      },
      {
        heading: 'What to ask an instructor',
        list: ['"Can you teach me one thing at a time?"', '"Can you draw it before we do it?"', '"Can we stop for five minutes every quarter of an hour?"', '"Can you say your side and my side, and not left and right?"', '"Can you tell me early, and then stay quiet?"'],
        after: 'If they won\'t, find somebody else. It isn\'t rude. You are paying.',
      },
      {
        heading: 'What often helps',
        list: ['Start on quiet roads, and stay there longer than other people do.', 'Use the same order each time: seat, mirrors, belt, breathe.', 'Watch the road from the passenger seat, and say what you see.', 'Wear sunglasses in low sun, and turn the radio off.', 'Plan on more lessons, and don\'t count them against anybody else\'s.'],
      },
      {
        heading: 'The tests',
        text: ['You can hear the theory test through headphones. You can ask for more time, and you will need something that shows why. Ask when you book.', 'For the driving test, say so when you book as well. The standard is the same for everybody, and the examiner can change how they give you directions.'],
      },
      {
        heading: 'If your mind wanders',
        text: ['Say what you see, out loud. "Bus stopping. Somebody behind it." It is hard to drift off while you are talking about the road, and people training for advanced tests do it too.'],
      },
      {
        heading: 'If it isn\'t for you, or not yet',
        text: ['That is a good decision too. Waiting a year costs nothing. Some people never drive, and live full lives with a bus pass and a good pair of shoes.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: ADHD and driving', url: 'https://www.gov.uk/adhd-and-driving' },
      { name: 'GOV.UK: Autism and driving', url: 'https://www.gov.uk/autism-and-driving' },
      { name: 'National Autistic Society: Driving in England', url: 'https://www.autism.org.uk/advice-and-guidance/transport/driving/england' },
      { name: 'Dyslexia Scotland: Learn to drive', url: 'https://dyslexiascotland.org.uk/learn-to-drive/' },
      { name: 'GOV.UK: Theory test for cars', url: 'https://www.gov.uk/theory-test' },
    ],
    module: 'learner/lessons',
    game: 'theory',
  },
  {
    id: 'calm-at-the-wheel',
    icon: 'wheel',
    title: 'Nervous at the wheel? How to stay calm, before and while you drive',
    summary: 'A tight chest and sweaty hands don\'t mean that you are a bad driver. Here is what to do about them, and when to pull over.',
    spaces: ['driving', 'wellbeing'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Before you start the engine',
        list: ['Give yourself ten more minutes than you need. Being late is where most of it starts.', 'Look at the whole route on the map, while you are parked.', 'Seat, mirrors, belt, and three slow breaths out.', 'Put your phone where you can\'t reach it.'],
      },
      {
        heading: 'While you drive',
        text: ['Loosen your hands. You can\'t hold the wheel tightly and breathe slowly at the same time.', 'Look further ahead. Nervous people stare at the car in front, and then everything comes as a surprise.', 'Leave a bigger gap. It gives you time, and time is what calms you down.'],
      },
      {
        heading: 'When somebody is pushing you from behind',
        text: ['You don\'t owe them anything. Keep to your speed, and let your gap in front grow. If there is somewhere safe to pull in, let them go. Then it isn\'t your problem any more.'],
      },
      {
        heading: 'If panic comes',
        list: ['Breathe out for longer than you breathe in.', 'Say three things that you can see.', 'Signal, and stop at the next safe place. Not on a hard shoulder, unless it is an emergency.', 'Wait until it has passed. Most panic attacks last between 5 and 20 minutes.'],
        after: 'It feels dangerous, and it isn\'t. But don\'t drive through it.',
      },
      {
        heading: 'Get used to what scares you',
        text: ['Staying away from it makes it bigger. Go a little at a time. If it is motorways, go for one junction on a Sunday morning with somebody you trust. Do it again next week, and then two.', 'A lesson after your test isn\'t a step backwards. Many instructors do them for people who already have a licence.'],
      },
      {
        heading: 'If it keeps happening',
        text: ['See your GP. Talking therapy works well for panic and worry, and in England you can ask the NHS for it yourself. You have to tell DVLA if you have been diagnosed with anxiety and it affects how safely you drive.'],
      },
    ],
    sources: [
      { name: 'The Highway Code: General rules, 103 to 158', url: 'https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158' },
      { name: 'NHS: Panic disorder', url: 'https://www.nhs.uk/mental-health/conditions/panic-disorder/' },
      { name: 'GOV.UK: Anxiety and driving', url: 'https://www.gov.uk/anxiety-and-driving' },
      { name: 'Ready to Pass?: Managing nerves', url: 'https://readytopass.campaign.gov.uk/driving-test-nerves/' },
    ],
    module: 'hazards/temper',
    game: 'reframe',
  },
  {
    id: 'keep-getting-better',
    icon: 'steps',
    title: 'You passed. How to keep getting better',
    summary: 'The test shows that you are safe enough to start. What good drivers do next costs less than you think, and some of it is free.',
    spaces: ['driving'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What better looks like',
        text: ['It isn\'t faster, and it isn\'t clever. A really good driver is a bit dull to sit beside. Nothing is sudden, because they saw it coming a long time ago.'],
      },
      {
        heading: 'Free: say what you see',
        text: ['For two minutes of a trip, say out loud what you can see, what it could do, and what you will do. "Parked van. Somebody could step out. Foot off." People training for advanced tests do this too.', 'Ask yourself one question after each drive: what surprised me? Whatever it was, there was nearly always a clue.'],
      },
      {
        heading: 'Free or cheap: RoSPA and IAM RoadSmart',
        text: ['RoSPA has local groups across the UK, where volunteers train you for free to get you ready for its advanced test. The test itself costs money.', 'IAM RoadSmart pairs you with a volunteer for 6 to 12 drives in your own car, and then a test. It was £210 in January 2027. There is a shorter, cheaper check for drivers up to 26.'],
      },
      {
        heading: 'Paid: Pass Plus',
        text: ['It takes at least six hours with an instructor: towns, all weathers, country roads, night, dual carriageways and motorways. There is no test at the end.', 'Some councils pay part of it, and every council in Wales does. Some insurers take money off, and some don\'t. Ask yours before you book.'],
      },
      {
        heading: 'The cheapest of all: one more lesson',
        text: ['Ask an instructor for the thing that you avoid. An hour on a motorway, or in the dark, beside somebody who can teach, is worth more than months of hoping that it gets easier.'],
      },
      {
        heading: 'Does it work?',
        text: ['Be careful with big promises. It is hard to prove that any one class means fewer crashes. What we do know is what hurts new drivers most: speed, tiredness, drink, drugs, phones, no seat belt, and a car full of friends. You can change all of those today, for nothing.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Pass Plus', url: 'https://www.gov.uk/pass-plus' },
      { name: 'RoSPA: Advanced Drivers and Riders', url: 'https://www.rospa.com/road-safety/rospa-advanced-drivers-and-riders' },
      { name: 'IAM RoadSmart: Advanced Driver', url: 'https://www.iamroadsmart.com/courses-services/for-individuals/advanced-driver-iam0077/' },
      { name: 'The Highway Code: Safety code for new drivers', url: 'https://www.gov.uk/guidance/the-highway-code/annex-8-safety-code-for-new-drivers' },
    ],
    module: 'better/aware',
    game: 'hazards',
  },
  {
    id: 'what-a-car-costs',
    icon: 'speedo',
    title: 'What a car really costs in a year',
    summary: 'The price on the windscreen is the small part. Here is how to work out the rest before you fall in love with one.',
    spaces: ['driving', 'money'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What you have to pay by law',
        list: ['Insurance, before you drive it anywhere.', 'Car tax. It is £200 a year for most cars from April 2017 or later. Older ones depend on the engine or how much they pollute.', 'An MOT once a year, when the car is three years old. £54.85 at most, and repairs are extra.'],
      },
      {
        heading: 'Insurance is the big one',
        text: ['In 2026, averages for drivers of 17 to 24 ran from about £1,100 to £1,600 a year, depending on who was counting. At 17, it is often a lot more. Yours depends on the car, where you live and how much you drive.', 'So get a quote for the exact car before you go to see it. Changing the car can change the price more than anything else.'],
      },
      {
        heading: 'What you need to keep it moving',
        list: ['Petrol, diesel or electricity.', 'A service, about once a year.', 'Tyres and brake pads, when they wear out.', 'Parking, at home and when you get there.', 'Breakdown cover, if you would be stuck without it.'],
      },
      {
        heading: 'Work out your own',
        text: ['Add up a year of all of that, and divide it by 12. Then add something for the day it goes wrong. Could you pay that every month, and still do the things you like?', 'Put the same number next to a bus pass, a railcard, and a taxi twice a week. Sometimes the car wins. Often it doesn\'t, until you need it for work.'],
      },
      {
        heading: 'Ways to spend less',
        dos: ['Share one with your family, and say honestly who drives it most.', 'Compare insurance a few weeks early.', 'Keep the tyres at the right pressure.', 'Add up the whole cost of a loan, and not only the month.'],
        donts: ['Say that it is your mum\'s car when it is yours. It is fraud, and you may not be covered.', 'Skip a service to save money.', 'Buy more car than you need because the monthly price looks small.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Vehicle tax rates', url: 'https://www.gov.uk/vehicle-tax-rate-tables' },
      { name: 'GOV.UK: Getting an MOT', url: 'https://www.gov.uk/getting-an-mot' },
      { name: 'GOV.UK: Vehicle insurance', url: 'https://www.gov.uk/vehicle-insurance' },
      { name: 'Quotezone: Young drivers, prices in 2026', url: 'https://www.quotezone.co.uk/car-insurance/young-drivers' },
      { name: 'Confused.com: Young drivers, prices in 2026', url: 'https://www.confused.com/compare-car-insurance/young-driver' },
      { name: 'Motor Insurers\' Bureau: Parents of young drivers', url: 'https://www.mib.org.uk/learn-about-insurance/parents-of-young-drivers/' },
    ],
    module: 'car/costs',
    game: 'upkeep',
  },
  {
    id: 'your-first-car',
    icon: 'tag',
    title: 'Buying your first car: what to check, and when to walk away',
    summary: 'Ten minutes on your phone can save you from most bad cars. Here is what to look up, what to look at, and what your rights are.',
    spaces: ['driving', 'money'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Before you go',
        list: ['Type the number plate into the MOT history page on GOV.UK. It is free. Look for gaps, and for the same fault coming back.', 'Check that the miles go up each year, and never down.', 'Check the details with DVLA, which is free as well.', 'Pay for a history check, which is up to £20. It tells you if the car is stolen, was written off, or still has a loan on it.'],
      },
      {
        heading: 'When you see it',
        dos: ['Go to the address in the log book, in daylight.', 'Ask to start it from cold.', 'Look at all four tyres, and under the car for drips.', 'Take somebody with you who will tell you the truth.'],
        donts: ['Meet in a car park.', 'Buy it without the log book.', 'Pay before you have seen it.'],
      },
      {
        heading: 'On the road',
        text: ['You need insurance to try it. Listen with the radio off. Brake firmly on an empty road, and see if it pulls to one side. Turn the wheel all the way, both ways. Try every button.'],
      },
      {
        heading: 'A garage, or a person?',
        text: ['From a garage, it usually costs more, and you have rights. If it turns out to be faulty in the first 30 days, you can hand it back for a refund.', 'From a person, it has to be theirs to sell, match what they said about it, and be safe to drive. That is nearly all. So check harder, and keep a picture of the advert.'],
      },
      {
        heading: 'When to walk away',
        text: ['If they rush you, if the price seems too good, if the papers don\'t match, or if you have a bad feeling. There will be another one. There always is.'],
      },
      {
        heading: 'The day it is yours',
        text: ['You have to insure it and tax it before you drive it home. The old owner\'s tax doesn\'t come with the car. They tell DVLA that they have sold it, and you get a new log book in the post.'],
      },
    ],
    sources: [
      { name: 'Citizens Advice: Buying a used car', url: 'https://www.citizensadvice.org.uk/consumer/buying-or-repairing-a-car/buying-a-used-car/' },
      { name: 'GOV.UK: Check the MOT history of a vehicle', url: 'https://www.gov.uk/check-mot-history' },
      { name: 'GOV.UK: Buy a vehicle', url: 'https://www.gov.uk/buy-a-vehicle' },
      { name: 'Citizens Advice: Problem with a used car', url: 'https://www.citizensadvice.org.uk/consumer/buying-or-repairing-a-car/problems-with-a-used-car/' },
    ],
    module: 'car/buying',
    game: 'deals',
  },
  {
    id: 'pass-the-mot',
    icon: 'checklist',
    title: 'The MOT: what it is, and how to get through it',
    summary: 'Nearly half of all the faults found in an MOT could be avoided with simple checks. Most of them take ten minutes, and no tools.',
    spaces: ['driving'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What it is',
        text: ['A safety test, once a year, for a car that is three years old or more. It costs £54.85 at most. Without one, you can be fined up to £1,000.', 'A pass means that the car was safe on that day. It doesn\'t say that the engine is good, or that the car will last the year.'],
      },
      {
        heading: 'When to book it',
        text: ['You can have it done up to a month, minus a day, before the old one runs out, and keep the same date next year. So go early. If it fails, you still have time.'],
      },
      {
        heading: 'Ten minutes the day before',
        list: ['Turn on every light, and walk round the car. Ask somebody to press the brake.', 'Put a 20p in the tread of each tyre.', 'Look for cuts and bumps in the sides.', 'Fill up the screen wash, and try the wipers.', 'Try the horn and all the seat belts.', 'Take away anything that hangs in the windscreen.'],
        after: 'In one year, nearly one car in five had a problem with its lights. Often it was a bulb.',
      },
      {
        heading: 'If it fails',
        text: ['You get a list of what is wrong. If any of it says dangerous, you can\'t drive the car until it is mended. You don\'t have to let them do the work. If your old MOT is still valid and nothing is dangerous, you can take the car away and get a price somewhere else.'],
      },
      {
        heading: 'If it passes with advisories',
        text: ['Those are things to watch. Write them down, and ask how soon each one will matter. They are on GOV.UK too, for anybody who ever wants to buy your car.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Getting an MOT', url: 'https://www.gov.uk/getting-an-mot' },
      { name: 'DVSA: MOT fails could be avoided', url: 'https://www.gov.uk/government/news/mot-fails-could-be-avoided-by-basic-car-maintenance' },
    ],
    module: 'car/checks',
    game: 'repairs',
  },
  {
    id: 'at-the-garage',
    icon: 'mend',
    title: 'At the garage: how not to pay for what you don\'t need',
    summary: 'You don\'t have to know about cars to ask good questions. Four of them will save you most of the trouble.',
    spaces: ['driving', 'money'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Say what you noticed, and not what you think it is',
        text: ['"It squeals when I brake, mostly in the morning." That is more useful than "I need new brakes." If you ask for new brakes, you may get them, whether you needed them or not.'],
      },
      {
        heading: 'Four questions',
        list: ['"What is wrong, in plain words?"', '"What happens if I leave it for a month?"', '"How much is it, in writing, with parts, labour and VAT?"', '"Will you ring me before you do anything else?"'],
      },
      {
        heading: 'A quote isn\'t an estimate',
        text: ['A quote is a promise to do the work for that price. An estimate is a best guess, and the bill can come to more, within reason.', 'If you agreed a price, you have to pay it, even if you find out later that it was cheaper somewhere else. So ask somewhere else first.'],
      },
      {
        heading: 'Ask to see it',
        text: ['A good garage will happily show you the worn part, next to a new one. You can ask to keep the old part as well. You will learn something each time.'],
      },
      {
        heading: 'If it goes wrong',
        text: ['The work has to be done with reasonable skill and care. If it wasn\'t, you have a right to have it done again, or to pay less. Ring the garage first, then put it in writing. A second garage\'s opinion helps.', 'If they won\'t help, Citizens Advice will tell you what to do next. Keep every receipt.'],
      },
    ],
    sources: [
      { name: 'Citizens Advice: Problem with a car repair', url: 'https://www.citizensadvice.org.uk/consumer/buying-or-repairing-a-car/problems-with-a-car-repair/' },
      { name: 'nidirect: Car repairs', url: 'https://www.nidirect.gov.uk/articles/car-repairs' },
    ],
    module: 'car/warnings',
    game: 'repairs',
  },
  {
    id: 'first-motorway',
    icon: 'motorway',
    title: 'Your first motorway: what to do, from the slip road to the services',
    summary: 'You may never have driven on one before you passed. Here is the whole thing in order, so that nothing comes as a surprise.',
    spaces: ['driving'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Before you go',
        list: ['Check the tyres, the fuel and the screen wash.', 'Know which junction you leave at, and the one before it.', 'Choose a quiet time. Sunday morning is good.', 'Take somebody calm, or book a lesson. Learners can go on one too, with a qualified instructor.'],
      },
      {
        heading: 'Getting on',
        text: ['The slip road is for speeding up. Look at the left lane early, pick a gap, and match its speed. Signal, look over your shoulder, and slide in. The people who are already there go first.', 'Then stay in the left lane for a while. Let yourself get used to the speed.'],
      },
      {
        heading: 'Staying on',
        dos: ['Look as far ahead as you can see.', 'Keep a two-second gap, or four in the rain.', 'Move back to the left after you have passed somebody.'],
        donts: ['Sit in the middle lane.', 'Overtake on the left.', 'Drive in a lane with a red X over it.'],
      },
      {
        heading: 'Getting off',
        text: ['You will see signs at one mile, half a mile, and then posts at 300, 200 and 100 yards. Be in the left lane early. Signal at 300. Slow down on the slip road, and look at your speed, because 50 will feel like 30.', 'Missed it? Carry on to the next one. Nobody will know but you.'],
      },
      {
        heading: 'If something goes wrong',
        text: ['Leave at the next exit if you can. If not, stop in an emergency area or as far left as possible, with your hazard lights on. Get out on the left, get behind the barrier, and ring for help.', 'If you can\'t get to the left lane or get out safely, keep your belts on and ring 999.'],
      },
      {
        heading: 'Take a break',
        text: ['Every two hours, for at least 15 minutes. It is easy to get sleepy when nothing changes. Services are signposted a long way ahead, so you never have to rush.'],
      },
    ],
    sources: [
      { name: 'The Highway Code: Motorways', url: 'https://www.gov.uk/guidance/the-highway-code/motorways-253-to-273' },
      { name: 'National Highways: Driving on motorways', url: 'https://nationalhighways.co.uk/safety/driving-on-our-roads/driving-on-motorways/' },
    ],
    module: 'rules/motorways',
    game: 'stopping',
  },
  {
    id: 'four-nations',
    icon: 'globe',
    title: 'Driving across the UK: what changes at the border',
    summary: 'The same road can have a different speed limit, drink limit or parking rule on the other side of a sign. These are the ones that matter.',
    spaces: ['driving'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Scotland',
        list: ['The drink-drive limit is lower than in the rest of the UK. The only safe amount is none.', 'Parking on a pavement is banned, and the fine is £100.', 'Many lanes in the Highlands have one track and passing places. Use them to let people overtake you as well.'],
      },
      {
        heading: 'Wales',
        list: ['A street with lights is 20 mph, unless the signs say 30.', 'Signs are in Welsh and English. "Araf" on the road means slow.', 'Learners can show a D plate, for dysgwr, or an L.'],
      },
      {
        heading: 'England',
        list: ['A street with lights is 30 mph, unless the signs say something else. Some say 20.', 'London bans parking on pavements. In other places, look for a sign.', 'Some cities charge older cars to come in. Look up "clean air zone" before you go.'],
      },
      {
        heading: 'Northern Ireland',
        text: ['It has its own Highway Code, its own tests and its own MOT. New drivers show R plates.', 'Learners whose first car licence starts on or after 1 October 2026 wait at least six months, and finish a training programme with a logbook. For six months after they pass, drivers under 24 can take only one passenger aged 14 to 20 late at night. Family don\'t count.'],
      },
      {
        heading: 'The same everywhere',
        text: ['Your phone stays out of your hand. Everybody wears a belt. You need insurance. And whoever can do the most harm takes the most care.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: The drink drive limit', url: 'https://www.gov.uk/drink-drive-limit' },
      { name: 'GOV.UK: Speed limits', url: 'https://www.gov.uk/speed-limits' },
      { name: 'The Highway Code: Waiting and parking', url: 'https://www.gov.uk/guidance/the-highway-code/waiting-and-parking-238-to-252' },
      { name: 'GOV.UK: Clean air zones', url: 'https://www.gov.uk/guidance/driving-in-a-clean-air-zone' },
      { name: 'Edinburgh Council: Pavement parking', url: 'https://www.edinburgh.gov.uk/newparkingrules' },
      { name: 'nidirect: Graduated driver licensing', url: 'https://www.nidirect.gov.uk/gdl' },
    ],
    module: 'rules/nations',
    game: 'signs',
  },
];
