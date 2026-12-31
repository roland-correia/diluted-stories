// Finds opportunities, checks them, and writes the list the website and the app show.
//
//   npm run find-opportunities            reads everything and writes src/data/opportunities-live.json
//   npm run find-opportunities -- --dry   the same, but writes nothing
//
// It runs every day before the website is published (.github/workflows/deploy.yml), so the
// list changes without a commit. It starts from the list that is live now, and:
//   1. reads every employer's own pages (employers.ts), the schools' feed (schools.ts), the
//      apprenticeships' feed (apprenticeships.ts; needs APPRENTICESHIPS_API_KEY), and the page
//      behind each opportunity a person chose (src/lib/opportunities-list.ts);
//   2. leaves out anything closed, unclear, unsafe, senior or underpaid (rules.ts);
//   3. holds back anything not yet looked for on LinkedIn, and leaves out what is found there
//      (linkedin.ts; needs TAVILY_API_KEY or BRAVE_SEARCH_KEY);
//   4. writes what is left, the nearest deadline first, and a report.
// If too little could be read to be trusted, the list that is live now is kept.

import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { chosen, type Opportunity } from '../src/lib/opportunities-list.ts';
import { ADVERTS, readApprenticeships } from './apprenticeships.ts';
import { deadlinesIn, inWords } from './dates.ts';
import { employers, type Employer } from './employers.ts';
import { readEmployer } from './extract.ts';
import { keyOf, look, searchFrom, type LookedList, type Search } from './linkedin.ts';
import { blocksOf } from './page.ts';
import { reader, type Read } from './read.ts';
import { reasonToLeaveOut, same, plain, wrongWith, type Candidate } from './rules.ts';
import { readSchools } from './schools.ts';

const DAY = 86_400_000;
const LIVE = 'https://dilutedstories.com/projects/good-call/data';
const FILES = { list: new URL('../src/data/opportunities-live.json', import.meta.url), looked: new URL('../src/data/opportunities-looked.json', import.meta.url) };
/** How many searches a run may make: thirty a day stays inside the 1,000 a month that are free. */
const SEARCHES = 30;
/** School jobs are the easiest to find and would crowd out everything else. */
const SCHOOLS_IN_ALL = 60;
const SCHOOLS_IN_AREA = 8;
/** A page that doesn't open today keeps its listings for this long after it last did. */
const GRACE = 3 * DAY;

export interface Before {
  opportunities: Opportunity[];
  looked: LookedList;
}
export interface Outcome extends Before {
  report: string[];
  /** False when too little could be read, and the list from before was kept. */
  trusted: boolean;
}

const today = (now: number) => new Date(now).toISOString().slice(0, 10);
const slug = (text: string) => plain(text).replace(/ /g, '-');
export const idOf = (c: Pick<Candidate, 'org' | 'title' | 'closes'>) => `${slug(c.org).split('-').slice(0, 4).join('-')}-${slug(c.title).slice(0, 48).replace(/-+$/, '')}-${c.closes.slice(2, 10).replace(/-/g, '')}`;

function publish(c: Candidate, now: number): Opportunity {
  const { words: _, payRead: __, ...listing } = c;
  return { id: idOf(c), ...listing, checked: today(now) };
}

/** The usual ways a page writes a date, to see that a chosen one still says the same. */
function mentions(text: string, iso: string): boolean {
  const [, day, month, year] = /^\w+ (\d+) (\w+) (\d{4})/.exec(inWords(iso, false))!;
  const [yyyy, mm, dd] = iso.slice(0, 10).split('-');
  const m = `${month.slice(0, 3)}(?:${month.slice(3)})?`;
  return new RegExp(`\\b${day}\\s*(?:st|nd|rd|th)?\\s*(?:of\\s*)?${m}\\b|\\b${m}\\s*${day}\\b(?!\\d)|\\b0?${Number(dd)}[/.-]0?${Number(mm)}[/.-](?:${year}|${year.slice(2)})\\b|${yyyy}-${mm}-${dd}`, 'i').test(text);
}

/** An opportunity a person chose: still there, and still closing on the same day? */
async function readChosen(o: Opportunity, read: Read, now: number): Promise<{ keep?: Opportunity; note?: string }> {
  if (Date.parse(o.closes) <= now) return {};
  const page = await read(o.url);
  if (page.status === 404 || page.status === 410) return { note: `its page has gone (${page.status})` };
  // Some official sites turn programs away: a person read it, so it stays until its deadline.
  if (page.status !== 200 || !page.text) return { keep: o, note: `could not be read (${page.why ?? page.status}), so open it by hand` };
  const text = blocksOf(page.text, page.url).map((block) => block.text).join('. ');
  const given = deadlinesIn(text, now).flatMap((d) => ('closes' in d ? [d] : []));
  // Its date in words, or the same moment said another way: "31 January, 12:00am" is the end of the 30th.
  if (mentions(text, o.closes) || given.some((d) => d.closes.slice(0, 16) === o.closes.slice(0, 16))) return { keep: { ...o, checked: today(now) } };
  return given.length ? { note: `its page no longer gives ${o.deadline}; it gives ${given.slice(0, 3).map((d) => d.words).join(', ')}` } : { keep: o, note: `its page does not mention ${o.deadline}, so open it by hand` };
}

