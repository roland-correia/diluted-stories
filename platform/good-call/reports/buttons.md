# Every button, 100 times

Run with `npm run buttons` on 2026-12-30, against a real server process with its own data (447 s). Each press makes the request the app makes, then checks the reply and what changed. Every press is in [buttons.csv](buttons.csv).

**5700 of 5700 presses passed.** Times are the button's own request, in milliseconds, on a Mac with the server on the same machine. Sign-in, registering and password buttons take longer on purpose: passwords are hashed with scrypt, which is made slow to resist guessing. Changing a password runs it twice (checking the old one, then hashing the new one), so it counts as slow only past 800 ms.

The coach is off in the product, so its buttons were pressed on a second server with `COACH=on`, to keep them working for later. On the main server the API refused them each time, as it should.

| Screen | Button | Passed | Failed | Median ms | 95% within ms |
| --- | --- | ---: | ---: | ---: | ---: |
| Start | Start (loads the modules) | 100 | 0 | 0.2 | 0.5 |
| Space (no account) | An open module | 100 | 0 | 0.1 | 0.2 |
| Join | Join (right code) | 100 | 0 | 0.1 | 0.3 |
| Join | Join (wrong code) | 100 | 0 | 0.1 | 0.1 |
| Join | Join (missing name) | 100 | 0 | 0.1 | 0.1 |
| Home (pupil) | Opening the app (modules, progress, me) | 100 | 0 | 0.2 | 0.2 |
| Space (pupil) | A module | 100 | 0 | 0.1 | 0.1 |
| Module | Make the call | 100 | 0 | 0.1 | 0.1 |
| Episode | Make the call, sent twice (poor connection) | 100 | 0 | 0.1 | 0.1 |
| Module | Back to the space (progress shows it done) | 100 | 0 | 0.1 | 0.1 |
| Settings (pupil) | Download my data | 100 | 0 | 0.1 | 0.1 |
| Settings (pupil) | Sign out (confirmed) | 100 | 0 | 0.0 | 0.1 |
| Settings (pupil) | Delete my account (confirmed) | 100 | 0 | 0.1 | 0.1 |
| Home (pupil) | Ask the coach (off: refused) | 100 | 0 | 0.1 | 0.1 |
| For schools | Sign in | 100 | 0 | 195 | 200 |
| For schools | Sign in (wrong password) | 100 | 0 | 196 | 201 |
| For schools | Register | 100 | 0 | 196 | 201 |
| For schools | Register (email already used) | 100 | 0 | 0.1 | 0.1 |
| For schools | Join my school (invitation) | 100 | 0 | 197 | 201 |
| For schools | Set my password (reset code) | 100 | 0 | 197 | 201 |
| Classes | Make the class | 100 | 0 | 0.1 | 0.2 |
| Classes | A class (opens it) | 100 | 0 | 0.1 | 0.2 |
| Classes | Opening the screen (classes, flags, me) | 100 | 0 | 0.2 | 0.3 |
| Classes | Open the modules | 100 | 0 | 0.1 | 0.2 |
| Classes | School (loads it) | 100 | 0 | 0.2 | 0.4 |
| Class | Save the name | 100 | 0 | 0.1 | 0.1 |
| Class | Make a new code (confirmed) | 100 | 0 | 0.1 | 0.1 |
| Class | Withdrawn from sex education (switch) | 100 | 0 | 0.1 | 0.1 |
| Class | Remove a pupil (confirmed) | 100 | 0 | 0.1 | 0.1 |
| Class | Release one at a time | 100 | 0 | 0.1 | 0.1 |
| Class | Open now | 100 | 0 | 0.1 | 0.1 |
| Class | Open every module | 100 | 0 | 0.1 | 0.1 |
| Class | Delete the class (confirmed) | 100 | 0 | 0.1 | 0.1 |
| School | Role (Teacher / Admin) | 100 | 0 | 0.1 | 0.2 |
| School | Make them the safeguarding lead | 100 | 0 | 0.1 | 0.2 |
| School | Make a password reset code | 100 | 0 | 0.1 | 0.1 |
| School | Remove from the school (confirmed) | 100 | 0 | 0.4 | 0.7 |
| School | Make an invitation code | 100 | 0 | 0.1 | 0.3 |
| School | Cancel it (an invitation) | 100 | 0 | 0.1 | 0.1 |
| School | Who uses Good Call here? | 100 | 0 | 0.1 | 0.1 |
| School | Show each pupil's answers (switch) | 100 | 0 | 0.1 | 0.1 |
| School | A group switch | 100 | 0 | 0.1 | 0.1 |
| School | The coach switch (off: refused) | 100 | 0 | 0.1 | 0.1 |
| School | Download the full history | 100 | 0 | 1.5 | 1.8 |
| School | Download the school's data | 100 | 0 | 4.0 | 4.7 |
| School | Delete the school (name typed) | 100 | 0 | 0.4 | 1.1 |
| Safeguarding | I'm the safeguarding lead | 100 | 0 | 0.2 | 0.2 |
| Settings (staff) | Change my password | 100 | 0 | 396 | 403 |
| Settings (staff) | Change my password (wrong current one) | 100 | 0 | 198 | 202 |
| Settings (staff) | Sign out | 100 | 0 | 0.2 | 0.3 |
| Settings (staff) | Delete my account (confirmed) | 100 | 0 | 0.4 | 1.2 |
| School (coach on) | The coach switch | 100 | 0 | 0.1 | 0.3 |
| Coach (on) | Ask the coach (opens a session) | 100 | 0 | 0.1 | 0.2 |
| Coach (on) | A ready-made question | 100 | 0 | 0.1 | 0.2 |
| Coach (on) | Ask (typed question) | 100 | 0 | 0.1 | 0.1 |
| Coach (on) | Report this reply | 100 | 0 | 0.1 | 0.1 |
| Safeguarding (coach on) | Acknowledge (a flag) | 100 | 0 | 0.1 | 0.1 |

## What to improve

Nothing failed, and 95% of presses of every button answered within 300 ms, plus the time its password hashing takes on purpose.
