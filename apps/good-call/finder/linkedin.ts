// Leaving out what is already on LinkedIn.
//
// LinkedIn does not allow programs to read its pages, so this never goes there. It asks a
// search service (Tavily or Brave, each with a free allowance every month) whether it knows
// a LinkedIn page about this opening. Not finding one is the most anyone can say, so the
// website says it leaves out what it finds there, never that nothing is there.
//
// An opening nobody has looked for yet is held back, not shown. Every answer is kept with
// its day (`looked`), so nothing is asked twice in a fortnight.

import { tidy } from './page.ts';
import { plain, words, type Candidate } from './rules.ts';

const DAY = 86_400_000;
export const AGAIN = 14 * DAY;

export interface Looked {
  /** The day it was looked for. */
  on: string;
  found: boolean;
}
export type LookedList = Record<string, Looked>;

/** One opening, however its page's address changes. */
export const keyOf = (c: Pick<Candidate, 'org' | 'title' | 'closes'>) => `${plain(c.org)}|${plain(c.title)}|${c.closes.slice(0, 10)}`;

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
export const queryFor = (c: Pick<Candidate, 'org' | 'title'>) => tidy(`"${c.org.split(',')[0]}" ${c.title.replace(/["()]/g, ' ')} job`);

/** Whether one result is about this opening: the organisation and nearly all of the job's name, in a post or a job page, from the last six months. */
export function isAbout(c: Pick<Candidate, 'org' | 'title'>, result: Result, now: number): boolean {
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
  if (!said.includes(plain(c.org.split(',')[0]))) return false;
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

/** Looks for up to `most` openings, those waiting longest for a first look before those due another. */
export async function look(list: Candidate[], looked: LookedList, search: Search, most: number, now: number): Promise<{ looked: LookedList; asked: number; problem?: string }> {
  const next: LookedList = { ...looked };
  const due = list
    .filter((c) => {
      const held = next[keyOf(c)];
      return !held || (!held.found && now - Date.parse(held.on) >= AGAIN);
    })
    .sort((a, b) => Number(Boolean(next[keyOf(a)])) - Number(Boolean(next[keyOf(b)])));
  let asked = 0;
  if (!due.length || most < 2) return { looked: next, asked };
  try {
    asked += 1;
    if (!(await search(KNOWN)).some((result) => /\/\/(?:[\w-]+\.)?linkedin\.com\//.test(result.url))) return { looked: next, asked, problem: 'it could not find a page that is certainly on LinkedIn, so its answers were not used' };
  } catch (error) {
    return { looked: next, asked, problem: (error as Error).message };
  }
  for (const c of due) {
    if (asked >= most) break;
    try {
      const results = await search(queryFor(c));
      asked += 1;
      next[keyOf(c)] = { on: new Date(now).toISOString().slice(0, 10), found: results.some((result) => isAbout(c, result, now)) };
    } catch (error) {
      // No answer is not a "no": what is waiting goes on waiting.
      return { looked: next, asked, problem: (error as Error).message };
    }
  }
  return { looked: next, asked };
}
