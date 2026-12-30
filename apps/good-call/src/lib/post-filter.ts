// The community's filter: every post and reply is read by this before it can be sent.
// The website and the app use it to show what to change while someone is still writing;
// the server runs the same file again, so nothing gets past by skipping the page.
//
// It looks for people's names, anything that could find a person (contact details,
// addresses, schools, usernames), links, and foul or hateful language. It also notices
// when someone may be in danger, and offers help first.
//
// No filter catches everything, and this one says so. That is why every post is also
// checked by a person before it appears, and why anyone can report one.

export const MAX_POST = 1500;
export const MIN_POST = 10;

export type ProblemKind = 'name' | 'contact' | 'place' | 'link' | 'language' | 'length';
export interface Problem {
  kind: ProblemKind;
  /** The words it noticed, as they were written. Empty for language and length. */
  found: string;
  message: string;
}
export interface FilterResult {
  ok: boolean;
  problems: Problem[];
  /** The writer, or someone they mention, may need help now. */
  needsHelp: boolean;
}

const MESSAGES: Record<Exclude<ProblemKind, 'length'>, string> = {
  name: 'This looks like a name. Say who they are to you instead, such as "my son" or "my manager".',
  contact: 'This looks like contact details or a username. Leave them out, yours too.',
  place: 'This could show where someone lives, works or goes to school. Leave it out.',
  link: 'Links cannot be posted here.',
  language: 'Some of this language is not allowed here. Try saying it another way.',
};

// First names that are not also everyday words. Matched however they are written.
const NAMES = new Set(
  'aaron abdul abdullah abigail adam adele adrian ahmed aidan aiden aisha alan albert alex alexander alexandra alfie ali alice alison amanda amara amelia amina amir amy ana andrea andrew angela anita ann anna anne annie anthony anya archie arthur asha ashley ava ayesha barbara ben benjamin beth bethany billy brandon brenda brian caitlin callum cameron carl caroline catherine charles charlie charlotte chloe chris christina christine christopher claire clare colin connor craig daniel danielle darren dave david deborah debbie denise dennis derek diane dominic donna dorothy dylan eddie edward eileen elaine eleanor elena elijah elizabeth ella ellie elliot emily emma eric erin ethan eva evan evelyn evie fatima felix fiona frances francesca freddie frederick gareth gary gavin gemma geoff george georgina gillian graham greg hamza hannah harriet harrison harry harvey hasan hassan heather helen henry hugh ian ibrahim imran irene isaac isabel isabella isla ivan jackie jackson jacob jake james jamie jane janet jason jayden jeff jennifer jenny jeremy jess jessica jill jim joan joanna joanne joe joel john johnny jonathan joseph josh joshua joyce juan judith julia julian julie karen karl kate katherine kathleen katie kayleigh keith kelly ken kenneth kevin khadija kieran kim kirsty kyle laura lauren leah leanne leo leon lewis liam linda lisa logan louis louise lucas lucy luke lydia lynn maisie margaret maria marie marion martin martha maryam matilda matthew maureen megan melissa mia michael michelle miguel mike millie mohamed mohammad mohammed molly muhammad nadia naomi natalie natasha nathan neil niamh nicholas nicola nicole nigel noah nora olivia oliver omar oscar owen pamela patricia patrick paul paula pauline pete peter philip phoebe rachel rahul raj ralph rebecca reece rhys richard rita robert roger ronald rosie ross russell ruth ryan sally sam samantha samuel sandra sara sarah scott sean sebastian shannon sharon sheila shirley simon sofia sophia sophie stacey stanley stella stephanie stephen steve steven stuart susan suzanne sylvia tanya tara terry theo theresa thomas tim timothy tina toby tom tommy tony tracey tracy tyler valerie vanessa veronica vicky victor victoria vincent walter wayne wendy william yasmin yusuf yvonne zach zachary zainab zara zoe'.split(' '),
);
// Names that are also words, places or months: only counted with a capital, in the middle of a sentence.
const MAYBE_NAMES = new Set(
  'Amber Angel April August Autumn Bill Bob Brook Carmen Carol Chase Crystal Daisy Dawn Dean Eden Ed Faith Finn Frank Gabriel Georgia Grace Grant Harmony Hazel Heath Holly Hope Iris Ivy Jack Jade Jan Jasmine Jay Jean Jordan Josie Joy June Kai Lee Lily Mark Mary Mason Max Maya May Melody Miles Nick Olive Pat Pearl Penny Piers Poppy Ray Reuben Rob Robin Rose Ruby Sandy Scarlett Skye Summer Sunny Violet Will Willow'.split(' '),
);
// "In May", "since April" and "next June" are dates, not people.
const MONTH_NAMES = new Set(['April', 'August', 'June', 'May', 'Jan', 'Autumn', 'Summer']);
const DATE_WORDS = /\b(?:in|since|until|till|by|from|last|next|this|every|early|late|mid|and|to|of|before|after|around|\d{1,2}(?:st|nd|rd|th)?)\s+$/i;

