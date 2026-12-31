// Apprenticeships in England, from Find an apprenticeship, through the Department for
// Education's Display advert API. It is made for other websites to show its adverts, and asks
// them to read it now and then and keep their own copy, as this does once a day
// (developer.apprenticeships.education.gov.uk). It needs a free key: see README.md.
//
// There are thousands, and each one shown is looked for on LinkedIn first, so a fair share is
// chosen: one from each employer, a mix of work, and every part of England.

import { AREAS, type Area } from '../src/lib/opportunities-list.ts';
import { deadlinesIn } from './dates.ts';
import { leastPay, SEE, titleOf, whenOf, whoOf, type Pay } from './facts.ts';
import { keyOf, type LookedList } from './linkedin.ts';
import { decode, tidy } from './page.ts';
import { reasonToLeaveOut, type Candidate } from './rules.ts';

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
  route: string;
  postcode: string;
  confident: boolean;
}

export function fromAdvert(advert: Advert, now: number): Draft | undefined {
  const name = titleOf(decode(advert.title ?? ''));
  const org = tidy(decode(advert.employerName ?? '')).replace(/[\s,]+(?:ltd|limited|plc|llp)\.?$/i, '');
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
    closes: closing.closes,
    deadline: closing.words,
    url: advert.vacancyUrl,
    minAge: who.minAge,
    words,
    payRead: pay,
  };
  return reasonToLeaveOut(listing, now) ? undefined : { listing, route: advert.course?.route ?? '', postcode, confident: Boolean(advert.isDisabilityConfident) };
}

/** Which to go on with: those already looked for, then Disability Confident employers, then those with longest to apply. One from each employer, and no kind of work crowds out the rest. */
export function shortlist(drafts: Draft[], looked: LookedList, each = 12): Draft[] {
  const orgs = new Set<string>();
  const routes = new Map<string, number>();
  const known = (d: Draft) => looked[keyOf(d.listing)];
  return drafts
    .filter((d) => !known(d)?.found)
    .sort(
      (a, b) =>
        Number(Boolean(known(b))) - Number(Boolean(known(a))) || Number(b.confident) - Number(a.confident) || Date.parse(b.listing.closes) - Date.parse(a.listing.closes) || a.listing.url.localeCompare(b.listing.url),
    )
    .filter(({ listing, route }) => {
      const n = routes.get(route) ?? 0;
      if (orgs.has(listing.org) || n >= each) return false;
      orgs.add(listing.org);
      routes.set(route, n + 1);
      return true;
    });
}

/** The same again by place, now that it is known: up to `most` in each area, two of them alike. */
export function spread(drafts: Draft[], most = 7): Candidate[] {
  const counts = new Map<string, number>();
  const one = (key: string, limit: number) => (counts.get(key) ?? 0) < limit;
  return drafts.flatMap(({ listing, route }) => {
    const [area, alike] = [listing.area, `${listing.area}|${route}`];
    if (!one(area, most) || !one(alike, 2)) return [];
    for (const key of [area, alike]) counts.set(key, (counts.get(key) ?? 0) + 1);
    return [listing];
  });
}

const REGIONS: Record<string, Area> = { ...Object.fromEntries(Object.entries(AREAS).map(([id, name]) => [name, id as Area])), 'Yorkshire and The Humber': 'yorkshire' };

/** Where each postcode is, from the Office for National Statistics' list (postcodes.io). One it doesn't know is left out. */
async function placed(drafts: Draft[], fetcher: typeof fetch): Promise<Draft[]> {
  const where = new Map<string, { place: string; area: Area }>();
  for (let i = 0; i < drafts.length; i += 100) {
    const response = await fetcher('https://api.postcodes.io/postcodes', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ postcodes: drafts.slice(i, i + 100).map((d) => d.postcode) }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error(`the postcode service answered ${response.status}`);
    const { result } = (await response.json()) as { result?: { query: string; result: { region?: string | null; admin_district?: string | null } | null }[] };
    for (const { query, result: found } of result ?? []) {
      const area = REGIONS[found?.region ?? ''];
      const town = tidy(found?.admin_district ?? '');
      if (area && town) where.set(query, { place: town === AREAS[area] ? town : `${town}, ${AREAS[area]}`, area });
    }
  }
  return drafts.flatMap((d) => (where.has(d.postcode) ? [{ ...d, listing: { ...d.listing, ...where.get(d.postcode)! } }] : []));
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Every page of the feed, once, and the few of them to go on with. */
export async function readApprenticeships({ key, looked, now, fetcher = fetch, pause = 300 }: { key: string; looked: LookedList; now: number; fetcher?: typeof fetch; pause?: number }): Promise<{ listings: Candidate[]; ok: boolean; note: string }> {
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
    const listings = spread(await placed(shortlist([...drafts.values()], looked), fetcher));
    const ok = read >= pages && total > 0;
    return { listings, ok, note: `${total} adverts read, ${listings.length} chosen${ok ? '' : `, but only ${read} of ${pages} pages`}` };
  } catch (error) {
    return { listings: [], ok: false, note: `stopped after ${total} adverts: ${(error as Error).message}` };
  }
}
