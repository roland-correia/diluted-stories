// Opens every page that Good Call sends people to, and says which ones have gone or look as
// if the service behind them has closed. A helpline that Good Call listed shut down, and
// nothing noticed for months: this is so that it can't happen again.
//
//   npm run check-outside          every link, in about a minute
//
// It runs by itself every Monday (.github/workflows/good-call-outside.yml). When it finds
// something, the run fails, and GitHub emails whoever looks after the project. Read the page
// before you change anything here: a charity that says it has closed for Christmas hasn't closed.
//
// Plenty of sites turn scripts away (403, 429, a puzzle). Those are counted, left alone and
// never argued with. They need a person to look now and then.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const src = join(import.meta.dirname, '../src');
const AT_ONCE = 24;

/** Pages that somebody has read, and that are all right, though they use the words below. */
const fine = new Set([
  'https://www.fscs.org.uk/', // Its news is about banks and brokers that have failed, not about itself.
]);

const closing = new RegExp([
  '(?:is|are|went|entered|gone) (?:now )?in(?:to)? administration\\b', 'administrators (?:of|have|were)', '(?:charity|service|helpline|organisation) has (?:now |permanently |sadly )?(?:closed|ceased)',
  'have closed our (?:doors|service|helpline)', 'has now closed', 'no longer (?:operating|operational|operates|taking calls)', 'ceased (?:operations|operating|trading on)', 'permanently closed',
  'website is no longer', 'domain (?:is )?for sale', 'buy this domain',
].join('|'), 'i');

const links = new Map();
for (const name of readdirSync(src, { recursive: true })) {
  if (!/\.(ts|astro|yaml)$/.test(name)) continue;
  for (const [found] of readFileSync(join(src, name), 'utf8').matchAll(/https?:\/\/[^\s'"`)<>\\]+/g)) {
    const url = found.replace(/[.,:;]+$/, '');
    // Our own pages are in check-pages.mjs. LinkedIn asks not to be opened by scripts.
    if (/\$\{|dilutedstories\.com|w3\.org|schema\.org|linkedin\.com/.test(url)) continue;
    if (!links.has(url)) links.set(url, name);
    // The front page is where a service says that it's closing.
    const front = new URL(url).origin + '/';
    if (!links.has(front) && !/(^|\.)gov\.uk$|(^|\.)nhs\.uk$/.test(new URL(url).hostname)) links.set(front, name);
  }
}

const words = (html) => html.replace(/<(script|style|noscript|template)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');

async function look(url) {
  let last;
  for (let go = 0; go < 2; go++) {
    try {
      const answer = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (link check)', 'Accept-Language': 'en-GB' }, signal: AbortSignal.timeout(12_000) });
      if (answer.status === 404 || answer.status === 410) last = { gone: `it answers ${answer.status}` };
      else if (!answer.ok) return { shut: answer.status };
      else {
        if (!/html/.test(answer.headers.get('content-type') ?? '')) { await answer.body?.cancel(); return {}; }
        const text = words(await answer.text());
        const at = text.search(closing);
        return at < 0 || fine.has(url) ? {} : { closing: text.slice(Math.max(0, at - 90), at + 110).trim() };
      }
    } catch (error) {
      const code = error.cause?.code ?? error.name;
      last = code === 'ENOTFOUND' ? { gone: 'there is nothing at that address' } : { shut: code };
    }
    await new Promise((done) => setTimeout(done, 1500));
  }
  return last;
}

const todo = [...links].map(([url, name]) => ({ url, name }));
const results = [];
await Promise.all(Array.from({ length: AT_ONCE }, async () => {
  for (let next; (next = todo.shift());) results.push({ ...next, ...(await look(next.url)) });
}));

const front = (url) => new URL(url).pathname === '/' && !new URL(url).search;
// A front page that we only guessed at, and that isn't there, says nothing about the link itself.
const gone = results.filter((r) => r.gone && !(front(r.url) && results.some((other) => other.url !== r.url && other.url.startsWith(r.url) && !other.gone)));
const closed = results.filter((r) => r.closing);
const shut = results.filter((r) => r.shut);

for (const r of closed) console.log(`MAY HAVE CLOSED  ${r.url}\n  in src/${r.name}\n  "...${r.closing}..."\n`);
for (const r of gone) console.log(`GONE  ${r.url}\n  in src/${r.name}: ${r.gone}\n`);
console.log(`${results.length} pages: ${closed.length} may have closed, ${gone.length} gone, ${shut.length} that don't open for a script.`);
process.exitCode = closed.length || gone.length ? 1 : 0;
