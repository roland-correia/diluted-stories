# Good Call

Practice for judgement: short, realistic situations on relationships, wellbeing, money, work,
business, media, parenting and equality. You choose what you would do, then see why each choice helps or harms. Built with
[Astro](https://astro.build), served at `dilutedstories.com/projects/good-call/`. The app in
[`platform/good-call`](../../platform/good-call/README.md) is made from the same files.

How it is organised:

- **A space** is the first thing a visitor chooses: Relationships, Wellbeing, Money, Career,
  Business, Media, Parenting or Equality.
- **A module** is one short sitting inside a space: an idea, a few questions, what to remember and a habit.
- **A group** (Consent, Scams, Interviews) is only a heading that keeps related modules together. It has no
  page of its own.
- Beside its modules, a space can have games, articles, opportunities, the scam library and a community.

There is one way to reach a module, and nothing is listed twice. Keep it that way when adding things.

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
| `npm run check-pages` | Reads every built page: its title, headings, sharing picture, and that each link within the site leads somewhere. GitHub runs it on each pull request. |
| `npm run find-opportunities` | Looks for opportunities, checks them and writes the list. It runs by itself four times a day: see [`finder/README.md`](finder/README.md). |
| `npm run check-outside` | Opens every outside page that Good Call links to, and says which have gone or look as if the service has closed. Runs by itself every Monday, and fails if it finds one, so that GitHub emails you. |
| `npm run check-opportunities` | Reads the links in the articles, the scam library and the opportunities a person chose, and says what has closed, broken or changed. |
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
| `set` | Its group, such as `consent` or `interview` (`sets` in `src/lib/site.ts`). |
| `category`, `order` | Its module in that group (`categories` in `src/lib/site.ts`), and its place in the module. |
| `minAge` | The youngest age it is written for: 13, 16 or 18. |
| `maxAge` | Optional. The oldest age it is for (15 or 17), when an older version of the same situation takes over. |
| `title`, `topic` | The heading, and what it is about, for search. |
| `situation` | What is happening. Leave a blank line between paragraphs. |
| `question` | Optional. Defaults to "What is the best call?". Interview questions use "Which answer works best?". |
| `options` | Three or four. Each has `text`, `call` and `why`. Exactly one must be `call: best`. |
| `principle` | The idea to take away, shown once the best answer is found. |
| `scene` | Optional. Where it happens, drawn as an illustration, such as `cafe`. See "Scenes" below. |
| `chat` | Optional. For a scenario that happens in messages: the conversation, shown on a phone screen instead of a scene. |
| `draft` | Whether it is still a draft. |

`call` is the verdict: `best` (Good call), `okay` (Could be better) or `risky` (Not the best call).
`why` is the feedback, and every option must have one, including the best.

Write the options in any order: each scenario shows them in its own fixed shuffle
(`src/lib/option-order.ts`), so the good call is not always in the same place. Saved answers keep each
option's place in the file, so never reorder or remove the options of a published scenario; edit them
in place. Keep the good call about as long as the others, and give tempting wrong answers a reason
("...so it doesn't feel rude"), so that length never gives the answer away.

The folder a scenario is in does not decide where it is shown: `set` and `category` do. Its id is the folder
and file name (`consent/hug-hello`), and saved answers use it, so never rename or move a published file.

## Modules

A module is read at `/spaces/<space>/<group>/<module>/`, in short steps (`src/scripts/deck.ts`): its first
screen, its lesson cards if it has a lesson, its questions one at a time, then how it went, what to remember
and one habit to plan. One button at the bottom always says what happens next. Swiping and the arrow keys
work too. It opens where the visitor left off, and the address keeps the step (`#step=hug-hello`,
`#step=finish`).

To add a module:

1. Add it to its group in `categories` in `src/lib/site.ts`: a one-word name, a longer `full` name for search,
   and a line that says what is inside. If it follows the RSE guidance, give it a `strand` (`relationships` or
   `sex`) and a question to talk about at home in `src/lib/talk.ts`. Keep safety and the law (consent, image
   law, strangulation) in `relationships`, so a pupil withdrawn from sex education still learns them.
2. Give it an icon in `src/lib/module-icons.ts` and a scene in `src/lib/scene-map.ts`.
3. Give it an idea and a habit in `src/lib/modules.ts`, or a lesson in `src/lib/lessons.ts`: cards to read
   before the questions, for things people need to know first.
4. Give it key words and what to remember in `src/lib/takeaways.ts`. Each thing to remember comes from one of
   its questions (`from` is the scenario's file name), so it is only shown to people who saw that question.
5. Give it the other words people would type for its subject in `src/lib/also.ts`, so Search finds it: "landlord"
   for Renting. They are searched for everyone who can see the module, so they have to suit its youngest reader.
6. Add its scenarios.

To add a group, add it to `sets` and `categories` in `site.ts`, with the space it belongs to. If the subject can
bring things up for the reader, give it places to get help in `src/lib/support.ts`: Help then shows in the reader.

- **Habits** are planned at the end of each module: the visitor picks when ("Next time I'm out", or their own
  words), can add a calendar reminder (an `.ics` file made on the device), and Home asks "Did you try it?" from
  the next day (`src/scripts/habits.ts`).
- **A fact** (`src/lib/facts.ts`) can follow what to remember: one or two sentences with a source a teacher
  could check. Only add one you have checked against its source; no fear statistics.
- **If a module moves**, add its old key to `src/lib/moved.ts`. Old addresses and saved habits then follow it.

Why it works this way, with sources: [docs/learning-science.md](docs/learning-science.md).

## Ages

The opening screen asks for a name and a date of birth, and everything after that is chosen for that age. Nothing
says what other ages see.

- **Only the group is kept** (`gc-profile`), and under 18 the day they move up to the next one, which happens by
  itself. A button that says "18 or over" is one tap for anyone, so changing age also needs a date. Moving up that
  way is allowed once in 30 days; moving down is always allowed. A date that makes someone younger than 13 stops
  there, with Childline's number, and another can't be tried until the next day (`gc-wait`).
- **It is not proof of age.** Anyone can type another date, or clear their browser. Nothing that needs proof, such
  as the community, may rest on it alone.
- Pages about Good Call (About, Parents, Schools, Journey, Privacy, Accessibility, Disclaimer) don't ask, so a parent
  or a teacher can read them straight away: `asks={false}` on `Base.astro`.

- Each question has a `minAge` and sometimes a `maxAge`. A module shows the questions that suit the visitor, and
  a module, group or space with nothing for them is not shown at all. The rules are in `src/lib/ages.ts`; the
  website, the app and the school platform all use them.
- When a situation needs a different answer at a different age, write two questions, not one with a warning.
- Articles, games, opportunities and scams have ages too. Someone who follows a link to something written for
  another age is told so (`src/components/AgeGate.astro`).
- Ages are written out on the Parents and Schools pages, and for staff in the app.
- **The ages are ours. A specialist has to confirm them before a school relies on them.**

## Names

A name is one word: a space, a section, a group, a module, a game, a filter, a setting, an achievement.
The line under it says exactly what is inside, so nothing depends on guessing what the word means.

- Groups and modules keep the longer name in `full` (`src/lib/site.ts`). Search finds them by it, and
  the parents' and schools' pages show a group's.
- Two words are kept where one would mislead: "Adult sites" and "Public sector". The law's own terms, such as
  "Sex education", are never shortened.
- Ids never change, because links and saved progress use them.
- `platform/good-call/test/names.test.ts` checks all of this.
- Say a thing once. If a label, a heading and a sentence all say the same, keep one. Detail that only some people
  need sits behind an "i" button (`src/components/InfoTip.astro`).

## Home

From the top, and nothing else:

1. **The visitor**, in a view of the sky at their time of day (`src/lib/sky.ts`), with today's goal. Theirs is the
   only character on the page.
2. **Continue**, plain and outlined, so it is never mistaken for a space. Only there once something is started.
3. **Something picked for them**: "Surprise me" (any module they haven't finished) and the day's mix of games.
4. **The spaces**, each with a drawing of a thing (`src/lib/space-art.ts`).
5. **Today**: one article and one opportunity that closes soon, chosen again each day (`src/lib/today.ts`).

## Spaces

Home lists the spaces. A space opens on its modules, with its other sections as tabs along the top. On a wide
screen the list of spaces also stands beside the page. The spaces, their colours and their sections are in
`src/lib/spaces.ts`.

- **Hiding sections.** "Sections", under Aa, switches off games, articles, opportunities, the scam
  library or the community everywhere. The choice is `off` in `gc-settings`. `Base.astro` puts it on
  `<html data-off>` before the page paints, and anything marked `data-section="<id>"` is hidden. A link
  that leads to a hidden section says so, and offers to show it again.
- **Articles** (`src/lib/articles/`, a file for each space): in our own words, with every source linked and the
  date the facts were checked. `draft: true` keeps one off the site while a specialist reviews it. A phone number
  in one becomes a link that calls it (`phones.ts`).
- **Opportunities** (`src/lib/opportunities.ts`) look after themselves. Four times a day the finder (`finder/`)
  reads employers' own pages and the government's lists of apprenticeships and school jobs, keeps what is open, paid properly and has a
  deadline, leaves out what it finds on LinkedIn, and publishes the list. Nothing is committed for a listing, and
  one that has closed, gone or changed drops out. **New ones need a search key**, because without it
  nobody has checked them against LinkedIn: [`finder/README.md`](finder/README.md) says how to add one, and how to
  add an employer. The app reads the same list from `data/opportunities.json`.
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
in the Career space, under Games. The app runs the same files.

- **The questions** are in `src/lib/games/`. Patterns, Numbers, Checking and Rota are made fresh each time
  (`patterns.ts`, `numbers.ts`, `checking.ts`, `rota.ts`), from a seed, so a test can make the same one again.
  The questions in Reading, Priorities, Complaints and Answers are written by hand (`reading.ts`, `inbox.ts`,
  `customers.ts`, `interview.ts`). Each needs one best answer that can be defended, and a reason for every option.
- **What comes next** is in `practice.ts`: something missed comes back in the same round, then the next day, then
  after longer gaps. Three right in a row moves the level up, and two misses move it down.
  The levels are Easy, Medium and Hard.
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

Every question shows where it happens, drawn as an illustration with the visitor's own character in it
(`src/lib/scenes.ts`, drawn in the browser by `src/scripts/scene.ts`). There are 20 settings, such as `cafe`,
`bar`, `party`, `street`, `busstop`, `bedroom`, `office`, `nursery` and `clinic`. Add `:baby` for a baby
(`living:baby`). A scene is chosen by, in order: the scenario's own `scene:`, an entry in
`src/lib/scene-map.ts`, its module's scene there, then its group's.

A scenario that happens in messages can have a `chat:` instead: `app` (`text`, `group`, `snap`,
`dating` or `dm`), `with` (the other person), an optional `status`, and `messages`, each `from` `me`,
`them`, `system` or a name. They show on a phone screen. Keep the situation
text for what the messages do not say.

Scenes and chats are decoration for sighted readers, so everything they show must also be in the text.

## Read aloud

Listen reads each step aloud: the idea, the lesson cards, each question and its options, then the verdict and the
reasons. The script is in `src/lib/narration.ts` and `src/lib/module-narration.ts`. It adds as little as it can,
never new facts, and keeps verdicts on a poor call kind.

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

## Opening screen

Arriving from outside Good Call shows the opening screen: the mark draws itself, the speech bubble then the
tick. A new visitor is asked "What should we call you?" and for their date of birth. Moving between Good Call's own
pages does not show it again. The decision is made by a small inline script in `Base.astro` before the page
paints, so it never flashes. Without JavaScript it never appears, and pages show everything written for adults.

## Pages about Good Call

About, Parents, Schools, Journey, Accessibility, Privacy and Disclaimer are linked from the footer, with Cookies.
Parents (`/parents/`) has what counts as sex education, withdrawal, how answers are judged and questions for home.
Schools (`/schools/`) has what the modules cover against the RSHE guidance, and what they do not.

## Text and spacing

Every font size comes from one scale, the `--t-*` tokens at the top of `src/styles/global.css`
(xs, sm, base, md, lg, xl, 2xl and 3xl). Use a token rather than a new
size, so text that plays the same part looks the same everywhere. Text is ranged left by default,
as the British Dyslexia Association recommends; "Justified" is an option in the reading settings
(`html[data-align]`). Long-form pages (Privacy, Disclaimer) use `.longform` and
`.page-section`: plain text, no cards, with space and a hairline between sections.

## Colour and faces

- Each space has its own colour (`src/lib/spaces.ts`) and its own drawing (`src/lib/space-art.ts`).
- **A visitor's character is theirs.** They choose it at the start, and it appears only where they do: on Home, on
  Profile and when they finish something. The people on Search are a separate set (`public/cast/`) that nobody can
  choose, one for each group, in `src/lib/site.ts`.
- `platform/good-call/test/banners.test.ts` checks both, and that words on every colour have a contrast of at least 4.5.
- Numbers and achievements on Profile use the spaces' colours too, as solid as the banners. A pale tint of a colour
  is only for small icons in a list.
- `src/styles/banners.css` draws them: `.stage` (a banner), `.hero` (the first thing on a page), `.tile` (Search) and
  `.pic` (a small picture). A page has one hero at most, and lists of text stay plain, so colour marks where you are.
- Search shows a wall of tiles before anything is typed (`src/lib/explore.ts`), one space's colour after another.

## Calm by default

- Characters, cards and the tab bar do not move. Scenes play for about twenty seconds, then settle: give a new
  looping animation a count, not `infinite`. Confetti falls once, only when something has just been finished.
- `data-motion="still"` (Aa, "Focus") does what the device's reduced motion setting does. Scripts ask
  `still()` in `src/scripts/motion.ts`, never `matchMedia` directly.
- `data-rewards="hide"` hides points, streaks, the daily goal and achievements. Give anything new of that kind
  the `data-reward` attribute. Everything is still counted.
- Long lists fold (`<details>`): show what helps someone choose, and the rest on opening.
- A new setting goes in `src/scripts/settings.ts`, the inline script in `Base.astro` and the app's `theme.tsx`;
  `platform/good-call/test/reading-settings.test.ts` checks that the three agree.

## Colour, logo and icons

- **Colours** are variables at the top of `src/styles/global.css`, for light, dark, Soft and Cream. Green is for
  what to press and what went well. Each space has its own colour (`src/lib/spaces.ts`), for its icons and tabs
  only. Text on every one of them passes WCAG AA.
- **The logo** is two paths, a speech bubble and a tick, in `src/lib/logo.ts`. The favicon, the app icons and the
  app's opening image are all drawn from them: `node tools/icons/make.mjs`.
- **The picture shown when a link is shared**, one for each space and one for the rest: after changing a
  space's name, words, colour or drawing, run `node tools/share/make.mjs`.

## Character, points, streaks and achievements

All of it lives in the visitor's browser, under `gc-profile` and `gc-stats` (`src/scripts/store.ts`),
beside `gc-progress` (answers), `gc-games` (levels and what comes back) and `gc-settings` (reading settings). The cookies page of the root
site lists every key (`src/data/storage.ts` in the repository root); keep it in step.

- **Points, streaks and achievements are worked out, not stored**, from the answers, the time spent
  and the learning days (`src/lib/game.ts`), so they can never drift out of step.
- **Time** counts only while a page is on screen and the visitor has done something in the last three
  minutes (`src/scripts/activity.ts`). A day counts towards the streak after a minute of learning or
  one answer.
- **Points are collected, not spent, for now.** Turning them into real donations is planned but not released,
  and the pages say so. Before it is switched on, it needs an agreement with each charity (in the UK, the
  commercial participator rules apply).
- **The characters** are still, flat portraits (`public/characters/`, listed in `src/data/characters.json`). They
  were made with [DiceBear](https://www.dicebear.com/styles/jonna/)'s online generator in its "Jonna" style, which
  is [CC0 1.0](https://www.dicebear.com/licenses/), so they are free to use. Everyone can choose any of them, and
  nobody is chosen for them at the start. To change or add one, or one of the people on Search, edit
  `tools/characters/generate.mjs` and run it: it asks the generator for each drawing.
- **Portraits are centred on the eyes.** Every drawing has its eyes in the same place, and `src/lib/characters.ts`
  cuts the circle around that point.
- **Ads are not used.** They would need an ad network account, a cookie consent banner and changes to the privacy
  notice, which promises no tracking.

## How it is put together

```
src/content.config.ts    the rules every scenario must follow (the schema)
src/content/scenarios/   the scenarios, one YAML file each
src/lib/site.ts          the groups, their modules and the three verdicts
src/lib/spaces.ts        the spaces and their sections
src/lib/ages.ts          who sees what
src/lib/modules.ts       each module's idea and habit; lessons.ts, takeaways.ts, facts.ts and talk.ts add to it
src/lib/banners.ts       the banner colours; explore.ts the wall of tiles on Search; space-art.ts the drawings
src/lib/sky.ts           the view on Home and the greeting; today.ts what is picked for the day
src/lib/week.ts          the week's challenge, and which article, game and opportunity Home shows; spotlight.ts the cards
src/lib/find.ts          how Search matches what is typed, and who to call if it sounds like trouble; also.ts the other words
src/lib/module-icons.ts  each module's icon; icons.ts has the rest, logo.ts the mark
src/lib/moved.ts         where old modules, questions and addresses went
src/lib/support.ts       where to get help, by group
src/lib/game.ts          points, achievements, streak and time rules; characters.ts the characters
src/lib/games/           the games, by space
src/lib/articles/        articles; opportunities.ts, scam-library.ts and community.ts the other sections
finder/                  finds the opportunities four times a day, and checks them
src/lib/option-order.ts  the fixed shuffle each scenario shows its answers in
src/lib/scenes.ts        the illustrated scenes; scene-map.ts says which one each question uses
src/lib/narration.ts     what Listen says; speech.ts (pronunciation), voice-clips.ts (the recorded clips)
src/pages/               home (the spaces), a space, a section, a module, search, profile, and the pages about it
src/layouts/Base.astro   the page shell: header, tab bar, footer and the opening screen, or a bare page for reading
src/components/          cards, the parts of a module, the settings, the opening screen
src/scripts/             splash.ts (opening), mine.ts (what depends on the visitor), spaces.ts and search.ts,
                         deck.ts (the reader), scenario.ts (make the call), habits.ts, listen.ts and voice.ts,
                         store.ts (profile and stats), progress.ts (answers), activity.ts (time and streak)
src/styles/global.css    colours, type and layout; banners.css, spaces.css and games.css the parts they name
tools/                   makes the characters, icons and sharing pictures, and records the voice (run by hand, never in CI)
```

Choices worth knowing about:

- **No timer, but the first answer counts.** Visitors can take as long as they like, then make the
  call. "Make the call" reads "Take a moment" for three seconds after the choices first come into view. The call
  cannot be changed, on that visit or a later one, so it is their real first judgement. They can still read the
  reasons for the other answers afterwards.
- **Three verdicts, not right and wrong.** Each has a label and a mark, so it never depends on colour.
- **The quiz is progressive enhancement.** Without JavaScript every reason is on the page, so each
  scenario reads as a worked example.
- **Breaks are offered only if asked for**, every 15 or 25 minutes (under Aa), and never in the middle of a question.
- **Nothing leaves the browser.** Answers, the character, time and reading settings are kept in
  `localStorage`. There is no account, no analytics and no third-party request: scenes are drawn in
  the browser and fonts are served from this site. Calendar reminders are files made on the device.
- **Progress is saved and shown** on every module. "Start again", at the end of one, clears its answers, and
  "Delete my data" on the Profile tab removes everything.
- **Uploads are not possible.** Everything is written here, reviewed and published by us.
- **Links use `href()`** from `src/lib/paths.ts`, so nothing hard-codes the `/projects/good-call` base path.

## Before this is promoted

**Drafts waiting for specialist review.** These are written from official guidance but stay
`draft: true` (hidden from the live site) until a specialist has reviewed them:
`consent/a-wedding-abroad`, `consent/a-special-ceremony` and `consent/proof-for-the-family` (forced
marriage, FGM, virginity testing); `online-teen/easy-money`, `online-teen/just-drop-this-off` and
`online-teen/you-owe-us` (money mules, county lines, debt bondage); and `scams/parcels-at-home`. The modules
Family (in Consent) and Exploitation (in Earning) appear once any of their scenarios is published.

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