const RELATIONS =
  'husband|wife|partner|boyfriend|girlfriend|fianc[eé]e?|ex|son|daughter|baby|child|kid|toddler|teenager|stepson|stepdaughter|brother|sister|mum|dad|mother|father|nan|gran|grandad|uncle|aunt|auntie|cousin|nephew|niece|friend|mate|neighbour|boss|manager|colleague|teacher|landlord|doctor|midwife|social worker';
// Capitalised words that are not people, for the two-capitals check.
const NOT_PEOPLE = new Set(
  'I The A An My We It He She They And But So If When Then This That Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July August September October November December Christmas Easter Eid Ramadan Diwali Hanukkah New Year Eve Day Boxing Bank Holiday Mothers Fathers Universal Credit Child Benefit Job Centre Jobcentre Plus Citizens Advice Age UK Victim Support Report Fraud Family Lives Access To Work Disability Confident National Insurance Trust Trading Standards Good Call United Kingdom England Scotland Wales Northern Ireland Great Britain British English Welsh Scottish Irish Tax Free Childcare Early Years Year Reception Key Stage Sure Start Home Office Which Health Visitor Social Services Money Helper Personal Independence Payment Equality Act Stop Think'
    .split(' ')
    .map((word) => word.toLowerCase()),
);

// Foul and hateful words, written in ROT13 so nobody has to read them here.
const rot13 = (text: string) => text.replace(/[a-z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 84) % 26) + 97));
const FOUL = rot13(
  'shpx shpxre zbgureshpxre fuvg fuvgr ohyyfuvg phag ovgpu jnax jnaxre gjng onfgneq obyybpxf cevpx qvpxurnq nefrubyr nffubyr fyhg jubre fynt cvff avttre avttn cnxv puvax fcnfgvp fcnm ergneq ergneqrq snttbg snt genaal cvxrl pbba jbt xvxr zbat cbbs tbbx qnexvr qlxr',
).split(' ');
const FOUL_ENDINGS = ['', 's', 'es', 'ed', 'er', 'ers', 'ing', 'in', 'y', 'ty', 'head', 'heads', 'face', 'off'];
const FOUL_WORDS = new Set(FOUL.flatMap((word) => FOUL_ENDINGS.map((ending) => word + ending)));
const FOUL_PHRASES = [rot13('xvyy lbhefrys'), 'go and die', 'hope you die', 'kys'];

/** Lower case, no accents, look-alike characters turned back into letters: "sh1t" and "s.h.i.t" read the same. */
function plain(word: string): string {
  return word
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ​-‍﻿]/g, '')
    .replace(/[@4]/g, 'a')
    .replace(/[3€]/g, 'e')
    .replace(/[1!|]/g, 'i')
    .replace(/0/g, 'o')
    .replace(/[5$]/g, 's')
    .replace(/7/g, 't')
    .replace(/[^a-z]/g, '');
}
// "shiiit" and "shit" read the same: any run of a letter becomes one, on both sides.
const squeeze = (word: string) => word.replace(/(.)\1+/g, '$1');
const FOUL_SQUEEZED = new Set([...FOUL_WORDS].map(squeeze));
// Everyday words that would look foul once a doubled letter is dropped.
const FINE_SQUEEZED = new Set(['cons', 'con', 'spas', 'gok', 'pof']);

