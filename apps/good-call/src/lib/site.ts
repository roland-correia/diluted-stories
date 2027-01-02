import type { SpaceId } from './spaces';

export const SITE_NAME = 'Good Call';
export const TAGLINE = 'Practise the call before it counts.';
export const DESCRIPTION =
  'Short, realistic situations on relationships, wellbeing, everyday life, money, work, AI, driving, business, media and equality. Choose what you would do, then see why each choice helps or harms. No timer and no account.';

// How Good Call is organised: a space (src/lib/spaces.ts) holds groups, and a group holds
// modules. A visitor picks a space, then a module. A group is only a heading that keeps
// related modules together; it has no page of its own.
//
// `sets` are the groups. Every question names its group and module (`set` and `category` in
// its YAML file), and the ages it is written for, so each visitor sees the questions that
// suit them and nobody sees two versions of the same situation (src/lib/ages.ts).
//
// Names are one word, everywhere they are shown. `full` says exactly what a group or module
// covers: search finds it by that, and it is on the parents', schools' and staff pages.
export interface Group {
  name: string;
  full: string;
  /** What is inside, in a few words: the line under its name on Search. */
  blurb: string;
  space: SpaceId;
}

export const sets = {
  // Relationships
  friendship: { name: 'Friendship', full: 'Making friends, falling out and growing apart', blurb: 'Make them, and keep them', space: 'relationships' },
  consent: { name: 'Consent', full: 'Consent, sex and sexual health', blurb: 'What a real yes sounds like', space: 'relationships' },
  dating: { name: 'Dating', full: 'Dating: messages, meeting up, control and breaking up', blurb: 'First dates to break-ups', space: 'relationships' },
  online: { name: 'Online', full: 'Privacy, passwords, nudes, feeds and fakes', blurb: 'Privacy, nudes and feeds', space: 'relationships' },
  respect: { name: 'Respect', full: 'Bullying, harassment, and speaking up among friends', blurb: 'Bullying, and speaking up', space: 'relationships' },
  porn: { name: 'Porn', full: 'Pornography, habits and relationships', blurb: 'What it leaves out', space: 'relationships' },
  // Wellbeing
  mind: { name: 'Mind', full: 'Stress, worry, low mood and harsh thoughts', blurb: 'Stress, worry and low days', space: 'wellbeing' },
  brains: { name: 'Brains', full: 'ADHD, autism, dyslexia and dyspraxia: finding out, and getting support', blurb: 'ADHD, autism and dyslexia', space: 'wellbeing' },
  body: { name: 'Body', full: 'Sleep, being active, muscle, and drugs', blurb: 'Sleep, moving, and drugs', space: 'wellbeing' },
  growing: { name: 'Growing', full: 'Puberty, periods, skin and checking yourself', blurb: 'Puberty, periods and skin', space: 'wellbeing' },
  talking: { name: 'Talking', full: 'Asking for help, being there for a friend, loss, and parents splitting up', blurb: 'Asking for help, and giving it', space: 'wellbeing' },
  aid: { name: 'Emergencies', full: 'First aid: collapse, choking, bleeding, burns, fits, allergies, fainting, sprains, heat, cold and bites', blurb: 'First aid until help comes', space: 'wellbeing' },
  // Living
  health: { name: 'Health', full: 'Seeing a doctor, pharmacist or dentist, eyes and ears, and where to go when it can\'t wait', blurb: 'Doctors, dentists and 111', space: 'living' },
  kitchen: { name: 'Kitchen', full: 'Food: keeping it, dates on packets, and cooking it safely', blurb: 'Keep it, date it, cook it', space: 'living' },
  house: { name: 'House', full: 'A safe home: damp, gas, fire, cleaning and pests', blurb: 'Damp, gas, fire and pests', space: 'living' },
  travel: { name: 'Travel', full: 'Passports, travel insurance, and when things go wrong abroad', blurb: 'Passports, cover and trouble', space: 'living' },
  law: { name: 'Law', full: 'You and the police, and making yourself heard', blurb: 'The police, and your say', space: 'living' },
  planet: { name: 'Planet', full: 'Energy at home, waste, and the climate', blurb: 'Energy, waste and climate', space: 'living' },
  arriving: { name: 'Arriving', full: 'New to the UK, or living away from home for the first time: papers, bills and missing home', blurb: 'New here, or new to bills', space: 'living' },
  // Money
  budgeting: { name: 'Budgeting', full: 'Planning, borrowing, credit files, debt and saving', blurb: 'Plan, borrow and save', space: 'money' },
  buying: { name: 'Buying', full: 'Buying: sending things back, missing parcels and subscriptions', blurb: 'Returns, parcels and trials', space: 'money' },
  renting: { name: 'Renting', full: 'Renting a home in England: finding one, living there and leaving', blurb: 'Your home, and your rights', space: 'money' },
  scams: { name: 'Scams', full: 'Scams, and what to do if it happens', blurb: 'Spot them and stop them', space: 'money' },
  earning: { name: 'Schemes', full: 'Easy money: get-rich-quick schemes, gurus, day trading, betting, fake jobs and exploitation', blurb: 'Gurus, day trading and bets', space: 'money' },
  // Career
  applying: { name: 'Applying', full: 'CVs, cover letters, references and people to ask', blurb: 'CVs, letters and references', space: 'work' },
  interview: { name: 'Interviews', full: 'Interview skills', blurb: 'What to say, and how', space: 'work' },
  'work-tests': { name: 'Assessments', full: "Employers' tests and judgement questions", blurb: "Employers' online tests", space: 'work' },
  administrator: { name: 'Office', full: 'Office and administration', blurb: 'Working in an office', space: 'work' },
  'customer-service': { name: 'Customers', full: 'Customer service', blurb: 'Staying calm and helping', space: 'work' },
  progress: { name: 'Progress', full: 'Getting on in a job: first days, feedback, leading, pay and leaving', blurb: 'First days to better pay', space: 'work' },
  rights: { name: 'Rights', full: 'Your rights at work: pay, breaks, holiday, sick pay and contracts', blurb: 'Pay, breaks and contracts', space: 'work' },
  routes: { name: 'Routes', full: 'What comes next: university, an apprenticeship, work or your own business', blurb: 'Uni, training, work or your own', space: 'work' },
  study: { name: 'Study', full: 'Studying: notes, essays, revision, focus, exams, speaking to a class and AI', blurb: 'Notes, essays and exams', space: 'work' },
  // Skills
  machines: { name: 'AI', full: 'AI: asking well, everyday jobs, wrong answers, and what to keep for yourself', blurb: 'Ask well, and check the answer', space: 'skills' },
  learning: { name: 'Learning', full: 'Teaching yourself a skill, and showing what you can do', blurb: 'Teach yourself, and prove it', space: 'skills' },
  thinking: { name: 'Thinking', full: 'Making decisions, weighing up reasons and reaching goals', blurb: 'Decide, reason and plan', space: 'skills' },
  building: { name: 'Building', full: 'Making an app or a website with AI: planning, testing and sharing it', blurb: 'Make an app or a site with AI', space: 'skills' },
  // Driving
  learner: { name: 'Learner', full: 'Learning to drive: your licence, lessons, the theory test and the driving test', blurb: 'Your licence, and both tests', space: 'driving' },
  rules: { name: 'Rules', full: 'The rules of the road: speed, junctions, roundabouts, motorways and parking', blurb: 'Speed, junctions, motorways', space: 'driving' },
  signs: { name: 'Signs', full: 'Road signs, traffic lights, road markings and signals', blurb: 'Signs, lights, lines, signals', space: 'driving' },
  people: { name: 'People', full: 'Everyone else on the road: crossings, bikes, horses, lorries and buses', blurb: 'Crossings, bikes and horses', space: 'driving' },
  hazards: { name: 'Hazards', full: 'Seeing danger early: weather, night, country roads, tiredness, and staying calm', blurb: 'See it early, and stay calm', space: 'driving' },
  car: { name: 'Car', full: 'Looking after a car: checks, tyres, warning lights, costs and buying one', blurb: 'Checks, costs and buying one', space: 'driving' },
  trouble: { name: 'Trouble', full: 'Breakdowns, crashes, first aid, tunnels and level crossings', blurb: 'When things go wrong', space: 'driving' },
  better: { name: 'Better', full: 'After your test: your first year, and how to become a better driver', blurb: 'Your first year, and beyond', space: 'driving' },
  // Media
  facts: { name: 'Checking', full: 'Checking what you read: sources, sharing, numbers and theories', blurb: 'Who says so, and is it true?', space: 'media' },
  influence: { name: 'Influence', full: 'What tries to steer you: adverts, feeds, pushy design and reviews', blurb: 'Adverts, feeds and pushy design', space: 'media' },
  // Business
  starting: { name: 'Starting', full: 'An idea, testing it, what to charge and paying for it', blurb: 'An idea, a test and a price', space: 'business' },
  running: { name: 'Running', full: 'Selling, looking after customers, records and rules', blurb: 'Sell, look after people, keep up', space: 'business' },
  lasting: { name: 'Lasting', full: 'Working with others, setbacks, and time for everything else', blurb: 'Partners, setbacks and time', space: 'business' },
  // Parenting
  'parent-newborn': { name: 'Newborn', full: 'Birth to 3 months', blurb: 'Birth to 3 months', space: 'parenting' },
  'parent-baby': { name: 'Baby', full: '3 to 12 months', blurb: '3 to 12 months', space: 'parenting' },
  'parent-toddler': { name: 'Toddler', full: '1 to 3 years', blurb: '1 to 3 years', space: 'parenting' },
  'parent-preschool': { name: 'Pre-school', full: '3 to 5 years', blurb: '3 to 5 years', space: 'parenting' },
  'parent-school': { name: 'Primary', full: '5 to 11 years', blurb: '5 to 11 years', space: 'parenting' },
  'parent-teen': { name: 'Teens', full: '11 to 18 years', blurb: '11 to 18 years', space: 'parenting' },
  'parent-adoption': { name: 'Adoption', full: 'Adoption, fostering and kinship care', blurb: 'Fostering and kinship too', space: 'parenting' },
  'parent-you': { name: 'Self-care', full: 'Looking after yourself as a parent', blurb: 'Looking after you, too', space: 'parenting' },
  // Equality
  racism: { name: 'Racism', full: 'Racism and colourism', blurb: 'What to say, and what helps', space: 'equality' },
  sexism: { name: 'Sexism', full: 'Sexism: who does what, what boys are told, and fairness at work', blurb: 'Girls, boys and fair work', space: 'equality' },
  faith: { name: 'Faith', full: 'Religion and belief: what to ask, and making room for it', blurb: 'What to ask, and making room', space: 'equality' },
  lgbt: { name: 'LGBT+', full: 'Being lesbian, gay, bisexual or trans, and being a good friend', blurb: 'Friends, words, and being you', space: 'equality' },
  disability: { name: 'Disability', full: 'Disability: adjustments, access and hidden conditions', blurb: 'Access, support and rights', space: 'equality' },
} as const satisfies Record<string, Group>;

