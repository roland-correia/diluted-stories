// Reading a closing date from an employer's own words.
//
// A wrong date is worse than a missing listing, so anything that doesn't add up is refused:
// a weekday that doesn't match its date, or a date with no "closing", "deadline" or "apply by"
// in front of it. Times are UK times.

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const DAY = 86_400_000;

export interface Deadline {
  /** The last moment to apply, with its UK offset: "2027-01-17T23:59:00+00:00". */
  closes: string;
  /** In words: "Sunday 17 January 2027, 5pm". The time is there if the employer gives one that isn't the end of the day. */
  words: string;
}

/** Minutes ahead of UTC in the UK at a moment: 0 in winter, 60 in summer. */
export function ukOffset(at: number): number {
  const name = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', timeZoneName: 'longOffset' }).formatToParts(at).find((part) => part.type === 'timeZoneName')?.value ?? 'GMT';
  const [, hours, minutes] = name.match(/GMT\+(\d{2}):(\d{2})/) ?? [];
  return hours ? Number(hours) * 60 + Number(minutes) : 0;
}

const two = (n: number) => String(n).padStart(2, '0');

/** A UK date and time as an ISO moment, or nothing for a date that doesn't exist, such as 31 June. */
export function ukMoment(year: number, month: number, day: number, hour = 23, minute = 59): string | undefined {
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day || hour > 23 || minute > 59) return undefined;
  const offset = ukOffset(Date.UTC(year, month - 1, day, hour, minute));
  return `${year}-${two(month)}-${two(day)}T${two(hour)}:${two(minute)}:00+${two(offset / 60)}:00`;
}

const clock = (hour: number, minute: number) => {
  if (hour === 12 && minute === 0) return '12 noon';
  const twelve = hour % 12 || 12;
  return `${twelve}${minute ? `:${two(minute)}` : ''}${hour < 12 ? 'am' : 'pm'}`;
};

/** "Sunday 17 January 2027, 5pm", from an ISO moment with its UK offset. */
export function inWords(closes: string, timed = true): string {
  const [date, time] = [closes.slice(0, 10), closes.slice(11, 16)];
  const [year, month, day] = date.split('-').map(Number);
  const weekday = DAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  const capital = (word: string) => word[0].toUpperCase() + word.slice(1);
  const [hour, minute] = time.split(':').map(Number);
  return `${capital(weekday)} ${day} ${capital(MONTHS[month - 1])} ${year}${timed && time !== '23:59' ? `, ${clock(hour, minute)}` : ''}`;
}

const MONTH = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
const WEEKDAY = '(?:(mon|tues?|wed(?:nes)?|thu(?:rs?)?|fri|sat(?:ur)?|sun)(?:day)?\\.?,?\\s*(?:the\\s*)?)?';
const SHAPES: { shape: RegExp; read: (m: RegExpExecArray) => { weekday?: string; day: number; month: number; year?: number } }[] = [
  // Sunday 17th January 2027; 17 Jan 27; 17th of January
  {
    shape: new RegExp(`${WEEKDAY}\\b(\\d{1,2})\\s*(?:st|nd|rd|th)?\\s*(?:of\\s*)?${MONTH}\\b\\.?,?\\s*(20\\d{2}|\\d{2}(?![\\d:.]))?`, 'i'),
    read: (m) => ({ weekday: m[1], day: Number(m[2]), month: monthOf(m[3]), year: yearOf(m[4]) }),
  },
  // January 17, 2027
  {
    shape: new RegExp(`${WEEKDAY}\\b${MONTH}\\b\\.?\\s*(\\d{1,2})(?:st|nd|rd|th)?(?!\\d)(?:,?\\s*(20\\d{2}))?`, 'i'),
    read: (m) => ({ weekday: m[1], day: Number(m[3]), month: monthOf(m[2]), year: yearOf(m[4]) }),
  },
  // 2027-01-17
  { shape: /\b(20\d{2})-(\d{2})-(\d{2})(?!\d)/, read: (m) => ({ day: Number(m[3]), month: Number(m[2]), year: Number(m[1]) }) },
  // 17/01/2027, 17.01.27, 17-01-2027: always the day first, as in the UK
  { shape: new RegExp(`${WEEKDAY}\\b(\\d{1,2})[/.-](\\d{1,2})[/.-](20\\d{2}|\\d{2})\\b`, 'i'), read: (m) => ({ weekday: m[1], day: Number(m[2]), month: Number(m[3]), year: yearOf(m[4]) }) },
];
const monthOf = (word: string) => MONTHS.findIndex((month) => month.startsWith(word.slice(0, 3).toLowerCase())) + 1;
const yearOf = (word?: string) => (word ? (word.length === 2 ? 2000 + Number(word) : Number(word)) : undefined);

