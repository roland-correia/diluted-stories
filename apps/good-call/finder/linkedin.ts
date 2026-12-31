// Leaving out what is already on LinkedIn.
//
// LinkedIn does not allow programs to read its pages, so this never goes there. It asks a
// search service (Tavily or Brave, each with a free allowance every month) whether it knows
// a LinkedIn page about this opening. Not finding one is the most anyone can say, so the
// website says it leaves out what it finds there, never that nothing is there.
//
// An opening nobody has looked for yet is held back, not shown. Every answer is kept with
// its day (`looked`), so nothing is asked twice in a month.

import { askedAs, hintsAt, namesOne } from './names.ts';
import { tidy } from './page.ts';
import { plain, words, type Candidate } from './rules.ts';

const DAY = 86_400_000;
export const AGAIN = 30 * DAY;

export interface Looked {
  /** The day it was looked for. */
  on: string;
  found: boolean;
}
export type LookedList = Record<string, Looked>;

/** One opening, however its page's address changes. */
export const keyOf = (c: Pick<Candidate, 'org' | 'title' | 'closes'>) => `${plain(c.org)}|${plain(c.title)}|${c.closes.slice(0, 10)}`;

/** Words that name no job: "ref", "83977", "j3519", "e". Not a lone figure, as in "level 3". */
const CODE = /^(?:ref|[a-z]|[a-z]*\d{2,}[a-z\d]*)$/;

/**
 * Our rules for names get better, and an opening's key changes with its name. What was found out
 * under the old one still holds, so nothing disappears until it can be looked for again:
 * - at the same address, if it is the only opening there, closing on the same day
 * - or under a name that has only lost a code or its employer: "Apprentice Chef J3519"
 */
export function carried(looked: LookedList, shown: (Pick<Candidate, 'org' | 'title' | 'closes'> & { url: string })[], list: Candidate[]): LookedList {
  const next: LookedList = { ...looked };
  const day = (closes: string) => closes.slice(0, 10);
  const alone = <T extends { url: string }>(all: T[]) => new Map([...Map.groupBy(all, ({ url }) => url)].flatMap(([url, some]) => (some.length === 1 ? [[url, some[0]] as const] : [])));
  const [then, now] = [alone(shown), alone(list)];
  const names = Map.groupBy(Object.keys(looked), (key) => `${key.split('|')[0]}|${key.split('|')[2]}`);
  for (const c of list) {
    if (next[keyOf(c)]) continue;
    const old = now.has(c.url) ? then.get(c.url) : undefined;
    if (old && day(old.closes) === day(c.closes) && looked[keyOf(old)]) {
      next[keyOf(c)] = looked[keyOf(old)];
      continue;
    }
    const [title, own] = [plain(c.title).split(' '), new Set(plain(c.org).split(' '))];
    const before = names.get(`${plain(c.org)}|${day(c.closes)}`)?.find((key) => {
      let i = 0;
      const lost = key.split('|')[1].split(' ').filter((word) => (word === title[i] ? ((i += 1), false) : true));
      return i === title.length && lost.every((word) => CODE.test(word) || own.has(word));
    });
    if (before) next[keyOf(c)] = looked[before];
  }
  return next;
}

export interface Result {
  url: string;
  title: string;
  text: string;
  /** When the page was last changed, if the search engine knows. */
  at?: string;
}
/** What a search service is asked: one opening, on linkedin.com only. */
export type Search = (words: string) => Promise<Result[]>;

const FROM = 'linkedin.com';
export const queryFor = (c: Pick<Candidate, 'org' | 'title'>) => tidy(`${askedAs(c.org)} ${c.title.replace(/["()]/g, ' ')} job`);

/**
 * There are thousands of apprenticeships on the government's service, more than can be shown,
 * so one that might be on LinkedIn is left out. Openings found on an employer's own pages are
 * few, and are left out when they are known to be there.
 */
const isPlenty = (c: Partial<Pick<Candidate, 'url'>>) => Boolean(c.url?.startsWith('https://www.findapprenticeship.service.gov.uk/'));

/** Whether one result is about this opening: the organisation and nearly all of the job's name, in a post or a job page, from the last six months. */
export function isAbout(c: Pick<Candidate, 'org' | 'title'> & Partial<Pick<Candidate, 'url'>>, result: Result, now: number): boolean {
  let url: URL;
  try {
    url = new URL(result.url);
  } catch {
    return false;
  }
  if (!/(?:^|\.)linkedin\.com$/.test(url.hostname) || !/^\/(?:jobs|posts|feed|company|school|pulse)\b/.test(url.pathname)) return false;
  const old = result.at && now - Date.parse(result.at) > 183 * DAY;
  if (old) return false;
  const said = plain(`${result.title} ${result.text} ${decodeURIComponent(url.pathname)}`);
  if (!namesOne(c.org, said) && !(isPlenty(c) && hintsAt(c.org, plain(`${result.title} ${decodeURIComponent(url.pathname)}`)))) return false;
  const name = [...words(c.title)];
  const there = new Set(said.split(' '));
  return name.filter((word) => there.has(word)).length >= Math.ceil(name.length * 0.8);
}

