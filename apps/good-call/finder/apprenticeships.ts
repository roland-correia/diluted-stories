// Apprenticeships in England, from Find an apprenticeship, through the Department for
// Education's Display advert API. It is made for other websites to show its adverts, and asks
// them to read it now and then and keep their own copy, as this does a few times a day
// (developer.apprenticeships.education.gov.uk). It needs a free key: see README.md.
//
// There are thousands, and each one shown is looked for on LinkedIn first, so a fair share is
// chosen: a few from each employer, a mix of work, and every part of England.

import { AREAS, type Area, type Work } from '../src/lib/opportunities-list.ts';
import { deadlinesIn } from './dates.ts';
import { leastPay, SEE, titleOf, whenOf, whoOf, type Pay } from './facts.ts';
import { keyOf, type LookedList } from './linkedin.ts';
import { employerOf, jobKind, jobName } from './names.ts';
import { decode, tidy } from './page.ts';
import { plain, reasonToLeaveOut, type Candidate } from './rules.ts';

const API = 'https://api.apprenticeships.education.gov.uk/vacancies/vacancy';
export const ADVERTS = 'https://www.findapprenticeship.service.gov.uk/';
const PAGE = 100;
/** Stop reading after this long, whatever is left. */
const WITHIN = 4 * 60_000;

/** What is used of an advert (GetVacancyResponseV2). */
export interface Advert {
  title?: string | null;
  description?: string | null;
  fullDescription?: string | null;
  thingsToConsider?: string | null;
  companyBenefitsInformation?: string | null;
  closingDate?: string;
  startDate?: string;
  wage?: { wageType?: string; wageAmount?: number | null; wageUnit?: string; wageAdditionalInformation?: string | null } | null;
  hoursPerWeek?: number;
  addresses?: { postcode?: string | null }[] | null;
  employerName?: string | null;
  course?: { level?: number; route?: string | null } | null;
  isDisabilityConfident?: boolean;
  isNationalVacancy?: boolean;
  vacancyUrl?: string | null;
}

/** The government's own names for kinds of work ("routes"), and ours. */
const ROUTES: Record<string, Work> = {
  'agriculture environmental and animal care': 'nature',
  'business and administration': 'office',
  'care services': 'health',
  'catering and hospitality': 'food',
  'construction and the built environment': 'building',
  'creative and design': 'creative',
  digital: 'digital',
  'education and early years': 'children',
  'engineering and manufacturing': 'engineering',
  'hair and beauty': 'beauty',
  'health and science': 'health',
  'legal finance and accounting': 'office',
  'protective services': 'public',
  'sales marketing and procurement': 'sales',
  'transport and logistics': 'transport',
};

/** What each level is like (gov.uk/what-different-qualification-levels-mean). Level 7 is for people who already have a degree. */
const LEVELS: Record<number, string> = { 2: 'Level 2, like GCSEs', 3: 'Level 3, like A levels', 4: 'Level 4, above A levels', 5: 'Level 5, like a foundation degree', 6: 'Level 6, like a degree' };

const pounds = (n: number) => `£${n.toLocaleString('en-GB', n % 1 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : {})}`;
const YEARLY: Record<string, [string, number]> = { annually: ['a year', 1], monthly: ['a month', 12], weekly: ['a week', 52] };

/** The pay in words, or false when it is less than anyone may be paid. */
export function wageOf({ wage, hoursPerWeek = 0, startDate = '' }: Advert, now: number): Pay | false {
  const least = leastPay(Math.max(now, Date.parse(startDate) || 0), true);
  const type = wage?.wageType?.toLowerCase();
  if (type === 'apprenticeshipminimum') return { text: `At least ${pounds(least)} an hour` };
  if (type === 'nationalminimum') return { text: 'The minimum wage for your age' };
  const [unit, times] = YEARLY[wage?.wageUnit?.toLowerCase() ?? ''] ?? [];
  if (type !== 'custom' || !wage?.wageAmount || !unit || !times) return { text: SEE };
  const yearly = wage.wageAmount * times;
  if (hoursPerWeek > 0 && yearly / 52 / hoursPerWeek < least * 0.98) return false;
  // More than any apprentice is paid: the wrong box was ticked, so the amount can't be trusted.
  if (yearly > 60_000) return { text: SEE };
  return { text: `${pounds(wage.wageAmount)} ${unit}`, yearly };
}

