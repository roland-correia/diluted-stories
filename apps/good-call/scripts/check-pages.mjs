// Every page of the built website: a title and description of its own, a picture for when it is
// shared, headings in order, no id used twice, a description on every picture, and links within
// the site that lead somewhere.
//   npm run build && npm run check-pages
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = join(import.meta.dirname, '../dist');
const SITE = 'https://dilutedstories.com';
const BASE = '/projects/good-call';

const decode = (text) => text.replace(/&(amp|quot|lt|gt|#39|#x27|#38|#34);/g, (_, code) => ({ amp: '&', quot: '"', lt: '<', gt: '>', '#39': "'", '#x27': "'", '#38': '&', '#34': '"' })[code]);
/** A tag's attributes, in quotes or not. */
const attributes = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)].slice(1).map(([, name, a, b, c]) => [name.toLowerCase(), decode(a ?? b ?? c ?? '')]));

const pages = new Map();
for (const file of readdirSync(dist, { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const source = readFileSync(join(dist, file), 'utf8');
  // Scripts, styles and comments hold no tags of the page's own.
  const html = source.replace(/<!--[\s\S]*?-->/g, '').replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/g, '$1</$2>');
  const page = { title: '', description: '', picture: '', moved: false, headings: [], ids: [], steps: [], links: [], unlabelled: 0 };
  page.title = decode(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '').trim();
  // Another age group's notice takes the place of the page, so its heading isn't one of the page's.
  const own = html.replace(/<section class="age-gate"[\s\S]*?<\/section>/, '');
  for (const [tag, name] of own.matchAll(/<([a-z][a-z0-9]*)\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi)) {
    const at = attributes(tag);
    if (name === 'meta' && at.name === 'description') page.description = at.content;
    if (name === 'meta' && at.property === 'og:image') page.picture = at.content;
    if (name === 'meta' && at['http-equiv']?.toLowerCase() === 'refresh') page.moved = true;
    if (/^h[1-6]$/.test(name)) page.headings.push(Number(name[1]));
    if ('id' in at) page.ids.push(at.id);
    // A module opens at one of its steps: '#step=the-meme' (src/scripts/deck.ts).
    if ('data-key' in at) page.steps.push(`step=${at['data-key']}`);
    // The garage opens at one of its parts: '#brakes' (src/scripts/garage.ts).
    if ('data-panel' in at) page.steps.push(at['data-panel']);
    if (name === 'a' && at.href) page.links.push(at.href);
    if (name === 'img' && !('alt' in at)) page.unlabelled++;
  }
  pages.set(`/${relative(dist, join(dist, file)).replace(/index\.html$/, '')}`, page);
}

const problems = [];
const seen = { title: new Map(), description: new Map() };
let links = 0;
for (const [path, page] of pages) {
  const say = (what) => problems.push(`${path}: ${what}`);
  // An old address only sends people on.
  if (page.moved) continue;
  for (const what of ['title', 'description']) {
    if (!page[what]) say(`no ${what}`);
    else if (seen[what].has(page[what])) say(`the same ${what} as ${seen[what].get(page[what])}`);
    else seen[what].set(page[what], path);
  }
  if (!page.picture.startsWith(SITE + BASE) || !existsSync(join(dist, page.picture.slice((SITE + BASE).length)))) say(`no picture for sharing (${page.picture || 'none'})`);
  if (page.headings.filter((level) => level === 1).length !== 1) say(`${page.headings.filter((level) => level === 1).length} main headings`);
  const skip = page.headings.findIndex((level, i) => i > 0 && level > page.headings[i - 1] + 1);
  if (skip > 0) say(`a heading goes from level ${page.headings[skip - 1]} to ${page.headings[skip]}`);
  const twice = page.ids.filter((id, i) => page.ids.indexOf(id) !== i);
  if (twice.length) say(`an id used twice: ${[...new Set(twice)].join(', ')}`);
  if (page.unlabelled) say(`${page.unlabelled} pictures without alt`);
  for (const link of new Set(page.links)) {
    const url = new URL(link, SITE + BASE + path);
    if (url.origin !== SITE || !url.pathname.startsWith(BASE)) continue;
    links++;
    const to = decodeURIComponent(url.pathname.slice(BASE.length)) || '/';
    const target = pages.get(to) ?? pages.get(`${to}/`);
    if (!target) {
      if (!existsSync(join(dist, to)) || to.endsWith('/')) say(`a link to ${to}, which isn't there`);
    } else if (target.moved) say(`a link to ${to}, an old address`);
    else if (url.hash.length > 1 && ![...target.ids, ...target.steps].includes(decodeURIComponent(url.hash.slice(1)))) say(`a link to ${to}${url.hash}, but that page has no such place`);
  }
}

const own = [...pages.values()].filter((page) => !page.moved).length;
if (!own) problems.push('No pages. Run npm run build first.');
console.log(`${own} pages, ${pages.size - own} old addresses, ${links} links within the site: ${problems.length ? `${problems.length} to fix` : 'all right'}.`);
problems.forEach((line) => console.log(' -', line));
process.exitCode = problems.length ? 1 : 0;
