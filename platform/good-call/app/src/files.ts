// Giving someone a file: a download on the web; on a phone, a real file handed to the
// share sheet, to save to Files, open in another app (Calendar, a spreadsheet), email
// to themselves or send to a computer.

import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Platform, Share } from 'react-native';
import { icsText, type Reminder } from './website';

const utis: Record<string, string> = {
  'text/csv': 'public.comma-separated-values-text',
  'application/json': 'public.json',
  'text/calendar': 'com.apple.ical.ics',
  'text/plain': 'public.plain-text',
};

/**
 * Saves or shares a text file. Returns false if the person closed the share sheet
 * without saving or sending it (where the phone can tell).
 */
export async function saveText(filename: string, text: string, type = 'text/plain'): Promise<boolean> {
  // Excel reads a CSV file as UTF-8 only with this mark at its start; without it,
  // names with accents come out garbled.
  const bom = type === 'text/csv' ? '﻿' : '';
  if (Platform.OS === 'web') {
    const doc = (globalThis as any).document;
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
  if (await Sharing.isAvailableAsync().catch(() => false)) {
    const file = new File(Paths.cache, filename);
    if (file.exists) file.delete();
    file.create();
    file.write(bom + text);
    // The share sheet doesn't say whether the file was saved, so this counts as given.
    await Sharing.shareAsync(file.uri, { mimeType: type, UTI: utis[type], dialogTitle: filename });
    return true;
  }
  // No file sharing on this device: share the text itself.
  const result = await Share.share({ title: filename, message: text });
  return result.action !== Share.dismissedAction;
}

/** Hands a reminder to the calendar, as the website does, as an .ics file. */
export const addToCalendar = (reminder: Reminder, filename = 'good-call-reminder.ics') => saveText(filename, icsText(reminder), 'text/calendar');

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
