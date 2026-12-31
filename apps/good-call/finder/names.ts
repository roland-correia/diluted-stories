// The names of employers and jobs in official adverts, which often give a company's legal
// name in capitals ("WM MORRISON SUPERMARKETS P L C") and an address in the job's name.
// People should see the name they know, and LinkedIn has to be asked about that one too.

import { begun } from './facts.ts';
import { tidy } from './page.ts';
import { plain, words } from './rules.ts';

const SMALL = new Set(['and', 'at', 'by', 'for', 'in', 'is', 'of', 'on', 'or', 'the', 'to', 'with']);
/** Short words that are words. Any other of three letters or fewer in a name in capitals is taken for initials: BAM, AWE, NHS. */
const WORDS = new Set('dr mr st wm ace air all art ash bay bee ben big box boy bus can car cat city cut dan day dog eat elm end eve eye fit fox fun gem get go hub ice inn ivy jam joe joy key kid kit lab lee max may men new oak old one our out ove pet pie pub ray red roy run sam sea sky spa star sun tea ten tom top toy two van war way we wood zoo'.split(' '));

/** How words begin with three consonants. MBDA doesn't. */
const BEGINS = /^(?:chl|chr|phl|phr|sch|scl|scr|shr|sph|spl|spr|str|thr|thw)/;
/** "ROSEDENE NURSERIES" as people write it: "Rosedene Nurseries". A name that isn't all in capitals is left as it is. */
export function inWords(name: string): string {
  const letters = name.replace(/[^A-Za-z]/g, '');
  if (letters.length < 5 || letters !== letters.toUpperCase()) return name;
  return name.replace(/[A-Z0-9]+(?:'[A-Z]+)*/g, (word, at: number) => {
    const low = word.toLowerCase();
    if (/\d/.test(word)) return word;
    if (SMALL.has(low)) return at > 0 ? low : low[0].toUpperCase() + low.slice(1);
    if (!WORDS.has(low) && (word.length <= 3 || !/[AEIOUY]/.test(word) || (/^(?!mc)[^aeiouy]{3}/.test(low) && !BEGINS.test(low)))) return word;
    return low.replace(/^(?:mc|o')?[a-z]/, (start) => start.replace(/^[a-z]/, (c) => c.toUpperCase()).replace(/[a-z]$/, (c) => (start.length > 1 ? c.toUpperCase() : c))).replace(/'(?=[a-z]{2})[a-z]/g, (c) => c.toUpperCase());
  });
}

const LEGAL = /[\s,]+(?:\(?(?:ltd|limited|plc|p\.? ?l\.? ?c|llp|l\.l\.p|c\.?i\.?c|inc|incorporated)\.?\)?)$/i;

/** The name to show: the one it trades under, if the advert says, without "Ltd". */
export function employerOf(name: string): string {
  let org = tidy(name).replace(/\bU\.K\.?(?!\w)/gi, 'UK').replace(/\b(ST)\.(?=[A-Z])/gi, '$1. ').replace(/([\w.'])\(/g, '$1 (').replace(/\)(?=\w)/g, ') ').replace(/(s')(?=[A-Z][a-z])/g, '$1 ').replace(/,(?=[A-Za-z])/g, ', ').replace(/\bnhs\b/gi, 'NHS');
  const trading = /\b(?:t\/a|trading as)\s+(.{3,})$/i.exec(org);
  if (trading) org = trading[1];
  while (LEGAL.test(org)) org = org.replace(LEGAL, '');
  return inWords(tidy(org.replace(/[\s,]+$/, '')));
}

// What a legal name often ends with, and the name on the door doesn't.
const ENDINGS = new Set('ltd limited plc llp cic uk gb england britain great united kingdom europe international global group holdings holding services service company co solutions trading operations restaurants retail supermarkets supermarket stores the'.split(' '));
/** Words that can't stand for an employer on their own. */
const COMMON = new Set('academy apprenticeship building business care childcare city college community construction council dental education electrical engineering first food health healthcare home homes hotel legal local national nursery nurseries property recruitment royal school schools security smart support technology training transport trust university'.split(' '));

/** Names on LinkedIn that nothing in the legal one gives away. */
const ALSO: Record<string, string> = {
  'bam nuttall': 'bam',
  'bam construct': 'bam',
  'devonport royal dockyard': 'babcock',
  whitbread: 'premier inn',
};

/** The part of a name that would be on LinkedIn, in the same capitals: "Laing O'Rourke" of "Laing O'Rourke Services". */
export function shortName(org: string): string {
  const parts = org.split(',')[0].split(' ').filter(Boolean);
  if (parts.length > 1 && /^(?:the|wm)$/i.test(parts[0])) parts.shift();
  const enough = (left: string[]) => left.length > 1 || (left[0]?.length >= 4 && !COMMON.has(plain(left[0])));
  while (parts.length > 1 && ENDINGS.has(plain(parts.at(-1)!)) && enough(parts.slice(0, -1))) parts.pop();
  while (parts.length > 2 && /^(?:and|&|-)$/i.test(parts.at(-1)!)) parts.pop();
  return parts.join(' ');
}

/** Whether a text names this employer, by any of the names it goes by. "Morrison" is also "Morrisons" and "Morrison's". */
export function namesOne(org: string, text: string): boolean {
  const short = plain(shortName(org));
  return [short, ALSO[short]].some((name) => name && new RegExp(`\\b${name.replace(/ ?s$/, '')} ?s?\\b`).test(text));
}
// Words in many employers' names, which on their own say nothing about which it is.
const ORDINARY = new Set('association borough bright brothers central children church construct county days design development early eastern energy equipment foundation garage green happy house infrastructure junior kids learning little management media metropolitan motor motors north northern nuclear optical park partners partnership place power primary products senior sons south southern stars street superstores systems training utilities water west western years'.split(' '));
/** Whether a text has any part of the name that is this employer's own: "Arup", of "Ove Arup & Partners International". */
export function hintsAt(org: string, text: string): boolean {
  const own = org
    .split(/[\s,()&/-]+/)
    .filter((part) => part.length >= 4 || /^[A-Z0-9]{3}$/.test(part))
    .map((part) => plain(part).replace(/ s$/, ''))
    .filter((part) => part && !ENDINGS.has(part) && !COMMON.has(part) && !ORDINARY.has(part) && !SMALL.has(part));
  return own.some((part) => new RegExp(`\\b${part.replace(/s$/, '')} ?s?\\b`).test(text));
}
/** What to ask a search service for. */
export const askedAs = (org: string): string => {
  const short = shortName(org);
  const also = ALSO[plain(short)];
  return `"${short}"${also ? ` "${also}"` : ''}`;
};

const POSTCODE = /\b[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}\b/i;
/** Words that say it is an apprenticeship, and nothing about which. */
const PLAIN = /^(?:apprentice(?:ship)?s?|advanced|higher|intermediate|degree|level|\d+)$/;

/** The parts of a job's name: "Early Years Educator- Redcar,TS10 2RF" has two. */
const parts = (title: string) =>
  tidy(title.replace(/(\w)[-–] /g, '$1 - ').replace(/ [-–](?=\w)/g, ' - ').replace(/,(?=[A-Za-z])/g, ', '))
    .split(/\s+[-–|]\s+/)
    .filter(Boolean);

/** The job's name without the employer, the address or the place, as the card has those already. Nothing, if that leaves no job. */
export function jobName(title: string, org: string, place: string, postcode: string): string | undefined {
  const outward = postcode.toUpperCase().replace(/\s*\d[A-Z]{2}$/, '');
  const known = new Set([...words(org), ...words(place)]);
  const kept = parts(title).filter((part, i) => {
    if (i === 0) return true;
    if (POSTCODE.test(part) || (outward && new RegExp(`\\b${outward}\\b`, 'i').test(part))) return false;
    const said = [...words(part)];
    return said.length > 0 && !said.every((word) => known.has(word));
  });
  let name = tidy(kept.join(' - ').replace(new RegExp(`[\\s,(]*${POSTCODE.source}\\)?`, 'gi'), '').replace(/[\s,(-]+$/, ''));
  // A place after a comma: "Civil Engineering, Leeds", "Early Years Educator, Chelmsford 06LL".
  for (let tail = /^(.+), ([^,]+)$/.exec(name); tail && [...words(tail[2])].every((word) => known.has(word) || /^\d+[a-z]{2}$/.test(word)); tail = /^(.+), ([^,]+)$/.exec(name)) name = tail[1];
  // The employer again, in brackets or after "at": "HR Apprentice (Sea Support Services)".
  const again = /^(.+?)(?: \(([^()]+)\)| at (.+))$/.exec(name);
  if (again && [...words(again[2] ?? again[3])].every((word) => known.has(word) || LEGAL.test(` ${word}`))) name = again[1];
  name = name.replace(/ apprentice(ship)?\b/g, ' Apprentice$1');
  if ([...words(name)].every((word) => PLAIN.test(word))) return undefined;
  return begun(/\bapprentic/i.test(name) ? name : `${name} Apprentice`);
}

/** Which job it is, whatever the town: two with the same one are the same work. */
export const jobKind = (title: string): string => {
  const all = parts(title).map((part) => [...words(part)].filter((word) => !PLAIN.test(word)).join(' '));
  return all.find(Boolean) ?? plain(title);
};
