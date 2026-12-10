# Good Call platform

The school version of Good Call: accounts, classes, episode releases, progress
that follows a pupil between devices, dashboards for teachers and schools, and an
optional study coach behind a safety gateway.

This is a **local scaffold**. Nothing here is deployed, and no account with any
service has been made. The server runs on Node alone, with no packages to install,
so it can be tried and tested now and connected to real services later. The phone
app in `app/` is built with Expo.

The website in `apps/good-call` is unchanged and stays the free, no-account version.

## Try it

Needs Node 24 or later. Node runs the TypeScript files directly.

```bash
cd platform/good-call
npm test
```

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

It prints a class code and the ids of a made-up admin, teacher and pupil. Join as a
pupil with `POST /v1/auth/class-code`, or sign in as the seeded staff with
`POST /v1/auth/dev-login` (local only; refused when `NODE_ENV=production`).

### The app

With the API running:

```bash
cd app && npm ci
```

```bash
npx expo start
```

Press `i` for the iPhone simulator, `a` for an Android emulator or `w` for the web
version. The app looks for the API at `http://localhost:8787`; set
`EXPO_PUBLIC_API_URL` to change that. An Android emulator reaches your computer at
`http://10.0.2.2:8787`, and a real phone needs your computer's address on the same
network. The web version also needs `CORS_ORIGINS=http://localhost:8081` in `.env`.
A release build has no default: it needs `EXPO_PUBLIC_API_URL` set to an HTTPS
address, and stops on opening without one.

The icon is the website's own speech bubble and tick. `app/scripts/icons.sh`
rebuilds its PNGs from `app/assets/source/` (on a Mac). The store listing, the
privacy answers and the steps to publish are in [`store/`](store/README.md).

What the app does:
- **Starting:** try it with no account (pick an age band; the first episode of each
  course opens), or join a class with its code, a first name and initial, and an
  age band.
- **Courses:** only what the pupil's age, school and class allow. Episodes not yet
  released say so.
- **Episodes:** the same scenarios and fixed answer order as the website. There's
  a 3-second pause to read every answer before the call can be made, then every
  answer's call and reason, the takeaway, and at the end the key words and lessons.
- **Answers:** saved on the device first and sent when there's a connection. A
  trial's answers are never sent.
- **Settings:** download my data, sign out, and delete my account (asked twice).
  Leaving a trial forgets it.

Nothing in the app animates, so there is no motion to reduce. Colours follow the
website's, in light and dark. The UI shows no numbering.

## What is here

| Path | What it does |
| --- | --- |
| `db/migrations/0001_schema.sql` | The Postgres schema, with row-level security on every table that holds people's data. Written for Supabase in its UK region. |
| `server/src/app.ts` | The `/v1` API. Every route checks the person's role; the database checks again. |
| `server/src/store.ts` | An in-memory store with the same shape as the schema, for local use and tests. |
| `server/src/content.ts` | The course catalogue and who may see what. |
| `server/scripts/import-content.ts` | Builds `content/content.json` from the website's own scenarios, key words and lessons, so both teach the same thing. Drafts are left out. |
| `server/src/coach/` | The study coach's gateway: redaction, a safety check, the course text, the model call, a check on the reply. |
| `server/src/tokens.ts`, `http.ts` | Signed access tokens and a small router, both on Node's own modules. |
| `db/migrations/0002_refresh_tokens.sql` | Refresh tokens, kept only as hashes, each usable once. |
| `client/src/sync.ts` | The app's link to the API. Answers are saved on the device and sent when there is a connection. Expired sign-ins are renewed. |
| `app/` | The Expo app (iPhone, Android, web), with its EAS build profiles in `app/eas.json`. |
| `store/` | The store listing, privacy answers, a draft privacy notice for the app, and what's left before submitting. |
| `test/` | 33 tests on Node's own test runner. |

## How it keeps people safe

**Privacy.** A pupil gives a first name and initial and picks an age band. No date
of birth, email or phone number is ever asked for. The trial needs no account at
all. A pupil can download or delete their own data (`GET /v1/me/export`,
`DELETE /v1/me`).

**What a pupil sees.** The catalogue leaves out:
- courses the school has hidden
- courses and modules written for older pupils than the school's age band, or the
  pupil's
