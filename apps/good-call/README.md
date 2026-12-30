# Good Call

Practice for judgement: short scenarios on consent, race, parenting and situations at work. You
choose what you would do, then see why each choice helps or harms. It works like a reading app:
each course is a book with its own cover, read one card at a time, with a character, streaks,
achievements and points. Built with [Astro](https://astro.build), served at
`dilutedstories.com/projects/good-call/`.

## Run it on your computer

You need Node 22.12 or newer (`brew install node`). Then, from this folder:

```bash
npm install     # once, to download the dependencies
npm run dev     # live preview at http://localhost:4321/projects/good-call/
```

Stop it with `Ctrl+C`. `npm run dev` also shows **draft** scenarios.

| Command | What it does |
| --- | --- |
| `npm run dev` | Live preview while you write. Drafts are visible. |
| `npm run check` | Type-checks the code. Run it before you commit. |
| `npm run build` | Builds the real site into `dist/`. Drafts are left out. |
| `npm run check-opportunities` | Reads every opportunity, article and scam-library link again, and says what has closed, broken or changed. |
| `npm run preview` | Serves what `build` produced. |

## Add a scenario

1. Copy a file in a folder under `src/content/scenarios/`. There is one folder per set, such as
   `consent/`, `parent-toddler/` or `interview/`. Rename the copy: the file name becomes the URL
   (`my-scenario.yaml` is `/practice/consent/my-scenario/`).
2. Fill in the fields and leave `draft: true` while you work on it.
3. Run `npm run dev` and answer it the way a visitor will. Check every option, not just the best one.
4. Check any fact or law it mentions against the source. Then change `draft` to `false`.
5. Commit on a new branch, open a pull request, and merge it. The site rebuilds and deploys itself.

Every scenario needs these fields, and the build **fails with a clear message** if one is missing:

| Field | What it is |
| --- | --- |
| `set`, `order` | Which set it belongs to (the folder name, such as `consent` or `interview`) and its position in it. |
| `category` | Which chapter it belongs to. Every set is split into chapters, listed in `categories` in `src/lib/site.ts`. `order` then sorts within the chapter. |
| `title`, `topic` | The heading, and the skill or theme shown as a small label. |
| `situation` | What is happening. Leave a blank line between paragraphs. |
| `question` | Optional. Defaults to "What is the best call?". Interview questions use "Which answer works best?". |
| `options` | Three or four. Each has `text`, `call` and `why`. Exactly one must be `call: best`. |
| `principle` | The key takeaway, shown once the call is made. |
| `scene` | Optional. Where it happens, drawn as an illustration: `setting:cast`, such as `cafe:1`. See "Scenes" below. |
| `chat` | Optional. For a scenario that happens in messages: the conversation, shown on a phone screen instead of a scene. See "Scenes" below. |
| `draft` | Whether it is still a draft. |

`call` is the verdict: `best` (Good call), `okay` (Could be better) or `risky` (Not the best call).
`why` is the feedback, and every option must have one, including the best.

Write the options in any order: each scenario shows them in its own fixed shuffle
(`src/lib/option-order.ts`), so the good call is not always in the same place. Saved answers keep each
option's place in the file, so never reorder or remove the options of a published scenario; edit them
in place. Keep the good call about as long as the others, and give tempting wrong answers a reason
("...so it doesn't feel rude"), so that length never gives the answer away.

Each set (a course) is split into modules, listed in `categories` in `src/lib/site.ts`, in the order
shown. Every course has two pages:

- **The book page**, `/courses/<set>/`: the cover, progress, what it covers, a card per module with
  its scene, the character it unlocks, the charities connected to it, and a Start (or
  Continue) button.
- **The reader**, `/practice/<set>/`: short steps, one screen at a time (`src/scripts/deck.ts`).
  Each module runs: an intro with one idea, its lesson as cards to tap through (if it has one), its
  key words, its questions, what you learned (three lessons from its questions), then a wrap-up with
  how the module went and one habit to plan. After the last module, a
  summary shows the results, the points earned and the character unlocked. One big button at the bottom
  always says what happens next ("Let's go", "Next", "Try it", "Make the call", "Continue", "Next
  module", "My results"), with Back beside it and Listen (read aloud by the browser). Swiping and the
  arrow keys work too. The bar at the top has one segment per module, the current one wider. It
  opens where the visitor left off, and the address keeps the step (`#step=<scenario>`,
  `#step=intro-<module>`, `#step=done`); older `#card=3` links still work. A break is offered after
  every five calls.

Each question also has a page of its own at `/practice/<set>/<scenario>/`, for direct links. The old
topic pages at `/practice/<set>/topics/<topic>/` redirect to that module's intro, and the old
`/parenting/` and `/work/` pages to their shelves on the home page. To add a module, add a line to
`categories`, use its name in a scenario's `category`, give it a brief or a lesson, and a default
scene (see below).

## Add a set, a role or a parenting module

1. Add it to `sets` in `src/lib/site.ts` with a `group`, an `intro`, a `note`, its `rules` and
   `live: true`. The group decides which shelf of the home page it sits on: `everyday`,
   `parenting` or `work`. Sets marked `live: false` show as "Coming soon".
2. Add it to `courses` in `src/lib/courses.ts`: its cover (title lines, colours and picture), the line
   on its book page, its Explore category and its charities. The character it unlocks is in `src/lib/cast.ts`.
3. Add its name to the `set` list in `src/content.config.ts`.
4. Create `src/content/scenarios/<set>/` and add scenarios to it.
5. Give each module a lesson or a brief, and a default scene (see below).
6. If the course follows the RSE guidance, give each of its categories a `strand` in `site.ts`
   (`relationships` or `sex`), and a question to talk about at home in `src/lib/talk.ts`. The
   strand shows on the course page, the parents page and the schools page. Keep safety and the law
   (consent, image law, strangulation) in `relationships`, so a pupil withdrawn from sex education
   still learns them.

The parenting courses (`parent-newborn` to `parent-teen`, then `parent-adoption` and `parent-you`)
are on the home page's "Parenting" shelf in the order they are written in `site.ts`,
and share one list of support links in `src/components/Support.astro`.

## Lessons, briefs and habits

Every module starts with one idea and ends with one habit (`src/lib/modules.ts`).

- **A brief** (`briefs` in `src/lib/modules.ts`) is the minimum: the idea for the intro, and a habit
  with a short name and a sentence on what to do.
- **A lesson** (`src/lib/lessons.ts`) adds cards to tap through between the intro and the questions.
  Each section becomes one card, so keep them short. A two-column table becomes flip cards, a wider
  table and `points` become cards that open, quoted phrases become speech bubbles, and `ordered`
  items become a self-check with boxes to tick. Respect and Dating have lessons,
  as do Nudes (in Online) and Basics (in Assessments); the rest have briefs.
- **Key words and what you learned** (`src/lib/takeaways.ts`) are in every module. Key words come
  before the questions: four or five terms in plain English, as cards to think about and then turn
  over. What you learned comes after them: three lessons, each from one of the module's questions
  (`from` is the scenario's file name), with a link back to it and a mark for how it went. The build
  fails if a module has none, or if a lesson names a scenario that is not in its module.
- **Habits** are planned at the end of each module: the visitor picks when ("Next time I'm out", or
  their own words), can add a calendar reminder (an `.ics` file made on the device), and Home asks
  "Did you try it?" from the next day (`src/scripts/habits.ts`). Trying it earns points and the
  Follow-through achievement. Plans are listed on the Profile tab.

- **A fact** (`src/lib/facts.ts`) can follow what you learned: one or two sentences with a source a
  teacher could check. Only add one you have checked against its source; no fear statistics.

Why it works this way, with sources: [docs/learning-science.md](docs/learning-science.md).

## Seasons

A season (`src/lib/seasons.ts`) takes one course a module a week, over six weeks, with a finale: a
recap, a five-word key-word check and a certificate kept on the device. Its page
(`src/pages/seasons/[season].astro`, with `src/scripts/seasons.ts`) shows each episode's date, and
"Open it early". Every module stays open in the course itself; a season only plans the weeks. A
module still in review (all its scenarios drafts) is left out of a season automatically.

## Names

A name is one word: a space, a section, a course, a module, a game, a filter, a setting, an achievement.
The line under it says exactly what is inside, so nothing depends on guessing what the word means.

- Courses and modules keep the longer name in `full` (`src/lib/site.ts`). Search finds a course by it, and
  the parents' and schools' pages show a course's.
- Two words are kept where one would mislead: "Adult sites" and "Public sector". The law's own terms, such as
  "Sex education", are never shortened.
- Ids never change, because links and saved progress use them.
- `platform/good-call/test/names.test.ts` checks all of this, and that a cover's title fits its cover.
- Module and course names are read aloud, so a new name needs recording (`tools/voice/`).

## Spaces

`/spaces/` gathers everything on one subject: courses, games, articles, opportunities, the scam library
and the community. The spaces and which channels each has are in `src/lib/spaces.ts`. On a computer the
spaces and channels stand beside the page; on a phone they are two rows along the top.

- **Hiding sections.** "Sections", under Aa, switches off articles, opportunities, games, the scam
  library, the community or seasons everywhere. The choice is `off` in `gc-settings`. `Base.astro` puts it on
  `<html data-off>` before the page paints, and anything marked `data-section="<id>"` is hidden. A link
  that leads to a hidden section says so, and offers to show it again.
- **Articles** (`src/lib/articles.ts`): in our own words, with every source linked and the date the facts
  were checked. `draft: true` keeps one off the site while a specialist reviews it.
- **Opportunities** (`src/lib/opportunities.ts`): each one is read on the organisation's own page, with its
  deadline. The organisation is also searched for on LinkedIn, and a listing found there is left out. The page
  hides anything past its deadline by itself, but **new ones are added by hand**: run
  `npm run check-opportunities` at least once a week, and remove what it says has closed.
- **The scam library** (`src/lib/scam-library.ts`, shown as "Library"): every entry names its source. No list can hold every scam,
  and the page says so.
- **The community** (`src/lib/community.ts`, `src/lib/post-filter.ts`): the rules, and the filter that looks
  for names, contact details, links and foul language. The website, the app and the server all use the same filter.
  **It is not open.** Without `PUBLIC_COMMUNITY_API` the page shows the rules and lets people try the
  filter, and nothing they type leaves the page. Before setting it, read "The community" in
  [the platform's README](../../platform/good-call/README.md): it needs people to check posts, and the
  risk assessments that UK law asks for.

## Games

`/games/<id>/` holds eight games for work and applications, and `/games/mix/` a daily mix of five. They are
listed in the Career space, on the courses they go with and on Home. The app runs the same files.

- **The questions** are in `src/lib/games/`. Patterns, Numbers, Checking and Rota are made fresh each time
  (`patterns.ts`, `numbers.ts`, `checking.ts`, `rota.ts`), from a seed, so a test can make the same one again.
  The questions in Reading, Priorities, Complaints and Answers are written by hand (`reading.ts`, `inbox.ts`,
  `customers.ts`, `interview.ts`). Each needs one best answer that can be defended, and a reason for every option.
- **What comes next** is in `practice.ts`: something missed comes back in the same round, then the next day, then
  after longer gaps. Three right in a row moves the level up, and two misses move it down.
- **The research** behind this is in the article `practice-for-tests`. Don't claim that a game makes anyone
  cleverer: people get better at the kind of question they practise.
- **Nothing is ranked**, a missed day costs nothing, and the clock is off unless it is asked for. A mix earns points
  once a day; single answers count towards the daily goal but earn none.
- **Tests:** `platform/good-call/test/games.test.ts` works out hundreds of made questions again by another method.

## Journey

`/journey/` shows how the site has changed, with a screenshot of each version and the reason for each
decision (`src/lib/journey.ts`, pictures in `public/journey/`). After a big change, add a stage: a
540 x 1169 phone screenshot with a made-up visitor, what changed and why. Take the reasons from the
commit or `docs/learning-science.md`. Leave out plans, costs, partners and how things are made.

## Scenes

Every question shows where it happens, drawn as an illustration with the visitor's own character
in it (`src/lib/scenes.ts`, drawn in the browser by `src/scripts/scene.ts`). There are 20 settings,
such as `cafe`, `bar`, `party`, `street`, `busstop`, `bedroom`, `office`, `nursery` and `clinic`, and a
cast: `0` (nobody else), `1`, `2`, `child`, `baby` or `teen`. The other people are made from the
scenario's id, so they look the same on every visit. A scene is chosen by, in order: the scenario's own
`scene:`, an entry in `src/lib/scene-map.ts`, the module's default there, then the course's.

A scenario that happens in messages can have a `chat:` instead: `app` (`text`, `group`, `snap`,
`dating` or `dm`), `with` (the other person), an optional `status`, and `messages`, each `from` `me`,
`them`, `system` or a name. They show on a phone screen and pop in one by one. Keep the situation
text for what the messages do not say.

Scenes and chats are decoration for sighted readers, so everything they show must also be in the text.

## Read aloud

Listen reads each step aloud, like a friendly sidekick talking you through it: "New module!", the
lesson cards, each question and its options, then "Nice one, good call! That's 10 points." and the
reasons. The script is in `src/lib/narration.ts`. It only adds framing, never new facts, and keeps
verdicts on a poor call kind.

- **The natural voice is recorded in advance** with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M)
  (an open model, Apache 2.0), voice `af_heart`, one MP3 per sentence in `public/voice/clips/`. They
  are served from this site, so Listen starts at once, works on any phone, and nothing is made on the
  device or sent anywhere. Each clip's name is a hash of the voice settings and the exact spoken text
  (`src/lib/voice-clips.ts`), so changing a sentence asks for a new clip and nothing is recorded twice.
- **The build writes the ids of each step's clips into the page.** A step with any clip missing gets
  none, and is read by the device's own voice instead, so nothing is ever half in one voice. The build
  says how many clips are missing, and lists every sentence in `dist/voice/corpus.json`.
- **To record new or changed sentences**, after editing content: `npm run build`, then in
  `tools/voice/`: `npm install` (once) and `npm run generate`. Then build again and commit the new
  clips. `npm run generate -- --prune` also deletes clips nothing uses any more. The tools are not
  part of the app and CI never installs them. Recording runs at about a quarter of real time on an
  Apple silicon Mac.
- **Pronunciation** for speech only (acronyms such as CEOP and GP, phone numbers digit by digit,
  times) is in `src/lib/speech.ts`.
- **Device voice** is an option under Aa, for anyone who prefers their phone's own voice. It reads the
  same script, and can say the visitor's name.

## Opening screen and name

Arriving from outside Good Call shows the opening screen: the mark draws itself, the speech
bubble then the tick. Until a visitor has given a name, it also asks "What should we call you?",
and that name is used throughout ("Good morning, Sam", "What is the best call, Sam?"). Moving between Good Call's own
pages does not show it again. The decision is made by a small inline script in `Base.astro`
before the page paints, so it never flashes. Without JavaScript it never appears.

## Info pop-ups, saved courses and long-form pages

- Detail that would crowd a page sits behind an "i" button (`src/components/InfoTip.astro`), which
  opens a pop-up using the browser's popover; `src/scripts/info.ts` covers older browsers.
- Saved courses are on Explore: the bookmark beside the title opens a half-screen sheet
  (`src/scripts/saved.ts`) with one sideways-scrolling shelf.
- About, Disclaimer, Privacy and Accessibility are separate pages, linked from the footer with
  Cookies, Parents (`/parents/`: what counts as sex education, withdrawal, how answers are judged,
  questions for home) and Schools (`/schools/`: what the courses cover against the RSHE guidance,
  and what they do not). About's Donate button is a placeholder until a payment link exists.

## Text and spacing

Every font size comes from one scale, the `--t-*` tokens at the top of `src/styles/global.css`
(xs, sm, base, md, lg, xl, 2xl, and 3xl for a module's intro title). Use a token rather than a new
size, so text that plays the same part looks the same everywhere. Text is ranged left by default,
as the British Dyslexia Association recommends; "Justified" is an option in the reading settings
(`html[data-align]`). Long-form pages (About, Disclaimer) use `.longform` and
`.page-section`: plain text, no cards, with space and a hairline between sections.

## Calm by default

- Covers, shelves and the tab bar do not move. Scenes play for about twenty seconds, then settle: give a new
  looping animation a count, not `infinite`.
- `data-motion="still"` (Aa, "Calm and focus") does what the device's reduced motion setting does. Scripts ask
  `still()` in `src/scripts/motion.ts`, never `matchMedia` directly.
- `data-rewards="hide"` hides points, streaks, the daily goal and achievements. Give anything new of that kind
  the `data-reward` attribute. Everything is still counted.
- Long lists fold (`<details>`): show what helps someone choose, and the rest on opening.
- A new setting goes in `src/scripts/settings.ts`, the inline script in `Base.astro` and the app's `theme.tsx`;
  `platform/good-call/test/reading-settings.test.ts` checks that the three agree.

## Character, points, streaks and achievements

All of it lives in the visitor's browser, under `gc-profile` and `gc-stats` (`src/scripts/store.ts`),
beside `gc-progress` (answers), `gc-games` (levels and what comes back) and `gc-settings` (reading settings). The cookies page of the root
site lists every key (`src/data/storage.ts` in the repository root); keep it in step.

- **Points, streaks and achievements are worked out, not stored**, from the answers, the time spent
  and the learning days (`src/lib/game.ts`), so they can never drift out of step.
- **Time** counts only while a page is on screen and the visitor has done something in the last three
  minutes (`src/scripts/activity.ts`). A day counts towards the streak after a minute of learning or
  one answer.
- **Points are collected, not spent, for now.** Turning them into real donations to each course's
  charities is planned but not released, and the pages say so. Before it is switched on, it needs an
  agreement with each charity (in the UK, the commercial participator rules apply).
- **The character** is a member of **the painted cast** (`src/lib/cast.ts`): original characters in
  a polished 3D animated-film style, painted from the brief and prompts in `docs/character-art.md`
  and `docs/character-prompts.md` (by hand, or with Gemini by `tools/characters/paint.mjs`), then
  cut out and framed by `tools/characters/process.mjs` into `public/characters/` (listed in
  `src/data/cast-art.json`). Amara is everyone's character to begin with; the rest of the cast
  appears as their art is added, some open from the start and one unlocked by each course. The
  scenes draw their other people from the cast once enough are painted. Visitors choose who they
  play, a name and a background colour; the name appears on each card ("Playing as Sam") and in
  the question.
- **On the stage** (`src/scripts/stage.ts`) the character stands on its spot, breathing and
  blinking. A tap plays a move: each pose (idle, blink, wave, cheer, think, laugh) is a layered
  image, and the moves fade into the right one with a small, soft body movement
  (`src/scripts/cast-art.ts`). Left alone, the stage becomes a showroom, like a car customiser's
  showcase: the camera glides in to each detail in the character's `showcase` list (face, hair,
  top, trousers, shoes), drifting slowly with a caption, then pulls back and starts again. A tap
  brings it straight back. In scenes, the character cheers a good call and nods at the others.
- **Ads are not used.** Unlocking outfits or earning points by watching ads was considered and left
  out for now: it needs an ad network account, a cookie consent banner and changes to the privacy
  notice, which currently promises no tracking.
- **Book covers** are drawn as animated SVG (`src/components/BookCover.astro`), so they need no image
  licence. All movement stops for visitors who ask their device for reduced motion.

## How it is put together

```
src/content.config.ts    the rules every scenario must follow (the schema)
src/content/scenarios/   the scenarios, one YAML file each, in a folder per set
src/lib/site.ts          the sets, their categories (topics) and the three verdicts
src/lib/courses.ts       each course as a book: cover, Explore category and charities
src/lib/game.ts          the character, points, achievements, streak and time rules
src/lib/modules.ts       each module's idea and habit, and the moments a habit can be tied to
src/lib/lessons.ts       lessons: cards to tap through before a module's questions
src/lib/takeaways.ts     each module's key words, and what you learned from its questions
src/lib/facts.ts         one checked fact, with its source, for some modules
src/lib/talk.ts          a question to talk about at home, for each RSE module (the parents page)
src/lib/seasons.ts       seasons: a course one module a week
src/lib/option-order.ts  the fixed shuffle each scenario shows its answers in
src/lib/scenes.ts        the illustrated scenes; scene-map.ts says which scene each scenario uses
src/lib/narration.ts     what Listen says; speech.ts (pronunciation), voice-clips.ts (the recorded clips)
tools/voice/             records the read-aloud clips (run locally, never in CI)
tools/characters/        paints the cast with Gemini (paint.mjs), cuts out and frames them, writes their prompts
src/lib/cast.ts          the painted cast: who they are, who unlocks them, which poses exist
src/pages/               home (shelves), explore (search), profile and the character builder, a course's
                         book page, its reader, one scenario, about (the brand page)
src/layouts/Base.astro   the page shell: app bar with streak and points, tab bar, footer, the opening screen,
                         or a bare page for reading
src/components/          book covers, books, the tab bar, quiz card, settings dialog, support links
src/scripts/             splash.ts (the opening screen, which asks for a name), scenario.ts (make the call), deck.ts (the reader),
                         listen.ts, narrate.ts and voice.ts (read aloud),
                         scene.ts (draws scenes), habits.ts (habit plans and the check-in), ics.ts (calendar reminders),
                         cast.ts (the visitor's name in each question), progress.ts (saved answers),
                         store.ts (profile and stats), activity.ts (time, streak, toasts), books.ts,
                         book.ts, explore.ts, profile.ts, character.ts, avatar.ts, settings.ts
src/styles/global.css    colours, type and layout, all in one place
```

Choices worth knowing about:

- **No timer, but the first answer counts.** Visitors can take as long as they like, then make the
  call. "Make the call" reads "Take a moment" for three seconds after the choices first come into view, and a call made
  within two seconds after that gets one gentle "Take a moment" first; a second tap makes it. It cannot be changed, on that visit or a later one, so it is their real first judgement.
  They can still compare the reasons for the other answers afterwards.
- **Three verdicts, not right and wrong.** Each has a label and a mark, so it never depends on colour.
- **The quiz is progressive enhancement.** Without JavaScript every reason is on the page, so each
  scenario reads as a worked example.
- **Breaks are offered between modules** by default, or every 15 or 25 minutes, or never (the
  reading settings). Never in the middle of a question.
- **Nothing leaves the browser.** Answers, the character, time and reading settings are kept in
  `localStorage`. There is no account, no analytics and no third-party request: scenes are drawn in
  the browser and fonts are served from this site. Calendar reminders are files made on the device.
- **Progress is saved and shown** on every book and book page. "Clear my answers and start again" at
  the end of a course is the only way to answer again, and "Delete all my Good Call data" on the
  Profile tab removes everything.
- **Uploads are not possible.** Courses are written here, reviewed and published by us.
- **Links use `href()`** from `src/lib/paths.ts`, so nothing hard-codes the `/projects/good-call` base path.

## Before this is promoted

**Drafts waiting for specialist review.** These are written from official guidance but stay
`draft: true` (hidden from the live site) until a specialist charity has reviewed them:
`consent/a-wedding-abroad`, `consent/a-special-ceremony` and `consent/proof-for-the-family` (forced
marriage, FGM, virginity testing), and `online-teen/easy-money`, `online-teen/just-drop-this-off` and
`online-teen/you-owe-us` (money mules, county lines, debt bondage). Their modules, Family pressure
and Exploitation, appear once any of their scenarios is published.

The scenarios are first versions. The Disclaimer page (`/disclaimer/`) says so. They have not been reviewed by a consent
educator, a lawyer or a recruiter. The legal points (capacity to consent, sleep, agreed conditions,
sending and sharing intimate images, reporting a data breach) describe the law in England and Wales
and should be re-checked before each is relied on. Dating also relies on: sexual
images of under-18s (including AI-made ones), cyberflashing and threats to share intimate images (in
force from 31 January 2024), age checks on porn services under the Online Safety Act (from 25 July
2025), the NCA's sextortion advice, and free emergency contraception at pharmacies in England (from
October 2025).

## How it deploys

`.github/workflows/deploy.yml` (in the repo root) runs on every pull request, to catch problems,
and on every merge to `main`, to publish. It builds the Diluted Stories site, builds each app in
`apps/` into `projects/<app name>/` beside it, and uploads the result to GitHub Pages.
