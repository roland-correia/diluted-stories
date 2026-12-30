# Store listing and launch steps

What the App Store and Google Play need for the Good Call app, and what is still
missing. The app's settings are in `app/app.json` and `app/eas.json`. The icons are
made from `app/assets/source/` by `app/scripts/icons.sh`.

## Listing

Written for the app as it is now: pupils who join with a class code, people who use it
with no account, and staff who sign in to run their classes and school. The coach is
built but off until a school switches it on, so the listing doesn't promise it.

**Name:** Good Call

**Subtitle** (App Store, 30 characters at most): Practise the call first

**Short description** (Google Play, 80 at most): Short, realistic scenarios.
Choose what you'd do and see why it helps or harms.

**Promotional text** (App Store, 170 at most): Practise the call before it counts.
Short, realistic scenarios for school, made for pupils, with no ads and no tracking.

**Description** (both stores):

> Good Call is short, realistic scenarios on consent, respect, online life, race
> and judgement at work. Read what happens, take a moment, then make your call.
> Every choice shows whether it helps or harms, and why.
>
> Made for schools. Your teacher gives you a class code, and you join with your
> first name and the first letter of your surname. Your teacher sees whether
> you've started and how many in your class have finished each episode. Your own
> answers are only shown to them as part of the whole class, unless your school
> has chosen otherwise.
>
> Or start on your own, with no account. Choose your age group and every course for
> your age is open. Your answers and progress stay on your phone.
>
> Teachers sign in to make classes, release episodes when they're ready and see
> how their class is doing. School admins manage staff and choose which courses
> show.
>
> - No ads and no tracking.
> - Courses depend on your age, so you only see the ones written for it.
> - Answers made offline wait on your phone and are sent when you're back online.
> - Download your data, or delete your account, at any time in Settings.

**Keywords** (App Store, 100 characters at most):
consent,respect,PSHE,RSHE,relationships,online safety,scenarios,school,choices,racism

**Category:** Education, in both stores.

**Support and marketing pages:** the Good Call website,
`https://dilutedstories.com/projects/good-call/`, and its contact page.

## Decisions for you

- **The app id.** It is `com.dilutedstories.goodcall` on both stores, after the
  website's domain. It can't be changed once the first build is uploaded, so
  change it in `app/app.json` first if you want another.
- **Personal or organisation developer accounts.** Both stores let you publish as
  a person or as an organisation. An organisation account shows the organisation's
  name as the seller and needs a D-U-N-S number. Schools may expect an
  organisation.
- **Who the app is for in Google Play.** Pupils under 13 can join with a class
  code, so the target audience includes children. That brings in Google Play's
  Families policy. In the App Store, don't choose the Kids category: it has its
  own rules (a parental gate, among others) and is for under-11s.
- **The age rating.** Both stores ask a questionnaire. The courses discuss sex,
  consent, pornography, alcohol and racism without describing anything in detail;
  the porn modules are for 16 and over, and the adult courses for 18 and over. The
  rating covers what the app can show to anyone, including the courses for adults.
- **iPad.** `supportsTablet` is on, because schools use iPads. The App Store then
  needs iPad screenshots too. On the iPad simulator the app keeps a readable
  column in both orientations.

## Privacy answers

The same facts for Apple's App Privacy section and Google's Data safety form. They
come from the server code (`server/src/store.ts` and `server/src/app.ts`).

| Data | Kept | Linked to the pupil | Why |
| --- | --- | --- | --- |
| First name and initial | Yes | Yes | So the teacher knows who has started |
| Age band (under 13, 13 to 15, 16 or 17) | Yes | Yes | To show the right courses |
| Class membership | Yes | Yes | App functionality |
| Whether the school has withdrawn the pupil from sex education | Yes | Yes | Set by the school only, to hide those modules |
| First answer to each scenario, the time it took and when | Yes | Yes | Progress, and class totals for the teacher |
| Settings (coach style, breaks, reminders) | Yes | Yes | App functionality |
| Coach messages, with classmates' names, the school's name, emails, phone numbers and links taken out, and the replies | Yes, for 90 days | Yes | App functionality. Only when the school has switched the coach on |
| A safeguarding flag on a coach message | Yes | Yes, until the pupil deletes their account | Seen only by the school's safeguarding lead |
| Staff name and email address | Yes | Yes | Sign-in, and so colleagues know who is who |
| Staff password | Only as a scrypt hash | Yes | Sign-in |
| What staff change in the school (the activity log) | Yes | Yes | So admins can see who changed what |
| Return code, made by a teacher or admin to let a pupil back in | Only as a hash, for up to a day | Yes | Sign-in |
| Anything from someone using the app with no account | No: it stays on their phone | | |

- **Tracking:** none. No advertising id, no analytics, no ads, no third-party SDKs
  that collect data.
- **Shared with third parties:** no. The school sees what is described above.
  When the coach is on with a real model, the redacted message goes to Anthropic
  to write the reply, as a service provider, with no name or id. Check that
  against each store's current definitions: Google doesn't count a service
  provider as sharing; Apple asks about data collected by third-party partners.
- **Encrypted in transit:** yes. A release build refuses any API address that
  isn't HTTPS.
- **Permissions:** none that ask the person. The app doesn't use the microphone,
  camera, location, contacts or shared storage, and `app/app.json` keeps those that
  packages would add out of the build. On Android, the app's data isn't copied to the
  phone's cloud backup.
- **Deletion:** in the app, under Settings, "Delete my account". It removes the
  account, its answers, its coach messages and its sign-ins. An admin can delete
  the whole school, with everyone in it.
- **Not in this app yet:** email and push notifications. Update both forms when
  they are added, and when the coach's model is connected.

## Still to do before submitting

1. **Publish a privacy notice for the app** at a public address. Both stores ask
   for one. `privacy-draft.md` is a draft from the code. The current
   `/privacy/` page on the website is about the web version, where nothing leaves
   the device, so it doesn't cover the app.
2. **A web page for deleting an account.** Google Play asks for a link where
   people can ask for their account and data to be deleted without the app.
   `delete-account-draft.md` is a draft from the code.
3. **Host the API** over HTTPS, with the Postgres store, set `TOKEN_SECRET`, and set
   `EXPO_PUBLIC_API_URL` for the `preview` and `production` EAS environments.
   A build without it stops on opening, on purpose.
4. **Screenshots,** from a build made with EAS rather than Expo Go (Expo Go adds
   its own button to every screen). The App Store asks for the largest iPhone
   size and, with iPad support on, the largest iPad size.
5. **Build and submit.** From `app/`: `npx eas-cli login`, `npx eas-cli init`
   (this adds the project id to `app.json`), then
   `npx eas-cli build --profile preview` to test on real phones, and
   `npx eas-cli build --profile production` followed by `npx eas-cli submit`.
   Build numbers go up by themselves (`autoIncrement`, kept by EAS).
6. **Check dark mode on Android** in the preview build. The app follows the
   phone's light or dark setting (`userInterfaceStyle` is `automatic`, with
   `expo-system-ui` installed), but it hasn't run on Android yet.
7. **An email service** for password reset codes, invitations and new-flag
   alerts, if schools shouldn't pass codes on by hand. Add it to both privacy
   forms when it's connected.