export type SetId = keyof typeof sets;

// Which part of RSHE a module belongs to, for the modules that match the statutory
// Relationships and Sex Education (RSE) guidance (July 2025, paragraphs 16 to 21).
// Parents can ask for their child to be withdrawn from sex education, but not from
// relationships education. Each school decides what counts as sex education in its own
// policy: these labels are Good Call's suggestion, shown to parents, schools and staff.
export const strands = {
  relationships: { name: 'Relationships education', short: 'Relationships' },
  sex: { name: 'Sex education', short: 'Sex education' },
} as const;

export type Strand = keyof typeof strands;

export interface Category {
  /** One word where it can be. The line under it says what is inside. */
  name: string;
  /** The longer name, so search still finds it. */
  full?: string;
  /** What is inside, in a few words. */
  blurb: string;
  /** Only in groups that follow the RSE guidance: see `strands`. */
  strand?: Strand;
}

// The modules of each group, in the order they are shown.
export const categories: Record<SetId, Record<string, Category>> = {
  friendship: {
    meeting: { name: 'Meeting', full: 'Making friends when you know nobody', blurb: 'When you don\'t know anybody yet' },
    rows: { name: 'Rows', full: 'Falling out with a friend, and making up', blurb: 'Falling out, and making up' },
    distance: { name: 'Distance', full: 'Being left out, and growing apart', blurb: 'Left out, or growing apart' },
  },
  consent: {
    touch: { name: 'Touch', full: 'Bodily autonomy', blurb: 'Hugs, tickling and offering help', strand: 'relationships' },
    asking: { name: 'Asking', full: 'Mixed signals and checking', blurb: 'Is it a signal, or are they just friendly?', strand: 'relationships' },
    choice: { name: 'Choice', full: 'Consent and the law', blurb: 'What counts as a real yes', strand: 'relationships' },
    pressure: { name: 'Pressure', full: 'Coercion and power', blurb: 'When saying no is made difficult', strand: 'relationships' },
    alcohol: { name: 'Alcohol', full: 'Alcohol, nights out and stepping in', blurb: 'Drinks, nights out and looking out for others', strand: 'relationships' },
    sex: { name: 'Sex', full: 'Sexual consent', blurb: 'Changing your mind, and what you agreed', strand: 'sex' },
    health: { name: 'Health', full: 'Sexual health: condoms, STI tests and the morning after', blurb: 'Condoms, tests and the morning after', strand: 'sex' },
    family: { name: 'Family', full: 'Forced marriage, FGM and honour-based abuse', blurb: 'Forced marriage and FGM, and where to get help', strand: 'relationships' },
  },
  dating: {
    messages: { name: 'Messages', full: 'Texting, interest and rejection', blurb: 'Left on read, turned down, or being asked', strand: 'relationships' },
    dates: { name: 'Dates', full: 'Dating apps and meeting up safely', blurb: 'Fake profiles, first dates and getting home', strand: 'relationships' },
    control: { name: 'Control', full: 'Controlling relationships: the signs, and who can help', blurb: 'When love comes with rules', strand: 'relationships' },
    endings: { name: 'Endings', full: 'Breaking up, and getting over it', blurb: 'Breaking up, and getting over it', strand: 'relationships' },
  },
  online: {
    privacy: { name: 'Privacy', full: 'Secrets, screenshots and photos', blurb: 'Secrets, screenshots and other people\'s photos', strand: 'relationships' },
    location: { name: 'Location', full: 'Strangers, maps and location sharing', blurb: 'Who can see where you are', strand: 'relationships' },
    nudes: { name: 'Nudes', full: 'Nudes, sexting, sextortion and the law', blurb: 'Being asked, being threatened and getting help', strand: 'relationships' },
    feeds: { name: 'Feeds', full: 'Feeds, influencers, streaks and screen time', blurb: 'Influencers, comparison and switching off', strand: 'relationships' },
    fakes: { name: 'Fakes', full: 'Deepfakes, nudify apps and AI companions', blurb: 'Copied voices, fake pictures and AI friends', strand: 'relationships' },
    accounts: { name: 'Accounts', full: 'Passwords, being hacked, and losing your phone', blurb: 'Passwords, hacks and lost phones', strand: 'relationships' },
  },
  respect: {
    bullying: { name: 'Bullying', full: 'Bullying, at school and online', blurb: 'When it\'s you, and when it\'s someone else', strand: 'relationships' },
    harassment: { name: 'Harassment', full: 'Street harassment', blurb: 'Comments, staring and giving people space', strand: 'relationships' },
    mates: { name: 'Mates', full: 'Speaking up among friends', blurb: 'What to say when a mate crosses the line', strand: 'relationships' },
  },
  porn: {
    reality: { name: 'Reality', full: 'Porn and real life', blurb: 'What porn leaves out', strand: 'sex' },
    habits: { name: 'Habits', full: 'Changing a porn habit', blurb: 'Cutting back, slips and getting help', strand: 'sex' },
    sites: { name: 'Sites', full: 'Adult sites, age checks and illegal content', blurb: 'Age checks, scams and what to report', strand: 'sex' },
    couples: { name: 'Couples', full: 'Porn in a relationship', blurb: 'Talking about it with a partner', strand: 'sex' },
  },
  mind: {
    stress: { name: 'Stress', full: 'Stress, and what takes the edge off', blurb: 'What it is, and what takes the edge off' },
    worry: { name: 'Worry', full: 'Worry, anxiety and panic', blurb: 'Going round in circles, and panic' },
    mood: { name: 'Mood', full: 'Low mood, and when to get help', blurb: 'Flat days, and when they last' },
    thoughts: { name: 'Thoughts', full: 'Harsh thoughts, and finding a fairer one', blurb: 'Being hard on yourself, and a fairer view' },
  },
  brains: {
    adhd: { name: 'ADHD', full: 'ADHD: starting, losing things, and medicine', blurb: 'Starting, stopping and losing things' },
    autism: { name: 'Autism', full: 'Autism: when it is too much, and clear words', blurb: 'Noise, clear words and masking' },
    dyslexia: { name: 'Dyslexia', full: 'Dyslexia: reading, writing and spelling', blurb: 'Reading, writing and spelling' },
    dyspraxia: { name: 'Dyspraxia', full: 'Dyspraxia: movement, balance and finding your way', blurb: 'Movement, balance and planning' },
    answers: { name: 'Answers', full: 'Finding out if you have ADHD, autism or dyslexia, and telling people', blurb: 'Finding out, and telling people' },
    support: { name: 'Support', full: 'Support for ADHD, autism, dyslexia and dyspraxia at school, uni and work', blurb: 'At school, at uni and at work' },
  },
  body: {
    sleep: { name: 'Sleep', full: 'Falling asleep, waking up and late nights', blurb: 'Falling asleep, waking up and late nights' },
    moving: { name: 'Moving', full: 'Being active, and how it helps your mood', blurb: 'Small ways to move, and why they help' },
    muscle: { name: 'Muscle', full: 'Building muscle: powders, steroids and how you see yourself', blurb: 'Powders, steroids and mirrors' },
    drugs: { name: 'Drugs', full: 'Vapes, alcohol and other drugs', blurb: 'Vapes, alcohol and other drugs' },
  },
  growing: {
    changes: { name: 'Changes', full: 'Puberty: what happens, and when', blurb: 'What happens, and when' },
    periods: { name: 'Periods', full: 'Periods: what to expect, what to use and when to get help', blurb: 'What to expect, and what to use' },
    skin: { name: 'Skin', full: 'Spots and acne', blurb: 'Spots, and what helps' },
    checks: { name: 'Checks', full: 'Checking yourself for changes, and the HPV vaccine', blurb: 'Knowing what\'s normal for you' },
  },
  talking: {
    asking: { name: 'Asking', full: 'Asking for help with your mental health', blurb: 'What to say, and who to say it to' },
    friends: { name: 'Friends', full: 'When a friend is struggling', blurb: 'What to say, and when to tell someone' },
    loss: { name: 'Loss', full: 'Grief, and being there for someone who is grieving', blurb: 'Grief, and being beside someone in it' },
    separation: { name: 'Separation', full: 'When parents split up, new partners, and family court', blurb: 'When parents split up' },
  },
  aid: {
    collapse: { name: 'Collapse', full: 'Someone who won\'t wake: CPR, defibrillators and the recovery position', blurb: 'CPR, defibrillators and the recovery position' },
    choking: { name: 'Choking', full: 'Choking: coughing, back blows and thrusts', blurb: 'Coughing, back blows and thrusts' },
    bleeding: { name: 'Bleeding', full: 'Severe bleeding, and shock', blurb: 'Pressing on it, and what comes next' },
    burns: { name: 'Burns', full: 'Burns and scalds', blurb: 'Twenty minutes under the tap' },
    fits: { name: 'Fits', full: 'Seizures: what to do, and what not to', blurb: 'Seizures, and what not to do' },
    allergy: { name: 'Allergy', full: 'A bad allergic reaction, and how to use an adrenaline pen', blurb: 'A bad reaction, and the pen' },
    faints: { name: 'Faints', full: 'Fainting, low blood sugar and nosebleeds', blurb: 'Faints, low sugar and nosebleeds' },
    sprains: { name: 'Sprains', full: 'Twisted ankles, pulled muscles and broken bones', blurb: 'Twisted, pulled or broken?' },
    weather: { name: 'Weather', full: 'Heatstroke, and getting dangerously cold', blurb: 'Far too hot, and far too cold' },
    bites: { name: 'Bites', full: 'Stings, ticks, dog bites and snakes', blurb: 'Stings, ticks, dogs and snakes' },
  },
  arriving: {
    papers: { name: 'Papers', full: 'Your eVisa, a National Insurance number, work on a student visa and signing up with a doctor', blurb: 'Visas, work and a doctor' },
    bills: { name: 'Bills', full: 'Council Tax, meters, phone contracts and sharing bills', blurb: 'What to pay, and what not to' },
    home: { name: 'Home', full: 'Missing home, and settling in', blurb: 'Missing it, and settling in' },
  },
  buying: {
    returns: { name: 'Returns', full: 'Sending something back, whether you went off it or it\'s faulty', blurb: 'Gone off it, or it\'s broken' },
    parcels: { name: 'Parcels', full: 'Parcels that don\'t come, and sellers who don\'t answer', blurb: 'When nothing comes' },
    subscriptions: { name: 'Subscriptions', full: 'Trials, renewals and how to leave', blurb: 'Trials, renewals and leaving' },
  },
  budgeting: {
    planning: { name: 'Planning', full: 'Making a budget', blurb: 'Where money goes, and a plan that lasts' },
    borrowing: { name: 'Borrowing', full: 'Loans, credit cards and buy now, pay later', blurb: 'Pay in three, loans and loan sharks' },
    credit: { name: 'Credit', full: 'Credit files and scores, and who looks at them', blurb: 'Files, scores and who looks at them' },
    debt: { name: 'Debt', full: 'Dealing with debt, and free advice', blurb: 'Unopened letters, and what to pay first' },
    saving: { name: 'Saving', full: 'Starting to save, and keeping it safe', blurb: 'Starting small, and for a bad day' },
  },
  renting: {
    finding: { name: 'Finding', full: 'Finding a place, and what you can be asked to pay', blurb: 'What you can be asked for' },
    living: { name: 'Staying', full: 'Repairs, visits, bills and rent rises', blurb: 'Repairs, visits, bills and rent rises' },
    leaving: { name: 'Leaving', full: 'Notice, deposits and being asked to go', blurb: 'Notice, deposits and being asked to go' },
  },
  scams: {
    tricks: { name: 'Tricks', full: 'How scams work', blurb: 'Hurry, secrecy and borrowed trust' },
    messages: { name: 'Messages', full: 'Fake texts, emails and calls', blurb: 'Parcels, banks, accounts and "Hi Mum"' },
    shopping: { name: 'Shopping', full: 'Buying, selling and renting', blurb: 'Fake shops, deposits and tickets' },
    impostors: { name: 'Impostors', full: "People who aren't who they say", blurb: 'Romance, famous faces and copied voices' },
    help: { name: 'Help', full: 'If it happens', blurb: 'What to do first, for you or someone else' },
  },
  earning: {
    riches: { name: 'Riches', full: 'Get-rich-quick offers, guaranteed returns and pyramid schemes', blurb: 'Guaranteed returns and pyramid schemes' },
    gurus: { name: 'Gurus', full: 'Paid courses, mentors and groups sold by influencers and famous people', blurb: 'Secrets for sale, and who really earns' },
    trading: { name: 'Trading', full: 'Day trading, copy trading, signals and funded accounts', blurb: 'Day trading, and who comes out ahead' },
    betting: { name: 'Betting', full: 'Gambling, odds and loot boxes', blurb: 'Odds, loot boxes and stopping' },
    jobs: { name: 'Jobs', full: 'Fake jobs', blurb: 'Upfront fees and offers with no interview' },
    exploitation: { name: 'Exploitation', full: 'Money mules, county lines and debts', blurb: 'Easy money, favours and debts that are traps' },
  },
  applying: {
    cvs: { name: 'CVs', full: 'CVs: short, plain and true', blurb: 'Short, plain and true' },
    letters: { name: 'Letters', full: 'Cover letters, and who to write to', blurb: 'Why you, and why them' },
    references: { name: 'References', full: 'References: who to ask, and when', blurb: 'Who to ask, and when' },
    contacts: { name: 'Contacts', full: 'Finding people who can help, and what to ask them', blurb: 'Who to ask, and what to say' },
  },
  progress: {
    starting: { name: 'Starting', full: 'The first days in a job', blurb: 'First days, questions and mistakes' },
    feedback: { name: 'Feedback', full: 'Getting feedback, asking for it and giving it', blurb: 'Getting it, and giving it' },
    leading: { name: 'Leading', full: 'Leading a group, with or without a title', blurb: 'Group work, friends and loud ideas' },
    raises: { name: 'Rises', full: 'Asking for a pay rise', blurb: 'When to ask for more pay, and how' },
    leaving: { name: 'Leaving', full: 'Giving notice, redundancy and last days', blurb: 'Notice, redundancy and last days' },
  },
  interview: {
    opening: { name: 'Opening', full: 'Opening questions', blurb: 'Tell me about yourself, and why this job' },
    examples: { name: 'Examples', full: 'Competency questions', blurb: 'Tell me about a time when' },
    tricky: { name: 'Challenges', full: 'Challenging moments', blurb: 'Blank moments, gaps and adjustments' },
    video: { name: 'Video', full: 'Video interviews', blurb: 'Live and recorded, and when the tech fails' },
  },
  'work-tests': {
    tests: { name: 'Basics', full: 'Know the tests', blurb: 'The common tests, adjustments and playing fair' },
    style: { name: 'Questionnaires', full: 'Work style questionnaires', blurb: 'Answering honestly and consistently' },
    warehouse: { name: 'Warehouse', full: 'Judgement tests: warehouse and logistics', blurb: 'Safety, targets and shortcuts' },
    public: { name: 'Public sector', full: 'Judgement tests: public service', blurb: 'Privacy, accuracy and fairness' },
    'in-tray': { name: 'Inbox', full: 'In-tray exercises', blurb: 'Sorting a busy inbox against the clock' },
  },
  administrator: {
    trust: { name: 'Trust', full: 'Confidentiality and integrity', blurb: 'Private information, logins and honesty' },
    priorities: { name: 'Priorities', full: 'Prioritising and planning', blurb: 'Two deadlines, and vague instructions' },
    people: { name: 'Colleagues', full: 'Professional relationships', blurb: 'Gossip, credit and hard feedback' },
    asking: { name: 'Support', full: 'Asking for training, time and adjustments', blurb: 'Asking for training, time or adjustments' },
  },
  'customer-service': {
    complaints: { name: 'Complaints', full: 'Complaints and honesty', blurb: 'Refunds, mistakes and bad reviews' },
    pressure: { name: 'Pressure', full: 'Pressure and professionalism', blurb: 'Abuse, queues and awkward moments' },
  },
  rights: {
    pay: { name: 'Pay', full: 'Trial shifts, payslips and the minimum wage', blurb: 'Trial shifts, payslips and minimum wage' },
    hours: { name: 'Hours', full: 'Breaks, holiday and sick pay', blurb: 'Breaks, holiday and being off sick' },
    contracts: { name: 'Contracts', full: 'Starting, changing and leaving a job', blurb: 'Starting, changing and leaving a job' },
  },
  routes: {
    choosing: { name: 'Choosing', full: 'Working out what suits you', blurb: "What suits you, not what's expected" },
    university: { name: 'University', full: 'University: what to ask, and what it costs', blurb: 'What to ask, and what it costs' },
    apprenticeships: { name: 'Apprenticeships', full: 'Apprenticeships: choosing one, and what you should get', blurb: 'Choosing one, and what you should get' },
    changing: { name: 'Changing', full: "When it isn't working out, or it's time for something new", blurb: "When it isn't working out" },
  },
  study: {
    revision: { name: 'Revision', full: 'Ways to revise that work', blurb: 'What works, and what only feels like it' },
    focus: { name: 'Focus', full: 'Getting started, phones and breaks', blurb: 'Getting started, phones and breaks' },
    notes: { name: 'Notes', full: 'Taking notes that you can use later', blurb: 'Ones that you can use later' },
    essays: { name: 'Essays', full: 'Planning an essay, and saying where things came from', blurb: 'Plan it, write it, and say who said it' },
    exams: { name: 'Exams', full: 'Nerves, sleep and the day itself', blurb: 'Nerves, sleep and the day itself' },
    talks: { name: 'Talks', full: 'Speaking to a class or a group', blurb: 'Speaking to a room' },
    ai: { name: 'AI', full: 'Using AI to learn, and the rules for coursework', blurb: 'Help that helps, and the rules' },
  },
  machines: {
    prompts: { name: 'Prompts', full: 'Asking AI so that you get a useful answer', blurb: 'Asking so that the answer is useful' },
    everyday: { name: 'Everyday', full: 'Using AI for everyday jobs: plans, emails, notes and forms', blurb: 'Plans, emails, notes and dull jobs' },
    answers: { name: 'Answers', full: 'When a chatbot sounds sure, and is wrong', blurb: 'When it sounds sure, and is wrong' },
    pictures: { name: 'Pictures', full: 'Pictures and videos that may not be real', blurb: 'What you can and can\'t tell by looking' },
    advice: { name: 'Advice', full: 'Asking AI about your health, your rights or your feelings', blurb: 'Health, rights, feelings and secrets' },
    limits: { name: 'Limits', full: 'What not to use AI for, and what to keep for yourself', blurb: 'What to keep for yourself' },
  },
  learning: {
    choosing: { name: 'Choosing', full: 'Choosing a skill that is worth your time', blurb: 'Which skill is worth your time' },
    practice: { name: 'Practice', full: 'Getting good at something: practice, feedback and getting stuck', blurb: 'Getting good, and getting unstuck' },
    proof: { name: 'Proof', full: 'Showing what you can do without a qualification', blurb: 'Showing what you can do' },
  },
  thinking: {
    deciding: { name: 'Deciding', full: 'Making a decision', blurb: 'Stuck, rushed or torn' },
    reasons: { name: 'Reasons', full: 'Good and bad arguments', blurb: 'Spot a weak argument' },
    goals: { name: 'Goals', full: 'Reaching a goal, and building a habit', blurb: 'From a wish to a habit' },
  },
  building: {
    planning: { name: 'Planning', full: 'Deciding what to make, and describing it to AI', blurb: 'Starting small, and saying it clearly' },
    testing: { name: 'Testing', full: 'Checking that it works, and trying to break it', blurb: 'Checking it works, and breaking it' },
    sharing: { name: 'Sharing', full: 'Putting it online safely: keys, passwords, privacy and cost', blurb: 'Keys, privacy and going live' },
  },
  learner: {
    licence: { name: 'Licence', full: 'Your provisional licence, your eyesight and your address', blurb: 'Getting one, and keeping it right' },
    lessons: { name: 'Lessons', full: 'Instructors, practising with family, and mistakes', blurb: 'Instructors, practice and mistakes' },
    theory: { name: 'Theory', full: 'The theory test: questions, hazard clips and extra help', blurb: 'Questions, clips and extra help' },
    test: { name: 'Test', full: 'The driving test: what happens, and what counts as a fault', blurb: 'What happens, and what counts' },
  },
  rules: {
    speed: { name: 'Speed', full: 'Speed limits, and what going faster costs', blurb: 'Limits, and what going faster costs' },
    gaps: { name: 'Gaps', full: 'Stopping distances, and the gap in front', blurb: 'Stopping, and the space in front' },
    junctions: { name: 'Junctions', full: 'Junctions, box junctions and turning right', blurb: 'Who goes first, and when to wait' },
    roundabouts: { name: 'Roundabouts', full: 'Roundabouts and mini-roundabouts: lanes and signals', blurb: 'Which lane, and which signal' },
    overtaking: { name: 'Overtaking', full: 'Overtaking, parked cars and merging', blurb: 'Passing, parked cars and merging' },
    motorways: { name: 'Motorways', full: 'Motorways and dual carriageways: joining, lanes and leaving', blurb: 'Joining, lanes and leaving' },
    parking: { name: 'Parking', full: 'Where you can stop, hills and reversing', blurb: 'Where you can stop, and reversing' },
    nations: { name: 'Nations', full: 'What changes in Scotland, Wales and Northern Ireland', blurb: 'What changes across the UK' },
  },
  signs: {
    shapes: { name: 'Shapes', full: 'What the shapes and colours of road signs mean', blurb: 'Reading a sign you have never seen' },
    lights: { name: 'Lights', full: 'Traffic lights, and when they fail', blurb: 'The order they change, and what to do' },
    markings: { name: 'Markings', full: 'Road markings: white lines, yellow lines and studs', blurb: 'What the lines are telling you' },
    signals: { name: 'Signals', full: 'Signals from drivers, the police and school crossing patrols', blurb: 'Arms, horns and flashing lights' },
  },
  people: {
    feet: { name: 'Walking', full: 'When you are the one on foot, on a bike or getting out of a car', blurb: 'When you are not the one driving' },
    crossings: { name: 'Crossings', full: 'Zebra, pelican, puffin, toucan, parallel and equestrian crossings', blurb: 'Every kind, and whose turn it is' },
    riders: { name: 'Riders', full: 'Cyclists, motorcyclists and horse riders', blurb: 'Bikes, motorbikes and horses' },
    giants: { name: 'Lorries', full: 'Lorries, buses, trams and emergency vehicles', blurb: 'Buses, trams and blue lights too' },
  },
  hazards: {
    looking: { name: 'Looking', full: 'Seeing a hazard early, and working out what comes next', blurb: 'Clues, and what comes next' },
    weather: { name: 'Weather', full: 'Rain, fog, ice, snow, wind and low sun', blurb: 'Rain, fog, ice and low sun' },
    night: { name: 'Night', full: 'Driving in the dark: headlights, and being dazzled', blurb: 'Headlights, and being dazzled' },
    country: { name: 'Country', full: 'Country roads: bends, narrow lanes and animals', blurb: 'Bends, narrow lanes and animals' },
    focus: { name: 'Focus', full: 'Phones, friends, tiredness, drink and drugs', blurb: 'Phones, friends, tiredness and drink' },
    temper: { name: 'Calm', full: 'Angry drivers, driving while upset, and panic at the wheel', blurb: 'Angry drivers, upset and panic' },
  },
  car: {
    checks: { name: 'Checks', full: 'Weekly checks: oil, coolant, lights and screen wash', blurb: 'Five minutes a week' },
    tyres: { name: 'Tyres', full: 'Tyres: tread, pressure and damage', blurb: 'Tread, pressure and damage' },
    warnings: { name: 'Warnings', full: 'Dashboard warning lights, brakes, and strange noises', blurb: 'What each light is telling you' },
    loads: { name: 'Loads', full: 'Passengers, children, pets and heavy things', blurb: 'Children, pets and heavy things' },
    electric: { name: 'Electric', full: 'Electric cars: charging, range and being quiet', blurb: 'Charging, range and being quiet' },
    costs: { name: 'Costs', full: 'What a car costs: insurance, tax, MOT, fuel and repairs', blurb: 'Insurance, tax, MOT and fuel' },
    buying: { name: 'Buying', full: 'Buying a used car, and using a garage', blurb: 'Used cars, and garages' },
  },
  trouble: {
    breakdowns: { name: 'Breakdowns', full: 'When the car stops, or you are first at a crash', blurb: 'When the car stops, or someone is hurt' },
    crashes: { name: 'Crashes', full: 'After a crash: details, insurance and the law', blurb: 'What to swap, and who to tell' },
    aid: { name: 'Injuries', full: 'First aid at the roadside: helmets, CPR and defibrillators', blurb: 'First aid until help comes' },
    rails: { name: 'Rails', full: 'Level crossings, trams and tunnels', blurb: 'Level crossings, trams and tunnels' },
  },
  health: {
    doctor: { name: 'Doctors', full: 'Signing up with a doctor, and being seen on your own', blurb: 'Signing up, and being seen alone' },
    pharmacy: { name: 'Pharmacy', full: 'What a pharmacist can treat, antibiotics, and what prescriptions cost', blurb: 'What they treat, and what it costs' },
    teeth: { name: 'Teeth', full: 'Dentists, toothache and braces', blurb: 'Dentists, toothache and braces' },
    senses: { name: 'Senses', full: 'Eyes and ears: loud music, headphones and eye tests', blurb: 'Loud music, and eye tests' },
    urgent: { name: 'Urgent', full: 'Where to go when it can\'t wait: 111, urgent treatment centres, A&E and 999', blurb: '111, A&E or 999?' },
  },
  kitchen: {
    storing: { name: 'Storing', full: 'Fridges, leftovers and raw meat', blurb: 'Fridges, leftovers and raw meat' },
    dates: { name: 'Dates', full: 'Use by, best before and freezing', blurb: 'Use by, best before and freezing' },
    cooking: { name: 'Cooking', full: 'Cooking meat safely, clean hands, and pan fires', blurb: 'Is it done, and is it safe?' },
  },
  house: {
    damp: { name: 'Damp', full: 'Damp and mould: what causes it, and whose job it is', blurb: 'What causes it, and whose job it is' },
    gas: { name: 'Gas', full: 'Gas leaks and carbon monoxide', blurb: 'Leaks, and the gas you can\'t smell' },
    fire: { name: 'Fire', full: 'Smoke alarms, sockets, batteries and a way out', blurb: 'Alarms, sockets and batteries' },
    cleaning: { name: 'Cleaning', full: 'Cleaning safely: bleach, labels and accidents', blurb: 'Bleach, labels and accidents' },
    pests: { name: 'Pests', full: 'Bedbugs, mice and who has to deal with them', blurb: 'Bedbugs, mice, and who pays' },
  },
  travel: {
    passport: { name: 'Passports', full: 'Passports: dates, names and websites that overcharge', blurb: 'Dates, names and costly websites' },
    cover: { name: 'Insurance', full: 'Travel insurance, and the free health card', blurb: 'What it covers, and what it doesn\'t' },
    abroad: { name: 'Abroad', full: 'Theft, drinks and medicine in another country', blurb: 'Theft, drinks and medicine' },
  },
  law: {
    stops: { name: 'Stops', full: 'Being stopped or searched by the police, and knives', blurb: 'Questions, searches and knives' },
    arrest: { name: 'Arrest', full: 'Being arrested: a free solicitor, being under 18, and complaining', blurb: 'A free solicitor, and your rights' },
    voice: { name: 'Voice', full: 'Being heard between elections: councillors, petitions and protest', blurb: 'Councils, petitions and marches' },
  },
  planet: {
    energy: { name: 'Energy', full: 'What uses the most at home, and how to read a bill', blurb: 'What uses the most, and the bill' },
    waste: { name: 'Waste', full: 'Mending, recycling, and where batteries go', blurb: 'Mend it, recycle it, or bin it' },
    climate: { name: 'Climate', full: 'The climate: what\'s happening, what helps, and green adverts', blurb: 'What\'s happening, and what helps' },
  },
  better: {
    first: { name: 'Solo', full: 'Your first two years after passing', blurb: 'Your first two years after passing' },
    aware: { name: 'Awareness', full: 'Advanced driving: saying what you see, and learning from near misses', blurb: 'Saying what you see, and looking back' },
    smooth: { name: 'Smooth', full: 'Driving smoothly, and using less fuel', blurb: 'Less fuel, less wear, less stress' },
    trips: { name: 'Trips', full: 'Long drives, sat navs and driving abroad', blurb: 'Long drives, sat navs and abroad' },
  },
  facts: {
    sources: { name: 'Sources', full: 'Finding out who is behind it', blurb: 'Who is behind it, and who agrees' },
    sharing: { name: 'Sharing', full: 'What to check before you pass something on', blurb: 'What to check before you pass it on' },
    numbers: { name: 'Numbers', full: 'Risks, surveys and charts in the news', blurb: 'Risks, surveys and charts' },
    theories: { name: 'Theories', full: 'Conspiracy theories, and people who believe them', blurb: 'Secret plots, and people who believe them' },
  },
  influence: {
    ads: { name: 'Adverts', full: 'Adverts that don\'t look like adverts', blurb: 'The ones that don\'t look like it' },
    feeds: { name: 'Feeds', full: 'How a feed chooses, and how to change it', blurb: 'How it chooses, and how to change it' },
    nudges: { name: 'Nudges', full: 'Countdown clocks, free trials and other pushy design', blurb: 'Countdowns, free trials and ticked boxes' },
    reviews: { name: 'Reviews', full: 'Reviews: fake ones, paid ones and useful ones', blurb: 'Fake ones, paid ones and useful ones' },
  },
  starting: {
    ideas: { name: 'Ideas', full: 'Finding an idea people would pay for', blurb: 'Problems people want solved' },
    testing: { name: 'Testing', full: 'Finding out if people want it before you spend', blurb: 'Finding out before you spend' },
    pricing: { name: 'Pricing', full: 'Costs, profit and charging enough', blurb: 'Costs, profit and charging enough' },
    funding: { name: 'Funding', full: 'Paying for it: starting small, loans, grants and investors', blurb: 'Starting small, loans and grants' },
  },
  running: {
    selling: { name: 'Selling', full: 'Telling people about it, honestly', blurb: 'Telling people about it, honestly' },
    service: { name: 'Service', full: 'Refunds, delays and keeping your word', blurb: 'Refunds, delays and keeping your word' },
    records: { name: 'Records', full: 'Money in, money out and tax', blurb: 'Money in, money out and tax' },
    rules: { name: 'Rules', full: "Registering, food, customers' details and other people's work", blurb: "Registering, food and other people's work" },
  },
  lasting: {
    partners: { name: 'Partners', full: 'Working with friends, and agreeing who does what', blurb: 'Friends, and who does what' },
    setbacks: { name: 'Setbacks', full: 'Slow months, bad reviews and knowing when to stop', blurb: 'Slow months, and knowing when to stop' },
    time: { name: 'Time', full: 'Fitting it round school, work and rest', blurb: 'Fitting it round school, work and rest' },
  },
  'parent-newborn': {
    safety: { name: 'Safety', full: 'Health and safety', blurb: 'Safer sleep, crying and a high temperature' },
    bonding: { name: 'Bonding', full: 'Bonding and how parents are coping', blurb: 'Slow bonds, low moods and partners' },
    care: { name: 'Feeding', full: 'Feeding and health checks', blurb: 'Feeding, vaccinations and check-ups' },
  },
  'parent-baby': {
    safety: { name: 'Safety', full: 'Preventing accidents', blurb: 'Falls, choking, hot drinks and car seats' },
    connection: { name: 'Attachment', full: 'Attachment and connection', blurb: 'Goodbyes, strangers and phones' },
    growing: { name: 'Milestones', full: 'Development and milestones', blurb: 'Crawling, first foods and teething' },
  },
  'parent-toddler': {
    safety: { name: 'Safety', full: 'Preventing accidents', blurb: 'Batteries, water, cords and getting lost' },
    feelings: { name: 'Feelings', full: 'Emotional wellbeing', blurb: 'Tantrums, fears and a new baby' },
    growing: { name: 'Milestones', full: 'Development and milestones', blurb: 'Potty, talking, food and teeth' },
    values: { name: 'Behaviour', full: 'Behaviour and character', blurb: 'Biting, sharing and saying sorry' },
  },
  'parent-preschool': {
    safety: { name: 'Safety', full: 'Safety and body safety', blurb: 'Bodies, roads, getting lost and the sun' },
    feelings: { name: 'Feelings', full: 'Emotional wellbeing', blurb: 'Loss, moving and starting school' },
    growing: { name: 'Milestones', full: 'Development and milestones', blurb: 'Screens, bedtimes and dummies' },
    values: { name: 'Behaviour', full: 'Behaviour and character', blurb: 'Fibs, loud questions and taking things' },
  },
  'parent-school': {
    safety: { name: 'Safety', full: 'Safety, online and out alone', blurb: 'First phones, gaming and going out alone' },
    feelings: { name: 'Feelings', full: 'Emotional wellbeing', blurb: 'Worries, loss and separation' },
    growing: { name: 'Milestones', full: 'Development and learning', blurb: 'Reading, puberty and sleepovers' },
    values: { name: 'Behaviour', full: 'Behaviour and character', blurb: 'Bullying, lies and pocket money' },
  },
  'parent-teen': {
    safety: { name: 'Safety', full: 'Safety, online and out with friends', blurb: 'Parties, vapes, images and blackmail' },
    feelings: { name: 'Feelings', full: 'Mental health and identity', blurb: 'Self-harm, coming out and heartbreak' },
    growing: { name: 'Milestones', full: 'School, results and growing up', blurb: 'School, results and different paths' },
    values: { name: 'Trust', full: 'Privacy, influence and responsibility', blurb: 'Privacy, influencers and mistakes' },
  },
  'parent-adoption': {
    identity: { name: 'Identity', full: 'Identity and their story', blurb: 'Telling their story, and birth family' },
    belonging: { name: 'Belonging', full: 'Early trauma and belonging', blurb: 'Early harm, and feeling part of the family' },
  },
  'parent-you': {
    support: { name: 'Support', full: 'Support and self-care', blurb: 'Accepting help and letting go of comparison' },
    repair: { name: 'Repair', full: 'Conflict and repair', blurb: 'Shouting, arguing and co-parenting' },
  },
  racism: {
    everyday: { name: 'Remarks', full: 'Everyday racism', blurb: 'On the bus, at a party and round the table' },
    online: { name: 'Online', full: 'Online abuse', blurb: 'Memes, comments and games' },
    work: { name: 'Work', full: 'Discrimination at work', blurb: 'Names, CVs and customers' },
    family: { name: 'Family', full: 'Children and colourism', blurb: 'What children hear, and repeat' },
  },
  sexism: {
    roles: { name: 'Roles', full: 'Who does what: everyday sexism', blurb: 'Who carries, who cooks, and who decides' },
    boys: { name: 'Boys', full: 'What boys and men are told', blurb: '"Man up", and the men in your feed' },
    work: { name: 'Work', full: 'Sexism at work: interviews, pay and meetings', blurb: 'Interviews, pay and being heard' },
  },
  faith: {
    asking: { name: 'Asking', full: 'Talking about religion and belief', blurb: 'What to say, and what not to guess' },
    practice: { name: 'Practice', full: 'Fasting, clothes, prayer and festivals', blurb: 'Fasting, clothes and time to pray' },
  },
  lgbt: {
    telling: { name: 'Telling', full: 'When a friend comes out to you', blurb: 'When a friend tells you something' },
    words: { name: 'Words', full: 'Words and questions that hurt', blurb: 'What to say when you hear it' },
    you: { name: 'You', full: 'If it is you: telling people, and staying safe', blurb: 'Your news, your time, your way' },
  },
  disability: {
    adjustments: { name: 'Adjustments', full: 'Reasonable adjustments in exams, interviews and work', blurb: 'In exams, interviews and at work' },
    access: { name: 'Access', full: 'Offering help, hidden disabilities and planning together', blurb: 'Offering help, and planning together' },
  },
};

/** Where a module is read: '/spaces/parenting/newborn/safety/'. */
export const modulePath = (set: SetId, module: string) => `/spaces/${sets[set].space}/${groupSlug(set)}/${module}/`;

/** A group's part of the address, and its heading's id on its space's page. */
export const groupSlug = (set: SetId) => set.replace(/^parent-/, '');

// How an answer is judged. Real situations are rarely just right or wrong,
// so there is a middle step, and every answer comes with its reason.
// The mark is shown next to the label so the verdict never depends on colour alone.
export const calls = {
  best: { label: 'Good call', mark: '✓' },
  okay: { label: 'Could be better', mark: '~' },
  risky: { label: 'Not the best call', mark: '!' },
} as const;

export type Call = keyof typeof calls;
