# Good Call platform

The school version of Good Call: accounts, classes, modules opened in turn, progress
that follows a pupil between devices, dashboards for teachers and schools, and a
study coach behind a safety gateway, which is switched off for now.

This is a **local scaffold**. Nothing here is deployed, and no account with any
service has been made. The server runs on Node alone, with no packages to run it,
so it can be tried and tested now and connected to real services later. The tests
use two development packages: PGlite, to run the SQL, and Node's types. The phone
app in `app/` is built with Expo.

The website in `apps/good-call` is unchanged and stays the free, no-account version.

## Try it

Needs Node 24 or later. Node runs the TypeScript files directly.

```bash
cd platform/good-call && npm ci
```

```bash
npm test
```

`npm run typecheck` checks the server's TypeScript (it borrows the app's
compiler, so run `npm ci` in `app/` first).

`npm run load` acts out a lesson against a real server process. 600 pupils in 20
classes, all from one address as in a school, join at once. Each one reads the
modules, sends every answer twice, uses the coach and renews their sign-in twice at
the same moment, while 40 staff sign in and dashboards are read. It checks that every
answer was saved exactly once and survives a restart, and that a stop in the middle
of a burst of answers, as in a deploy, loses none the server had confirmed. It
prints timings and exits with an error on anything unexpected. `PUPILS`, `CLASSES`,
`STAFF` and `HISTORY` (earlier answers already in the store) change its size; it has
passed with 2,000 pupils on top of 200,000 earlier answers.

`npm run load:public` tests the free version: people with no account and no school,
trying it. They read only the public catalogue and its questions, which are the same
for everyone of an age band, so the server works them out once, and nothing is stored
for them. It starts `npm run start:public` (one worker per CPU core, restarting any
that crash) and sends it requests from several processes at once, a third of them
asking whether what they already have is still current, as a phone does. On an
8-core Mac, with the senders on the same machine, 4 workers answered between 89,831
and 115,879 requests a second in different runs (p99 3.7 to 5.3 ms) with no errors:
at one request a minute each, about 5 to 7 million people at once. In production these replies carry
`Cache-Control: public, max-age=300, stale-while-revalidate=86400` and an `ETag`, so
a CDN in front answers almost all of them and the server sees few.

`npm run buttons` presses every button in the app that calls the API, 100 times
each (`RUNS` changes that), against a real server, as different people from
different addresses. It writes every press to `reports/buttons.csv` and a summary,
with anything to improve, to `reports/buttons.md`. The coach's buttons run against
a second server with the coach on.

`npm run screens` uses the website and the app's web version as a person would, by real taps in
Chrome: every page, space, tab, module, answer, game, article, opportunity, scam and setting, a
school with its classes and codes, at 375 and 320 px, in dark and light. It writes the result to
`reports/screens.md`. It needs the API, the app's web version and the built website running; the top
of `test/screens/run.mjs` says how.

To run the API on your machine with made-up people:

```bash
npm --prefix ../../apps/good-call ci
```

```bash
npm run import-content
```

```bash
cp .env.example .env
```

```bash
npm start
```

With `DEV_LOGIN=true`, as in `.env.example`, it seeds a made-up school, Example
Academy, the first time, and prints its class code and the email addresses and
password of its admin and teacher (set in `server/src/seed.ts`, for local use
only). Sign in as them in the app, or join a class as a pupil with the code.
`POST /v1/auth/dev-login` also signs in by id; it's refused when
`NODE_ENV=production`.

The data is kept in `data/store.json` between restarts (`DATA_FILE=none` keeps it
in memory only). Delete that file to start again from the seed. Changes are saved
in the background, at most about a second after they're made. Stopping the server
(Ctrl-C, or `SIGTERM` from a host) finishes the requests under way, then saves.

`GET /health` answers 200 while the server is running and saving, and 503 while it
is stopping or a save has failed, for a host's health checks.

Sign-ins renew with a refresh token. A replaced one keeps working for a minute, so
two renewals at the same moment, or a reply lost on a poor connection, don't sign a
pupil out; after that minute it stops.

### The app

With the API running:

```bash
cd app && npm ci
```

