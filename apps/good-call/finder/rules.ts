// What may be shown. Every rule gives its reason, so the daily report can say why something
// was left out.

import { AREAS, KINDS, WORKS, type Opportunity } from '../src/lib/opportunities-list.ts';
import { leastPay, type Pay } from './facts.ts';

const DAY = 86_400_000;
/** Closing sooner than this leaves no time to apply; later than this is usually an old page or an open-ended one. */
const SOONEST = DAY;
const LATEST = 200 * DAY;

/** Headings and links that are never the name of an opportunity. */
const NOT_A_TITLE =
  /^(?:apprentice(?:ship)?s?|how to apply|apply(?: now| online| here)?|vacanc(?:y|ies)|(?:current |our |latest |all |job )*(?:vacancies|jobs|opportunities|roles)|careers?|jobs?(?: at .*)?|work(?:ing)? (?:for|with|at) .*|join (?:us|our team)|about .*|closing date.*|deadline.*|key dates.*|job description|person specification|benefits|contact.*|get in touch|further information|more information|find out more|read more|equal.*|privacy.*|cookies?.*|recruitment|volunteer(?:s|ing)?(?: with us)?|jobs (?:and|&) .*|(?:student |work )?placements?|support us|donate|home|news|events?|welcome.*|introduction|overview|the role|main .*|responsibilities|salary.*|location.*|hours.*|search.*|page not found|404.*|untitled|details?|summary|description|.*\bmenu\W*)$/i;
/** A line that sells something, such as "Enhance your skills through a placement". */
const SLOGAN = /^(?:enhance|develop|discover|explore|help|become|get|learn|start|build|grow|make|be|could|are|do|would|want|why|what|how|your|we|come)\b/i;

/** Work for a business to bid for, or not work at all. */
const NOT_FOR_PEOPLE = /\btender|\binvitation to quote|\bexpressions? of interest\b|\bconsultan(?:t|cy)\b|\bcall[- ]?outs?\b|\bdigs\b|\bcasting\b|\baudition|\btalent (?:pool|bank|community)\b|\bspeculative\b|\bjob alerts?\b|\bcontractors?\b|\bopen call\b|\bcommission(?:ing)?\b|\bfreelance\b|\bstall ?holders?\b|\bexhibitors?\b/i;

/** Good Call is for people starting out or changing direction, so the most senior posts are left out. */
const SENIOR = /\bchief\b|\bdirectors?\b|\bhead\s?teacher|\bhead of\b|\bprincipal\b|\bexecutive (?:head|lead|leader|principal)|\bchair\b|\bdeputy\b|\bvice\b|\bsenior\b|\bceo\b|\bcfo\b|\bassistant head/i;

/** The marks of a scam or an unsafe advert (Good Call's own Money modules teach the same ones). */
const UNSAFE = /\b(?:message|contact|text|add|reach|apply|chat|call)\b[^.]{0,24}\b(?:whats?app|telegram)\b|\b(?:whats?app|telegram)\s*(?:me\b|us\b|number|group|:?\s*\+?\d)|\b(?:commission[- ]only|uncapped commission|top performers|earning potential)\b|\bregistration fee\b|\b(?:training|joining|starter|admin(?:istration)?) fee\b|\bpay (?:a|your|the) deposit\b|\bcrypto|\bunlimited earnings\b|\bbe your own boss\b|\bmulti[- ]level\b|\bwire transfer\b|\b(?:pay|paid|buy|send)\b[^.]{0,20}\bgift cards?\b|\bmoney transfer agent\b/i;

/** From this much a year, a post is a senior one whatever it is called. */
const SENIOR_PAY = 45_000;

/**
 * What a title has to contain. Pages have headings for places, themes and people too, so a
 * title counts only if it names a kind of work, training or role.
 */
export const ROLE =
  /\b(?:accountant|administrator|adviser|advisor|ambassadors?|analyst|animateur|apprentic\w*|archivist|artist|assistants?|associate|attendant|baker|barista|booker|bookkeeper|box office|builder|bursar(?:y|ies)|buyer|carer|caretaker|carpenter|cashier|caterer|catering|chef|cleaners?|clerk|conservator|cook|co-?ordinator|counsellor|craftsperson|crew|curator|custodian|dancer|designer|developer|driver|ecologist|editor|educator|electrician|engineer|estimator|executive|facilitator|farmer|finance|forester|fundraiser|gardener|governor|groundsperson|groundskeeper|groundworker|guides?|handyperson|helpers?|hosts?|housekeeper|instructor|intern(?:ship)?s?|invigilators?|joiner|keeper|kitchen|lead|leader|learning support|librarian|lifeguard|maintenance|manager|marshal|mechanic|mentor|musician|nurse|nursery|officer|operative|operator|organiser|panel|placements?|planner|playworker|plumber|porter|practitioner|producer|programmer|receptionist|recruit(?:er|ment officer)|registrar|researcher|representative|ranger|scientist|secretary|specialist|stewards?|supervisor|support worker|surveyor|teacher|technician|traineeship|trainees?|training programme|trainer|trustees?|tutor|usher|volunteers?|waiter|warden|work experience|workers?|writer|youth (?:board|council|forum)|young producer)s?\b/i;