function timeIn(text: string): { hour: number; minute: number } | undefined {
  const m = text.match(/\b(\d{1,2})(?:[:.](\d{2}))?\s*([ap])\.?m\b/i);
  if (/\b(?:12\s*)?(?:noon|midday)\b/i.test(text) && !m) return { hour: 12, minute: 0 };
  // "12 noon" and "12pm" can both be there; the letters decide.
  if (m) {
    const hour = (Number(m[1]) % 12) + (m[3].toLowerCase() === 'p' ? 12 : 0);
    return Number(m[1]) <= 12 ? { hour, minute: Number(m[2] ?? 0) } : undefined;
  }
  const h24 = text.match(/\b([01]\d|2[0-3]):([0-5]\d)(?::\d{2})?\b/);
  if (h24) return { hour: Number(h24[1]), minute: Number(h24[2]) };
  // "Midnight on Sunday" is the end of Sunday to nearly everyone.
  if (/\bmidnight\b/i.test(text)) return { hour: 23, minute: 59 };
  return undefined;
}

export type Reading = Deadline | { doubt: string };

/** The first date in a few words, checked against its weekday. */
export function readDate(text: string, now: number): (Reading & { end: number }) | undefined {
  const found = SHAPES.map(({ shape, read }) => ({ m: shape.exec(text), read }))
    .filter((f): f is { m: RegExpExecArray; read: (typeof SHAPES)[number]['read'] } => f.m !== null)
    .sort((a, b) => a.m.index - b.m.index)[0];
  if (!found) return undefined;
  const { m, read } = found;
  const { weekday, day, month, year: given } = read(m);
  const end = m.index + m[0].length;
  const matches = (year: number) => !weekday || DAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()].startsWith(weekday.slice(0, 3).toLowerCase());
  let year = given;
  if (!year) {
    // No year: the next time this date comes round.
    const thisYear = new Date(now).getUTCFullYear();
    year = Date.UTC(thisYear, month - 1, day) >= now - DAY ? thisYear : thisYear + 1;
  }
  if (!matches(year)) return { doubt: `"${m[0].trim()}" is not a ${weekday}day in ${year}`, end };
  // The time can come first ("5pm on Sunday 17 January") or after ("17 January 2027 at 5pm").
  const time = timeIn(text.slice(end, end + 28).split(/[;|]|interview|start/i)[0]) ?? timeIn(text.slice(Math.max(0, m.index - 28), m.index));
  if (!ukMoment(year, month, day)) return { doubt: `"${m[0].trim()}" is not a date`, end };
  // "31 January, 12:00am" is the midnight that ends the 30th. Said that way, nobody turns up a day late.
  if (time?.hour === 0 && time.minute === 0) {
    const eve = new Date(Date.UTC(year, month - 1, day) - DAY);
    const closes = ukMoment(eve.getUTCFullYear(), eve.getUTCMonth() + 1, eve.getUTCDate())!;
    return { closes, words: `${inWords(closes, false)}, midnight`, end };
  }
  const closes = ukMoment(year, month, day, time?.hour, time?.minute)!;
  return { closes, words: inWords(closes, Boolean(time)), end };
}

const CUE = /\b(?:clos(?:es?|ing)(?:\s+date)?(?:\s+(?:for|to)\s+(?:applications|applicants|entries))?|deadline(?:\s+for\s+\w+)?|apply\s+(?:by|before)|applications?\s+(?:close|due|by|must\s+be\s+\w+\s+by|should\s+be\s+\w+\s+by|to\s+be\s+\w+\s+by)|expir(?:y|es)(?:\s+date)?|end\s+date\s+for\s+applications)\b/gi;
/** Words that start a different date. */
const OTHER = /\b(?:interviews?|start(?:ing|s)?\s*(?:date)?|posted|published|shortlist\w*|commenc\w+|opens?|opening)\b/i;

/** Every date that follows "closing date", "deadline" or "apply by", without repeats. */
export function deadlinesIn(text: string, now: number): Reading[] {
  const found = new Map<string, Reading>();
  for (const cue of text.matchAll(CUE)) {
    const from = cue.index + cue[0].length;
    const after = text.slice(from, from + 110);
    const stop = after.search(OTHER);
    const reading = readDate(stop >= 0 ? after.slice(0, stop) : after, now);
    if (!reading) continue;
    const { end: _, ...deadline } = reading;
    // The same day given twice, once with its time: the time is kept.
    const key = 'closes' in deadline ? deadline.closes.slice(0, 10) : deadline.doubt;
    const held = found.get(key);
    if (!held || ('words' in held && 'words' in deadline && !held.words.includes(',') && deadline.words.includes(','))) found.set(key, deadline);
  }
  return [...found.values()];
}
