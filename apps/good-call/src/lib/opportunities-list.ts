// What an opportunity is, and the ones a person chose. Kept apart from opportunities.ts so
// the finder (finder/find.ts) and the app's checks can read them on their own.
//
// Each one below was read on the organisation's own page on the day in `checked`, and links
// straight to it: no recruiters and no job boards. The finder reads every page again each
// day, and drops one that has closed, gone, or changed its deadline.

export const KINDS = {
  job: 'Jobs',
  training: 'Apprenticeships',
  volunteering: 'Volunteering',
  experience: 'Experience',
  voice: 'Panels',
} as const;
export type Kind = keyof typeof KINDS;

/** Where in the UK, to narrow the list by. */
export const AREAS = {
  london: 'London',
  'south-east': 'South East',
  'south-west': 'South West',
  east: 'East of England',
  'east-midlands': 'East Midlands',
  'west-midlands': 'West Midlands',
  yorkshire: 'Yorkshire',
  'north-west': 'North West',
  'north-east': 'North East',
  wales: 'Wales',
  scotland: 'Scotland',
  'northern-ireland': 'Northern Ireland',
  uk: 'Online or UK-wide',
} as const;
export type Area = keyof typeof AREAS;

/** Kinds of work, to narrow the list by. */
export const WORKS = {
  nature: 'Animals and nature',
  creative: 'Arts and media',
  building: 'Building and trades',
  digital: 'Computing and data',
  engineering: 'Engineering',
  food: 'Food and hotels',
  beauty: 'Hair and beauty',
  health: 'Health and care',
  office: 'Office and finance',
  public: 'Public services',
  sales: 'Sales and customers',
  children: 'Schools and children',
  transport: 'Transport',
} as const;
export type Work = keyof typeof WORKS;

export interface Opportunity {
  id: string;
  kind: Kind;
  title: string;
  org: string;
  place: string;
  area: Area;
  /** Hours or dates: "Part-time, 22.5 hours a week". */
  when: string;
  /** Pay, or what is provided. */
  pay: string;
  /** Who it is for, and anything that would rule someone out. */
  who: string;
  /** The first moment applications are accepted, if that is still to come. */
  opens?: string;
  /** The last moment to apply, with its UK offset. */
  closes: string;
  /** The deadline in words, as the organisation gives it. */
  deadline: string;
  url: string;
  /** Shown to this age and over (src/lib/ages.ts). */
  minAge: number;
  /** The day its page was last read. */
  checked: string;
  /** Its kind of work, when whoever posted it says. */
  work?: Work;
}

/** What the page tells us, row by row. A row that would only say to look at the page is left out: the link is right there. */
export const factsOf = (o: Pick<Opportunity, 'when' | 'pay' | 'who'>): [string, string][] =>
  (
    [
      ['When', o.when],
      ['Pay', o.pay],
      ['Who', o.who],
    ] as [string, string][]
  ).filter(([, words]) => !/^(?:See the page|Hours are on the page|Who can apply is on the page)$/.test(words));

// The first that fits, by the job's name and then by who it is with: an accounts assistant at a
// theatre is office work, and an usher there is in the arts.
const BY_TITLE: [RegExp, Work][] = [
  [/\b(?:chef|cook|kitchen|catering|caf[eé]|barista|waiter|waiting|food|housekeep\w*|hospitality)/i, 'food'],
  [/\b(?:teaching|teacher|learning support|classroom|midday|lunchtime|nursery|early years|playwork\w*|school|children|exam|invigilators?|tutors?)\b/i, 'children'],
  [/\b(?:account(?:s|ant|ing)|finance|payroll|hr|human resources|admin(?:istrat\w+)?|receptionist|secretary|office|business (?:services|support)|clerk|governance|trustees?)\b/i, 'office'],
  [/\b(?:data|digital|software|web|ict|it|developer|cyber)\b/i, 'digital'],
  [/\b(?:marketing|fundrais\w+|sales|retail|shop|membership|customer|visitor|box office|partnerships?|supporter)\b/i, 'sales'],
  [/\b(?:electrician|joiner|carpenter|plumber|builder|maintenance|facilities|caretaker|site|premises|cleaner|cleaning)\b/i, 'building'],
  [/\b(?:ecolog\w+|rangers?|garden\w*|forest\w*|wildlife|conservation|nature|peatland|land|farm\w*|river|marine|woodland|species)\b/i, 'nature'],
  [/\b(?:nurse|nursing|care|carer|health|dental|pharmacy)\b/i, 'health'],
  [/\b(?:driver|transport|logistics|warehouse)\b/i, 'transport'],
  [/\b(?:engineer\w*|mechanic|manufactur\w+)\b/i, 'engineering'],
];
const BY_ORG: [RegExp, Work][] = [
  [/\b(?:theatre|opera|museum|gallery|galleries|arts?|playhouse|dance|ballet|music|academy|creative|cathedral|castle|abbey|film|library|libraries|stage|orchestra)\b/i, 'creative'],
  [/\b(?:wildlife|national park|garden|nature|woodland|zoo|farm|landscapes?|rivers?)\b/i, 'nature'],
  [/\b(?:school|college|nursery)\b/i, 'children'],
];
/** What kind of work it is, for the ones that don't say. */
export const workOf = (o: Pick<Opportunity, 'title' | 'org' | 'work'>): Work =>
  o.work ?? BY_TITLE.find(([words]) => words.test(o.title))?.[1] ?? BY_ORG.find(([words]) => words.test(o.org))?.[1] ?? 'public';