/** School jobs, shared out between the areas, with apprenticeships first and then the ones closing latest, so there is time to apply. */
export function shareOut(schools: Candidate[], looked: LookedList): Candidate[] {
  const seen = new Set<string>();
  const order = [...schools].sort(
    (a, b) => Number(looked[keyOf(b)] !== undefined) - Number(looked[keyOf(a)] !== undefined) || Number(b.kind === 'training') - Number(a.kind === 'training') || Date.parse(b.closes) - Date.parse(a.closes) || a.url.localeCompare(b.url),
  );
  const areas = new Map<string, number>();
  return order.filter((c) => {
    // One from each school, and a mix of work: not eight teaching assistants in one area.
    const work = `${c.area}|${plain(c.title).split(' ').slice(-1)[0]}`;
    const n = areas.get(c.area) ?? 0;
    const alike = areas.get(work) ?? 0;
    if (looked[keyOf(c)]?.found || seen.has(c.org) || n >= SCHOOLS_IN_AREA || alike >= 3) return false;
    seen.add(c.org);
    areas.set(c.area, n + 1);
    areas.set(work, alike + 1);
    return true;
  });
}

/** One from each list in turn, so neither waits for the other to run out. */
const inTurn = <Item>(a: Item[], b: Item[]): Item[] => Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]]).flat().filter((item) => item !== undefined);

type Feed = (looked: LookedList) => Promise<{ listings: Candidate[]; ok: boolean; note: string }>;

export async function find({ before, read, search, now, register = employers, picked = chosen, schools = true, apprenticeships, searches = SEARCHES }: { before: Before; read: Read; search?: Search; now: number; register?: Employer[]; picked?: Opportunity[]; schools?: boolean; apprenticeships?: Feed; searches?: number }): Promise<Outcome> {
  const report: string[] = [];
  const candidates: Candidate[] = [];
  const kept: Opportunity[] = [];
  const reached = new Map<string, boolean>();
  const left: string[] = [];

  const [chosenNow, employersNow, schoolsNow, apprenticeshipsNow] = await Promise.all([
    Promise.all(picked.map(async (o) => ({ o, ...(await readChosen(o, read, now)) }))),
    Promise.all(register.map(async (employer) => ({ employer, ...(await readEmployer(employer, read, now).catch((error: Error) => ({ listings: [], notes: [`failed: ${error.message}`], ok: false }))) }))),
    schools ? readSchools(read, now) : { listings: [], ok: false, note: 'not read' },
    apprenticeships ? apprenticeships(before.looked) : { listings: [], ok: false, note: 'not read, as there is no key (see finder/README.md)' },
  ]);

  for (const { o, keep, note } of chosenNow) {
    if (keep) kept.push(keep);
    if (note) left.push(`${o.title}, ${o.org}: ${note}. ${o.url}`);
  }
  for (const { employer, listings, notes, ok } of employersNow) {
    reached.set(employer.org, ok);
    if (!ok) left.push(`${employer.org}: no page could be read (${notes.join('; ')})`);
    else left.push(...notes.map((note) => `${employer.org}: ${note}`));
    for (const listing of listings) {
      const why = reasonToLeaveOut(listing, now);
      if (why) left.push(`${employer.org}: ${listing.title.slice(0, 80)}: ${why}`);
      else if (!candidates.some((other) => same(other, listing)) && !kept.some((other) => same(other, listing))) candidates.push(listing);
    }
  }
  const fine = schoolsNow.listings.filter((listing) => !reasonToLeaveOut(listing, now));
  // A school's apprenticeship can be in both feeds.
  const training = apprenticeshipsNow.listings.filter((listing) => ![...kept, ...candidates, ...fine].some((other) => same(other, listing)));

  // Too little to go on: a network fault here, most likely, and not a hundred employers closing.
  const opened = [...reached.values()].filter(Boolean).length;
  if (opened < register.length / 2) {
    report.push(`Only ${opened} of ${register.length} employers could be read, so the list was left as it was.`);
    return { opportunities: before.opportunities.filter((o) => Date.parse(o.closes) > now), looked: before.looked, report, trusted: false };
  }

  // LinkedIn: employers first, then the schools' jobs and the apprenticeships that would be shown.
  let looked: LookedList = Object.fromEntries(Object.entries(before.looked).filter(([key]) => key.slice(-10) >= today(now - DAY)));
  let asked = 0;
  if (search) {
    const one = await look([...candidates, ...inTurn(shareOut(fine, looked), training)], looked, search, searches, now);
    ({ looked, asked } = one);
    if (one.problem) report.push(`The LinkedIn check stopped: ${one.problem}.`);
  }
  const clear = (c: Pick<Candidate, 'org' | 'title' | 'closes'>) => looked[keyOf(c)]?.found === false;
  const shownSchools = shareOut(fine.filter(clear), looked).slice(0, SCHOOLS_IN_ALL);
  const onLinkedIn = [...candidates, ...fine, ...training].filter((c) => looked[keyOf(c)]?.found);
  const waiting = candidates.filter((c) => !looked[keyOf(c)]);

  const found = [...candidates.filter(clear), ...shownSchools, ...training.filter(clear)].map((c) => publish(c, now));
  // A page that didn't open today: what it held yesterday stays for a few days.
  const held = before.opportunities.filter(
    (o) =>
      Date.parse(o.closes) > now &&
      now - Date.parse(o.checked) < GRACE &&
      !found.some((f) => f.id === o.id) &&
      !kept.some((k) => k.id === o.id) &&
      (reached.get(o.org) === false || (!schoolsNow.ok && o.url.startsWith('https://teaching-vacancies.service.gov.uk/')) || (!apprenticeshipsNow.ok && o.url.startsWith(ADVERTS))),
  );
  const chosenClear = kept.filter((o) => !looked[keyOf(o)]?.found);
  const ids = new Set<string>();
  const opportunities = [...chosenClear, ...found, ...held]
    .filter((o) => {
      const wrong = ids.has(o.id) ? 'its id is taken' : wrongWith(o, now);
      if (wrong) left.push(`${o.org}: ${o.title}: ${wrong}`);
      else ids.add(o.id);
      return !wrong;
    })
    .sort((a, b) => Date.parse(a.closes) - Date.parse(b.closes) || a.id.localeCompare(b.id));

  const was = new Set(before.opportunities.map((o) => o.id));
  const is = new Set(opportunities.map((o) => o.id));
  const line = (o: Pick<Opportunity, 'title' | 'org' | 'deadline' | 'url'>) => `${o.title}, ${o.org}. Closes ${o.deadline}. ${o.url}`;
  report.push(
    `${opportunities.length} open: ${chosenClear.length} chosen by a person, ${found.length} found, ${held.length} kept from before.`,
    `Read ${opened} of ${register.length} employers. Schools: ${schoolsNow.note}. Apprenticeships: ${apprenticeshipsNow.note}.`,
    search ? `Looked for ${asked} on LinkedIn.` : `Nothing was looked for on LinkedIn: there is no search key (see finder/README.md).`,
    `${waiting.length} wait for a LinkedIn check${search ? '' : `, and so do ${fine.length} school jobs`}.`,
  );
  const list = (title: string, lines: string[]) => lines.length && report.push('', `## ${title}`, ...lines.map((text) => `- ${text}`));
  list('New', opportunities.filter((o) => !was.has(o.id)).map(line));
  list('Gone', before.opportunities.filter((o) => !is.has(o.id)).map((o) => `${line(o)}${Date.parse(o.closes) <= now ? ' (closed)' : ''}`));
  list('Waiting for a LinkedIn check', waiting.map(line));
  list('Left out: on LinkedIn too', onLinkedIn.map(line));
  list('Left out, or for a person to look at', left);
  return { opportunities, looked, report, trusted: true };
}

