// The key words of each of Living's modules, and what to remember from it (src/lib/takeaways.ts).

import type { Takeaways } from '../takeaways';

const word = (term: string, meaning: string) => ({ term, meaning });
const from = (from: string, text: string) => ({ from, text });

export const livingTakeaways: Record<string, Takeaways> = {
  'health/doctor': {
    words: [word('GP', 'A general practitioner: the doctor you see first for most things.'), word('Surgery', 'The building where GPs work. It has nothing to do with operations.')],
    learned: [from('on-your-own-at-the-doctor', 'You can ask to see a doctor by yourself, at any age.'), from('two-hundred-miles-from-home', 'Register near where you live now. It\'s free.'), from('three-things-at-once', 'Say the most worrying thing first.')],
  },
  'health/pharmacy': {
    words: [word('Pharmacist', 'Somebody trained in medicines. They can treat some illnesses without a doctor.'), word('Prescription', 'A note from a doctor that lets you have a medicine.'), word('Antibiotics', 'Medicines that kill bacteria. They do nothing for a virus, such as a cold.')],
    learned: [from('nothing-until-next-week', 'For everyday illnesses, ask at a pharmacy first.'), from('half-a-box-left', 'Antibiotics don\'t work on colds or flu.'), from('three-medicines-a-month', 'One certificate can cover all your prescriptions.')],
  },
  'health/teeth': {
    words: [word('Abscess', 'A pocket of infection, in the gum or under a tooth. Only a dentist can treat it.'), word('Orthodontist', 'A dentist who straightens teeth.')],
    learned: [from('when-it-is-cold', 'NHS dentists are free until you\'re 18.'), from('not-taking-new-patients', 'No dentist, and it can\'t wait? Use 111.'), from('straight-teeth-by-post', 'Before anybody moves your teeth, somebody should look at them.')],
  },
  'health/urgent': {
    words: [word('111', 'The number and website for when you need medical help, and it isn\'t an emergency.'), word('Urgent treatment centre', 'A place for sprains, cuts and breaks. You don\'t need a doctor to send you.'), word('A&E', 'The part of a hospital for life-threatening emergencies.')],
    learned: [from('it-might-be-broken', 'A sprain or a break? Try an urgent treatment centre.'), from('dont-make-a-fuss', 'Chest pain that doesn\'t go away is a 999 call.'), from('two-in-the-morning-and-shivering', 'Not sure how serious it is? Ask 111.')],
  },
  'kitchen/storing': {
    words: [word('Cross-contamination', 'When germs from raw food get on to something you won\'t cook.'), word('Bacteria', 'Tiny living things. Some of them make you ill, and they grow fast in warm food.')],
    learned: [from('twice-as-much-rice', 'Cool rice, and have it in the fridge within an hour.'), from('only-the-top-shelf', 'Raw meat goes at the bottom, in a box.'), from('nine-degrees', 'A fridge should be 5°C or colder.')],
  },
  'kitchen/dates': {
    words: [word('Use by', 'The last day that it\'s safe to eat.'), word('Best before', 'The last day that it\'s at its best. It can still be fine after that.')],
    learned: [from('the-ham-from-yesterday', 'After its use-by date, bin it.'), from('pasta-from-the-spring', 'After "best before", look and smell.'), from('nine-oclock-tonight', 'You can freeze food up to midnight on its use-by date.')],
  },
  'kitchen/cooking': {
    words: [word('Minced', 'Cut up so small that the outside gets mixed into the middle.'), word('Hob', 'The top of a cooker, where the pans go.')],
    learned: [from('pink-in-the-middle', 'Burgers, sausages and chicken have to be cooked right through.'), from('under-the-tap', 'Don\'t wash raw chicken.'), from('the-oil-is-on-fire', 'Never put water on burning oil.')],
  },
  'house/damp': {
    words: [word('Condensation', 'Water that appears when warm, wet air meets something cold.'), word('Ventilation', 'Letting wet air out and fresh air in.')],
    learned: [from('water-on-the-window', 'Steam has to go somewhere. Let it out.'), from('coughing-since-october', 'Tell your landlord and your doctor.'), from('a-fresh-coat-of-paint', 'Paint hides mould. Ask what causes it.')],
  },
  'house/gas': {
    words: [word('Carbon monoxide', 'A poisonous gas that you can\'t see or smell. It comes from things that burn.'), word('Boiler', 'The machine that heats your water, and often your radiators.')],
    learned: [from('a-smell-of-gas', 'Windows open, get out, ring 0800 111 999.'), from('only-at-home', 'A headache that stops when you go out can be carbon monoxide.'), from('rain-on-the-barbecue', 'A barbecue never goes in a tent.')],
  },
  'house/fire': {
    words: [word('Extension lead', 'A cable that gives you more sockets. It doesn\'t give you more power.'), word('Lithium battery', 'The kind in phones, e-bikes and vapes. If it\'s damaged, it can burn fast.')],
    learned: [from('one-socket-three-plugs', 'Anything that makes heat gets its own socket.'), from('charging-in-the-hall', 'Charge it while you\'re awake, and not in the way out.'), from('one-beep-a-minute', 'One beep a minute means a new battery.')],
  },
  'travel/passport': {
    words: [word('Schengen area', 'Twenty-nine countries in Europe that share one border.'), word('ETIAS', 'A form that the EU will ask visitors to fill in. It hasn\'t started yet.')],
    learned: [from('two-months-left', 'For most of Europe, you need three months left on the day you leave.'), from('the-first-result', 'Start at GOV.UK.'), from('lexi-or-alexandra', 'Book in the name that\'s in your passport.')],
  },
  'travel/cover': {
    words: [word('GHIC', 'A free card that gets you state healthcare in the EU and some other countries.'), word('Excess', 'The first part of a claim, which you pay yourself.'), word('Exclusion', 'Something that your insurance won\'t pay for.')],
    learned: [from('its-only-a-week', 'Buy insurance on the day you book.'), from('the-question-about-your-health', 'Tell them everything about your health.'), from('quad-bikes-at-four', 'Check what it leaves out before you do it.')],
  },
  'travel/abroad': {
    words: [word('Embassy', 'Your country\'s office in another country.'), word('Methanol', 'A poisonous kind of alcohol, sometimes found in home-made or fake spirits.')],
    learned: [from('everything-in-one-bag', 'Police report, bank, embassy.'), from('free-shots-at-the-bar', 'If you don\'t know what\'s in it, don\'t drink it.'), from('tablets-in-your-bag', 'Look up the rules for your medicine before you go.')],
  },
  'law/stops': {
    words: [word('Reasonable grounds', 'A real reason to suspect you, and not just a feeling.'), word('PCSO', 'A police community support officer. They wear a uniform, and have fewer powers than the police.')],
    learned: [from('where-are-you-off-to', 'You can ask why, and if you\'re free to go.'), from('they-want-to-search-you', 'Don\'t fight a search. Ask for the record.'), from('just-in-case', '"Just in case" isn\'t a legal reason to carry a knife.')],
  },
  'law/arrest': {
    words: [word('Duty solicitor', 'A lawyer who helps people at the police station, for free. They don\'t work for the police.'), word('Appropriate adult', 'Somebody over 18 who looks after you if you\'re under 18 and at a police station.'), word('Charged', 'When the police say that they think you did it, and that a court will decide.')],
    learned: [from('it-will-take-longer', 'Always ask for the free solicitor.'), from('who-can-we-call', 'Under 18, an adult has to be there for you.'), from('the-way-they-spoke-to-you', 'Write it down while it\'s fresh.')],
  },
  'law/voice': {
    words: [word('Councillor', 'Somebody chosen to speak for your area on the local council.'), word('MP', 'A member of Parliament: the person who speaks for your area there.'), word('Petition', 'A list of names that asks for something to change.')],
    learned: [from('the-only-bus', 'You don\'t have to be able to vote to be heard.'), from('nearly-ten-thousand', '10,000 names gets an answer from the government.'), from('the-march-on-saturday', 'Go with somebody, and know when to leave.')],
  },
  'planet/energy': {
    words: [word('Kilowatt-hour', 'One unit of energy, written kWh: 1,000 watts for one hour.'), word('Standing charge', 'What you pay each day to be connected, even if you use nothing.'), word('Price cap', 'The most that a supplier can charge for each unit and each day.')],
    learned: [from('the-charger-gets-the-blame', 'If it gets hot, it costs.'), from('theres-a-cap', 'The cap is on the price, and not on your bill.'), from('away-all-month', 'You pay for every day, as well as for every unit.')],
  },
  'planet/waste': {
    words: [word('Compostable', 'Able to rot away. Some plastic only does it in a special hot place, and not in a garden.'), word('Recycling point', 'A place to drop things off so that they can be made into something else.')],
    learned: [from('dead-earbuds', 'If it has a battery, it doesn\'t go in the bin.'), from('it-says-compostable', 'Your council says where it goes.'), from('only-the-screen', 'Mend it, pass it on, and recycle it last.')],
  },
  'planet/climate': {
    words: [word('Climate', 'What the weather is usually like in a place, over about 30 years.'), word('Greenhouse gas', 'A gas that keeps heat in, such as carbon dioxide or methane.'), word('Greenwashing', 'Making something sound better for the planet than it is.')],
    learned: [from('so-much-for-warming', 'Weather is today. Climate is 30 years.'), from('three-videos-later', 'Do one thing, with someone.'), from('kind-to-the-planet', 'Ask what "eco-friendly" means.')],
  },
  'arriving/papers': {
    words: [word('eVisa', 'A record of your visa, kept online instead of on a card.'), word('Share code', 'A code that lets somebody check what you\'re allowed to do in the UK.'), word('National Insurance number', 'Your own number for tax and pensions. You keep it for life.')],
    learned: [from('a-passport-and-no-card', 'Use a share code to show that you can work.'), from('you-start-on-monday', 'You can start work before your National Insurance number comes.'), from('just-this-once', 'Every week is counted on its own. Know your limit.')],
  },
  'arriving/bills': {
    words: [word('Council Tax', 'What homes pay towards local services, such as bins and libraries.'), word('Meter reading', 'The number on a gas or electricity meter. It shows how much has been used.'), word('SIM-only', 'Paying for calls and data, without paying for a phone as well.')],
    learned: [from('four-students-one-bill', 'All students? Tell the council, and prove it.'), from('somebody-elses-winter', 'Photograph the meters before you unpack.'), from('every-april', 'Look at the whole price, not at the month.')],
  },
  'arriving/home': {
    words: [word('Homesick', 'Sad because you miss home.'), word('Culture shock', 'Feeling lost or worn out because everything works in a different way.')],
    learned: [from('crying-most-evenings', 'Missing home doesn\'t mean that you chose wrong.'), from('it-all-tastes-of-nothing', 'Bring a bit of home with you, and share it.'), from('we-must-have-you-round', 'Every place has rules that nobody writes down. Ask.')],
  },
  'health/senses': {
    words: [word('Tinnitus', 'Ringing, buzzing or humming that isn\'t coming from outside you.'), word('Decibel', 'How we measure how loud something is. Written as dB.')],
    learned: [from('still-ringing', 'If they\'re ringing, it was too loud.'), from('he-sits-at-the-front', 'Blurry? Book an eye test.'), from('one-more-notch', 'Block the noise out. Don\'t drown it out.')],
  },
  'house/cleaning': {
    words: [word('Bleach', 'A strong cleaner that kills germs. It can hurt your skin, eyes and lungs.'), word('Chlorine', 'A poisonous gas. Bleach and acid make it.')],
    learned: [from('twice-as-clean', 'Never add anything to bleach.'), from('the-lemonade-bottle', 'It stays in the tub that it came in.'), from('a-splash-in-his-eye', 'Keep rinsing, and call 999.')],
  },
  'house/pests': {
    words: [word('Bedbugs', 'Small insects that hide in beds and sofas, and bite at night.'), word('Infestation', 'Lots of pests living in one place.')],
    learned: [from('three-in-a-row', 'A hot wash, and help from somebody who knows how.'), from('scratching-at-night', 'Find the hole, and tell your landlord.'), from('free-please-take', 'Look in the seams before it comes indoors.')],
  },
};
