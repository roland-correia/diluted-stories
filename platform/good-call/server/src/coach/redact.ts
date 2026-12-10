// Takes identifying details out of a pupil's message before it goes anywhere near a
// model: names on the school's roster, the school's own name, email addresses,
// phone numbers, UK postcodes, social handles and links. Each becomes a tag.

export interface RedactContext {
  /** First names and surnames on the class roster, and the pupil's own. */
  names: string[];
  /** The school's name, and any short forms of it. */
  places: string[];
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const patterns: [RegExp, string][] = [
  [/\b[\w.+-]+@[\w-]+(\.[\w-]+)+\b/g, '[EMAIL]'],
  [/\bhttps?:\/\/\S+|\bwww\.\S+/gi, '[LINK]'],
  // UK phone numbers: 07700 900123, +44 7700 900123, 020 7946 0018. Short helpline
  // numbers (0800 1111, 116 123) are not personal, so they stay.
  [/(?:\+44\s?|\b0)(?:\d[\s-]?){8,10}\d\b/g, '[PHONE]'],
  // UK postcodes: SW1A 1AA, M1 1AE, B33 8TH.
  [/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/gi, '[POSTCODE]'],
  [/(^|\s)@[\w.]{2,30}/g, '$1[HANDLE]'],
];

export function redact(text: string, context: RedactContext): string {
  let out = text;
  for (const [pattern, tag] of patterns) out = out.replace(pattern, tag);
  // Longest first, so "St Mary's High School" goes before "St Mary's".
  const byLength = (list: string[]) => [...new Set(list.map((s) => s.trim()).filter((s) => s.length > 1))].sort((a, b) => b.length - a.length);
  // A whole word only, in any alphabet: "Sam" goes, "Samaritans" stays, "Zoë" works.
  const whole = (word: string) => new RegExp(`(?<![\\p{L}\\p{N}_])${escape(word)}(?![\\p{L}\\p{N}_])`, 'giu');
  for (const place of byLength(context.places)) out = out.replace(whole(place), '[SCHOOL]');
  for (const name of byLength(context.names)) out = out.replace(whole(name), '[NAME]');
  return out;
}
