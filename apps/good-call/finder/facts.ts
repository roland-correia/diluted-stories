// The facts of a listing, read from an employer's words and written again in our own short
// form: what kind of thing it is, the pay, the hours, who it is for. A fact that isn't
// plainly there is never guessed; the listing says to look at the page.

import type { Kind } from '../src/lib/opportunities-list.ts';
import { tidy } from './page.ts';

export const SEE = 'See the page';

// ---------------------------------------------------------------- kind

const STAFF = /\b(manager|co-?ordinator|officer|lead|leader|assessor|adviser|advisor|administrator|trainer|tutor|teacher|supervisor|recruiter)\b/i;
export function kindOf(title: string, url = ''): Kind {
  const t = title.toLowerCase();
  if (/\/work-?experience/i.test(url) && !STAFF.test(t)) return 'experience';
  if (/\bwork[- ]experience|\binsight (?:day|week)|\btaster (?:day|week)/.test(t) && !STAFF.test(t)) return 'experience';
  if (/\b(?:youth|young|advisory|community|youth advisory|young people'?s?)\s+(?:\w+\s+)?(?:panel|board|forum|council)\b|\byoung (?:producers|ambassadors?)\b/.test(t) && !STAFF.test(t)) return 'voice';
  // A youth group outdoors, such as Dales Young Rangers.
  if (/\b(?:young|junior|youth) rangers?\b/.test(t) && !STAFF.test(t)) return 'volunteering';
  if (/\bvolunteer|\btrustees?\b|\bschool governor\b/.test(t) && !STAFF.test(t.replace(/volunteer(?:s|ing)?\s+(?:shop|team|walk|group|youth)?\s*(?:leader|supervisor)/, ''))) return 'volunteering';
  if (/\bapprentice(?:ship)?s?\b|\btrainee(?:ship)?s?\b|\bintern(?:ship)?s?\b|\bbursar(?:y|ies)\b|\btraining programme\b/.test(t) && !/apprenticeships? .*\b(?:manager|co-?ordinator|officer|assessor|adviser|advisor|administrator|trainer)\b|\bassessor\b/.test(t)) return 'training';
  return 'job';
}

// ---------------------------------------------------------------- pay

/** The least an hour of work can be paid in the UK, from each 1 April: 21 and over, and the lowest for anyone (gov.uk/national-minimum-wage-rates). */
const LEAST: { from: string; adult: number; lowest: number }[] = [
  { from: '2027-04-01', adult: 13.21, lowest: 8.31 },
  { from: '2026-04-01', adult: 12.71, lowest: 8 },
];
export const leastPay = (now: number, apprentice: boolean): number => {
  const rate = LEAST.find((r) => Date.parse(r.from) <= now) ?? LEAST.at(-1)!;
  return apprentice ? rate.lowest : rate.adult;
};

export interface Pay {
  text: string;
  hourly?: number;
  yearly?: number;
}
const money = (n: number) => `£${n % 1 ? n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : n.toLocaleString('en-GB')}`;
const UNITS: [string, RegExp][] = [
  ['an hour', /^[^£]{0,24}?(?:\bper hour|\ban hour|\bhourly|\/\s?h(?:ou)?r?\b|\bp\.?\/?h\.?\b)/i],
  ['a day', /^[^£]{0,16}?(?:\bper day|\ba day|\bdaily)/i],
  ['a week', /^[^£]{0,16}?(?:\bper week|\ba week|\bweekly|\bp\.?w\.?\b)/i],
  ['a month', /^[^£]{0,16}?(?:\bper month|\ba month|\bmonthly|\bpcm\b)/i],
  ['a year', /^[^£]{0,40}?(?:\bper annum|\bper year|\ba year|\bannual(?:ly)?|\bp\.?a\.?\b|\bfte\b)/i],
];

/** The pay, or nothing if the amounts don't make sense. The amount someone would really be paid comes before a full-time equivalent. */
export function payIn(words: string): Pay | undefined {
  const text = tidy(words);
  const found: (Pay & { actual: boolean })[] = [];
  for (const m of text.matchAll(/£\s?(\d[\d,]*(?:\.\d{1,2})?)(k\b)?(?:\s*(?:-|–|—|to)\s*£?\s?(\d[\d,]*(?:\.\d{1,2})?)(k\b)?)?/gi)) {
    const value = (digits?: string, k?: string) => (digits ? Number(digits.replace(/,/g, '')) * (k ? 1000 : 1) : undefined);
    const low = value(m[1], m[2] ?? m[4])!;
    const high = value(m[3], m[4]);
    const after = text.slice(m.index + m[0].length);
    const before = text.slice(Math.max(0, m.index - 40), m.index);
    const unit = UNITS.find(([, shape]) => shape.test(after))?.[0] ?? (low >= 9000 || (low >= 1000 && /\bactual(?: annual)? (?:salary|pay)\D{0,14}$/i.test(before)) ? 'a year' : /\b(?:hourly rate|per hour|rate of pay)\D{0,16}$/i.test(before) && low < 100 ? 'an hour' : undefined);
    if (!unit || !low) continue;
    if (high !== undefined && (high < low || high > low * 3)) continue;
    if ((unit === 'a year' && (low < 1000 || low > 200_000)) || (unit === 'an hour' && low > 200)) continue;
    // "£27,274 monthly", "£8 monthly": the wrong box was ticked on a form, so the amount can't be trusted.
    if ((unit === 'a month' && (low < 150 || low > 8000)) || (unit === 'a week' && (low < 20 || low > 2500)) || (unit === 'a day' && (low < 20 || low > 600))) continue;
    // "£23,190 (FTE), actual salary £7,421": the word "actual" belongs to the amount after it.
    const next = after.slice(0, 60).split('£');
    const own = next.length > 1 ? next[0].replace(/\bactual\b[^£]*$/i, '') : next[0];
    const near = `${before.split(/[.;£]/).at(-1)} ${own}`;
    // "£15,434 annually (FTE). Actual salary will be less": what is said right after the amount decides.
    const whole = /^[^£.]{0,24}?\(?(?:fte\b|full[- ]time equivalent)/i.test(after);
    const actual = !whole && /\bactual\b|\bfor these hours\b/i.test(near);
    const part = !actual && /\bfte\b|\bfull[- ]time equivalent|\bpro[- ]?rata\b/i.test(near);
    const amount = high !== undefined && high !== low ? `${money(low)} to ${money(high)}` : money(low);
    found.push({
      text: `${amount} ${unit}${actual && unit === 'a year' ? ' for these hours' : part && unit === 'a year' ? ', pro rata' : ''}`,
      ...(unit === 'an hour' ? { hourly: high ?? low } : unit === 'a year' ? { yearly: low } : {}),
      actual,
    });
  }
  const best = found.find((pay) => pay.actual) ?? found[0];
  if (!best) return undefined;
  const { actual: _, ...pay } = best;
  return pay;
}

/**
 * A yearly amount too low to be a full-time wage is what those hours really pay, whatever
 * the page calls it; and a full-time job's pay is not "pro rata".
 */
export function realPay(pay: Pay | undefined, when: string, kind: Kind, now: number): Pay | undefined {
  if (!pay?.yearly || kind !== 'job') return pay;
  const text = pay.text.replace(/(?: for these hours|, pro rata)$/, '');
  if (pay.yearly < leastPay(now, false) * 35 * 52 * 0.95) return { ...pay, text: `${text} for these hours` };
  return /^Full-time(?!.*term time| or )/.test(when) && pay.text.endsWith(', pro rata') ? { ...pay, text } : pay;
}

// ---------------------------------------------------------------- hours and contract

export function whenOf(words: string): string {
  const text = tidy(words);
  const hours = /(?<![\d.])(\d{1,2}(?:\.\d{1,2})?)\s*(?:hours?|hrs?)\s*(?:per|a|\/|each|p)\s*(?:week|wk|w\b)/i.exec(text);
  const n = hours ? Number(hours[1]) : 0;
  const full = /\bfull[- ]?time\b(?! equivalent)/i.test(text);
  const part = /\bpart[- ]?time\b/i.test(text);
  const casual = /\b(?:casual|zero[- ]hours?)\s+(?:contract|basis|hours|worker|role|position|work|staff member)\b|\b(?:contract|hours|basis)\W{0,3}(?:type\W{0,3})?(?:casual|zero[- ]hours?)\b/i.test(text);
  const base = n >= 2 && n <= 48 ? (n >= 34 ? 'Full-time' : 'Part-time') : casual ? 'Casual' : full && part ? 'Full-time or part-time' : full ? 'Full-time' : part ? 'Part-time' : '';
  const term = /\bterm[- ]time only\b/i.test(text) ? ', in term time' : '';
  if (!base) return SEE;
  return `${base}${n >= 2 && n <= 48 ? `, ${n} hours a week` : ''}${term}`;
}

// ---------------------------------------------------------------- who

export interface Who {
  text: string;
  /** The age group it can be shown to: 13, 16 or 18. */
  minAge: number;
}
const group = (age: number) => (age < 16 ? 13 : age < 18 ? 16 : 18);

/**
 * Who it is for. Only words about the person applying count, as pages also say how old the
 * people they work with are. With no age given, it is shown to adults only.
 */
export function whoOf(words: string, kind: Kind, apprentice: boolean): Who {
  const text = tidy(words);
  const notes: string[] = [];
  let minAge = apprentice ? 16 : 18;
  const about = '(?:you (?:must|should|need to|will need to|can) be|applicants (?:must|should|need to) be|open to|for (?:young )?people|candidates (?:must|should) be|we welcome)';
  const own = kind === 'experience' || kind === 'voice' ? '' : `${about}[^.]{0,40}?`;
  const range = new RegExp(`${own}\\b(?:aged?|ages?)\\s*(?:of\\s*)?(?:between\\s*)?(\\d{2})\\s*(?:\\(year \\d+\\)\\s*)?(?:-|–|to|and)\\s*(\\d{2})\\b`, 'i').exec(text);
  const least = new RegExp(`${own}(?:\\b(?:aged?|over|at least)\\s*(\\d{2})\\s*(?:\\+|(?:years\\s*)?(?:and|or)\\s*(?:over|above|older)|years)|\\b(\\d{2})\\+)`, 'i').exec(text);
  // "You must be over 18", "applicants must be 18 or over", "you need to be 18 years old": said of the person applying, so no other number is mistaken for it.
  const must = /\b(?:you|applicants?|candidates?|apprentices?|volunteers?|participants?)\s+(?:must|should|(?:will )?need to|have to|has to)\s+be\s+(?:aged?\s+|over\s+|at least\s+|a minimum of\s+)*(\d{2})\b(?![\s-]*(?:hours?|hrs?|days?|weeks?|months?|miles?|minutes?|%|[/.:-]\d|(?:-|–|to|and)\s*\d))/i.exec(text);
  const years = kind === 'experience' ? /\byears?\s*(\d{1,2})\s*(?:(?:-|–|to|and|&|or)\s*(?:year\s*)?(\d{1,2}))?\b/i.exec(text) : null;
  if (range && Number(range[1]) >= 11 && Number(range[2]) <= 30 && Number(range[2]) > Number(range[1])) {
    minAge = group(Number(range[1]));
    notes.push(`Ages ${range[1]} to ${range[2]}`);
  } else if (years && Number(years[1]) >= 9 && Number(years[1]) <= 13) {
    minAge = Number(years[1]) >= 12 ? 16 : 13;
    notes.push(years[2] && Number(years[2]) > Number(years[1]) && Number(years[2]) <= 13 ? `Years ${years[1]} to ${years[2]}` : `Year ${years[1]} students`);
  } else if (least || must) {
    const age = Number(must?.[1] ?? least![1] ?? least![2]);
    if (age >= 13 && age <= 21) {
      minAge = group(age);
      notes.push(`Ages ${age} and over`);
    }
  }
  if (/\bno (?:previous |prior )?(?:experience|qualifications?)(?: or (?:experience|qualifications?))? (?:is |are |necessary|needed|required)/i.test(text)) notes.push('No experience needed');
  if (/\bdisability confident\b/i.test(text)) notes.push('A Disability Confident employer');
  return { text: notes.length ? notes.join('. ') : 'Who can apply is on the page', minAge };
}

// ---------------------------------------------------------------- titles

const SMALL = new Set(['a', 'an', 'and', 'at', 'for', 'from', 'in', 'of', 'on', 'or', 'the', 'to', 'with']);
/** Letters an employer writes in capitals on purpose. */
const LETTERS = /^(?:HLTA|SEND?|SENCO|EYFS|EYP|IT|ICT|HR|PE|TA|LSA|MSA|KS[1-4]|STEM|FM|AV|UK|HGV|MIDAS|DT|PPA|ASD|SEMH|NVQ|DBS|ESOL|RE|CAD|2D|3D)$/;

/** The job's name, without a reference, the pay or the hours tacked on, and never all in capitals. */
export function titleOf(words: string): string {
  let title = tidy(words)
    .replace(/\s*[([](?:ref|job ref|reference|vacancy|post)[^)\]]*[)\]]/gi, '')
    .replace(/\s*(?:[-–|,:]|\bref:?)\s*(?:ref(?:erence)?\.?:?\s*)?[A-Z]{1,6}[-/]?\d{2,}[\w/-]*\s*$/, '')
    .replace(/\s*\((?:[A-Z]{2,}\d+)\)\s*$/, '')
    // The employer's own codes: "26-0153 Apprentice", "Ref: CS01 Customer Service", "- REF 83977", "J3519", "(36507)", "(ACG 27)", "(E)".
    .replace(/^(?:ref(?:erence)?\.?:?\s*[A-Z]*\d[\w/-]*|[A-Z]{2,4}\d{2,}|(?!20\d\d)\d{2,}[-/]\d{3,}|(?!20\d\d\b)\d{4,})[\s:–-]+(?=[A-Za-z])/i, (code) => (/^[a-z]/.test(code) ? code : ''))
    .replace(/\s*[-–|,(]?\s*\bref(?:erence)?\.?:?\s*\d{3,}\)?\s*$/i, '')
    .replace(/\s+[A-Z]\d{4,}\s*$/, '')
    .replace(/\s*\((?:(?!20\d\d\b)\d{4,}|[A-Z]{2,4} \d{2,})\)\s*$/, '')
    .replace(/^(?!.*\b(?:driver|HGV|LGV)\b)(.*?)\s*\([A-Z]\)\s*$/i, '$1')
    .replace(/^(?:job|vacancy|current vacancy|job vacancy|we(?:'re| are) hiring|now hiring|position|post)\s*[:–-]\s*/i, '')
    .replace(/\s*[-–|]?\s*£[\d,.].*$/, '')
    // The contract, tacked on after the name: " - permanent role - part-time - 12hpw", " x2".
    .replace(/(?:\s*[-–|,(]\s*(?:permanent|fixed[- ]term|temporary|casual|seasonal|(?:part|full)[- ]time(?:\s+\d+(?:\.\d+)?\s*(?:hpw|hours?|hrs)\w*)?|term[- ]time(?: only)?|maternity cover|\d+(?:\.\d+)?\s*(?:hpw|hours?|hrs)[^-–|,(]*)(?:\s+(?:role|post|position|contract|only))?\)?)+\s*$/i, '')
    .replace(/\s*\(?\bx\s?\d+\)?$/i, '')
    .replace(/\s*[-–|,:]\s*$/, '');
  // A sentence about the job after its name: "Nursery Worker – Help grow native trees for the forest of the future".
  if (title.length > 45) title = title.replace(/\s+[–-]\s+(?=[A-Z][a-z]+ (?:\S+ ){3}).*$/, '');
  // What the trimming above can leave: an opening bracket with nothing to close it.
  if ((title.match(/\(/g) ?? []).length > (title.match(/\)/g) ?? []).length) title = title.replace(/\s*\([^()]*$/, '');
  title = title.replace(/^(work[- ]experience) (?:applications?|opportunit(?:y|ies)|placements?)$/i, '$1');
  const quietly = (loud: string, first: boolean) =>
    loud.toLowerCase().replace(/[a-z][a-z']*/g, (word, at) => (LETTERS.test(word.toUpperCase()) && word.length > 1 ? word.toUpperCase() : (at > 0 || !first) && SMALL.has(word) ? word : word[0].toUpperCase() + word.slice(1)));
  const letters = title.replace(/[^A-Za-z]/g, '');
  if (letters.length > 5 && letters === letters.toUpperCase()) title = quietly(title, true);
  // Part of it in capitals: "Apprentice LEARNING SUPPORT ASSISTANT". Initials on their own are left as they are.
  title = title.replace(/\b[A-Z]{2,}(?: [A-Z]{2,})+\b/g, (loud, at: number) => (/[A-Z]{6}/.test(loud) ? quietly(loud, at === 0) : loud));
  return begun(title.trim());
}

/** Each part of a job's name starts with a capital. "iOS" and "eCommerce" have theirs already. */
export const begun = (title: string): string => title.replace(/(?:^| [-–] )[a-z](?![A-Z])/g, (start) => start.toUpperCase());