export interface Draft {
  listing: Candidate;
  postcode: string;
  /** How many other places it is also open in. */
  others: number;
  confident: boolean;
}

export function fromAdvert(advert: Advert, now: number): Draft | undefined {
  const name = titleOf(decode(advert.title ?? ''));
  const org = employerOf(decode(advert.employerName ?? ''));
  const level = LEVELS[advert.course?.level ?? 0];
  const postcode = tidy(advert.addresses?.[0]?.postcode ?? '').toUpperCase();
  const [closing] = deadlinesIn(`closing date ${(advert.closingDate ?? '').slice(0, 10)}`, now);
  const pay = wageOf(advert, now);
  if (!name || !org || !level || !postcode || advert.isNationalVacancy || !pay || !closing || !('closes' in closing) || !advert.vacancyUrl?.startsWith(ADVERTS)) return undefined;
  const words = tidy(
    decode([advert.description, advert.fullDescription, advert.thingsToConsider, advert.companyBenefitsInformation, advert.wage?.wageAdditionalInformation].filter(Boolean).join('. ').replace(/<[^>]+>/g, ' ')),
  );
  const who = whoOf(words, 'training', true);
  const confident = 'A Disability Confident employer';
  const notes = [level, ...(who.text === 'Who can apply is on the page' ? [] : [who.text]), ...(advert.isDisabilityConfident && !who.text.includes(confident) ? [confident] : [])];
  const listing: Candidate = {
    kind: 'training',
    title: /\bapprentic/i.test(name) ? name : `${name} Apprentice`,
    org,
    // Both come from the postcode, once it is one of the few to be shown.
    place: '',
    area: 'uk',
    when: whenOf(`${advert.hoursPerWeek ?? 0} hours a week`),
    pay: pay.text,
    who: notes.join('. '),
    work: ROUTES[plain(advert.course?.route ?? '')],
    closes: closing.closes,
    deadline: closing.words,
    url: advert.vacancyUrl,
    minAge: who.minAge,
    words,
    payRead: pay,
  };
  return reasonToLeaveOut(listing, now) ? undefined : { listing, postcode, others: (advert.addresses?.length ?? 1) - 1, confident: Boolean(advert.isDisabilityConfident) };
}

/** At most this many from one employer, and this many of the same job in one part of England, so no one fills the list. */
const FROM_ONE = 12;
const ALIKE = 2;

/**
 * A fair share, an employer at a time. Within an employer: those already looked for first, so
 * the list doesn't change for no reason, then a mix of jobs. Between employers: a turn for
 * each part of England, and in each part those with the most to offer first, as one search
 * covers all of an employer's openings, then Disability Confident ones.
 */
export function fairShare(drafts: Draft[], looked: LookedList): Candidate[][] {
  const byOrg = new Map<string, Draft[]>();
  for (const draft of drafts) {
    if (looked[keyOf(draft.listing)]?.found) continue;
    const org = plain(draft.listing.org);
    byOrg.set(org, [...(byOrg.get(org) ?? []), draft]);
  }
  const known = (d: Draft) => Number(Boolean(looked[keyOf(d.listing)]));
  const late = (d: Draft) => Date.parse(d.listing.closes);
  const shares = [...byOrg.values()].map((all) => {
    const names = new Map<string, number>();
    return all
      .sort((a, b) => known(b) - known(a) || late(b) - late(a) || a.listing.url.localeCompare(b.listing.url))
      .filter(({ listing }) => {
        const name = `${listing.area}/${jobKind(listing.title)}`;
        names.set(name, (names.get(name) ?? 0) + 1);
        return names.get(name)! <= ALIKE;
      })
      .slice(0, FROM_ONE);
  });
  const areas = new Map<Area, Draft[][]>();
  for (const share of shares) areas.set(share[0].listing.area, [...(areas.get(share[0].listing.area) ?? []), share]);
  for (const list of areas.values()) {
    list.sort((a, b) => known(b[0]) - known(a[0]) || b.length - a.length || Number(b[0].confident) - Number(a[0].confident) || late(b[0]) - late(a[0]) || a[0].listing.url.localeCompare(b[0].listing.url));
  }
  const out: Candidate[][] = [];
  for (let i = 0; [...areas.values()].some((list) => list[i]); i += 1) for (const list of areas.values()) if (list[i]) out.push(list[i].map((d) => d.listing));
  return out;
}

