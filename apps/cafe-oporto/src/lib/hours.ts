import { week, clock } from '../data/site';

/** The day (0 = Sunday) and minutes after midnight in London, wherever the visitor is. */
export function londonNow(date = new Date()): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return {
    day: week.findIndex((d) => d.day === get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

export function status(now = londonNow()): { open: boolean; text: string } {
  const today = week[now.day];
  if (now.minutes >= today.open && now.minutes < today.close) {
    return { open: true, text: `Open now until ${clock(today.close)}` };
  }
  if (now.minutes < today.open) return { open: false, text: `Closed now. Opens today at ${clock(today.open)}` };
  const next = week[(now.day + 1) % 7];
  return { open: false, text: `Closed now. Opens tomorrow at ${clock(next.open)}` };
}
