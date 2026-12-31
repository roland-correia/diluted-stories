// From an employer's own pages to listings. A page is read in three ways, the surest first:
//   1. the facts it gives to search engines (JobPosting),
//   2. a page for each opportunity, linked from the list,
//   3. headings on the list itself, each with its own closing date.
// Anything with no clear closing date, or two different ones, is left for a person.

import { deadlinesIn, type Deadline } from './dates.ts';
import type { Employer } from './employers.ts';
import { kindOf, payIn, realPay, SEE, titleOf, whenOf, whoOf } from './facts.ts';
import { blocksOf, decode, headline, jobPostings, tidy, type Block } from './page.ts';
import { siteOf, type Read } from './read.ts';
import { ROLE, type Candidate } from './rules.ts';

const MOST_PAGES = 24;
const LIKELY = /job|vacanc|career|recruit|opportunit|volunteer|work-?experience|placement|apprentic|trainee|intern|role|position|join|panel|bursar|assistant|officer|administrator/i;
const NOT_LISTINGS = /\/(?:category|tag|author|feed|login|register|search|privacy|cookies?|events?|news|blog|shop|donate|contact|whats-on|wp-content|wp-json)(?:\/|$|\?)|[?&](?:page|paged|sort|filter|s)=|\/page\/\d|\.(?:jpe?g|png|gif|docx?|xlsx?|zip|ics)$/i;

export interface Found {
  listings: Candidate[];
  /** What was seen and not used, for the report. */
  notes: string[];
  /** Whether the employer's list could be read at all. */
  ok: boolean;
}

const isDate = (reading: ReturnType<typeof deadlinesIn>[number]): reading is Deadline => 'closes' in reading;
const wordsOf = (blocks: Block[]) => blocks.map((block) => block.text).join('. ');

/** The one closing date these words give, or why there isn't one. */
function closing(words: string, now: number): Deadline | { why: string } {
  const all = deadlinesIn(words, now);
  const doubt = all.find((reading) => 'doubt' in reading);
  if (doubt && 'doubt' in doubt) return { why: doubt.doubt };
  const dates = all.filter(isDate);
  if (dates.length === 0) return { why: 'no closing date' };
  if (dates.length > 1) return { why: `more than one closing date (${dates.map((d) => d.words).join('; ')})` };
  return dates[0];
}

