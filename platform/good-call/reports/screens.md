# Pressing the app's screens

Made by `test/screens/press.js`, which presses each button in the app's web version
(Expo, React Native for web) and waits for what it should show, against a local API.
A press fails if that doesn't show within 5 seconds. Times are from the press to what
it shows, on the same Mac as the API, so they leave out the network. The script checks
every 20 ms, so most times read as about 22 ms: the screen changed within that.
A dash means the check isn't timed: it checks that something did *not* happen.

**6505 of 6505 presses passed, on 66 buttons.**

| Screen | Button | Passed | Median | p95 |
| --- | --- | --- | --- | --- |
| Welcome | Age: 13 to 15 | 100/100 | 21 ms | 22 ms |
| Welcome | Age: 16 or 17 | 100/100 | 21 ms | 22 ms |
| Welcome | Age: 18 or over | 100/100 | 21 ms | 22 ms |
| Welcome | Join my class | 100/100 | 22 ms | 22 ms |
| Join | Age: Under 13 | 100/100 | 21 ms | 22 ms |
| Join | Age: 13 to 15 | 100/100 | 21 ms | 22 ms |
| Join | Age: 16 or 17 | 100/100 | 21 ms | 22 ms |
| Join | Join (nothing typed) | 100/100 | 22 ms | 22 ms |
| Join | Back | 100/100 | 22 ms | 22 ms |
| Welcome | Teachers and school staff | 100/100 | 22 ms | 22 ms |
| For schools | Choice: I have an invitation | 100/100 | 22 ms | 22 ms |
| For schools | Choice: Register a school | 100/100 | 21 ms | 22 ms |
| For schools | Choice: I have a reset code | 100/100 | 22 ms | 22 ms |
| For schools | Choice: Sign in | 100/100 | 22 ms | 22 ms |
| For schools | Sign in (nothing typed) | 100/100 | 22 ms | 22 ms |
| For schools | ‹ Back | 100/100 | 22 ms | 22 ms |
| Welcome | Try it | 100/100 | 23 ms | 23 ms |
| Home (trial) | Settings | 100/100 | 22 ms | 22 ms |
| Settings (trial) | Back | 100/100 | 23 ms | 23 ms |
| Settings (trial) | Leave the trial | 100/100 | 22 ms | 22 ms |
| Home (trial) | An open episode | 100/100 | 21 ms | 22 ms |
| Episode | Take a moment (pressed while reading) | 100/100 | - ms | - ms |
| Episode | An answer | 100/100 | 21 ms | 22 ms |
| Episode | Make the call | 100/100 | 22 ms | 23 ms |
| Episode | Next, tapped straight after Make the call (a double tap) | 100/100 | - ms | - ms |
| Episode | Next | 100/100 | 21 ms | 22 ms |
| Episode | ‹ Courses | 100/100 | 21 ms | 22 ms |
| Home (pupil) | Settings | 100/100 | 22 ms | 23 ms |
| Settings (pupil) | Download my data | 100/100 | 0 ms | 0 ms |
| Settings (pupil) | Sign out | 100/100 | 22 ms | 23 ms |
| Settings (pupil) | Stay signed in | 100/100 | 22 ms | 23 ms |
| Settings (pupil) | Delete my account | 100/100 | 22 ms | 23 ms |
| Settings (pupil) | Keep my account | 100/100 | 22 ms | 23 ms |
| Settings (pupil) | Back | 100/100 | 22 ms | 23 ms |
| Settings (pupil) | Delete my account (confirmed) | 5/5 | 6 ms | 6 ms |
| Classes | Run the school | 100/100 | 22 ms | 23 ms |
| Run the school | Manage | 100/100 | 22 ms | 22 ms |
| Run the school | Close | 100/100 | 22 ms | 22 ms |
| Run the school | Make an invitation code | 100/100 | 22 ms | 23 ms |
| Run the school | Done (the new code) | 100/100 | 22 ms | 22 ms |
| Run the school | Cancel it (the new invitation) | 100/100 | 22 ms | 23 ms |
| Run the school | OK (the message) | 100/100 | 22 ms | 22 ms |
| Run the school | Show more | 100/100 | 22 ms | 23 ms |
| Run the school | Delete the school | 100/100 | 22 ms | 23 ms |
| Run the school | Keep the school | 100/100 | 22 ms | 22 ms |
| Run the school | ‹ Classes | 100/100 | 22 ms | 22 ms |
| Classes | Safeguarding | 100/100 | 21 ms | 22 ms |
| Safeguarding | ‹ Classes | 100/100 | 22 ms | 22 ms |
| Classes | Preview the courses | 100/100 | 22 ms | 22 ms |
| Preview | Back to classes | 100/100 | 22 ms | 22 ms |
| Classes | A class (Year 9 PSHE) | 100/100 | 22 ms | 23 ms |
| Class | Rename the class | 100/100 | 21 ms | 22 ms |
| Class | Cancel (renaming) | 100/100 | 22 ms | 22 ms |
| Class | Make a new code | 100/100 | 22 ms | 22 ms |
| Class | Keep this code | 100/100 | 21 ms | 22 ms |
| Class | Remove from the class | 100/100 | 22 ms | 22 ms |
| Class | Keep them | 100/100 | 21 ms | 22 ms |
| Class | Delete the class | 100/100 | 22 ms | 22 ms |
| Class | Keep the class | 100/100 | 21 ms | 22 ms |
| Class | ‹ Classes | 100/100 | 22 ms | 22 ms |
| Classes | Settings | 100/100 | 21 ms | 22 ms |
| Settings (staff) | Delete my account | 100/100 | 21 ms | 22 ms |
| Settings (staff) | Keep my account | 100/100 | 22 ms | 22 ms |
| Settings (staff) | Change my password (nothing typed) | 100/100 | - ms | - ms |
| Settings (staff) | Back | 100/100 | 22 ms | 22 ms |
| Classes | Make the class (no name) | 100/100 | 21 ms | 22 ms |

## What to improve

Nothing failed, and no button took longer than 300 ms to show its result.

## Found while making this

- Choices (ages, answers, the staff paths) and switches didn't tell the web version's
  screen readers which one was chosen, only phones did. They now set `aria-checked` and
  `aria-disabled` too.
- Buttons that can't be pressed yet ("Change my password" with nothing typed, "Make the
  call" during the pause to read) looked disabled but weren't marked so on the web,
  where screen readers announced them as working buttons. They're now disabled for real,
  and leave the tab order until they can be used.
- Deleting a pupil's account took 738 ms, because the app then signed out of the
  account it had just deleted, waiting on requests the server refused. It now forgets
  the sign-in on the device: 6 ms, measured 5 times. (That button deletes the account,
  so it was pressed once per run, not 100 times.)
- Closing the share sheet without saving the activity history still said it was saved.
  It now says so only when it was (checked on the iPhone simulator).

## Not covered here

- These presses are scripted clicks in a browser, not touches on a phone. The phone
  screens were checked by hand on the iPhone simulator.
- The answers a pupil sends, the staff changes that save, and the coach are pressed
  100 times each against the API in `reports/buttons.md`.