The app's modules, articles, games, scenes and characters come from the website's own
files. Build them into `app/src/content` (it isn't committed) the first time, and
again whenever something changes on the website:

```bash
npm --prefix .. run app-content
```

```bash
npx expo start
```

Press `i` for the iPhone simulator, `a` for an Android emulator or `w` for the web
version. The app looks for the API at `http://localhost:8787`; set
`EXPO_PUBLIC_API_URL` to change that. An Android emulator reaches it after
`adb reverse tcp:8787 tcp:8787` (or at `http://10.0.2.2:8787`), and a real phone needs
your computer's address on the same network. The web version also needs `CORS_ORIGINS=http://localhost:8081` in `.env`.
A release build has no default: it needs `EXPO_PUBLIC_API_URL` set to an HTTPS
address, and stops on opening without one.

The icon is the website's own speech bubble and tick. `node tools/icons/make.mjs`, in
`apps/good-call`, draws every size of it from the logo's two paths. The store listing, the
privacy answers and the steps to publish are in [`store/`](store/README.md).

What the app does:
- **Starting:** use it with no account (give a name and a date of birth; everything
  for that age is open, and everything stays on the phone), or join a class with its
  code, a first name and initial, and a date of birth. Either way, you then choose your
  character. A pupil who signed out or changed
  phone gets a return code from their teacher, which opens their own account again.
- **Home:** the greeting, the module to carry on with, something picked for you, the
  spaces, and an article and an opportunity for today.
- **Spaces and modules:** Home lists the spaces, a space lists its modules, and each shows
  only what suits the pupil's age, school and class. Modules not open yet say so.
- **A module:** the same questions, order and steps as the website. There's a 3-second pause
  to read every answer before the call can be made, then every answer's call and reason,
  and at the end what to remember and a habit to plan.
- **Answers:** saved on the device first and sent when there's a connection.
  Without an account they are never sent.
- **The coach** is switched off for now, and nothing in the app mentions it. With
  `COACH=on` on the server, a school can switch it on: questions about the current
  module, and under-13s pick from a fixed list instead of typing.
- **Account:** download my data, sign out (a pupil is asked first, because
  coming back needs a return code from their teacher), and delete my account (asked
  twice).

For staff, under **Staff** on the start screen:
- **Getting in:** register a new school (its first admin), sign in with email and
  password, join with an invitation code from an admin, or set a new password
  with a reset code from an admin. Invitation codes last 14 days and reset codes
  24 hours; each works once.
- **Classes:** make, rename and delete classes; share the class code or make a new
  one; see who has joined; mark a pupil as withdrawn from sex education; remove a
  pupil; open a group's modules one at a time; see how the class is doing.
- **School** (admins): staff roles, the safeguarding lead, password reset
  codes, removing staff, invitation codes, the school's age band, whether
  teachers see each pupil's answers, which groups show, downloading the school's
  data, and deleting the school (by typing its name). **Activity:** a summary of the
  last 7 days (how many changes, of what kind, and by whom), the latest changes in
  plain words, and a download of the school's whole history as a spreadsheet (CSV),
  whose cells can't run as formulas. The coach and its session length show here
  only when the server has the coach on.
- **Safeguarding** (the lead only): confirm the role, then see and acknowledge
  flags from the coach.
- **Account:** change password, sign out, download my data, delete my account.
  The last admin can't leave a school without another.

### Matching the website

The app shows the website's spaces, modules, games, articles, opportunities and scam
library from the same files, in the same colours, type and icons (`app/src/theme.tsx`).
The community isn't open yet, and is for adults only. Sections can be hidden under Aa.
A pupil sees a space only if their school shows them something in it. The opportunities
list, which the website's finder renews every day, is read from the website's
`data/opportunities.json` at most twice a day, so it stays current without an app
update; offline, the last copy stands.

Scenes move gently for about twenty seconds, then settle, and stay still for anyone who
has asked for less motion. The UI shows no numbering.

## What is here

| Path | What it does |
| --- | --- |
| `db/migrations/0001_schema.sql` | The Postgres schema, with row-level security on every table that holds people's data. Written for Supabase in its UK region. |
| `server/src/app.ts` | The `/v1` API. Every route checks the person's role; the database checks again. |
| `server/src/store.ts` | An in-memory store with the same shape as the schema, for local use and tests. |
| `server/src/content.ts` | The catalogue of groups and modules, and who may see what. |
| `server/src/public.ts` | The free version's content: the catalogue and its questions, worked out once, cacheable by a CDN. |
| `server/src/public-main.ts` | A server for that content alone, one worker per core, for the free version at scale. |
| `server/scripts/import-content.ts` | Builds `content/content.json` from the website's own scenarios, key words and lessons, so both teach the same thing. Drafts are left out. |
| `server/src/coach/` | The study coach's gateway: redaction, a safety check, the module's text, the model call, a check on the reply. |
| `server/src/tokens.ts`, `http.ts` | Signed access tokens and a small router, both on Node's own modules. |
| `db/migrations/0002_refresh_tokens.sql` | Refresh tokens, kept only as hashes, each usable once. |
| `db/migrations/0003_staff_accounts.sql` | Staff email sign-in, invitations, password reset codes and the safeguarding lead's confirmation. |
| `db/migrations/0004_class_codes.sql` | Class codes typed any way; a new code keeps every pupil, and replaced codes are never reused. |
| `db/migrations/0005_return_codes.sql` | One-time codes a teacher makes to let a pupil back into their account; a replaced sign-in token works for a minute. |
| `db/migrations/0006_deletion.sql` | Deleting accounts, classes and schools whole, a school always keeping an admin, and people added only by joining. |
| `server/src/school.ts` | Staff and school routes: registering a school, email sign-in, invitations, password resets, staff, classes and pupils, and exporting or deleting a whole school. |
| `server/src/passwords.ts` | Staff passwords, hashed with scrypt from Node's own crypto. |
| `server/src/ratelimit.ts` | Limits wrong tries: class codes, passwords, invitations and reset codes. A school shares one address, so right answers aren't what's limited. In memory, so for one server. |
| `server/src/persist.ts` | Keeps the local store in one JSON file, saved in the background. For local use and a pilot, until the Postgres store exists. |
| `server/scripts/load.ts` | The load test (`npm run load`). |
| `client/src/sync.ts` | The app's link to the API. Answers are saved on the device and sent when there is a connection. Expired sign-ins are renewed. |
| `client/src/resend.ts` | Sends answers made offline once the connection is back, waiting longer after each failure, and never all phones at once. |
| `client/src/secure-storage.ts` | Keeps sign-ins in the iPhone's Keychain or Android's Keystore, and everything else in ordinary storage. |
| `client/src/text-scale.ts` | How text and grids grow with the phone's text size setting: one rule for both phones. |
| `app/` | The Expo app (iPhone, Android, web), with its EAS build profiles in `app/eas.json`. |
| `store/` | The store listing, privacy answers, a draft privacy notice for the app, and what's left before submitting. |
| `test/` | 175 tests on Node's own test runner, including the SQL migrations and their row-level security, run in PGlite, and 200 pupils at once over real HTTP. |

## How it keeps people safe

**Privacy.** A pupil gives a first name and initial. The app asks for a date of birth,
works out the age band on the phone and sends only the band; the date is not kept, and no
email or phone number is ever asked for. Using it alone needs no account at all: the phone
keeps the age group and, under 18, the day it changes. Staff give a name, an email address and a password; the password is kept only
as a scrypt hash, and invitation, reset and return codes only as hashes. Anyone can
download or delete their own data (`GET /v1/me/export`, `DELETE /v1/me`), and an
admin can download or delete the whole school's.

**What a pupil sees.** The catalogue leaves out:
- groups the school has hidden
- questions written for another age: the younger of the school's age band and the
  pupil's decides, and a module with nothing left isn't listed
- sex education modules, for a pupil whose parent has withdrawn them (RSE guidance:
  withdrawal covers sex education only, not relationships or health education).

A teacher can open a group's modules on dates. Until then, the pupil sees each
module's name but can't open it or answer it.

**Signing in.** Access tokens last 15 minutes. A device also gets a refresh token
that keeps it signed in for up to 60 days of not being used. Each refresh token
works once and is kept only as a hash. Signing out or deleting the account ends it.
Answers left on a device from an earlier sign-in are never sent under a new one.

**Answers.** Each answer carries an id made on the device, so a retried send never
counts twice. The first answer to a scenario is the one that counts. Whether it was
the good call is worked out on the server from the content, never taken from the
device.

**Dashboards.** Pupils see their own progress only. Teachers see their class's
completion. Per scenario, they see the good-call rate and the most-chosen weaker
answer, but only once at least 5 pupils have answered, so no one can be singled
out. Nothing is ranked. Individual answers are shown only if the school turns that
on, and never for private modules (mental health, sex, being LGBT+ and the like, in
`apps/good-call/src/lib/private.ts`), which are left out of the results altogether
until at least 5 pupils have answered.

A question that comes back in a recap (`apps/good-call/src/lib/recap.ts`) is sent as a later
answer, which never replaces the first. Once at least 5 pupils have had one, the teacher sees
the class's share of good calls the first time and when questions came back. Private modules
never come back.

**The coach.** It's switched off on the server for now: without `COACH=on`, no
school can switch it on and its routes answer 403 `coach_unavailable`. With it on,
it's off until a school names and confirms its designated
safeguarding lead (DSL); the database enforces this too. When a pupil sends a
message, the gateway:
1. Checks it first. A possible disclosure (self-harm, abuse, exploitation) gets a
   calm reply that names Childline and 999, pauses the coach, and flags the DSL.
   Only the DSL can see flags; teachers can't.
2. Turns away misuse. Three tries in one session pause it.
3. Turns away questions that aren't about the module or the app.
4. Takes out names on the class roster, the school's name, emails, phone numbers,
   postcodes, social handles and links.
5. Sends the model only the coach style, the age band, the current module's own
   text and the redacted message, under a random session token. No name and no id.
6. Checks the reply. A reply that sounds like a person, a friend or a feeling is
   never shown. If the model fails, the pupil gets the help links instead.

Under-13s can only tap a question from a fixed list, so none of their own words are
sent. Every reply is labelled as AI and can be reported. Sessions end at the
school's time limit. Each pupil gets 20 answers from the model in ten minutes, since
each costs money; the safety check still runs on every message after that, and in a
paused session, so a disclosure always gets the help links and a flag.

## The community

The website's spaces have a community page: anonymous, text only, for adults, and about the space's
subject. **It is off.** The page shows its rules and lets people try the filter, and says it isn't open.

The server for it is `server/src/community/`. It runs on its own (`npm run start:community`), with its own
data file, so nothing links a post to a school account. To try it on your computer, with a key you make up:

```bash
COMMUNITY=on COMMUNITY_MODERATORS=yourname:a-key-of-24-characters-or-more CORS_ORIGINS=http://localhost:4321 npm run start:community
```

Then start the website with `PUBLIC_COMMUNITY_API=http://localhost:8789`. Moderators read posts at `/moderate`.

- **Nothing appears until a moderator has read it.** The filter (names, contact details, places, links and
  foul language) runs on the page and again on the server, and refuses anything but text.
- **Anonymous.** A member is a random id, a made-up name and the hash of a token kept in their browser. No
  name, email, age, device or address is stored. Moderators see the made-up name only.
- **A report hides a post at once**, until a moderator has looked. One they have kept isn't hidden by later
  reports alone, so reports can't be used to silence someone, but it is read again.
- **Declined posts say which rule**, and the writer can ask for one more look. They are deleted after 30 days.
- **People can delete a post, or everything**, at any time. One under a report goes off show at once, and is
  deleted when the report is closed.
- **Posts that suggest someone is in danger** show helplines to the writer and go to the top of the list. They
  still wait for a person: **this is not a crisis service**, and the page must never suggest that it is.
- Limits: 6 posts an hour and 30 a day each.

`npm run load:community` has 1,000 people join, write and read at once while two moderators work. It checks
that nothing unread is ever shown and that nothing is lost, including over a restart.

### Before opening it to anyone

This is a list to take to a professional, not legal advice.

- **People to moderate**, with cover for evenings, weekends and holidays, a time you promise to read posts
  within, and support for them: some posts will be distressing.
- **The Online Safety Act.** A forum is a user-to-user service, whatever its size. That means a written
  illegal content risk assessment, a children's access assessment, a way to report and complain, clear terms
  and a named person responsible. Ofcom publishes the guidance and a free toolkit.
- **Age.** Asking people to say they are 18 does not count as an age check: Ofcom's guidance says self-declared
  age is not age assurance. So either add a check that does count, or do the children's risk assessment and
  meet the duties that follow from it.
- **What to do when someone is at risk**, or a post looks illegal: who is told, how fast, and what is kept.
- **A data protection impact assessment.** Posts about health, children and abuse are sensitive even without a name.
- **Update the privacy notice**, the Cookies page (`gc-community` is one more saved item) and the store listings.
  App stores also have their own rules for apps where people post.

## Connecting real services

Each of these needs an account in your name, so none has been made:

1. **Supabase (UK region).** Apply the files in `db/migrations/` in order, then write a
   Postgres store with the same methods as `MemoryStore`. Have the API connect as a
   role without `bypassrls`. For each request it runs
   `select set_config('app.user_id', '<uuid>', true)` inside a transaction. Joining,
   signing in, one-time codes and deleting go through the functions in the
   migrations. Run the `purge_` functions daily.
2. **An email service,** so password reset codes and invitations can be emailed.
   Until then an admin makes a code in the app and passes it on. Staff sign-in by
   email and password is built; Google and Microsoft sign-in for schools, and Apple
   sign-in, could come later. Pupils keep the class-code sign-in.
3. **Anthropic, for the coach.** `npm install @anthropic-ai/sdk`, put
   `ANTHROPIC_API_KEY` in the server's secret store only, and set
   `COACH_PROVIDER=anthropic`. The model is `claude-opus-5-5`. A refusal, or a reply
   cut short, counts as no reply.
4. **Push notifications (APNs and FCM),** through Expo's push service, for
   newly opened modules and reminders. Pupils opt in.
5. **Email to the DSL** when a flag is raised, through the same email service. Say only that there is a new flag,
   and link to it; never include the message.
6. **App Store and Google Play,** through EAS Build. This needs an Apple Developer
   account and a Google Play developer account. The app id, icons and build
   profiles are ready; the rest is in [`store/`](store/README.md).

## Before the first school uses it

- A data protection impact assessment (DPIA), and a data processing agreement
  template for schools.
- Specialist review of the safety check's phrase lists. Replace them with a trained
  classifier that passes at least the cases in `test/coach.test.ts`, and red-team
  the whole coach before any pupil uses it.
- Confirm with Anthropic that inputs aren't used for training, how long they're
  kept and where they're processed.
- Confirm the ages with a reviewer. Each question's `minAge` and `maxAge` are in its
  own file on the website, and the rules are in `apps/good-call/src/lib/ages.ts`.
- Decide how long coach messages are kept. The schema deletes them after 90 days;
  that figure is an assumption.
- Decide whether a school keeps safeguarding flags after a pupil deletes their
  account. At the moment the flag stays but loses its link to the pupil.
- Tell teachers how return codes work: a pupil has no password, so whoever holds
  the code can open that pupil's account.

## Build order

1. The Expo app for pupils, with its icon, splash screen and store listing: done.
2. Staff sign-in, classes, opening modules in turn, the teacher's results, the school
   admin pages and the safeguarding lead's page: done, on the local store.
3. The coach in the app: built, with a stand-in model, and switched off for now.
4. Next: the Postgres store, an email service, and hosting.
5. Push notifications.
6. The real coach model, last, after the safety work above.

## Not built yet

Real-time progress for teachers, push notifications, emails (reset codes,
invitations, new flags), and Google, Microsoft or Apple sign-in. Rate limits are kept in memory, which suits one server only.

## Not tested

- The SQL migrations run in PGlite (Postgres compiled to WebAssembly) in
  `test/db.test.ts`, which checks the row-level security as the API would meet it.
  They haven't been applied to Supabase itself.
- The Anthropic provider has not been called: there is no key, and the SDK isn't
  installed. The gateway around it is tested with a stand-in model.
- The app has been tried in its web version (`npm run screens`, and on a wide screen) and by hand
  in Expo Go: on the iPhone 18 Pro simulator, on an Android 16 emulator (a Pixel 8), and Home and
  Profile on the iPad Pro 11-inch simulator. On Android that covered Home, Search, a space, a
  module, Profile, the Back button, twice the text size, and a games mix finished in aeroplane
  mode. It hasn't run on a real phone, or as an EAS build, yet.
- On Android, "Remind me" opens the phone's calendar (`expo-intent-launcher`). On the emulator
  Google Calendar opened and asked for an account, which it doesn't have, so the filled-in
  event itself hasn't been seen there.
- "Millions at once" for the free version is worked out from the public server's
  speed on one Mac (above), not tested with millions of devices. It relies on a CDN
  in front, which isn't set up yet.
- The load test has run on a Mac only, through a pool of kept-alive connections as
  from the HTTPS proxy in front of the server in production. A Mac's queue for new
  connections holds 128, which a bare Node server also overflows. It hasn't run on a
  Linux host behind a real proxy.
- The native splash screen and icons have been checked in the generated iOS and
  Android projects (`npx expo prebuild`), not on a device: Expo Go shows its own.
  The splash holds until the app knows which screen to open; from a cold start in
  Expo Go, no loading screen showed.
