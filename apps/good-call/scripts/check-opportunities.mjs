// Reads every opportunity a person chose, and every article and scam-library link, again
// (npm run check-opportunities), and says how the live list is doing: how many are open, for
// whom, and whether the daily search (finder/) is still running. Of the chosen ones, says which
// have closed, which close this week, which page no longer opens, and which no longer mentions
// its deadline. It changes nothing: a person reads the page and decides. Some official sites
// refuse scripts; those are listed to open by hand.

import { chosen as opportunities } from '../src/lib/opportunities-list.ts';
import { articles } from '../src/lib/articles.ts';
import { scamSources } from '../src/lib/scam-library.ts';

const read = async (url) => {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (link check)', accept: 'text/html,*/*' } });
    return { status: response.status, text: response.ok ? await response.text() : '' };
  } catch (error) {
    return { status: 0, text: '', why: error.cause?.code ?? error.name };
  }
};
const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ').toLowerCase();

/** The usual ways of writing a date: "4 January", "4th January", "January 4", "04/01/2027". */
function datesIn(iso) {
  const [year, month, day] = iso.slice(0, 10).split('-');
  const long = new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' }).toLowerCase();
  const d = Number(day);
  const nth = d % 10 === 1 && d !== 11 ? 'st' : d % 10 === 2 && d !== 12 ? 'nd' : d % 10 === 3 && d !== 13 ? 'rd' : 'th';
  return [
    ...[long, long.slice(0, 3)].flatMap((m) => [`${d} ${m}`, `${d}${nth} ${m}`, `${d} ${nth} ${m}`, `${d}${nth} of ${m}`, `${m} ${d}`]),
    `${day}/${month}/${year}`,
    `${day}/${month}/${year.slice(2)}`,
    `${year}-${month}-${day}`,
  ];
}

// 202, 403 and 429 are how sites turn scripts away.
const refused = (status) => [202, 403, 429].includes(status);
const now = Date.now();
const notes = await Promise.all(
  opportunities.map(async (item) => {
    const closes = new Date(item.closes).getTime();
    if (closes <= now) return `CLOSED   ${item.id}: remove it`;
    const { status, text, why } = await read(item.url);
    if (refused(status)) return `BY HAND  ${item.id}: the site refuses scripts (${status}). ${item.url}`;
    if (!text) return `BROKEN   ${item.id}: ${status || why}. ${item.url}`;
    const page = plain(text);
    // "31 January, 12:00am" is the end of the 30th, which is what we show.
    const dates = [...datesIn(item.closes), ...(/T23:59/.test(item.closes) && /\b12[:.]00 ?am\b/.test(page) ? datesIn(new Date(Date.parse(`${item.closes.slice(0, 10)}T12:00:00Z`) + 864e5).toISOString()) : [])];
    if (!dates.some((date) => page.includes(date))) return `LOOK     ${item.id}: its page does not mention "${item.deadline}". ${item.url}`;
    return closes - now < 7 * 864e5 ? `SOON     ${item.id}: closes ${item.deadline}` : null;
  }),
);
const links = [...new Set([...articles.flatMap((a) => a.sources.map((s) => s.url)), ...Object.values(scamSources).map((s) => s.url)])];
const broken = (await Promise.all(links.map(async (url) => ({ url, ...(await read(url)) })))).filter((link) => link.status !== 200);

// What is on the website now. The daily search writes it, so its newest check says when that last ran.
const live = await read('https://dilutedstories.com/projects/good-call/data/opportunities.json');
let list = [];
try {
  list = JSON.parse(live.text).opportunities.filter((o) => new Date(o.closes) > now);
} catch {
  console.log(`BROKEN   the live list: ${live.status || live.why}`);
}
if (list.length) {
  const openTo = (age) => list.filter((o) => o.minAge <= age).length;
  const newest = list.map((o) => o.checked).sort().at(-1);
  console.log(`LIVE     ${list.length} open on the website: ${openTo(13)} for ages 13 to 15, ${openTo(16)} for 16 and 17, all for adults. Last checked ${newest}.`);
  if (now - new Date(newest) > 3 * 864e5) console.log('LATE     the daily search has not run for over three days: look at the Actions tab on GitHub.');
}
console.log(`${opportunities.length} chosen by a person, ${links.length} sources.`);
for (const note of notes.filter(Boolean).sort()) console.log(note);
for (const link of broken) {
  const byHand = refused(link.status);
  console.log(`${byHand ? 'BY HAND ' : 'BROKEN  '} source: ${link.status || link.why}. ${link.url}`);
}
if (notes.some((note) => /^(CLOSED|BROKEN)/.test(note ?? '')) || broken.some((link) => link.status === 404 || link.status === 410)) process.exitCode = 1;