/** A place short enough to read at a glance: no postcode, no street, no "Hybrid" on its own. */
export function shortPlace(words: string, fallback: string): string {
  const parts = words
    .replace(/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/g, '')
    .replace(/\s*[/(,–-]?\s*\b(?:hybrid|remote|home[- ]based|flexible)\b(?:\s+working)?\)?/gi, '')
    .split(',')
    .map(tidy)
    .filter((part) => part && !/^\d|\b(?:road|street|lane|avenue|drive|close|square|way|terrace|hill)$/i.test(part));
  const short = [...new Set(parts)].slice(0, 2).join(', ').replace(/^[^A-Za-z]+|[^A-Za-z)']+$/g, '');
  return short.length >= 3 ? short : fallback;
}

/** The place a page names after "Location", if it's short enough to be one. */
function placeIn(blocks: Block[], fallback: string, title: string): string {
  for (const [i, { text }] of blocks.entries()) {
    const m = /^(?:job |work |office )?(?:location|based(?: at| in)?|place of work|venue)\s*:?\s*(.*)$/i.exec(text);
    // "Venue Booker" is the job, not a venue called Booker.
    if (!m || (m[1] && title.toLowerCase().includes(text.toLowerCase()))) continue;
    const place = tidy((m[1] || blocks[i + 1]?.text || '').split(/\s(?:salary|hours|contract|closing|start|pay|responsible|reporting)\b/i)[0]).replace(/[.;,|]+$/, '');
    if (place.length >= 3 && place.length <= 60 && /^[A-Z]/.test(place) && !/^(?:any|hire|apply|read|view|see|open|map|various|find|more|book|home|our)\b/i.test(place) && !/[?!]|\b(?:you|we|our|will|the role)\b/i.test(place)) return shortPlace(place, fallback);
  }
  return fallback;
}

/** The role alone: not the organisation's own name in front of it, and the English half of a title given in two languages. */
function nameOf(title: string, org: string): string {
  const halves = title.split(/\s+\|\s+/).filter((half) => ROLE.test(half));
  const name = titleOf(halves.length ? halves.at(-1)! : title);
  const alone = name.toLowerCase().startsWith(`${org.toLowerCase()} `) ? name.slice(org.length).replace(/^[\s:–-]+/, '') : name;
  return ROLE.test(alone) ? alone : name;
}

function build(employer: Employer, title: string, words: string, deadline: Deadline, url: string, blocks: Block[], now: number): Candidate {
  const name = nameOf(title, employer.org);
  const kind = employer.kind ?? kindOf(name, url);
  const when = whenOf(words);
  const pay = realPay(payIn(words), when, kind, now);
  const who = whoOf(words, kind, /\bapprentic/i.test(name));
  const volunteer = kind === 'volunteering';
  return {
    kind,
    title: name,
    org: employer.org,
    place: placeIn(blocks, employer.place, title),
    area: employer.area,
    when,
    pay: volunteer ? 'Volunteer role' : (pay?.text ?? (/\bunpaid\b/i.test(words) ? 'Unpaid' : SEE)),
    who: who.text,
    closes: deadline.closes,
    deadline: deadline.words,
    url,
    minAge: employer.minAge ?? who.minAge,
    words,
    payRead: pay,
  };
}

/** What an employer tells search engines about one job (schema.org's JobPosting). */
export function fromPosting(employer: Employer, posting: Record<string, unknown>, url: string, now: number): Candidate | { why: string } {
  const title = typeof posting.title === 'string' ? decode(posting.title) : '';
  const words = tidy(decode(String(posting.description ?? '').replace(/<[^>]+>/g, ' ')).replace(/<[^>]+>/g, ' '));
  const until = String(posting.validThrough ?? '');
  const day = /^(\d{4})-(\d{2})-(\d{2})/.exec(until);
  const said = closing(words, now);
  // Their data and their words have to agree about the day.
  if (!('closes' in said)) {
    if (!day || !said.why.startsWith('no closing')) return { why: day ? said.why : 'no closing date' };
    const [reading] = deadlinesIn(`closing date ${day[0]}`, now);
    return isDate(reading) ? build(employer, title, words, reading, url, [], now) : { why: reading.doubt };
  }
  if (day && said.closes.slice(0, 10) !== day[0]) return { why: `its data says ${day[0]} and its words say ${said.words}` };
  return build(employer, title, words, said, url, [], now);
}

/** The list page cut at its headings: each with the words under it, down to the next heading of the same size or larger. */
function sections(blocks: Block[]): { title: string; blocks: Block[] }[] {
  return blocks.flatMap((block, i) => {
    if (!block.level) return [];
    const rest = blocks.slice(i + 1);
    const end = rest.findIndex((next) => next.level > 0 && next.level <= block.level);
    return [{ title: block.text, blocks: end < 0 ? rest : rest.slice(0, end) }];
  });
}

export async function readEmployer(employer: Employer, read: Read, now: number): Promise<Found> {
  const listings: Candidate[] = [];
  const notes: string[] = [];
  let ok = false;
  const seen = new Set<string>(employer.pages);
  const add = (made: Candidate | { why: string }, name: string) => {
    if ('why' in made) notes.push(`${name}: ${made.why}`);
    else listings.push(made);
  };

  for (const url of employer.pages) {
    const page = await read(url);
    if (page.status !== 200 || !page.text) {
      notes.push(`${url}: ${page.why ?? page.status}`);
      continue;
    }
    ok = true;
    const blocks = blocksOf(page.text, page.url);
    const postings = jobPostings(page.text);
    for (const posting of postings) add(fromPosting(employer, posting, url, now), String(posting.title));

    // The links that look like one opportunity each, or that sit beside a closing date.
    const near = (i: number) => deadlinesIn(wordsOf(blocks.slice(Math.max(0, i - 3), i + 7)), now).length > 0;
    const links = new Map<string, string>();
    blocks.forEach((block, i) => {
      for (const { href, text } of block.links) {
        const path = new URL(href).pathname;
        if (siteOf(href) !== siteOf(page.url) || seen.has(href) || href === page.url || path === '/' || NOT_LISTINGS.test(href) || /\.pdf$/i.test(path)) continue;
        if (LIKELY.test(path) || near(i)) links.set(href, links.get(href) || text);
      }
    });
    const named: string[] = [];
    const visited = new Set<string>();
    for (const [href, text] of [...links].slice(0, MOST_PAGES)) {
      seen.add(href);
      visited.add(href);
      const one = await read(href);
      if (one.status !== 200 || !one.text) continue;
      const inside = blocksOf(one.text, one.url);
      const [posting] = jobPostings(one.text);
      const name = headline(one.text, inside, employer.org);
      if (posting) {
        named.push(String(posting.title));
        add(fromPosting(employer, posting, href, now), String(posting.title));
        continue;
      }
      // From its heading on, so a menu above it can't add a date.
      const start = inside.findIndex((block) => block.level === 1 && block.text === name);
      const words = wordsOf(start > 0 ? inside.slice(start) : inside);
      const date = closing(words, now);
      // A page with no date at all is usually about something else, so it isn't worth a note.
      if ('why' in date) {
        if (date.why !== 'no closing date') notes.push(`${name || text} (${href}): ${date.why}`);
        continue;
      }
      named.push(name);
      add(build(employer, name, words, date, href, inside, now), name);
    }

    // Lists that keep everything on one page.
    for (const { title, blocks: under } of sections(blocks)) {
      const words = wordsOf(under);
      if (!deadlinesIn(words, now).length || named.some((name) => titleOf(name) === titleOf(title))) continue;
      // One that links to its own page was read there.
      if (under.some((block) => block.links.some((link) => visited.has(link.href)))) continue;
      // A heading over several others with dates is a heading for a group of them.
      if (sections(under).filter((s) => deadlinesIn(wordsOf(s.blocks), now).length).length) continue;
      const date = closing(words, now);
      add('why' in date ? date : build(employer, title, words, date, url, under, now), title);
    }
  }
  // A page above another one ("/jobs/" over "/jobs/ranger/") is a list, whatever its heading says.
  const above = (a: string, b: string) => a !== b && b.startsWith(a.endsWith('/') ? a : `${a}/`);
  return { listings: listings.filter((l) => !listings.some((other) => above(l.url, other.url))), notes, ok };
}
