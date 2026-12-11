// Giving someone a copy of their data: a file download on the web, the share sheet on
// a phone (to save it to Files, email it to themselves, or send it to a computer).

import { Platform, Share } from 'react-native';

/** Returns false if the person closed the share sheet without saving or sending it. */
export async function saveText(filename: string, text: string, type = 'text/plain'): Promise<boolean> {
  if (Platform.OS === 'web') {
    const doc = (globalThis as any).document;
    // Excel reads a CSV file as UTF-8 only with this mark at its start; without it,
    // names with accents come out garbled.
    const bom = type === 'text/csv' ? '\uFEFF' : '';
    const url = URL.createObjectURL(new Blob([bom + text], { type: `${type};charset=utf-8` }));
    const link = doc.createElement('a');
    link.href = url;
    link.download = filename;
    doc.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  }
  const result = await Share.share({ title: filename, message: text });
  return result.action !== Share.dismissedAction;
}

/** Rows as CSV, quoted so commas, quotes and line breaks in names survive. */
export function csv(rows: (string | number | null | undefined)[][]): string {
  const cell = (v: string | number | null | undefined) => {
    const s = v === null || v === undefined ? '' : String(v);
    // A leading =, +, - or @ would run as a formula in a spreadsheet.
    const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
    return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  };
  return rows.map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
}

/** Today's date, for file names: 2026-12-10. */
export const today = () => new Date().toISOString().slice(0, 10);
