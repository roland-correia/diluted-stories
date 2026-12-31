// Finds opportunities, checks them, and writes the list the website and the app show.
//
//   npm run find-opportunities            reads everything and writes src/data/opportunities-live.json
//   npm run find-opportunities -- --dry   the same, but writes nothing
//
// It runs four times a day before the website is published (.github/workflows/deploy.yml), so
// the list changes without a commit. It starts from the list that is live now, and:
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
import { ADVERTS, fairShare, keyIn, readApprenticeships, type Draft } from './apprenticeships.ts';
import { deadlinesIn, inWords } from './dates.ts';
import { employers, type Employer } from './employers.ts';
import { readEmployer } from './extract.ts';
import { allowance, BETWEEN, carried, count, keyOf, look, searchFrom, type LookedList, type Search, type Used } from './linkedin.ts';
import { blocksOf } from './page.ts';
import { reader, type Read } from './read.ts';
import { reasonToLeaveOut, same, plain, wrongWith, type Candidate } from './rules.ts';
import { readSchools } from './schools.ts';

const DAY = 86_400_000;
const LIVE = 'https://dilutedstories.com/projects/good-call/data';
const FILES = { list: new URL('../src/data/opportunities-live.json', import.meta.url), looked: new URL('../src/data/opportunities-looked.json', import.meta.url) };
/** School jobs are easy to find, and would crowd out everything else. */
const SCHOOLS_IN_AREA = 26;
const SCHOOLS_ALIKE = 7;
/** Enough for anyone, and few enough for a phone to hold. */
const APPRENTICESHIPS = 1500;
/** A page that doesn't open today keeps its listings for this long after it last did. */
const GRACE = 3 * DAY;

export interface Before {
  opportunities: Opportunity[];
  looked: LookedList;
  /** Searches made so far, and the month they were made in: 2027-01. */
  used?: Used;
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
  // An apprenticeship has a number of its own: one employer can want the same thing in several towns.
  const number = c.url.startsWith(ADVERTS) ? /\d{6,}/.exec(c.url)?.[0] : undefined;
  return { id: number ? `apprenticeship-${number}` : idOf(c), ...listing, checked: today(now) };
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
    // One from each school, and a mix of work: not twenty teaching assistants in one area.
    const work = `${c.area}|${plain(c.title).split(' ').slice(-1)[0]}`;
    const n = areas.get(c.area) ?? 0;
    const alike = areas.get(work) ?? 0;
    if (looked[keyOf(c)]?.found || seen.has(c.org) || n >= SCHOOLS_IN_AREA || alike >= SCHOOLS_ALIKE) return false;
    seen.add(c.org);
    areas.set(c.area, n + 1);
    areas.set(work, alike + 1);
    return true;
  });
}

/** Three employers with apprenticeships, then one school, and so on: a search covers all of an employer's, and only one of a school's. */
const inTurn = (employers: Candidate[][], schools: Candidate[]): Candidate[] =>
  Array.from({ length: Math.max(Math.ceil(employers.length / 3), schools.length) }, (_, i) => [...employers.slice(i * 3, i * 3 + 3).flat(), ...schools.slice(i, i + 1)]).flat();

type Feed = () => Promise<{ drafts: Draft[]; ok: boolean; note: string }>;

