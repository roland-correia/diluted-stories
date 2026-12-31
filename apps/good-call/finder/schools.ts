// Jobs in schools and colleges in England, from Teaching Vacancies, the Department for
// Education's own service. Its listings are published for anyone to reuse, under the Open
// Government Licence (teaching-vacancies.service.gov.uk/pages/terms-and-conditions).
//
// Teaching and leadership posts are left out: these are the jobs around the classroom that
// people start in, and apprenticeships.

import { AREAS, type Area } from '../src/lib/opportunities-list.ts';
import { deadlinesIn } from './dates.ts';
import { payIn, realPay, SEE, titleOf, whenOf, whoOf } from './facts.ts';
import { decode, tidy } from './page.ts';
import type { Read } from './read.ts';
import type { Candidate } from './rules.ts';

const FEED = 'https://teaching-vacancies.service.gov.uk/api/v1/jobs.json';
const REGIONS: Record<string, Area> = {
  London: 'london',
  'South East': 'south-east',
  'South West': 'south-west',
  'East of England': 'east',
  'East Midlands': 'east-midlands',
  'West Midlands': 'west-midlands',
  'Yorkshire and the Humber': 'yorkshire',
  'North West': 'north-west',
  'North East': 'north-east',
};

const APPRENTICE = /\bapprentice\b|\bapprenticeship\b/i;
const NOT_APPRENTICE = /\bapprenticeships?\b.*\b(?:assessor|trainer|officer|co-?ordinator|manager|administrator|advis\w+|support|tutor|coach|teacher|lecturer|programme|practitioner|instructor|adviser)\b|\b(?:assessor|tutor|lecturer)\b/i;
const STARTERS =
  /\b(?:teaching assistant|learning support assistant|classroom assistant|cleaner|cleaning assistant|midday (?:meals? )?(?:supervisor|supervisory|assistant)|lunchtime (?:supervisor|assistant)|mealtime assistant|breakfast club|after[- ]school club|playworker|catering assistant|kitchen assistant|cook|receptionist|admin(?:istration|istrative)? assistant|school administrator|site assistant|premises assistant|caretaker|(?:science|ict|it|art|design|lab(?:oratory)?|food) technician|library assistant|librarian|exam(?:ination)?s? invigilator|minibus driver|nursery assistant|grounds(?:person|keeper))s?\b/i;
const TRAINED = /\b(?:level [3-9]|hlta|higher level|lead|leader|senior|qualified|manager|head)\b/i;

export const isStarter = (title: string): boolean => (APPRENTICE.test(title) && !NOT_APPRENTICE.test(title)) || (STARTERS.test(title) && !TRAINED.test(title));

interface Posting {
  title?: string;
  description?: string;
  datePosted?: string;
  validThrough?: string;
  url?: string;
  employmentType?: string[] | null;
  baseSalary?: { value?: { value?: unknown } } | null;
  hiringOrganization?: { name?: string };
  jobLocation?: { address?: { addressLocality?: string; addressRegion?: string } };
}

/** A town as people write it: not in capitals, and "Near" in full. */
export const townOf = (words: string): string => {
  const town = tidy(decode(words)).replace(/^nr\.? /i, 'Near ');
  return town.length > 3 && town === town.toUpperCase() ? town.toLowerCase().replace(/(^|[\s-])(?!(?:on|upon|in|the|le|under|by|of|and)\b)([a-z])/g, (_, gap, letter) => gap + letter.toUpperCase()) : town;
};
/** Two towns can share a name, so the part of the country goes with it: "St Ives, East of England". */
const regionOf = (town: string, area: Area): string => (town === AREAS[area] ? town : `${town}, ${AREAS[area]}`);
/** Said in full: not everyone looking for a first job knows what a TA is. */
const inFull = (title: string): string =>
  title
    .replace(/\bTAs?\b/, (letters) => (/teaching assistant/i.test(title) ? letters : letters.endsWith('s') ? 'Teaching Assistants' : 'Teaching Assistant'))
    .replace(/\bLSAs?\b/, (letters) => (/learning support/i.test(title) ? letters : letters.endsWith('s') ? 'Learning Support Assistants' : 'Learning Support Assistant'));

export function fromSchool(posting: Posting, now: number): Candidate | undefined {
  const title = inFull(titleOf(decode(posting.title ?? '')));
  const org = tidy(decode(posting.hiringOrganization?.name ?? ''));
  const { addressLocality: town, addressRegion: region } = posting.jobLocation?.address ?? {};
  if (!isStarter(title) || !org || !town || !region || !REGIONS[region] || !posting.url?.startsWith('https://teaching-vacancies.service.gov.uk/jobs/')) return undefined;
  const until = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})/.exec(posting.validThrough ?? '');
  if (!until) return undefined;
  // The end of the day is said as the day; anything else is said with its time.
  const timed = !['23:59', '00:00'].includes(`${until[2]}:${until[3]}`);
  const [closing] = deadlinesIn(`closing date ${until[1]}${timed || until[2] === '00' ? ` ${until[2]}:${until[3]}` : ''}`, now);
  if (!closing || !('closes' in closing)) return undefined;
  const words = tidy(decode(decode(posting.description ?? '').replace(/<[^>]+>/g, ' ')));
  const apprentice = APPRENTICE.test(title);
  const types = posting.employmentType ?? [];
  const full = types.includes('FULL_TIME');
  const part = types.includes('PART_TIME');
  const hours = whenOf(words);
  // The form asks schools for full or part time, which says little about a few weeks of exams.
  const when = /\d/.test(hours) ? hours : /invigilator/i.test(title) ? SEE : full && part ? 'Full-time or part-time' : full ? 'Full-time' : part ? 'Part-time' : SEE;
  const stated = payIn(String(posting.baseSalary?.value?.value ?? ''));
  const pay = apprentice ? stated : realPay(stated, part ? 'Part-time' : 'In term time', 'job', now);
  const who = whoOf(words, 'job', apprentice);
  return {
    kind: apprentice ? 'training' : 'job',
    title,
    org,
    place: regionOf(townOf(town), REGIONS[region]),
    area: REGIONS[region],
    when,
    pay: pay?.text ?? SEE,
    // Everyone who works in a school is checked, so it is worth saying before someone applies.
    who: `${who.text === 'Who can apply is on the page' ? '' : `${who.text}. `}You will need a DBS check, as for all school jobs`,
    closes: closing.closes,
    deadline: closing.words,
    url: posting.url,
    minAge: apprentice ? 16 : 18,
    work: 'children',
    words,
    payRead: pay,
  };
}

/** Every page of the feed, once. */
export async function readSchools(read: Read, now: number): Promise<{ listings: Candidate[]; ok: boolean; note: string }> {
  const listings = new Map<string, Candidate>();
  let pages = 1;
  let good = 0;
  let total = 0;
  const one = async (page: number) => {
    const { status, text } = await read(`${FEED}?page=${page}`);
    if (status !== 200) return;
    try {
      const { data, meta } = JSON.parse(text) as { data: Posting[]; meta?: { totalPages?: number } };
      if (page === 1) pages = Math.min(meta?.totalPages ?? 1, 150);
      good += 1;
      total += data.length;
      for (const posting of data) {
        const listing = fromSchool(posting, now);
        if (listing) listings.set(listing.url, listing);
      }
    } catch {
      // A page that isn't what it says it is counts as one that didn't open.
    }
  };
  await one(1);
  for (let page = 2; page <= pages; page += 1) await one(page);
  return { listings: [...listings.values()], ok: good > 0 && good >= pages * 0.9, note: `${total} listings read, ${listings.size} to start in` };
}
