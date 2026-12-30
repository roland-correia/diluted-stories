// "Spot the slip": a record and a copy of it, some of which was typed wrongly, as in the
// error checking tests used for office and data entry jobs. Nothing relies on letters
// that look alike, such as O and 0: that would test eyesight, not care.
// Phone numbers are from the ranges Ofcom keeps for made-up ones, and every email is at
// example.com, so none can belong to anyone.

import type { Random } from './random';
import type { CheckQuestion, CheckRow, Level } from './types';

export const checkSkills: Record<string, string> = {
  swapped: 'Swapped digits',
  digit: 'One wrong digit',
  letters: 'Names and spelling',
  dates: 'Dates',
  amounts: 'Amounts',
};

export const checkLevels: Record<Level, string[]> = {
  1: ['swapped', 'digit', 'letters'],
  2: ['swapped', 'digit', 'letters', 'dates', 'amounts'],
  3: ['swapped', 'digit', 'letters', 'dates', 'amounts'],
};

const FIRST = ['Amira', 'Daniel', 'Grace', 'Hassan', 'Marta', 'Owen', 'Priya', 'Rachel', 'Samuel', 'Tomasz', 'Yasmin', 'Chidi'];
const LAST = ['Bennett', 'Kowalski', 'Harrison', 'Okafor', 'Matthews', 'Sheridan', 'Whitaker', 'Ferreira', 'Donnelly', 'Mahmood', 'Pemberton', 'Lindqvist'];
const STREETS = ['Harbour Terrace', 'Chestnut Avenue', 'Station Parade', 'Meadow Crescent', 'Foundry Street', 'Orchard Rise'];
const MONTHS = ['January', 'February', 'March', 'April', 'June', 'July', 'August', 'September', 'October', 'November'];

type Kind = 'code' | 'phone' | 'name' | 'email' | 'address' | 'date' | 'amount';

const digits = (r: Random, n: number) => Array.from({ length: n }, () => r.int(2, 9)).join('');
const comma = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

function fieldOf(kind: Kind, r: Random): { label: string; value: string } {
  if (kind === 'code') return r.pick([
    { label: 'Order number', value: digits(r, 8) },
    { label: 'Reference', value: `${r.pick(['KT', 'HW', 'RP', 'NX'])}-${digits(r, 4)}-${digits(r, 3)}` },
    { label: 'Product code', value: `${digits(r, 3)}-${r.pick(['BLK', 'GRN', 'RED'])}-${digits(r, 4)}` },
  ]);
  if (kind === 'phone') return { label: 'Phone', value: r.chance(0.5) ? `01632 960${digits(r, 3)}` : `07700 900${digits(r, 3)}` };
  if (kind === 'name') return { label: 'Name', value: `${r.pick(FIRST)} ${r.pick(LAST)}` };
  if (kind === 'email') return { label: 'Email', value: `${r.pick(FIRST).toLowerCase()}.${r.pick(LAST).toLowerCase()}@example.com` };
  if (kind === 'address') return { label: 'Address', value: `${r.int(12, 98)} ${r.pick(STREETS)}` };
  if (kind === 'date') return { label: r.pick(['Start date', 'Delivery date', 'Date of visit']), value: `${r.int(3, 27)} ${r.pick(MONTHS)} 2027` };
  return { label: r.pick(['Invoice total', 'Deposit', 'Refund']), value: `£${comma(r.int(12, 98) * 100 + r.int(12, 98))}.${digits(r, 2)}` };
}

/** Where a slip may go: only the last three digits of a phone number, so the copy is still a made-up one. */
const from = (value: string) => (/^0\d{4} /.test(value) ? value.length - 3 : 0);

/** Swaps two neighbours that differ, somewhere `ok` allows. */
function swap(value: string, r: Random, ok: RegExp): { value: string; from: string; to: string } | null {
  const at = [...value].map((_, i) => i).filter((i) => i >= from(value) && i + 1 < value.length && ok.test(value[i]) && ok.test(value[i + 1]) && value[i] !== value[i + 1]);
  if (!at.length) return null;
  const i = r.pick(at);
  return { value: value.slice(0, i) + value[i + 1] + value[i] + value.slice(i + 2), from: value.slice(i, i + 2), to: value[i + 1] + value[i] };
}

