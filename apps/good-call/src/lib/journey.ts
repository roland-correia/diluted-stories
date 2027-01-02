// Our journey: how the site has changed, with a screenshot of each version as it really
// was (rebuilt from that version's code) and the reason for each decision.
// Shown at /journey/. Everything in it was already public. Leave out anything private:
// plans, costs, partners, how things are built behind the scenes.
// Screenshots: public/journey/<name>.webp, 540 x 1169, phone size, a made-up visitor.

export interface Stage {
  date: string;
  title: string;
  shots: { file: string; alt: string }[];
  /** What changed. */
  changed: string;
  /** Why. */
  why: string;
}

export const stages: Stage[] = [
  {
    date: '2026-11-12',
    title: 'A plain start',
    shots: [
      { file: 'm01-home', alt: 'The first home page: a heading, a short introduction and courses as text boxes with progress bars.' },
      { file: 'm01-question', alt: 'The first question page: a situation in plain text with answers underneath.' },
    ],
    changed: 'This record starts with a plain version: real situations, a choice, and a reason for every answer.',
    why: 'The decision comes first and the reason comes straight after, for every answer. Trying to answer, then finding out why, helps people remember better than reading alone.',
  },
  {
    date: '2026-11-14',
    title: 'Courses become books',
    shots: [
      { file: 'm02-home', alt: 'The home page with illustrated course covers on shelves and a bar of tabs along the bottom.' },
      { file: 'm02-course', alt: "A course's own page, with a large cover and a Start reading button." },
    ],
    changed: 'Covers, shelves, a profile and tabs within reach of your thumb.',
    why: 'Text boxes made every course look the same. A cover gives each one its own look, shelves put related courses together, and tabs mean less scrolling to find your place.',
  },
  {
    date: '2026-11-14',
    title: 'It asks your name',
    shots: [{ file: 'm03-opening', alt: 'The opening screen, asking: What should we call you?' }],
    changed: 'An opening screen, and one set of text sizes used everywhere.',
    why: 'The subjects are personal, so the site speaks to you by name. A nickname is fine, there is no account, and the name stays on your device. One set of sizes made headings and text consistent from page to page.',
  },
  {
    date: '2026-11-15',
    title: 'Someone to learn with',
    shots: [{ file: 'm04-profile', alt: 'The profile page with a drawn, full-length character on a small stage.' }],
    changed: 'A character that moves, and your own learning in one place.',
    why: 'The character gives you company while you learn. Explanations that used to sit under every number moved behind small "i" buttons, so the page is calmer and the detail is still there.',
  },
  {
    date: '2026-11-27',
    title: 'One small step at a time',
    shots: [
      { file: 'm05-course', alt: 'A course page for online life, with its number of modules and minutes.' },
      { file: 'm05-reader', alt: 'A question with an illustrated office scene above the situation.' },
    ],
    changed: 'Short steps, a drawn scene for each question, and one habit to try at the end of each module.',
    why: 'People learn better from short pieces taken at their own pace than from one long page. And deciding when you will do something makes it more likely that you will.',
  },
  {
    date: '2026-11-28',
    title: 'Fairer questions, read aloud',
    shots: [{ file: 'm06-reader', alt: 'The same question with new characters, a Listen button, and the answers in a different order.' }],
    changed: 'A Listen button, key words for every module, and rewritten answers in a mixed order.',
    why: 'We checked our own questions and found the best answer was usually the longest one, so people could guess it without reading. We rewrote the answers so that length gives nothing away.',
  },
  {
    date: '2026-11-28',
    title: 'A face you remember',
    shots: [{ file: 'm07-profile', alt: 'The profile page with Amara, a painted character with curly hair and a yellow cardigan.' }],
    changed: 'Amara, our first painted character.',
    why: 'We swapped a set of simple figures and outfits for one character with more care in the detail. Taking the extras away also made the profile simpler.',
  },
  {
    date: '2026-12-01',
    title: 'Saying plainly who we are',
    shots: [{ file: 'm08-about', alt: 'The About page, with Amara waving above the words: Practice for the moments that matter.' }],
    changed: 'A new About page in the same style as everything else.',
    why: 'The old page was long, plain text, unlike the rest of the site. Now what we stand for, how answers are judged and how points work each have their own clear section.',
  },
  {
    date: '2026-12-09',
    title: 'Time to think',
    shots: [{ file: 'm09-seasons', alt: 'The Seasons page, listing courses to follow one module a week.' }],
    changed: 'A short pause before you answer, breaks between modules, and seasons: one module a week.',
    why: 'Learning spread over time lasts longer than learning crammed into one sitting, and a pause gives you room to decide before you tap. Pages for parents, schools and accessibility arrived the same week.',
  },
  {
    date: '2026-12-11',
    title: 'The right course for your age',
    shots: [{ file: 'm10-home', alt: 'The home page with an age rating on every cover and under every title.' }],
    changed: 'An age rating on every cover, and only the courses written for your age.',
    why: 'Some subjects need to wait. Showing the age in words as well as on the cover means nobody has to guess, and you can change your age group at any time.',
  },
  {
    date: '2026-12-30',
    title: 'More than courses',
    shots: [
      { file: 'm11-spaces', alt: 'The Spaces page, with a card for each subject and links to its courses, articles and opportunities.' },
      { file: 'm11-library', alt: 'The scam library, with a search box and a list of known scams.' },
    ],
    changed: 'Spaces bring together courses, articles, opportunities and a scam library, and you can hide what you do not want. We also added a course on scams.',
    why: 'Practice helps you decide, but life also needs a deadline, a phone number or a straight answer today. Every fact shows its source, and every opportunity links to the organisation itself.',
  },
  {
    date: '2026-12-30',
    title: 'Practice that feels like the job',
    shots: [
      { file: 'm12-games', alt: "The Games page, with today's mix at the top and a list of games below it." },
      { file: 'm12-answer', alt: 'A game after an answer, showing why it was right and how to get there.' },
    ],
    changed: "Eight games for work: patterns, numbers, checking details, careful reading, planning a rota, putting jobs in order, talking to customers and interviews. A daily mix takes five of them.",
    why: 'Research suggests people mostly get better at the task they practise, not at thinking in general. So each game copies a real kind of question, explains every answer and brings back what you missed. There is no ranking.',
  },
  {
    date: '2026-12-30',
    title: 'Spaces first',
    shots: [
      { file: 'm13-home', alt: 'The home page: a new character with braids, a greeting, and a coloured card for each space.' },
      { file: 'm13-space', alt: 'The Relationships space, with its modules in short groups and an icon for each one.' },
    ],
    changed: 'You choose a space, then a module inside it. Courses are gone, and so are the separate pages that listed them. New characters, a new logo and clearer colours came with it.',
    why: 'The same module could be reached from three different lists, and it was hard to tell them apart. Now there is one way in. We cut repeated questions and explanations, gave everything a shorter name, and show only what suits your age.',
  },
  {
    date: '2026-12-31',
    title: 'More colour, more faces',
    shots: [
      { file: 'm14-home', alt: 'The home page: a greeting beside a character, a banner to carry on with a module, and a bright banner with a face for each space.' },
      { file: 'm14-search', alt: 'The Search page: a Surprise me banner above a wall of coloured tiles, most with a face.' },
    ],
    changed: 'Every space has its own bright colour and someone standing in it. Search opens on a wall of tiles, finishing a module drops a little confetti, and your age comes from your date of birth.',
    why: 'The last version was tidy but plain, and Search was an empty page. Colour and faces make places easier to recognise, and the pages are just as short. Choosing an age used to take one tap, so anyone could be 18.',
  },
  {
    date: '2026-12-31',
    title: 'Your own place',
    shots: [
      { file: 'm15-start', alt: 'The start: a page headed Choose your character, with rows of faces and a Start button.' },
      { file: 'm15-home', alt: 'The home page: the chosen character in front of a sunny view with hills, a card to carry on with a module, and tiles for a surprise and a mix of games.' },
    ],
    changed: 'You choose a character before you begin, and Home opens on them, under a sky that follows your time of day. New jobs, training and volunteering are now looked for every day.',
    why: 'With a face on every banner, your own was lost among them, and the greeting looked like one more card. Now the only person on Home is you. It also has something for days when you come without a plan. And a list of openings is only useful if it is still true this morning.',
  },
  {
    date: '2026-12-31',
    title: 'Something new each week',
    shots: [
      { file: 'm16-home', alt: "The home page: a morning greeting, then This week, with a challenge called Budget and a new article below it." },
      { file: 'm16-challenge', alt: "The challenge: a trophy, this week's game, and a Start button." },
    ],
    changed: 'Home now has a challenge, an article, a game and an opportunity that change every Monday. Every space has its own games. There are modules on budgeting, renting, studying, rights at work and disability, and far more openings and articles. Search knows everyday words, and puts a slip in the spelling right.',
    why: 'Home looked the same every day, so there was little reason to come back. Four fresh things are enough to be useful without being too much. The games bring back what the modules teach a little later, when remembering it takes some effort, because that is what helps it stay.',
  },
  {
    date: '2026-12-31',
    title: 'Wellbeing, Business and Media',
    shots: [
      { file: 'm17-spaces', alt: 'The spaces on Home, as bright banners: Relationships, Wellbeing, Money, Career, Business and Media.' },
      { file: 'm17-chart', alt: 'A game about charts: one bar is twice as long as the other, and the question asks what it really shows.' },
    ],
    changed: 'Three new spaces. Wellbeing has stress, sleep, asking for help and first aid. Business takes an idea from a first sale to paying tax. Media is about sources, AI, adverts and what a feed is doing. Each one has its own games and articles.',
    why: 'We looked at what young people say they need, and what they are rarely taught. Many want to work for themselves. One in seven people aged 10 to 19 has a mental health condition, says the World Health Organization. And in the UK, most children now use AI. The banners got shorter, so that more spaces still fit without a long scroll.',
  },
  {
    date: '2027-01-01',
    title: 'Skills for real life',
    shots: [
      { file: 'm18-skills', alt: 'The Skills space, with a friendly robot on the AI group and a list of its modules.' },
      { file: 'm18-signs', alt: 'A game about road signs: a triangle pointing down, with a red edge and the words Give way, and three answers to choose from.' },
    ],
    changed: 'A new space, Skills: using AI well, teaching yourself and building something of your own. It began with driving too, and a mock theory test. Money now covers day trading, and programmes that promise to make you rich. The search box types out ideas, and Parenting has its own way in.',
    why: 'Day trading looks easy in a short video, so we show what happened when researchers counted. AI changes quickly, and knowing when to leave it out lasts longer than knowing one tool. An empty search box only helps people who know what to ask. And Good Call is for young people first, so Parenting moved out of their way.',
  },
  {
    date: '2027-01-01',
    title: 'Driving, and a garage',
    shots: [
      { file: 'm19-garage', alt: 'The garage: a close look at a brake disc with two red pads that squeeze it, and under it what brakes do.' },
      { file: 'm19-hazards', alt: 'The Hazards game: a road from the driver\'s seat, with a bus about to pull out, a flag where you pressed, and a big Danger button.' },
    ],
    changed: 'Driving is now a space of its own. It covers the whole theory test, every sign, crossing and signal, staying calm, and what a car costs to keep. In the garage, you tap a part of a car to zoom in and see how it works. Four new games are about hazards, who goes first, faults and money.',
    why: 'Learning answers by heart can get you through a test, but not past a ball that rolls into the road. So each rule comes with its reason, in short steps, and one thing at a time. The road only moves when you start it, and it can be a set of still pictures instead. A good garage is easier to talk to when you know what the part is for.',
  },
  {
    date: '2027-01-01',
    title: 'Living, and what people look for',
    shots: [
      { file: 'm20-living', alt: 'The Living space, with groups for health, the kitchen, the house, travel, the law and the planet, and a list of health modules.' },
      { file: 'm20-stories', alt: 'The Stories game: somebody wakes up with a sore throat, has nine out of ten energy, and has three choices.' },
    ],
    changed: 'A new space, Living: doctors, dentists, cooking, a safe home, travel, the police, energy bills and the climate. Career now covers CVs, cover letters, first days, pay rises and leaving. Equality now covers sexism, faith, and being LGBT+. Three new games are about a week that turns on what you choose, food dates, and what things cost to run.',
    why: 'We typed about 250 everyday searches into Good Call, and nearly a third found nothing. Those gaps became the plan. In Stories, one choice changes the next day, because that is how it goes in real life. Searches about danger at home now show the right helpline first.',
  },
  {
    date: '2027-01-02',
    title: 'Recap, and growing up',
    shots: [
      { file: 'm21-recap', alt: 'A recap: a question about saving comes back, with a shop in the picture and three answers to choose from.' },
      { file: 'm21-flags', alt: 'The Flags game: a date offers to pay, and the three answers are that it is fine, worth a talk, or control.' },
    ],
    changed: 'A few days after a module, three of its questions come back for two minutes. There are four new groups: friendship, growing up, arriving in the UK and clear thinking, and Dating now covers break-ups and control. Two new games are about telling love from control, and finding the weak spot in an argument. Money has a group on sending things back, missing parcels and subscriptions, and first aid covers seizures, allergies and fainting.',
    why: 'People forget most of what they read once. Trying to remember it a few days later is one of the best-tested ways to keep it. The new groups are about things that many people look up alone: a first period, a friend who has gone quiet, a partner who checks the phone. We typed 273 everyday searches, and wrote something for many of the ones that found nothing. Periods and control never show on Home afterwards, as somebody else may pick the phone up.',
  },
  {
    date: '2027-01-02',
    title: 'Brains, and small first steps',
    shots: [
      { file: 'm22-brains', alt: 'The Brains group in Wellbeing, with a pink and green brain, and modules on ADHD, autism, dyslexia, dyspraxia, answers and support.' },
      { file: 'm22-steps', alt: 'The Steps game: you keep picking up your phone during homework, and there are three things that you could do now.' },
    ],
    changed: 'A new group, Brains, is about ADHD, autism, dyslexia and dyspraxia: what helps, how to find out, and how to ask for support. Study now covers notes and essays, and Online covers passwords, hacked accounts and lost phones. Living covers ears and eyes, cleaning and pests. Steps is a new game about starting something that feels too big.',
    why: 'Good Call was made to be easy for everybody to read, but it said very little to people whose brains work differently. Waiting for an answer can take years, so each module starts with what you can try today, and with who to ask for help now. We write about differences, and not about faults. Nothing in this group shows on Home afterwards, in case somebody else is looking.',
  },
];

export const lessons: { title: string; text: string }[] = [
  { title: 'Look at the real thing', text: 'We check pages on small screens, in dark and light, by using them. Many of our fixes started with something we saw while tapping through.' },
  { title: 'Say what is missing', text: 'If something is not ready or not tested, we say so. A subject that could do harm waits for a specialist.' },
  { title: 'Take things away', text: 'Several versions got better by losing something: extra explanations, extra outfits, extra pages.' },
];

export const nextSteps: string[] = [
  'Have specialists review the most sensitive subjects before they are published.',
  'Open the community only when there are people to look after it.',
  'Ask people who use it what helped, and publish what we change because of it.',
  'Check every fact and link again on a set date, and show when we did.',
];
