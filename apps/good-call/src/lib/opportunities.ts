// Opportunities: jobs, training, volunteering and work experience in the UK.
//
// Each one was read on the organisation's own page on the day in `checked`, and links
// straight to it: no recruiters and no job boards. Each organisation was also searched
// for on LinkedIn. A listing we found there was left out; not finding one is the most
// anyone can say, so the page says "we looked", not "it isn't there".
//
// To add one: read the organisation's own page, copy the facts and not the wording, and
// set `checked` to today. `npm run check-opportunities` reads every link again, and says
// which have passed, no longer open, or no longer mention their deadline.
// Nothing is shown after its deadline (src/pages/spaces/, src/scripts/spaces.ts).

import type { IconId } from './module-icons';
import type { SpaceId } from './spaces';

export const KINDS = {
  job: 'Jobs',
  training: 'Training',
  volunteering: 'Volunteering',
  experience: 'Experience',
  voice: 'Panels',
} as const;
export type Kind = keyof typeof KINDS;

/** Each kind's picture, and the space whose banner colour it borrows, so kinds can be told apart at a glance. */
export const KIND_LOOK: Record<Kind, { icon: IconId; colour: SpaceId }> = {
  job: { icon: 'work', colour: 'work' },
  training: { icon: 'climb', colour: 'equality' },
  volunteering: { icon: 'hand', colour: 'relationships' },
  experience: { icon: 'star', colour: 'parenting' },
  voice: { icon: 'shout', colour: 'money' },
};

export interface Opportunity {
  id: string;
  kind: Kind;
  title: string;
  org: string;
  place: string;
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
  checked: string;
}

const checked = '2026-12-30';

export const opportunities: Opportunity[] = [
  {
    id: 'derby-production-placement',
    kind: 'job',
    title: 'Paid production placement',
    org: 'Derby Theatre',
    place: 'Derby',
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
    when: 'Full-time, 35 hours a week',
    pay: '£24,570 a year',
    who: 'The charity is a Disability Confident Leader',
    closes: '2027-01-07T23:59:00+00:00',
    deadline: 'Thursday 7 January 2027, 11:59pm',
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
    when: 'Hours are on the page',
    pay: '£26,775 a year',
    who: 'Open to anyone who meets the job description',
    closes: '2027-01-10T23:59:00+00:00',
    deadline: 'Sunday 10 January 2027, 11:59pm',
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
    when: 'The 2027 season',
    pay: 'A £400 bursary when you hand in your report',
    who: 'Ages 18 and over',
    opens: '2027-01-04T00:00:00+00:00',
    closes: '2027-01-17T23:59:00+00:00',
    deadline: 'Sunday 17 January 2027, 11:59pm',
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
    when: 'Live in, from early September to July',
    pay: 'Room, food and £50 a week',
    who: 'Ages 18 and over. Sharing the Catholic faith is part of the role.',
    closes: '2027-06-30T23:59:00+01:00',
    deadline: 'Wednesday 30 June 2027',
    url: 'https://www.saviohouse.org.uk/volunteering',
    minAge: 18,
    checked,
  },
];

/** Still open to apply for, or opening soon; the nearest deadline first. */
export const current = (now = new Date()): Opportunity[] =>
  opportunities.filter((o) => new Date(o.closes).getTime() > now.getTime()).sort((a, b) => a.closes.localeCompare(b.closes));

/** Official places to keep looking, which any employer can use. */
export const finders: { name: string; text: string; url: string }[] = [
  { name: 'Find an apprenticeship', text: 'Apprenticeships in England, on GOV.UK.', url: 'https://www.gov.uk/apply-apprenticeship' },
  { name: 'Apprenticeships in Scotland', text: 'Find one through apprenticeships.scot.', url: 'https://www.apprenticeships.scot/' },
  { name: 'NHS Jobs', text: 'Jobs in the NHS in England and Wales.', url: 'https://www.jobs.nhs.uk/' },
  { name: 'Civil Service Jobs', text: 'Jobs in government departments and agencies.', url: 'https://www.civilservicejobs.service.gov.uk/' },
  { name: 'Volunteering', text: 'How to find a role near you, on GOV.UK.', url: 'https://www.gov.uk/volunteering' },
];
