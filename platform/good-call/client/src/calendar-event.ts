// A reminder, as Android's calendar apps take one: the "new event" screen opens with it
// filled in, and the person saves it or not. The app never reads or writes the calendar itself,
// so it needs no permission.
// https://developer.android.com/guide/components/intents-common#AddEvent

export interface CalendarReminder {
  title: string;
  start: Date;
  minutes: number;
  description: string;
  url: string;
}

export const NEW_EVENT = 'android.intent.action.INSERT';

export const newEvent = (reminder: CalendarReminder) => ({
  data: 'content://com.android.calendar/events',
  extra: {
    title: reminder.title,
    description: `${reminder.description}\n${reminder.url}`,
    beginTime: reminder.start.getTime(),
    endTime: reminder.start.getTime() + reminder.minutes * 60_000,
  },
});

/** Whether it failed only because the button was tapped twice, and the calendar is on its way. */
export const alreadyOpening = (error: unknown) => (error as { code?: string })?.code === 'E_ACTIVITY_ALREADY_STARTED' || /already started/i.test(String((error as Error)?.message ?? error));
