// An employer's page as plain blocks of text, each with its heading level and links. No page
// is ever run or shown: only its words are read.

export interface Link {
  href: string;
  text: string;
}
export interface Block {
  /** 1 to 6 for a heading, 0 for anything else. */
  level: number;
  text: string;
  links: Link[];
}

const NAMED: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', pound: '£', ndash: '–', mdash: '–', rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', hellip: '…', bull: '•', middot: '·', eacute: 'é', ecirc: 'ê', euro: '€', shy: '', zwnj: '' };

export const decode = (text: string): string =>
  text
    .replace(/&#(\d+);/g, (_, n) => character(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => character(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (whole, name) => NAMED[name.toLowerCase()] ?? whole);
const character = (n: number) => (n > 0 && n < 0x110000 ? String.fromCodePoint(n) : '');

/** One line of plain words: straight quotes, single spaces, nothing invisible. */
export const tidy = (text: string): string =>
  text
    .replace(/[\u200b-\u200f\u2028-\u202e\u2060\ufeff\u00ad]/g, '')
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

const GONE = /<!--[\s\S]*?-->|<(script|style|noscript|svg|template|nav|footer|select|iframe)\b[\s\S]*?<\/\1\s*>/gi;
const BLOCKS = new Set('address article aside blockquote br button dd details div dl dt figcaption figure h1 h2 h3 h4 h5 h6 header hr li main ol p section summary table tbody td th thead tr ul'.split(' '));

export function blocksOf(html: string, base: string): Block[] {
  const blocks: Block[] = [];
  let now: Block = { level: 0, text: '', links: [] };
  let link: Link | null = null;
  let level = 0;
  const close = () => {
    now.text = tidy(now.text);
    now.links = now.links.map((l) => ({ ...l, text: tidy(l.text) }));
    if (now.text) blocks.push(now);
    // A card is often one link around several blocks: it belongs to each of them.
    now = { level, text: '', links: link ? [link] : [] };
  };
  const body = html.replace(/^[\s\S]*?<body\b[^>]*>/i, '').replace(GONE, ' ');
  for (const [, slash, name, attributes, words] of body.matchAll(/<(\/?)([a-z][a-z0-9]*)\b((?:"[^"]*"|'[^']*'|[^'">])*)>|([^<]+|<)/gi)) {
    if (words !== undefined) {
      const text = decode(words);
      now.text += text;
      if (link) link.text += text;
      continue;
    }
    const tag = name.toLowerCase();
    if (BLOCKS.has(tag)) {
      const heading = /^h([1-6])$/.exec(tag);
      if (heading) level = slash ? 0 : Number(heading[1]);
      close();
      now.level = level;
    } else if (tag === 'a') {
      link = null;
      const href = !slash && /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/i.exec(attributes);
      const to = href && absolute(decode(href[1] ?? href[2] ?? href[3] ?? ''), base);
      if (to) {
        link = { href: to, text: '' };
        now.links.push(link);
      }
    }
  }
  close();
  return blocks;
}

/** A full https address, without its fragment, or nothing for a mailto, a script or a broken one. */
export function absolute(href: string, base: string): string | undefined {
  try {
    const url = new URL(href.trim(), base);
    if (url.protocol === 'http:') url.protocol = 'https:';
    if (url.protocol !== 'https:') return undefined;
    url.hash = '';
    return url.href;
  } catch {
    return undefined;
  }
}

/** Every JobPosting on the page: the facts employers write for search engines (schema.org). */
export function jobPostings(html: string): Record<string, unknown>[] {
  const found: Record<string, unknown>[] = [];
  const look = (value: unknown) => {
    if (Array.isArray(value)) value.forEach(look);
    else if (value && typeof value === 'object') {
      const node = value as Record<string, unknown>;
      if ([node['@type']].flat().includes('JobPosting')) found.push(node);
      else if (node['@graph']) look(node['@graph']);
    }
  };
  for (const [, , json] of html.matchAll(/<script\b[^>]*type\s*=\s*(["']?)application\/ld\+json\1[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      look(JSON.parse(json));
    } catch {
      // Broken data on their page: its words are read instead.
    }
  }
  return found;
}

/**
 * What a page is about: a heading or its title, never the name of the organisation or a
 * general one. Many sites make their own name the first heading on every page.
 */
export function headline(html: string, blocks: Block[], org: string): string {
  const general = (text: string) => {
    const [a, b] = [plainly(text), plainly(org)];
    return !a || a === b || b.includes(a) || a === `the ${b}` || /^(?:vacanc|jobs?$|careers?$|work with|join|current|our |basket|account)|\bmenu$/.test(a);
  };
  const names = [
    ...blocks.filter((block) => block.level === 1).map((block) => block.text),
    ...tidy(decode(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? '')).split(/\s+[|–—-]\s+|\s+[|»]\s*/),
    ...blocks.filter((block) => block.level === 2).slice(0, 1).map((block) => block.text),
  ];
  return names.find((name) => !general(name)) ?? names[0] ?? '';
}
const plainly = (text: string) => text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9 ]+/g, '').replace(/\s+/g, ' ').trim();
