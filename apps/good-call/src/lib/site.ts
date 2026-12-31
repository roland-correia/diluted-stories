import type { SpaceId } from './spaces';

export const SITE_NAME = 'Good Call';
export const TAGLINE = 'Practise the call before it counts.';
export const DESCRIPTION =
  'Short, realistic situations on relationships, money, work, parenting and equality. Choose what you would do, then see why each choice helps or harms. No timer and no account.';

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
  consent: { name: 'Consent', full: 'Consent, sex and sexual health', blurb: 'What a real yes sounds like', space: 'relationships' },
  dating: { name: 'Dating', full: 'Dating, apps and meeting up', blurb: 'Messages, apps and first dates', space: 'relationships' },
  online: { name: 'Online', full: 'Privacy, nudes, feeds and fakes', blurb: 'Privacy, nudes and feeds', space: 'relationships' },
  respect: { name: 'Respect', full: 'Harassment, and speaking up among friends', blurb: 'Speaking up among friends', space: 'relationships' },
  porn: { name: 'Porn', full: 'Pornography, habits and relationships', blurb: 'What it leaves out', space: 'relationships' },
  // Money
  budgeting: { name: 'Budgeting', full: 'Planning, borrowing, debt and saving', blurb: 'Plan, borrow and save', space: 'money' },
  renting: { name: 'Renting', full: 'Renting a home in England: finding one, living there and leaving', blurb: 'Your home, and your rights', space: 'money' },
  scams: { name: 'Scams', full: 'Scams, and what to do if it happens', blurb: 'Spot them and stop them', space: 'money' },
  earning: { name: 'Schemes', full: 'Earning money: get-rich-quick schemes, fake jobs and exploitation', blurb: 'Get rich quick, and fake jobs', space: 'money' },
  // Career
  interview: { name: 'Interviews', full: 'Interview skills', blurb: 'What to say, and how', space: 'work' },
  'work-tests': { name: 'Assessments', full: "Employers' tests and judgement questions", blurb: "Employers' online tests", space: 'work' },
  administrator: { name: 'Office', full: 'Office and administration', blurb: 'Working in an office', space: 'work' },
  'customer-service': { name: 'Customers', full: 'Customer service', blurb: 'Staying calm and helping', space: 'work' },
  rights: { name: 'Rights', full: 'Your rights at work: pay, breaks, holiday, sick pay and contracts', blurb: 'Pay, breaks and contracts', space: 'work' },
  study: { name: 'Study', full: 'Studying: revision, focus, exams and AI', blurb: 'Revise, focus and sit exams', space: 'work' },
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
  },
  online: {
    privacy: { name: 'Privacy', full: 'Secrets, screenshots and photos', blurb: 'Secrets, screenshots and other people\'s photos', strand: 'relationships' },
    location: { name: 'Location', full: 'Strangers, maps and location sharing', blurb: 'Who can see where you are', strand: 'relationships' },
    nudes: { name: 'Nudes', full: 'Nudes, sexting, sextortion and the law', blurb: 'Being asked, being threatened and getting help', strand: 'relationships' },
    feeds: { name: 'Feeds', full: 'Feeds, influencers, streaks and screen time', blurb: 'Influencers, comparison and switching off', strand: 'relationships' },
    fakes: { name: 'Fakes', full: 'Deepfakes, nudify apps and AI companions', blurb: 'Copied voices, fake pictures and AI friends', strand: 'relationships' },
  },
  respect: {
    harassment: { name: 'Harassment', full: 'Street harassment', blurb: 'Comments, staring and giving people space', strand: 'relationships' },
    mates: { name: 'Mates', full: 'Speaking up among friends', blurb: 'What to say when a mate crosses the line', strand: 'relationships' },
  },
  porn: {
    reality: { name: 'Reality', full: 'Porn and real life', blurb: 'What porn leaves out', strand: 'sex' },
    habits: { name: 'Habits', full: 'Changing a porn habit', blurb: 'Cutting back, slips and getting help', strand: 'sex' },
    sites: { name: 'Sites', full: 'Adult sites, age checks and illegal content', blurb: 'Age checks, scams and what to report', strand: 'sex' },
    couples: { name: 'Couples', full: 'Porn in a relationship', blurb: 'Talking about it with a partner', strand: 'sex' },
  },
  budgeting: {
    planning: { name: 'Planning', full: 'Making a budget', blurb: 'Where money goes, and a plan that lasts' },
    borrowing: { name: 'Borrowing', full: 'Loans, credit cards and buy now, pay later', blurb: 'Pay in three, loans and loan sharks' },
    debt: { name: 'Debt', full: 'Dealing with debt, and free advice', blurb: 'Unopened letters, and what to pay first' },
    saving: { name: 'Saving', full: 'Starting to save, and keeping it safe', blurb: 'Starting small, and for a bad day' },
  },
  renting: {
    finding: { name: 'Finding', full: 'Finding a place, and what you can be asked to pay', blurb: 'What you can be asked for' },
    living: { name: 'Living', full: 'Repairs, visits, bills and rent rises', blurb: 'Repairs, visits, bills and rent rises' },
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
    riches: { name: 'Riches', full: 'Get-rich-quick, trading courses and pyramid schemes', blurb: 'Trading courses and guaranteed returns' },
    jobs: { name: 'Jobs', full: 'Fake jobs', blurb: 'Upfront fees and offers with no interview' },
    exploitation: { name: 'Exploitation', full: 'Money mules, county lines and debts', blurb: 'Easy money, favours and debts that are traps' },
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
  study: {
    revision: { name: 'Revision', full: 'Ways to revise that work', blurb: 'What works, and what only feels like it' },
    focus: { name: 'Focus', full: 'Getting started, phones and breaks', blurb: 'Getting started, phones and breaks' },
    exams: { name: 'Exams', full: 'Nerves, sleep and the day itself', blurb: 'Nerves, sleep and the day itself' },
    ai: { name: 'AI', full: 'Using AI to learn, and the rules for coursework', blurb: 'Help that helps, and the rules' },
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