/** Whether an opportunity is in, or open to, a part of the UK. Anything online or UK-wide is open to them all. */
export const isIn = (o: Pick<Opportunity, 'area'>, area: Area | '') => !area || o.area === area || o.area === 'uk';

/** Two of the government's own services, named wherever their listings are shown. */
const SERVICES = [
  { what: 'School jobs', name: 'Teaching Vacancies', url: 'https://teaching-vacancies.service.gov.uk/' },
  { what: 'Apprenticeships', name: 'Find an apprenticeship', url: 'https://www.findapprenticeship.service.gov.uk/' },
];
/** Those with something in this list. */
export const servicesIn = (list: Pick<Opportunity, 'url'>[]) => SERVICES.filter(({ url }) => list.some((o) => o.url.startsWith(url)));
export const isOnGovUk = (o: Pick<Opportunity, 'url'>) => servicesIn([o]).length > 0;

const checked = '2026-12-30';

/** Found and read by a person. */
export const chosen: Opportunity[] = [
  {
    id: 'derby-production-placement',
    kind: 'job',
    title: 'Paid production placement',
    org: 'Derby Theatre',
    place: 'Derby',
    area: 'east-midlands',
    when: 'About 37.5 hours a week',
    pay: '£12.71 an hour',
    who: 'Ages 18 to 25',
    closes: '2027-01-04T23:59:00+00:00',
    deadline: 'Monday 4 January 2027',
    url: 'https://derbytheatre.co.uk/job/paid-production-placements-connections-2027-at-derby-theatre/',
    minAge: 18,
    checked,
  },
  {
    id: 'lifeworks-activities',
    kind: 'job',
    title: 'Activities support worker',
    org: 'Lifeworks, a learning disability charity',
    place: 'Dartington, Devon',
    area: 'south-west',
    when: 'Full-time, 35 hours a week',
    pay: '£24,570 a year',
    who: 'The charity is a Disability Confident Leader',
    closes: '2027-01-07T23:59:00+00:00',
    deadline: 'Thursday 7 January 2027',
    url: 'https://lifeworks-uk.org/work-for-lifeworks/vacancies/',
    minAge: 18,
    checked,
  },
  {
    id: 'the-met-bury',
    kind: 'experience',
    title: 'Work experience week at an arts venue',
    org: 'The Met, Bury',
    place: 'Bury, Greater Manchester',
    area: 'north-west',
    when: '21 to 25 June 2027',
    pay: 'Unpaid work experience',
    who: 'Under-18s',
    closes: '2027-01-08T23:59:00+00:00',
    deadline: 'Friday 8 January 2027',
    url: 'https://themet.org.uk/about/jobs/work-experience/',
    minAge: 13,
    checked,
  },
  {
    id: 'garsington-stage-trainee',
    kind: 'job',
    title: 'Stage technician (trainee)',
    org: 'Garsington Opera',
    place: 'Wormsley estate, Chiltern Hills',
    area: 'south-east',
    when: 'For the 2027 season',
    pay: 'Paid; see the page',
    who: 'You need the right to work in the UK',
    closes: '2027-01-10T23:00:00+00:00',
    deadline: 'Sunday 10 January 2027, 11pm',
    url: 'https://garsingtonopera.org/about/jobs/',
    minAge: 18,
    checked,
  },
  {
    id: 'garsington-box-office',
    kind: 'job',
    title: 'Box office and membership assistant',
    org: 'Garsington Opera',
    place: 'Wormsley estate, Chiltern Hills',
    area: 'south-east',
    when: 'Hours are on the page',
    pay: '£26,775 a year',
    who: 'Open to anyone who meets the job description',
    closes: '2027-01-10T23:59:00+00:00',
    deadline: 'Sunday 10 January 2027',
    url: 'https://garsingtonopera.org/about/jobs/',
    minAge: 18,
    checked,
  },
  {
    id: 'skokholm-volunteer',
    kind: 'volunteering',
    title: 'Long-term island volunteer',
    org: 'Wildlife Trust of South and West Wales',
    place: 'Skokholm Island, Pembrokeshire',
    area: 'wales',
    when: '29 March to 2 July, or 2 July to 1 October 2027',
    pay: 'Your own room and training; you bring your own food',
    who: 'For people who can spend about three months on the island',
    closes: '2027-01-10T23:59:00+00:00',
    deadline: 'Sunday 10 January 2027, midnight',
    url: 'https://www.welshwildlife.org/volunteering-opportunities/skokholm-island-long-term-volunteering-2027',
    minAge: 18,
    checked,
  },
  {
    id: 'derby-sound',
    kind: 'job',
    title: 'Sound technician',
    org: 'Derby Theatre',
    place: 'Derby',
    area: 'east-midlands',
    when: 'Full-time, 39 hours a week',
    pay: '£27,929 to £31,033 a year',
    who: 'Disabled applicants who meet the essential criteria are guaranteed an interview',
    closes: '2027-01-17T23:59:00+00:00',
    deadline: 'Sunday 17 January 2027',
    url: 'https://derbytheatre.co.uk/job/sound-technician-2/',
    minAge: 18,
    checked,
  },
  {
    id: 'garsington-work-experience',
    kind: 'experience',
    title: 'Work experience week at an opera festival',
    org: 'Garsington Opera',
    place: 'Wormsley estate, Chiltern Hills',
    area: 'south-east',
    when: '5 to 9 July 2027',
    pay: 'Work experience; see the page for costs covered',
    who: 'Ages 16 to 19',
    closes: '2027-01-17T23:59:00+00:00',
    deadline: 'Sunday 17 January 2027',
    url: 'https://garsingtonopera.org/about/jobs/',
    minAge: 16,
    checked,
  },
  {
    id: 'skomer-volunteer',
    kind: 'volunteering',
    title: 'Long-term and seabird volunteers',
    org: 'Wildlife Trust of South and West Wales',
    place: 'Skomer Island, Pembrokeshire',
    area: 'wales',
    when: 'The 2027 season',
    pay: 'A £400 bursary when you hand in your report',
    who: 'Ages 18 and over',
    opens: '2027-01-04T00:00:00+00:00',
    closes: '2027-01-17T23:59:00+00:00',
    deadline: 'Sunday 17 January 2027',
    url: 'https://www.welshwildlife.org/volunteering-opportunities/skomer-island-long-term-volunteering',
    minAge: 18,
    checked,
  },
  {
    id: 'buxton-fundraising',
    kind: 'job',
    title: 'Project and fundraising administrator',
    org: 'Buxton Civic Association',
    place: "Poole's Cavern, Buxton",
    area: 'east-midlands',
    when: 'Part-time, 22.5 hours a week, for 18 months',
    pay: '£16,200 to £17,400 a year for these hours',
    who: 'No experience of heritage work needed',
    closes: '2027-01-18T12:00:00+00:00',
    deadline: 'Monday 18 January 2027, 12 noon',
    url: 'https://buxtoncivicassociation.org.uk/recruitment/',
    minAge: 18,
    checked,
  },
  {
    id: 'buxton-producer',
    kind: 'job',
    title: 'Heritage engagement and experience producer',
    org: 'Buxton Civic Association',
    place: 'Buxton',
    area: 'east-midlands',
    when: '30 hours a week',
    pay: 'About £24,800 a year for these hours',
    who: 'Open to anyone who meets the job description',
    closes: '2027-01-19T12:00:00+00:00',
    deadline: 'Tuesday 19 January 2027, 12 noon',
    url: 'https://buxtoncivicassociation.org.uk/recruitment/',
    minAge: 18,
    checked,
  },
  {
    id: 'kings-foundation-craft',
    kind: 'training',
    title: 'Building craft and conservation programme',
    org: "The King's Foundation",
    place: 'Dumfries House, Ayrshire, and Highgrove, Gloucestershire',
    area: 'uk',
    when: 'July 2027 to March 2028',
    pay: 'Course fees paid, and a bursary of £1,500 a month',
    who: 'Not for beginners: you need experience in your craft, and to meet the residence rules on the page',
    closes: '2027-01-29T23:59:00+00:00',
    deadline: 'Friday 29 January 2027',
    url: 'https://kings-foundation.org/study/building-craft-programme/',
    minAge: 18,
    checked,
  },
  {
    id: 'lifeworks-volunteer',
    kind: 'volunteering',
    title: 'Volunteer, or join the board as treasurer',
    org: 'Lifeworks, a learning disability charity',
    place: 'Dartington, Devon',
    area: 'south-west',
    when: 'See the page for each role',
    pay: 'Volunteer roles',
    who: 'The charity is a Disability Confident Leader',
    closes: '2027-01-31T23:59:00+00:00',
    deadline: 'Sunday 31 January 2027',
    url: 'https://lifeworks-uk.org/work-for-lifeworks/vacancies/',
    minAge: 18,
    checked,
  },
  {
    id: 'york-physics',
    kind: 'experience',
    title: 'Physics and engineering work experience',
    org: 'University of York',
    place: 'Online for four days, in York on the Friday',
    area: 'yorkshire',
    when: '26 to 30 July 2027',
    pay: 'Work experience',
    who: 'Year 12 students',
    closes: '2027-01-31T23:59:00+00:00',
    deadline: 'Sunday 31 January 2027',
    url: 'https://www.york.ac.uk/physics-engineering-technology/outreach/sixthform/work-experience/',
    minAge: 16,
    checked,
  },
  {
    id: 'rwa-youth-panel',
    kind: 'voice',
    title: 'Youth advisory panel (paid)',
    org: 'Royal West of England Academy',
    place: 'Bristol',
    area: 'south-west',
    when: 'Nine meetings, 6pm to 8pm, from February 2027 to March 2028',
    pay: 'A fee for attending, and help with travel',
    who: 'Ages 18 to 25. No experience needed.',
    closes: '2027-02-01T10:00:00+00:00',
    deadline: 'Monday 1 February 2027, 10am',
    url: 'https://www.rwa.org.uk/products/youth',
    minAge: 18,
    checked,
  },
  {
    id: 'heritage-crafts-bursary',
    kind: 'training',
    title: 'Training bursary for a traditional craft',
    org: 'Heritage Crafts',
    place: 'UK',
    area: 'uk',
    when: 'You choose the training',
    pay: 'Up to £4,000 towards training',
    who: 'People starting out, or early in learning a craft, who need financial help to train',
    closes: '2027-02-17T17:00:00+00:00',
    deadline: 'Wednesday 17 February 2027, 5pm',
    url: 'https://heritagecrafts.org.uk/opportunities/training-bursaries/',
    minAge: 18,
    checked,
  },
  {
    id: 'ral-work-experience',
    kind: 'experience',
    title: 'Science and technology work experience',
    org: 'STFC Rutherford Appleton Laboratory',
    place: 'Harwell, Oxfordshire',
    area: 'south-east',
    when: 'Between 28 June and 23 July 2027',
    pay: 'Work experience',
    who: 'Years 10 to 13',
    opens: '2027-01-29T00:00:00+00:00',
    closes: '2027-02-28T23:59:00+00:00',
    deadline: 'Sunday 28 February 2027',
    url: 'https://stfc-workexperience.co.uk/applyral/',
    minAge: 13,
    checked,
  },
  {
    id: 'sutton-trust-summer',
    kind: 'training',
    title: 'UK summer schools at universities',
    org: 'The Sutton Trust',
    place: 'Universities across the UK',
    area: 'uk',
    when: 'June to August 2027',
    pay: 'See the page for what is covered',
    who: 'Read who can apply first. Cambridge closes earlier, on 11 February.',
    opens: '2027-01-11T00:00:00+00:00',
    closes: '2027-03-04T12:00:00+00:00',
    deadline: 'Thursday 4 March 2027, midday',
    url: 'https://summerschools.suttontrust.com/how-to-apply/',
    minAge: 16,
    checked,
  },
  {
    id: 'met-office',
    kind: 'experience',
    title: 'Work experience with the content team',
    org: 'Met Office',
    place: 'Exeter; an online programme is open to all',
    area: 'uk',
    when: '7 to 9 July 2027 in person',
    pay: 'Work experience',
    who: 'Ages 13 to 18 online. You finish the online programme before applying to go in person.',
    closes: '2027-03-15T23:59:00+00:00',
    deadline: 'Monday 15 March 2027',
    url: 'https://careers.metoffice.gov.uk/early-careers/work-experience',
    minAge: 13,
    checked,
  },
  {
    id: 'rwa-work-experience',
    kind: 'experience',
    title: 'Work experience in an art gallery',
    org: 'Royal West of England Academy',
    place: 'Bristol',
    area: 'south-west',
    when: 'Dates are on the page',
    pay: 'Work experience',
    who: 'Years 10 to 12',
    opens: '2027-01-25T00:00:00+00:00',
    closes: '2027-04-04T23:59:00+01:00',
    deadline: 'Sunday 4 April 2027',
    url: 'https://www.rwa.org.uk/products/youth',
    minAge: 13,
    checked,
  },
  {
    id: 'savio-house',
    kind: 'volunteering',
    title: 'Live-in volunteer at a youth retreat centre',
    org: 'Savio House, a Catholic retreat centre',
    place: 'Bollington, Cheshire',
    area: 'north-west',
    when: 'Live in, from early September to July',
    pay: 'Room, food and £50 a week',
    who: 'Ages 18 and over. Sharing the Catholic faith is part of the role.',
    closes: '2027-06-30T23:59:00+01:00',
    deadline: 'Wednesday 30 June 2027',
    url: 'https://www.saviohouse.org.uk/volunteering',
    minAge: 18,
    checked,
  },
  {
    id: 'south-downs-work-experience',
    kind: 'experience',
    title: 'Work experience week in a National Park',
    org: 'South Downs National Park Authority',
    place: 'Brighton, or Midhurst in West Sussex',
    area: 'south-east',
    when: '28 June to 2 July in Brighton, or 5 to 9 July in Midhurst',
    pay: 'Work experience',
    who: 'Ages 15 and over',
    closes: '2027-02-14T23:59:00+00:00',
    deadline: 'Sunday 14 February 2027',
    url: 'https://www.southdowns.gov.uk/national-park-authority/our-people/careers/work-experience/',
    minAge: 13,
    checked: '2026-12-31',
  },
  {
    id: 'wiltshire-creative-careers-week',
    kind: 'experience',
    title: 'Creative Careers Week at a theatre',
    org: 'Wiltshire Creative',
    place: 'Salisbury',
    area: 'south-west',
    when: 'Monday 5 to Friday 9 July, 10am to 4pm',
    pay: 'Work experience',
    who: 'Ages 14 to 19',
    // Its page says "Sun 31st Jan 2027 12:00am", so the day before is the last safe one.
    closes: '2027-01-30T23:59:00+00:00',
    deadline: 'Saturday 30 January 2027',
    url: 'https://www.wiltshirecreative.co.uk/jobs/creative-careers-week',
    minAge: 13,
    checked: '2026-12-31',
  },
  {
    id: 'frome-town-council-economic-development-and-regeneration-lead-270118',
    kind: 'job',
    title: 'Economic Development & Regeneration Lead',
    org: 'Frome Town Council',
    place: 'Frome, Somerset',
    area: 'south-west',
    when: 'Full-time, 37 hours a week',
    pay: '£37,563 a year',
    who: 'People with experience in economic development, regeneration or similar',
    closes: '2027-01-18T10:00:00+00:00',
    deadline: 'Monday 18 January 2027, 10am',
    url: 'https://www.frometowncouncil.gov.uk/council/frome-town-council/jobs/',
    minAge: 18,
    checked: '2026-12-31',
  },
  {
    id: 'frome-town-council-business-services-lead-270125',
    kind: 'job',
    title: 'Business Services Lead',
    org: 'Frome Town Council',
    place: 'Frome, Somerset',
    area: 'south-west',
    when: '30 to 37 hours a week',
    pay: '£37,563 a year for 37 hours, less for fewer',
    who: 'People with experience in business administration, governance or management',
    closes: '2027-01-25T10:00:00+00:00',
    deadline: 'Monday 25 January 2027, 10am',
    url: 'https://www.frometowncouncil.gov.uk/council/frome-town-council/jobs/',
    minAge: 18,
    checked: '2026-12-31',
  },
];
