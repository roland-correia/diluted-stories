// Reading pages politely: only secure pages, only what a site's robots.txt allows, one page
// at a time from each site with a pause in between, and never more than a few megabytes.

const AGENT = 'Mozilla/5.0 (compatible; opportunities check)';
const PAUSE = 400;
const LONGEST = 25_000;
const BIGGEST = 4_000_000;

export interface Page {
  status: number;
  url: string;
  text: string;
  why?: string;
}
export type Read = (url: string) => Promise<Page>;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
/** One website, with or without its www. */
export const siteOf = (url: string) => new URL(url).hostname.replace(/^www\./, '');

/** What robots.txt says to everyone: the longest rule that fits a path decides, and Allow wins a tie. */
export function allowedBy(robots: string, path: string): boolean {
  let mine = false;
  let naming = false;
  const rules: { allow: boolean; path: string }[] = [];
  for (const line of robots.split(/\r?\n/)) {
    const [, name, value] = /^\s*([a-z-]+)\s*:\s*([^#]*?)\s*(?:#.*)?$/i.exec(line) ?? [];
    if (!name) continue;
    const key = name.toLowerCase();
    if (key === 'user-agent') {
      // Several names in a row share the rules that follow.
      mine = naming ? mine || value === '*' : value === '*';
      naming = true;
    } else {
      naming = false;
      if (mine && value && (key === 'allow' || key === 'disallow')) rules.push({ allow: key === 'allow', path: value });
    }
  }
  const fits = (rule: string) => new RegExp(`^${rule.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\$$/, '\u0000').replace(/\$/g, '\\$').replace('\u0000', '$')}`).test(path);
  const best = rules.filter((rule) => fits(rule.path)).sort((a, b) => b.path.length - a.path.length || Number(b.allow) - Number(a.allow))[0];
  return best?.allow ?? true;
}

/**
 * A reader that remembers what it has read, for one run. A site that has kept it waiting twice
 * isn't asked again, and after `within` nothing more is, so one bad day somewhere never stops
 * the rest from being published.
 */
export function reader(fetcher: typeof fetch = fetch, within = 5 * 60_000): Read {
  const end = Date.now() + within;
  const slow = new Map<string, number>();
  const pages = new Map<string, Promise<Page>>();
  const robots = new Map<string, Promise<string>>();
  const queues = new Map<string, Promise<unknown>>();

  async function get(url: string): Promise<Page> {
    let last: Page = { status: 0, url, text: '' };
    for (let attempt = 0; attempt < 2; attempt += 1) {
      if (attempt) await wait(1500);
      const stop = new AbortController();
      let clock: ReturnType<typeof setTimeout> | undefined;
      try {
        // The clock covers the whole page, words and all: a site that starts to answer and then
        // stops can otherwise hold up everything behind it for ever.
        const late = new Promise<never>((_, reject) => {
          clock = setTimeout(() => {
            reject(Object.assign(new Error('too slow'), { name: 'TimeoutError' }));
            stop.abort();
          }, LONGEST);
        });
        const whole = async (): Promise<Page> => {
          const response = await fetcher(url, { signal: stop.signal, headers: { 'user-agent': AGENT, accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.5', 'accept-language': 'en-GB,en;q=0.8' } });
          const kind = response.headers.get('content-type') ?? '';
          const readable = response.ok && /html|json|xml|text/.test(kind) && Number(response.headers.get('content-length') ?? 0) < BIGGEST;
          const text = readable ? (await response.text()).slice(0, BIGGEST) : '';
          if (!readable) void response.body?.cancel().catch(() => undefined);
          return { status: response.status, url: response.url || url, text };
        };
        const reading = whole();
        reading.catch(() => undefined);
        last = await Promise.race([reading, late]);
        // Only a busy or broken server is worth asking again.
        if (last.status < 500) return last;
      } catch (error) {
        const { name, cause } = error as Error & { cause?: { code?: string } };
        last = { status: 0, url, text: '', why: cause?.code ?? name };
      } finally {
        clearTimeout(clock);
      }
    }
    return last;
  }

  return (url) => {
    const held = pages.get(url);
    if (held) return held;
    const { origin, pathname, search } = new URL(url);
    if (!url.startsWith('https://')) return Promise.resolve({ status: 0, url, text: '', why: 'not a secure page' });
    if (!robots.has(origin)) {
      robots.set(
        origin,
        get(`${origin}/robots.txt`).then(({ status, text }) => (status === 200 && !/<html/i.test(text) ? text : '')),
      );
    }
    const page = Promise.all([robots.get(origin)!, queues.get(origin) ?? Promise.resolve()]).then(async ([rules]) => {
      if (Date.now() > end) return { status: 0, url, text: '', why: 'there was no time left' };
      if ((slow.get(origin) ?? 0) >= 2) return { status: 0, url, text: '', why: 'the site stopped answering' };
      if (!allowedBy(rules, pathname + search)) return { status: 0, url, text: '', why: 'its robots.txt asks scripts not to' };
      const got = await get(url);
      if (got.why === 'TimeoutError') slow.set(origin, (slow.get(origin) ?? 0) + 1);
      await wait(PAUSE);
      return got;
    });
    pages.set(url, page);
    queues.set(origin, page);
    return page;
  };
}
