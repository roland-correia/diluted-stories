# Good Call platform

The school version of Good Call: accounts, classes, episode releases, progress
that follows a pupil between devices, dashboards for teachers and schools, and an
optional study coach behind a safety gateway.

This is a **local scaffold**. Nothing here is deployed, and no account with any
service has been made. It runs on Node alone, with no packages to install, so it
can be tried and tested now and connected to real services later.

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
| `client/src/sync.ts` | The app's link to the API. Answers are saved on the device and sent when there is a connection. |
| `test/` | 28 tests on Node's own test runner. |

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

1. **Supabase (UK region).** Apply `db/migrations/0001_schema.sql`, then write a
   Postgres store with the same methods as `MemoryStore`. Have the API connect as a
   role without `bypassrls`. For each request it runs
   `select set_config('app.user_id', '<uuid>', true)` inside a transaction.
2. **Sign-in for staff and adults.** Google and Microsoft for schools, Apple and
   email for the App Store and adults. Supabase Auth can provide these; its user id
   becomes `users.id`. Add refresh tokens. Access tokens last 15 minutes.
3. **Anthropic, for the coach.** `npm install @anthropic-ai/sdk`, put
   `ANTHROPIC_API_KEY` in the server's secret store only, and set
   `COACH_PROVIDER=anthropic`. The model is `claude-opus-5-5`. A refusal, or a reply
   cut short, counts as no reply.
4. **Push notifications (APNs and FCM),** through Expo's push service, for
   episode releases and reminders. Pupils opt in.
5. **Email to the DSL** when a flag is raised. Say only that there is a new flag,
   and link to it; never include the message.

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

1. The Expo app: trial, class-code join, episodes, answers through
   `client/src/sync.ts`, settings, and data export and deletion.
2. The Postgres store and real sign-in.
3. The teacher dashboard and episode releases.
4. The school admin pages: course visibility, the age band, the DSL, the audit log.
5. Push notifications.
6. The coach, last, after the safety work above.

## Not built yet

Staff invitations and management, exporting or deleting a whole school's data,
habits, refresh tokens, rate limiting, real-time progress for teachers, and the
Expo app itself.

## Not tested

- The SQL has not been run: there is no Postgres on this machine. It needs applying
  to a test database, and its row-level security needs testing, before use.
- The Anthropic provider has not been called: there is no key, and the SDK isn't
  installed. The gateway around it is tested with a stand-in model.
- The TypeScript is run by Node and covered by the tests, but not type-checked:
  `@types/node` isn't installed.