const CLOSED = /\b(?:this (?:vacancy|role|position|job|opportunity) (?:has|is) (?:now )?(?:closed|been filled|expired|no longer)|applications? (?:are|have) (?:now )?closed|(?:vacancy|position|role) (?:now )?(?:closed|filled)|no longer accepting applications)\b/i;

export interface Candidate extends Omit<Opportunity, 'id' | 'checked'> {
  /** The words it was read from, for the rules only; never published. */
  words: string;
  payRead?: Pay;
}

/** Why it can't be shown, or nothing if it can. */
export function reasonToLeaveOut(c: Candidate, now: number): string | undefined {
  const closes = Date.parse(c.closes);
  if (Number.isNaN(closes)) return 'no closing date';
  if (closes <= now) return 'closed';
  if (closes < now + SOONEST) return 'closes within a day';
  if (closes > now + LATEST) return 'closing date is too far away to rely on';
  if (!/[a-z]{3}/i.test(c.title) || c.title.length < 4 || c.title.length > 90 || NOT_A_TITLE.test(c.title) || SLOGAN.test(c.title)) return `"${c.title.slice(0, 60)}" isn't a title`;
  if (!ROLE.test(c.title)) return `"${c.title}" doesn't name a role`;
  if (NOT_FOR_PEOPLE.test(c.title)) return 'not a job, training or a volunteer role';
  if (SENIOR.test(c.title) || (c.payRead?.yearly ?? 0) >= SENIOR_PAY) return 'a senior post';
  if (/\b(?:closed|filled|expired|draft|test)\b/i.test(c.title) || CLOSED.test(c.words)) return 'the page says it has closed';
  if (UNSAFE.test(c.words)) return `an unsafe sign: "${UNSAFE.exec(c.words)![0]}"`;
  if (/linkedin\.com\/jobs|apply (?:with|via|on|through) linkedin/i.test(c.words)) return 'it is also on LinkedIn';
  if (!c.url.startsWith('https://')) return 'not a secure page';
  const apprentice = /\bapprentic/i.test(c.title);
  if ((c.payRead?.hourly ?? 0) > 35) return `pay of ${c.payRead!.text} needs a person to look at it`;
  if (c.kind === 'job' && c.payRead?.hourly !== undefined && c.payRead.hourly < leastPay(now, apprentice)) return 'pay is under the minimum wage';
  return undefined;
}

/** Two listings for the same thing: the same organisation, within a day of each other, with nearly the same name. */
export function same(a: Pick<Opportunity, 'title' | 'org' | 'closes'>, b: Pick<Opportunity, 'title' | 'org' | 'closes'>): boolean {
  const apart = Math.abs(Date.parse(a.closes) - Date.parse(b.closes));
  if (apart > 36 * 3_600_000 || plain(a.org).split(' ').slice(0, 2).join(' ') !== plain(b.org).split(' ').slice(0, 2).join(' ')) return false;
  const [x, y] = [words(a.title), words(b.title)];
  const shared = [...x].filter((word) => y.has(word)).length;
  return shared > 0 && shared >= Math.min(x.size, y.size) * (a.closes.slice(0, 10) === b.closes.slice(0, 10) ? 0.6 : 0.5);
}
export const plain = (text: string) => text.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const EMPTY = new Set(['a', 'an', 'and', 'at', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'with', 'x1', 'x2', 'part', 'full', 'time']);
export const words = (text: string) => new Set(plain(text).split(' ').filter((word) => word && !EMPTY.has(word)));

/**
 * What is wrong with a finished listing, or nothing. The last look before anything is written:
 * the website is built from this list, so one bad line must never reach it.
 */
export function wrongWith(o: Opportunity, now: number): string | undefined {
  const text = ['id', 'title', 'org', 'place', 'when', 'pay', 'who', 'deadline', 'url', 'closes', 'checked'] as const;
  const missing = text.find((field) => typeof o?.[field] !== 'string' || !o[field].trim());
  if (missing) return `it has no ${missing}`;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(o.id)) return 'its id is not plain letters and numbers';
  if (!Object.hasOwn(KINDS, o.kind)) return `"${o.kind}" is not a kind`;
  if (!Object.hasOwn(AREAS, o.area)) return `"${o.area}" is not a part of the UK`;
  if (o.work !== undefined && !Object.hasOwn(WORKS, o.work)) return `"${o.work}" is not a kind of work`;
  if (![13, 16, 18].includes(o.minAge)) return `${o.minAge} is not an age group`;
  if (!o.url.startsWith('https://') || !URL.canParse(o.url)) return 'its link is not a secure one';
  if (/(?:^|\.)linkedin\.com$/.test(new URL(o.url).hostname)) return 'its link goes to LinkedIn';
  if (!/T\d\d:\d\d:\d\d[+-]\d\d:\d\d$/.test(o.closes) || !(Date.parse(o.closes) > now)) return 'it has closed, or its deadline makes no sense';
  if (!/^\d{4}-\d\d-\d\d$/.test(o.checked)) return 'the day it was checked makes no sense';
  const odd = text.find((field) => /[<>\n]|&(?:amp|nbsp|#\d+);|undefined|NaN/.test(o[field]));
  if (odd) return `its ${odd} has bits of the page's code in it`;
  return undefined;
}