export async function find({ before, read, search, now, register = employers, picked = chosen, schools = true, apprenticeships, searches = 30, pause = 0 }: { before: Before; read: Read; search?: Search; now: number; register?: Employer[]; picked?: Opportunity[]; schools?: boolean; apprenticeships?: Feed; searches?: number; pause?: number }): Promise<Outcome> {
  const report: string[] = [];
  const candidates: Candidate[] = [];
  const kept: Opportunity[] = [];
  const reached = new Map<string, boolean>();
  const left: string[] = [];

  const [chosenNow, employersNow, schoolsNow, apprenticeshipsNow] = await Promise.all([
    Promise.all(picked.map(async (o) => ({ o, ...(await readChosen(o, read, now)) }))),
    Promise.all(register.map(async (employer) => ({ employer, ...(await readEmployer(employer, read, now).catch((error: Error) => ({ listings: [], notes: [`failed: ${error.message}`], ok: false }))) }))),
    schools ? readSchools(read, now) : { listings: [], ok: false, note: 'not read' },
    apprenticeships ? apprenticeships() : { drafts: [], ok: false, note: 'not read, as there is no key (see finder/README.md)' },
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
  const nearly = (org: string) => plain(org).split(' ').slice(0, 2).join(' ');
  const others = Map.groupBy([...kept, ...candidates, ...fine], ({ org }) => nearly(org));
  const training = apprenticeshipsNow.drafts.filter(({ listing }) => !others.get(nearly(listing.org))?.some((other) => same(other, listing)));

  // Too little to go on: a network fault here, most likely, and not a hundred employers closing.
  const opened = [...reached.values()].filter(Boolean).length;
  if (opened < register.length / 2) {
    report.push(`Only ${opened} of ${register.length} employers could be read, so the list was left as it was.`);
    return { opportunities: before.opportunities.filter((o) => Date.parse(o.closes) > now), looked: before.looked, report, trusted: false };
  }

  // LinkedIn: employers first, then the schools' jobs and the apprenticeships that would be shown.
  let looked: LookedList = Object.fromEntries(Object.entries(before.looked).filter(([key]) => key.slice(-10) >= today(now - DAY)));
  looked = carried(looked, before.opportunities, [...candidates, ...fine, ...training.map((d) => d.listing)]);
  const shares = fairShare(training, looked);
  let asked = 0;
  if (search) {
    const one = await look([...candidates, ...inTurn(shares, shareOut(fine, looked))], looked, search, searches, now, pause);
    ({ looked, asked } = one);
    if (one.problem) report.push(`The LinkedIn check stopped: ${one.problem}.`);
  }
  const clear = (c: Pick<Candidate, 'org' | 'title' | 'closes'>) => looked[keyOf(c)]?.found === false;
  const shownSchools = shareOut(fine.filter(clear), looked);
  const shownTraining = shares.flat().filter(clear).slice(0, APPRENTICESHIPS);
  const onLinkedIn = [...candidates, ...fine, ...training.map((d) => d.listing)].filter((c) => looked[keyOf(c)]?.found);
  const waiting = candidates.filter((c) => !looked[keyOf(c)]);

  const found = [...candidates.filter(clear), ...shownSchools, ...shownTraining].map((c) => publish(c, now));
  const shown = new Set([...found, ...kept].map((o) => o.id));
  // A page that didn't open today: what it held yesterday stays for a few days.
  const held = before.opportunities.filter(
    (o) =>
      Date.parse(o.closes) > now &&
      now - Date.parse(o.checked) < GRACE &&
      !shown.has(o.id) &&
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
    `${opportunities.length} open: ${chosenClear.length} chosen by a person, ${found.length} found (${shownTraining.length} apprenticeships and ${shownSchools.length} school jobs), ${held.length} kept from before.`,
    `Read ${opened} of ${register.length} employers. Schools: ${schoolsNow.note}. Apprenticeships: ${apprenticeshipsNow.note}.`,
    search ? `Made ${asked} of ${searches} searches for LinkedIn. ${shares.flat().filter((c) => !looked[keyOf(c)]).length} apprenticeships are still to be looked for.` : `Nothing was looked for on LinkedIn: there is no search key (see finder/README.md).`,
    `${waiting.length} wait for a LinkedIn check${search ? '' : `, and so do ${fine.length} school jobs`}.`,
  );
  const list = (title: string, lines: string[], most = 80) => lines.length && report.push('', `## ${title}`, ...lines.slice(0, most).map((text) => `- ${text}`), ...(lines.length > most ? [`- and ${lines.length - most} more`] : []));
  list('New', opportunities.filter((o) => !was.has(o.id)).map(line));
  list('Gone', before.opportunities.filter((o) => !is.has(o.id)).map((o) => `${line(o)}${Date.parse(o.closes) <= now ? ' (closed)' : ''}`));
  list('Waiting for a LinkedIn check', waiting.map(line));
  list('Left out: on LinkedIn too', onLinkedIn.map(line));
  list('Left out, or for a person to look at', left, 300);
  return { opportunities, looked, used: count(before.used, asked, now), report, trusted: true };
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
    const [{ opportunities }, { looked, used }] = await Promise.all([get('opportunities.json'), get('opportunities-looked.json')]);
    // The repository's own checks count too: a person may have added some since.
    return { opportunities, looked: { ...own.looked, ...looked }, used };
  } catch {
    return own;
  }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').slice(-2).join('/'))) {
  const now = Date.now();
  const dry = process.argv.includes('--dry');
  const before: Before = process.argv.includes('--local') ? { opportunities: local(FILES.list).opportunities, looked: local(FILES.looked).looked } : await liveNow();
  const key = keyIn(process.env.APPRENTICESHIPS_API_KEY);
  if (process.env.APPRENTICESHIPS_API_KEY?.trim() && !key) console.log('APPRENTICESHIPS_API_KEY is set, but nothing in it looks like a key.');
  const { searches, note } = await allowance(process.env, now, before.used);
  const { opportunities, looked, used, report } = await find({
    before,
    read: reader(),
    search: searchFrom(process.env),
    searches,
    pause: BETWEEN,
    apprenticeships: key ? () => readApprenticeships({ key, now }) : undefined,
    now,
  });
  if (note) report.unshift(note);
  if (!dry) {
    const made = new Date(now).toISOString();
    writeFileSync(FILES.list, `${JSON.stringify({ made, opportunities }, null, 1)}\n`);
    writeFileSync(FILES.looked, `${JSON.stringify({ made, used, looked: Object.fromEntries(Object.entries(looked).sort()) }, null, 1)}\n`);
  }
  // A trial shows every card's words, to be read before anything is published.
  else report.push('', '## Every card', ...opportunities.map((o) => `- ${[o.title, o.org, o.place, o.kind, o.work, o.when, o.pay, o.who, o.deadline].filter(Boolean).join(' | ')}`));
  const text = `# Opportunities, ${today(now)}\n\n${report.join('\n')}\n`;
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text.slice(0, 900_000));
}