// ---------------------------------------------------------------- run

const local = (file: URL) => JSON.parse(readFileSync(file, 'utf8'));
/** The list that is live now, or the one in the repository when it can't be read. */
async function liveNow(): Promise<Before> {
  const get = async (name: string) => {
    const response = await fetch(`${LIVE}/${name}`, { signal: AbortSignal.timeout(20_000) });
    if (!response.ok) throw new Error(String(response.status));
    return response.json();
  };
  const own: Before = { opportunities: local(FILES.list).opportunities, looked: local(FILES.looked).looked };
  try {
    const [{ opportunities }, { looked }] = await Promise.all([get('opportunities.json'), get('opportunities-looked.json')]);
    // The repository's own checks count too: a person may have added some since.
    return { opportunities, looked: { ...own.looked, ...looked } };
  } catch {
    return own;
  }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').slice(-2).join('/'))) {
  const now = Date.now();
  const dry = process.argv.includes('--dry');
  const before = process.argv.includes('--local') ? { opportunities: local(FILES.list).opportunities, looked: local(FILES.looked).looked } : await liveNow();
  const key = process.env.APPRENTICESHIPS_API_KEY?.trim();
  const { opportunities, looked, report } = await find({
    before,
    read: reader(),
    search: searchFrom(process.env),
    searches: Number(process.env.FIND_SEARCHES ?? SEARCHES),
    apprenticeships: key ? (list) => readApprenticeships({ key, looked: list, now }) : undefined,
    now,
  });
  if (!dry) {
    const made = new Date(now).toISOString();
    writeFileSync(FILES.list, `${JSON.stringify({ made, opportunities }, null, 1)}\n`);
    writeFileSync(FILES.looked, `${JSON.stringify({ made, looked: Object.fromEntries(Object.entries(looked).sort()) }, null, 1)}\n`);
  }
  const text = `# Opportunities, ${today(now)}\n\n${report.join('\n')}\n`;
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text.slice(0, 900_000));
}