const REGIONS: Record<string, Area> = { ...Object.fromEntries(Object.entries(AREAS).map(([id, name]) => [name, id as Area])), 'Yorkshire and The Humber': 'yorkshire' };

/** Where each postcode is, from the Office for National Statistics' list (postcodes.io). One it doesn't know is left out. */
async function placed(drafts: Draft[], fetcher: typeof fetch): Promise<Draft[]> {
  const where = new Map<string, { place: string; area: Area }>();
  const postcodes = [...new Set(drafts.map((d) => d.postcode))];
  for (let i = 0; i < postcodes.length; i += 100) {
    const response = await fetcher('https://api.postcodes.io/postcodes?filter=region,admin_district', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ postcodes: postcodes.slice(i, i + 100) }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error(`the postcode service answered ${response.status}`);
    const { result } = (await response.json()) as { result?: { query: string; result: { region?: string | null; admin_district?: string | null } | null }[] };
    for (const { query, result: found } of result ?? []) {
      const area = REGIONS[found?.region ?? ''];
      // "Bristol, City of" and "Herefordshire, County of" are Bristol and Herefordshire to everyone else.
      const town = tidy(found?.admin_district ?? '').replace(/, (?:city|county) of$/i, '').replace(/^Kingston upon (?=Hull)/, '');
      if (area && town) where.set(query, { place: town === AREAS[area] ? town : `${town}, ${AREAS[area]}`, area });
    }
  }
  return drafts.flatMap((d) => {
    const found = where.get(d.postcode);
    const more = d.others > 0 ? `, and ${d.others} other ${d.others === 1 ? 'place' : 'places'}` : '';
    const title = found && jobName(d.listing.title, d.listing.org, found.place, d.postcode);
    return title ? [{ ...d, listing: { ...d.listing, title, area: found.area, place: `${found.place}${more}` } }] : [];
  });
}

/**
 * The key out of whatever was saved as the secret: the page that gives it shows two, and
 * either works. Nothing else in there is used, and none of it is ever printed.
 */
export function keyIn(secret: string | undefined): string | undefined {
  const parts = (secret ?? '').split(/[\s"',:=]+/).filter(Boolean);
  return parts.find((part) => /^[0-9a-f]{32}$/i.test(part)) ?? parts.find((part) => /^[\w-]{20,}$/.test(part));
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Every page of the feed, once: each advert that can be shown, and where it is. */
export async function readApprenticeships({ key, now, fetcher = fetch, pause = 300 }: { key: string; now: number; fetcher?: typeof fetch; pause?: number }): Promise<{ drafts: Draft[]; ok: boolean; note: string }> {
  const until = Date.now() + WITHIN;
  const drafts = new Map<string, Draft>();
  let total = 0;
  let pages = 1;
  let read = 0;
  try {
    for (let page = 1; page <= pages && page <= 150 && Date.now() < until; page += 1) {
      if (page > 1) await wait(pause);
      let response: Response;
      for (let attempt = 0; ; attempt += 1) {
        response = await fetcher(`${API}?PageNumber=${page}&PageSize=${PAGE}&IncludeDetails=true`, { headers: { accept: 'application/json', 'X-Version': '2', 'Ocp-Apim-Subscription-Key': key }, redirect: 'error', signal: AbortSignal.timeout(30_000) });
        if ((response.status !== 429 && response.status < 500) || attempt >= 2) break;
        await wait((attempt + 1) * pause * 10);
      }
      if (!response.ok) throw new Error(`the service answered ${response.status}`);
      const body = (await response.json()) as { vacancies?: Advert[] | null; totalPages?: number };
      pages = body.totalPages ?? 1;
      read += 1;
      for (const advert of body.vacancies ?? []) {
        total += 1;
        const draft = fromAdvert(advert, now);
        if (draft) drafts.set(draft.listing.url, draft);
      }
    }
    const all = await placed([...drafts.values()], fetcher);
    const ok = read >= pages && total > 0;
    return { drafts: all, ok, note: `${total} adverts read, ${all.length} that can be shown${ok ? '' : `, but only ${read} of ${pages} pages`}` };
  } catch (error) {
    return { drafts: [], ok: false, note: `stopped after ${total} adverts: ${(error as Error).message.replaceAll(key, 'the key')}` };
  }
}
