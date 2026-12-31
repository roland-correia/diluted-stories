# The opportunities finder

Finds real openings on employers' own pages and the government's services, and publishes them
to the website and the app four times a day, without anyone committing anything.

## How it works

`.github/workflows/deploy.yml` runs `finder/find.ts` at about 17 minutes past 5, 11, 17 and 23
(UTC), just before the website is built, and whenever something is merged. It writes
`src/data/opportunities-live.json` for that build only. The app reads the same list from the
website, every three hours at most.

1. **Read.** The pages in `employers.ts`; [Teaching Vacancies](https://teaching-vacancies.service.gov.uk/),
   the Department for Education's service, for support jobs and apprenticeships in schools and
   colleges; [Find an apprenticeship](https://www.gov.uk/apply-apprenticeship), for every other
   kind of work, once it has a key; and the page behind each opportunity a person chose
   (`src/lib/opportunities-list.ts`).
   Only public pages, one at a time from each site, and never one its robots.txt rules out.
2. **Check.** Each needs one clear closing date that agrees with its weekday, a title that names
   a role, and pay that is legal and makes sense. Senior, commission-only and unsafe-looking ones
   are left out (`rules.ts`). A fact that isn't plainly on the page is never guessed.
3. **Look on LinkedIn.** LinkedIn doesn't allow programs to read it, so a search service is asked
   instead (`linkedin.ts`), by the names an employer goes by (`names.ts`). What is found there is
   left out. **Anything not yet looked for is held back, not shown.** One search asks about up to
   six of an employer's jobs, in however many towns. Apprenticeships are many, so a doubtful one is left out, and so
   are all of an employer's when any of them is found.
4. **Publish.** The nearest deadline first. A page that has closed, gone or changed its date takes
   its listing with it the same day. A page that just didn't open keeps its listings for three days.
   If too little can be read to be trusted, the last list stays.

Each run writes a report in its summary, under the repository's **Actions** tab: what is new,
what has gone, what is waiting, and what a person should look at.

## How many

There are thousands of apprenticeships, so a fair share is chosen: up to twelve from each
employer and two of the same job in one part of England, taking turns between the parts of England, up to 1,500 in all. School
jobs take turns between areas in the same way.

What limits the list is the month's searches. Before each run Tavily is asked how many are left.
20 are kept for each day still to come, and the rest can be used now, up to 450 a run. So the list
grows quickly at the start of a month, and keeps up with new openings after that. An opening is
looked for again after 30 days. An answer is kept by employer, job and closing day, and it follows a
job whose name we have tidied (`carried`), so better rules for names never take a job off the list.

## Set up, once

**A search service.** New openings are only published once there is a key for one. Either is
free for this much use:

- [Tavily](https://app.tavily.com): 1,000 searches a month, no card needed. Add its key as a
  repository secret called `TAVILY_API_KEY`.
- [Brave Search](https://brave.com/search/api/): needs a card. Add its key as `BRAVE_SEARCH_KEY`.

**Apprenticeships.** Sign up at the Department for Education's
[developer hub](https://developer.apprenticeships.education.gov.uk) for the Display advert API,
which is free and made for this. Add its key as `APPRENTICESHIPS_API_KEY`. It goes only to the
Department's own address. To say where each one is, its postcode, and nothing else, goes to
[postcodes.io](https://postcodes.io).

Secrets are under **Settings > Secrets and variables > Actions**. Without a search key a
run still removes what has closed, gone or changed; without the other it leaves
apprenticeships out, apart from those in schools.

GitHub pauses timed runs in a public repository after 60 days without a commit, and emails first.
**Enable workflow** on the Actions tab starts them again.

## By hand

```bash
npm run find-opportunities -- --dry    # reads everything, writes nothing
npm run find-opportunities -- --local  # starts from the list in the repository, and writes it
npm run check-opportunities            # opens the page behind each one a person chose
```

A pull request that changes anything here is tried out on the real feeds with a few searches
(`.github/workflows/good-call-openings.yml`). Its report lists every card as people would see it,
and nothing is published.

To add an employer, look at its pages first (who it is, that it gives closing dates, that its
robots.txt allows it), add a line to `employers.ts`, then run with `--dry`. The tests are in
`platform/good-call/test/finder.test.ts`.