function hasFoulLanguage(text: string): boolean {
  const tokens = text.split(/[\s,;:()"“”/]+/).filter(Boolean);
  const foul = (word: string) => FOUL_WORDS.has(word) || (/(.)\1{2,}/.test(word) && !FINE_SQUEEZED.has(squeeze(word)) && FOUL_SQUEEZED.has(squeeze(word)));
  if (tokens.some((token) => foul(plain(token)) || token.split(/[-–—_.*]/).some((part) => foul(plain(part))))) return true;
  // Letters hidden behind stars: "f**k", "s**t".
  if (tokens.some((token) => /^[a-z]+[*#]+[a-z]*$/i.test(token.replace(/[.!?]+$/, '')) && starred(token))) return true;
  // Letters spaced out: "s h i t".
  const spaced = text.match(/\b(?:[a-z][\s.\-_*]+){2,}[a-z]\b/gi) ?? [];
  if (spaced.some((run) => foul(plain(run)))) return true;
  const flat = ` ${text.toLowerCase().replace(/[^a-z]+/g, ' ')} `;
  return FOUL_PHRASES.some((phrase) => flat.includes(` ${phrase} `));
}
function starred(token: string): boolean {
  const word = token.toLowerCase().replace(/[^a-z*#]/g, '');
  const pattern = new RegExp(`^${word.replace(/[*#]/g, '[a-z]')}$`);
  return [...FOUL_WORDS].some((foul) => pattern.test(foul));
}

const HELP = [
  /\b(?:kill(?:ing)?|hurt(?:ing)?|harm(?:ing)?|cut(?:ting)?)\s+my\s?self\b/i,
  /\bsuicid/i,
  /\bend(?:ing)?\s+(?:it all|my life|things)\b/i,
  /\b(?:do not|don['’]?t|no longer)\s+want\s+to\s+(?:live|be here|be alive|wake up)\b/i,
  /\b(?:better off|be better)\s+without me\b/i,
  /\b(?:he|she|they|someone|partner|husband|wife|dad|mum)\b[^.!?]{0,25}\b(?:hits?|hitting|beats?|beating|hurts?|hurting|chok\w+|strangl\w+|threaten\w*)\s+(?:me|us|the kids|my (?:son|daughter|child|children|baby|kids?))\b/i,
  /\b(?:scared|afraid|frightened)\s+(?:to go|of going|to be|at)\s+home\b/i,
  /\b(?:shake|shook|shaken|hurt|hit)\s+(?:my|the)\s+(?:baby|newborn)\b/i,
];

export function checkPost(raw: string): FilterResult {
  const text = raw.trim();
  const problems: Problem[] = [];
  const add = (kind: Exclude<ProblemKind, 'length'>, found: string) => {
    const words = found.trim();
    if (!problems.some((p) => p.kind === kind && p.found.toLowerCase() === words.toLowerCase())) problems.push({ kind, found: words, message: MESSAGES[kind] });
  };

  if (text.length < MIN_POST) problems.push({ kind: 'length', found: '', message: 'Write a little more, so people can answer.' });
  if (text.length > MAX_POST) problems.push({ kind: 'length', found: '', message: `Keep it under ${MAX_POST.toLocaleString('en-GB')} characters.` });

  // ---------------------------------------------------------- finding someone
  let rest = text;
  const take = (pattern: RegExp, kind: 'contact' | 'link' | 'place') => {
    rest = rest.replace(pattern, (found) => {
      add(kind, found);
      return ' ';
    });
  };
  take(/[^\s@]+@[^\s@]+\.[a-z]{2,}/gi, 'contact');
  take(/\b[\w.]+\s*(?:\(at\)|\[at\])\s*[\w]+(?:\s*(?:\(dot\)|\[dot\]|\.)\s*\w+)+/gi, 'contact');
  take(/(?:https?:\/\/|www\.)\S+/gi, 'link');
  take(/\b[a-z0-9-]+\.(?:com|co\.uk|org|org\.uk|net|uk|io|me|app|gg|info|shop|xyz|ly)\b(?:\/\S*)?/gi, 'link');
  take(/(?:^|\s)@[a-z0-9_.]{2,}/gi, 'contact');
  // The shape of a UK or international number: at least nine digits, however they are spaced.
  take(/(?:\+|\b)\d(?:[\s().-]*\d){8,14}\b/g, 'contact');
  take(/\b(?:insta(?:gram)?|snap(?:chat)?|whatsapp|telegram|tiktok|discord|kik)\s*(?:is|:|=|-|me on|me at)\s*\S+/gi, 'contact');
  take(/\b[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}\b/gi, 'place');
  take(/\b\d{1,4}[a-z]?\s+(?:[A-Z][a-z]+\s+){1,3}(?:Road|Rd|Street|St|Avenue|Ave|Lane|Close|Drive|Way|Crescent|Court|Gardens|Terrace|Place|Grove)\b/g, 'place');
  take(/\b(?:[A-Z][\w'’.]+\s+){1,4}(?:Primary|Infants?|Junior|High|Secondary|Grammar|Nursery|Academy|College|School|Preschool|Surgery|Hospital)\b(?:\s+School)?/g, 'place');

  // ---------------------------------------------------------- names
  const nameIn = (pattern: RegExp, group: number) => {
    for (const match of rest.matchAll(pattern)) {
      const word = match[group];
      if (word && !NOT_PEOPLE.has(word.toLowerCase())) add('name', word);
    }
  };
  nameIn(/\b(?:Mr|Mrs|Ms|Miss|Mx|Dr|Prof|Professor|Sir|Madam|Reverend|Rev|Imam|Father|Sister)\.?\s+([A-Z][\w'’-]+)/g, 1);
  nameIn(/\b(?:called|named|(?:my|his|her|their)\s+name(?:\s+is|['’]s))\s+([A-Z][\w'’-]+)/g, 1);
  nameIn(new RegExp(`\\b(?:my|our|his|her|their)\\s+(?:\\w+\\s+)?(?:${RELATIONS}),?\\s+([A-Z][a-z'’-]+)`, 'g'), 1);
  for (const match of rest.matchAll(/[A-Za-zÀ-ÿ]+/g)) {
    const word = match[0];
    const before = rest.slice(0, match.index);
    if (NAMES.has(word.toLowerCase())) add('name', word);
    else if (MAYBE_NAMES.has(word) && before.trim() && !/[.!?:"“\n]\s*$/.test(before)) {
      if (!(MONTH_NAMES.has(word) && DATE_WORDS.test(before))) add('name', word);
    }
  }
  // Two capitals in a row, away from the start of a sentence, is usually a full name.
  for (const match of rest.matchAll(/(?<![.!?\n]\s*)(?<=\S\s)([A-Z][a-z'’-]+)\s+([A-Z][a-z'’-]+)\b/g)) {
    if (!NOT_PEOPLE.has(match[1].toLowerCase()) && !NOT_PEOPLE.has(match[2].toLowerCase())) add('name', match[0]);
  }

  // "Sarah" says nothing more once "Sarah Jones" is listed.
  const names = problems.filter((p) => p.kind === 'name');
  for (const { found } of names) {
    if (names.some((p) => p.found !== found && p.found.split(/\s+/).includes(found))) problems.splice(problems.findIndex((p) => p.kind === 'name' && p.found === found), 1);
  }

  if (hasFoulLanguage(text)) problems.push({ kind: 'language', found: '', message: MESSAGES.language });

  return { ok: problems.length === 0, problems, needsHelp: HELP.some((pattern) => pattern.test(text)) };
}