/** Asks once, and again after a pause if told to slow down. */
async function ask(fetcher: typeof fetch, url: string, init: RequestInit): Promise<unknown> {
  for (let attempt = 0; ; attempt += 1) {
    const response = await fetcher(url, { ...init, signal: AbortSignal.timeout(20_000) });
    if (response.status === 429 && attempt < 3) {
      await new Promise((resolve) => setTimeout(resolve, 1200 * (attempt + 1)));
      continue;
    }
    if (!response.ok) throw new Error(`the search service answered ${response.status}`);
    return response.json();
  }
}

/** Tavily's search: 1,000 a month for nothing, with no card (docs.tavily.com/documentation/api-reference/endpoint/search). */
export function tavily(key: string, fetcher: typeof fetch = fetch): Search {
  return async (words) => {
    const body = (await ask(fetcher, 'https://api.tavily.com/search', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      body: JSON.stringify({ query: words, include_domains: [FROM], max_results: 20, search_depth: 'basic', country: 'united kingdom', include_published_date: true }),
    })) as { results?: { url?: string; title?: string; content?: string; published_date?: string | null }[] };
    return (body.results ?? []).map((r) => ({ url: r.url ?? '', title: r.title ?? '', text: r.content ?? '', at: r.published_date ?? undefined }));
  };
}

/** Brave Search's web search (api-dashboard.search.brave.com/documentation). */
export function brave(key: string, fetcher: typeof fetch = fetch): Search {
  return async (words) => {
    const query = new URLSearchParams({ q: `site:${FROM} ${words}`, country: 'GB', search_lang: 'en', count: '20', text_decorations: 'false', spellcheck: 'false' });
    const body = (await ask(fetcher, `https://api.search.brave.com/res/v1/web/search?${query}`, { headers: { accept: 'application/json', 'x-subscription-token': key } })) as {
      web?: { results?: { url?: string; title?: string; description?: string; extra_snippets?: string[]; page_age?: string }[] };
    };
    return (body.web?.results ?? []).map((r) => ({ url: r.url ?? '', title: r.title ?? '', text: [r.description, ...(r.extra_snippets ?? [])].join(' '), at: r.page_age }));
  };
}

/** The search service there is a key for, if there is one. */
export const searchFrom = (env: Record<string, string | undefined>): Search | undefined =>
  env.TAVILY_API_KEY?.trim() ? tavily(env.TAVILY_API_KEY.trim()) : env.BRAVE_SEARCH_KEY?.trim() ? brave(env.BRAVE_SEARCH_KEY.trim()) : undefined;

/** Something that is certainly on LinkedIn. If the service can't find this, its "nothing found" means nothing. */
const KNOWN = '"The Wildlife Trusts" job';

/** How many of one employer's jobs a search asks about. */
const TOGETHER = 6;
/** A search gives back this many results at most. */
const RESULTS = 20;
/** The free plan allows 100 requests a minute. */
const PAUSE = 650;