function slip(skill: string, value: string, r: Random): { copy: string; why: string } | null {
  if (skill === 'swapped') {
    const s = swap(value, r, /\d/);
    return s && { copy: s.value, why: `Two digits have swapped: ${s.from} became ${s.to}.` };
  }
  if (skill === 'digit' || skill === 'amounts') {
    const at = [...value].map((_, i) => i).filter((i) => /\d/.test(value[i]) && i > 0 && i >= from(value));
    const i = r.pick(at);
    const to = r.pick(['2', '3', '4', '5', '6', '7', '8', '9'].filter((d) => d !== value[i]));
    return { copy: value.slice(0, i) + to + value.slice(i + 1), why: `One digit has changed: ${value[i]} became ${to}.` };
  }
  if (skill === 'letters') {
    // Only inside a word, so the first letter and any capital stay put.
    if (r.chance(0.5)) {
      const at = [...value].map((_, i) => i).filter((i) => i > 0 && i + 2 < value.length && /[a-z]/.test(value[i - 1]) && /[a-z]/.test(value[i]) && /[a-z]/.test(value[i + 1]) && value[i] !== value[i + 1] && !value.slice(i).startsWith('example') && i < (value.indexOf('@') + 1 || value.length + 1) - 2);
      if (at.length) {
        const i = r.pick(at);
        return { copy: value.slice(0, i) + value[i + 1] + value[i] + value.slice(i + 2), why: `Two letters have swapped: "${value.slice(i, i + 2)}" became "${value[i + 1]}${value[i]}".` };
      }
    }
    const doubles = [...value].map((_, i) => i).filter((i) => i > 0 && /[a-z]/.test(value[i]) && value[i] === value[i - 1]);
    const at = doubles.length ? doubles : [...value].map((_, i) => i).filter((i) => i > 1 && /[a-z]/.test(value[i]) && /[a-z]/.test(value[i - 1]) && i < (value.indexOf('@') + 1 || value.length + 1) - 1);
    if (!at.length) return null;
    const i = r.pick(at);
    return { copy: value.slice(0, i) + value.slice(i + 1), why: doubles.length ? `A double letter was lost: "${value[i]}${value[i]}" became "${value[i]}".` : `A letter is missing: "${value[i]}".` };
  }
  // Dates: the day, or the month.
  const [day, month, year] = value.split(' ');
  if (r.chance(0.5)) {
    const other = Number(day) + (Number(day) > 14 ? -r.pick([1, 10]) : r.pick([1, 10]));
    return { copy: `${other} ${month} ${year}`, why: `The day has changed: ${day} became ${other}.` };
  }
  const near: Record<string, string> = { January: 'June', June: 'July', July: 'June', March: 'May', April: 'August', August: 'April', September: 'November', November: 'September', October: 'November', February: 'January' };
  return { copy: `${day} ${near[month]} ${year}`, why: `The month has changed: ${month} became ${near[month]}.` };
}

const fits: Record<string, Kind[]> = { swapped: ['code', 'phone', 'code'], digit: ['code', 'phone', 'address'], letters: ['name', 'email', 'address'], dates: ['date'], amounts: ['amount'] };

const how: Record<string, string> = {
  swapped: 'Break long numbers into chunks of two or three, and say each chunk to yourself.',
  digit: 'Break long numbers into chunks of two or three, and say each chunk to yourself.',
  letters: 'Check the middle and the end of a name as carefully as the start.',
  dates: 'Check a date in parts: the day, then the month, then the year.',
  amounts: 'Read an amount from the left, one digit at a time. The first digits matter most.',
};

export function makeCheck(skill: string, level: Level, r: Random, id: string): CheckQuestion {
  const size = [4, 5, 7][level - 1];
  // At the hardest level there is sometimes nothing wrong, as in real checking.
  const slips = level === 3 ? r.pick([0, 1, 2, 3, 3]) : r.int(1, 2);
  const kinds: Kind[] = r.shuffle<Kind>(['code', 'phone', 'name', 'email', 'address', 'date', 'amount']).slice(0, size);
  const main = r.pick(fits[skill]);
  if (!kinds.includes(main)) kinds[0] = main;
  const rows: CheckRow[] = kinds.map((kind) => {
    const { label, value } = fieldOf(kind, r);
    return { label, original: value, copy: value };
  });
  const order = [kinds.indexOf(main), ...r.shuffle(kinds.map((_, i) => i).filter((i) => i !== kinds.indexOf(main)))].slice(0, slips);
  order.forEach((i, n) => {
    const kind = kinds[i];
    const own = Object.keys(fits).filter((s) => fits[s].includes(kind));
    const made = slip(n === 0 ? skill : r.pick(own), rows[i].original, r) ?? slip(kind === 'name' || kind === 'email' ? 'letters' : 'digit', rows[i].original, r);
    if (made && made.copy !== rows[i].original) Object.assign(rows[i], made);
  });
  const slipped = rows.some((row) => row.why);
  return {
    kind: 'check',
    id,
    game: 'checking',
    skill,
    level,
    scene: ['Someone has typed this record into a new system. Compare the copy with the original.'],
    ask: `Choose every line that does not match.${level === 3 ? ' There may be none.' : ''}`,
    rows: r.shuffle(rows),
    method: [
      how[skill],
      ...rows.filter((row) => row.why).map((row) => `${row.label}: ${row.why}`),
      ...(slipped ? [] : ['Here every line matched. Being able to say so is a result too.']),
    ],
  };
}
