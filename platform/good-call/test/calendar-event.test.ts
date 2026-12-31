// "Remind me" on Android: the phone's calendar opens on a new event, filled in.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { alreadyOpening, newEvent } from '../client/src/calendar-event.ts';

const reminder = { title: 'Apply: Usher, Example Theatre', start: new Date(2027, 0, 8, 18, 0, 0), minutes: 30, description: 'Closes: Sunday 10 January 2027', url: 'https://example.org/usher' };

test('the event starts and ends when the reminder says, with the link in its notes', () => {
  const { data, extra } = newEvent(reminder);
  assert.equal(data, 'content://com.android.calendar/events');
  assert.equal(extra.beginTime, reminder.start.getTime());
  assert.equal(extra.endTime - extra.beginTime, 30 * 60_000);
  assert.equal(extra.title, reminder.title);
  assert.equal(extra.description, 'Closes: Sunday 10 January 2027\nhttps://example.org/usher');
  // The package only passes a number to Android as a time if it is too big for a 32-bit one.
  assert.ok(extra.beginTime > 2 ** 31);
});

test('a second tap is ignored; anything else that goes wrong shares a file instead', () => {
  assert.equal(alreadyOpening(new Error('IntentLauncher activity is already started. You need to wait for its result')), true);
  assert.equal(alreadyOpening(Object.assign(new Error('x'), { code: 'E_ACTIVITY_ALREADY_STARTED' })), true);
  assert.equal(alreadyOpening(new Error('No Activity found to handle Intent { act=android.intent.action.INSERT }')), false);
  assert.equal(alreadyOpening(undefined), false);
});