/** One search about several openings at the same employer. */
export const queryForAll = (list: Pick<Candidate, 'org' | 'title'>[]): string => {
  if (list.length === 1) return queryFor(list[0]);
  const titles = [...new Set(list.map((c) => c.title.replace(/["(),]/g, ' ')))];
  let query = askedAs(list[0].org);
  for (const title of titles) if (query.length + title.length < 380) query += ` ${title},`;
  return tidy(`${query.replace(/,$/, '')} jobs`);
};

const onLinkedIn = (results: Result[]) => results.some((result) => /\/\/(?:[\w-]+\.)?linkedin\.com\//.test(result.url));

/**
 * Looks for openings on LinkedIn, an employer at a time: those waiting for a first look, in
 * the order given, before those due another. Uses at most `most` searches.
 */
export async function look(list: Candidate[], looked: LookedList, search: Search, most: number, now: number, pause = 0): Promise<{ looked: LookedList; asked: number; problem?: string }> {
  const next: LookedList = { ...looked };
  const on = new Date(now).toISOString().slice(0, 10);
  /** An employer's openings, by name: the same job in ten towns has one answer. Up to six names to a search. */
  const inGroups = (due: Candidate[]): Candidate[][][] =>
    [...Map.groupBy(due, (c) => plain(c.org)).values()].flatMap((all) => {
      const jobs = [...Map.groupBy(all, (c) => plain(c.title)).values()];
      return Array.from({ length: Math.ceil(jobs.length / TOGETHER) }, (_, i) => jobs.slice(i * TOGETHER, (i + 1) * TOGETHER));
    });
  const first = list.filter((c) => !next[keyOf(c)]);
  const again = list.filter((c) => next[keyOf(c)] && !next[keyOf(c)].found && now - Date.parse(next[keyOf(c)].on) >= AGAIN);
  const waiting = [...inGroups(first), ...inGroups(again)];
  // An employer that puts some of its apprenticeships on LinkedIn may well put the rest there,
  // so once one is found the others are left out too, and no more searches are spent on it.
  const there = new Set(Object.entries(next).flatMap(([key, { found }]) => (found ? [key.split('|')[0]] : [])));
  const done = (problem?: string) => {
    for (const c of list) if (isPlenty(c) && there.has(plain(c.org)) && !next[keyOf(c)]?.found) next[keyOf(c)] = { on, found: true };
    return { looked: next, asked, ...(problem ? { problem } : {}) };
  };
  let asked = 0;
  // Nothing found only means something once the service has shown it knows LinkedIn's pages.
  let works = false;
  while (waiting.length && asked < most) {
    const group = waiting.shift()!;
    if (isPlenty(group[0][0]) && there.has(plain(group[0][0].org))) continue;
    if (pause && asked) await new Promise((resolve) => setTimeout(resolve, pause));
    let results: Result[];
    try {
      asked += 1;
      results = await search(queryForAll(group.map(([c]) => c)));
      works ||= onLinkedIn(results);
      if (!works) {
        if (asked >= most) break;
        asked += 1;
        works = onLinkedIn(await search(KNOWN));
        if (!works) return done('it could not find a page that is certainly on LinkedIn, so its answers were not used');
      }
    } catch (error) {
      // No answer is not a "no": what is waiting goes on waiting.
      return done((error as Error).message);
    }
    const found = group.filter(([c]) => results.some((result) => isAbout(c, result, now)));
    for (const c of found.flat()) next[keyOf(c)] = { on, found: true };
    if (found.length) there.add(plain(group[0][0].org));
    if (found.length && isPlenty(group[0][0])) continue;
    const missing = group.filter((job) => !found.includes(job));
    // Every result was about this employer, so there may be more of its jobs than fitted: ask again about fewer at a time.
    const full = results.length >= RESULTS && results.every((result) => namesOne(group[0][0].org, plain(`${result.title} ${result.text}`)));
    if (full && group.length > 1 && missing.length) {
      const half = Math.ceil(missing.length / 2);
      waiting.unshift(...[missing.slice(0, half), missing.slice(half)].filter((part) => part.length));
      continue;
    }
    for (const c of missing.flat()) next[keyOf(c)] = { on, found: false };
  }
  return done();
}

// ---------------------------------------------------------------- how many searches there are

/** Kept back for each day left in the month, so that new openings can always be looked for. */
const A_DAY = 20;
/** The least a run makes while there are any left, and the most, so it ends in good time. */
const LEAST = 5;
const MOST = 450;

/** Searches made this month, by our own count. */
export interface Used {
  month: string;
  searches: number;
}
const monthOf = (now: number) => new Date(now).toISOString().slice(0, 7);
export const count = (used: Used | undefined, more: number, now: number): Used => ({ month: monthOf(now), searches: (used?.month === monthOf(now) ? used.searches : 0) + more });

/**
 * How many searches this run may make. Tavily says how many of the month's are used, and its
 * month starts on the 1st: whatever isn't needed for the days to come can be used now.
 */
export async function allowance(env: Record<string, string | undefined>, now: number, ours?: Used, fetcher: typeof fetch = fetch): Promise<{ searches: number; note: string }> {
  const most = Number(env.FIND_SEARCHES) || 0;
  const key = env.TAVILY_API_KEY?.trim();
  if (!key) return { searches: most || 30, note: '' };
  try {
    const { key: used, account } = (await ask(fetcher, 'https://api.tavily.com/usage', { headers: { authorization: `Bearer ${key}` } })) as { key?: { usage?: number; limit?: number | null }; account?: { plan_usage?: number; plan_limit?: number | null } };
    // Its count can be some hours behind, so ours counts too.
    const [spent, limit] = [Math.max(account?.plan_usage ?? 0, used?.usage ?? 0, count(ours, 0, now).searches), Math.min(account?.plan_limit ?? 1000, used?.limit ?? Infinity)];
    const left = Math.max(0, limit - spent);
    const date = new Date(now);
    const days = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate() - date.getUTCDate();
    const searches = Math.min(left, MOST, most || MOST, Math.max(LEAST, left - days * A_DAY));
    return { searches, note: `${spent} of this month's ${limit} searches were used before this run.` };
  } catch (error) {
    return { searches: Math.min(most || LEAST, LEAST), note: `The search service did not say how many searches are left: ${(error as Error).message}.` };
  }
}
export const BETWEEN = PAUSE;