- sex education modules, for a pupil whose parent has withdrawn them (RSE guidance:
  withdrawal covers sex education only, not relationships or health education).

A teacher can release a course's episodes on dates. Until then, the pupil sees each
episode's name but can't open it or answer it.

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
on.

**The coach.** It's off until a school names and confirms its designated
safeguarding lead (DSL); the database enforces this too. When a pupil sends a
message, the gateway:
1. Checks it first. A possible disclosure (self-harm, abuse, exploitation) gets a
   calm reply that names Childline and 999, pauses the coach, and flags the DSL.
   Only the DSL can see flags; teachers can't.
2. Turns away misuse. Three tries in one session pause it.
3. Turns away questions that aren't about the course or the app.
4. Takes out names on the class roster, the school's name, emails, phone numbers,
   postcodes, social handles and links.
5. Sends the model only the coach style, the age band, the current module's own
   text and the redacted message, under a random session token. No name and no id.
6. Checks the reply. A reply that sounds like a person, a friend or a feeling is
   never shown. If the model fails, the pupil gets the help links instead.

Under-13s can only tap a question from a fixed list, so none of their own words are
sent. Every reply is labelled as AI and can be reported. Sessions end at the
school's time limit.

## Connecting real services

Each of these needs an account in your name, so none has been made:

1. **Supabase (UK region).** Apply the files in `db/migrations/` in order, then write a
   Postgres store with the same methods as `MemoryStore`. Have the API connect as a
   role without `bypassrls`. For each request it runs
   `select set_config('app.user_id', '<uuid>', true)` inside a transaction.
2. **Sign-in for staff and adults.** Google and Microsoft for schools, Apple and
   email for the App Store and adults. Supabase Auth can provide these; its user id
   becomes `users.id`. Pupils keep the class-code sign-in and refresh tokens.
3. **Anthropic, for the coach.** `npm install @anthropic-ai/sdk`, put
   `ANTHROPIC_API_KEY` in the server's secret store only, and set
   `COACH_PROVIDER=anthropic`. The model is `claude-opus-5-5`. A refusal, or a reply
   cut short, counts as no reply.
4. **Push notifications (APNs and FCM),** through Expo's push service, for
   episode releases and reminders. Pupils opt in.
5. **Email to the DSL** when a flag is raised. Say only that there is a new flag,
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
- Confirm each course's age band with its reviewer. The ages in
  `server/scripts/import-content.ts` come from each course's own note on the
  website.
- Decide how long coach messages are kept. The schema deletes them after 90 days;
  that figure is an assumption.
- Decide whether a school keeps safeguarding flags after a pupil deletes their
  account. At the moment the flag stays but loses its link to the pupil.

## Build order

1. The Expo app for pupils, with its icon, splash screen and store listing: done.
   Next: the privacy notice and screens for teachers.
2. The Postgres store and real sign-in.
3. The teacher dashboard and episode releases.
4. The school admin pages: course visibility, the age band, the DSL, the audit log.
5. Push notifications.
6. The coach, last, after the safety work above.

## Not built yet

Staff invitations and management, exporting or deleting a whole school's data,
habits, rate limiting, real-time progress for teachers, the coach and teacher
screens in the app, seasons in the app, and push notifications.

## Not tested

- The SQL has not been run: there is no Postgres on this machine. It needs applying
  to a test database, and its row-level security needs testing, before use.
- The Anthropic provider has not been called: there is no key, and the SDK isn't
  installed. The gateway around it is tested with a stand-in model.
- The server's TypeScript is run by Node and covered by the tests, but not
  type-checked: `@types/node` isn't installed. The app is type-checked
  (`npm run typecheck` in `app/`).
- The app has been tried in its web version at 375 and 320 px, and in Expo Go on
  the iPhone 18 Pro simulator, light and dark, with real taps. On the iPhone:
  joining, an episode, Settings, Download my data (the share sheet), signing out
  and the trial. It hasn't run on an iPad, an Android emulator or a real phone,
  or as an EAS build, yet.
- The native splash screen and icons have been checked in the generated iOS and
  Android projects (`npx expo prebuild`), not on a device: Expo Go shows its own.
  The splash holds until the app knows which screen to open; from a cold start in
  Expo Go, no loading screen showed.
