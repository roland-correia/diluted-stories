// Articles for Media. Facts read from their sources on the day in `checked`. Where they are
// about the law, they are about the UK, and say so.

import type { Article } from './types';

const day = '2026-12-31';

export const media: Article[] = [
  {
    id: 'read-like-a-fact-checker',
    icon: 'lens',
    title: 'How fact-checkers read a page: they leave it',
    summary: 'Clever people get fooled by smart-looking websites all the time. People who check facts for a living do one thing differently, and you can learn it in an afternoon.',
    spaces: ['media'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What clever people get wrong',
        text: ['Researchers at Stanford University watched historians, students and fact-checkers look at the same websites. The historians and students read each page carefully, top to bottom. Many of them were fooled.', 'The fact-checkers hardly read the page at all. They opened new tabs, and looked up who was behind it.'],
      },
      {
        heading: 'It can be taught',
        text: ['In a later study, about 500 pupils in the United States took part. Half of them had six lessons in reading this way. By the end, they were twice as likely to spot a doubtful website as they had been before.', 'They still only got half of the marks there were. It is a skill that keeps needing practice.'],
      },
      {
        heading: 'How to do it',
        list: ['Stop before you read on.', 'Open a new tab, and search for the name of the site or the person.', 'Skip what they say about themselves. Look at what others say.', 'Go back and read it if it passes. Close it if it doesn\'t.'],
      },
      {
        heading: 'What not to go by',
        text: ['An address ending in .org tells you nothing, because anyone can pay for one. Nor does a smart design, or a long list of names at the bottom.', 'The first result in a search isn\'t always the best one, either. Read down the list before you choose.'],
      },
    ],
    sources: [
      { name: 'Stanford: It doesn\'t take long to learn how to spot misinformation online', url: 'https://ed.stanford.edu/news/it-doesn-t-take-long-learn-how-spot-misinformation-online-stanford-study-finds' },
      { name: 'Full Fact: Misinformation toolkit', url: 'https://fullfact.org/toolkit/getting-started-with-the-misinformation-toolkit/' },
    ],
    module: 'facts/sources',
    game: 'labels',
  },
  {
    id: 'cannot-tell-by-looking',
    icon: 'photo',
    title: 'Can you spot an AI picture? Probably not, and that\'s all right',
    summary: 'In a 2026 study, people spotted the newest AI pictures about as often as a coin would. There is a better way than staring at the hands.',
    spaces: ['media'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'How good are we?',
        text: ['In November 2026, 761 adults in the United States looked at pictures and said which were real. They spotted the ones made by recent AI models 54% of the time. Guessing would get you 50%.', 'They did no better with real photos, and called almost half of them fake. On average they felt 80% sure of their answers.'],
      },
      {
        heading: 'Teenagers aren\'t immune',
        text: ['When Ofcom asked UK teenagers in 2026, just over half said they could recognise something made with AI. Then it showed them a picture. A quarter of the confident ones got it wrong.'],
      },
      {
        heading: 'Can you train your eye?',
        text: ['A bit. When a group of 32 analysts had half an hour of training, their score went from 73% to 82%. They learned to look for skin like wax, things that join up wrongly, and pictures that are too perfect.', 'The tools keep getting better, though, so signs like these fade.'],
      },
      {
        heading: 'A better question',
        text: ['Don\'t ask what looks wrong. Ask where it came from.'],
        list: ['Who took it, where, and on what day?', 'Put it into an image search, such as Google Lens. When did it first turn up?', 'Did anybody else film the same thing?', 'What does a news site or a fact-checker say about it?'],
      },
      {
        heading: 'Be careful with detectors',
        text: ['Tools that claim to spot AI can be wrong both ways. In 2026, Full Fact found that one had flagged five photos as AI when the people who posted them said they weren\'t. Google has updated the tool since then.'],
      },
    ],
    sources: [
      { name: 'Epoch AI: People spot AI-generated images from recent models 54% of the time', url: 'https://epoch.ai/data-insights/ai-image-detection-accuracy' },
      { name: 'Ofcom: Our latest look at UK children\'s media lives (2026)', url: 'https://www.ofcom.org.uk/online-safety/protecting-children/younger-phone-owners-the-rise-of-ai-and-consumption-over-creation-our-latest-look-at-uk-childrens-media-lives' },
      { name: 'Kellogg School of Management: To spot AI fakes, a little training goes a long way', url: 'https://insight.kellogg.northwestern.edu/article/to-spot-ai-fakes-a-little-training-goes-a-long-way' },
      { name: 'Full Fact: Google updates AI detector', url: 'https://fullfact.org/toolkit/google-synthid-detector-flagging-apparently-real-images/' },
    ],
    module: 'machines/pictures',
  },
  {
    id: 'why-chatbots-make-things-up',
    icon: 'robot',
    title: 'Why chatbots make things up, and sound so sure',
    summary: 'It isn\'t lying, and it isn\'t broken. Once you know what it\'s doing, you know when to trust it and when to look somewhere else.',
    spaces: ['media', 'skills'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What it is doing',
        text: ['A chatbot writes what is likely to come next, one piece at a time. It learned to do that from a huge amount of writing. Often, what is likely is also true. Sometimes it only sounds true.'],
      },
      {
        heading: 'Why it guesses',
        text: ['Think of a test where a blank gets nothing, and a guess might get a mark. You would guess. Researchers at OpenAI wrote in 2025 that chatbots are trained and marked in much the same way, so guessing pays off.'],
      },
      {
        heading: 'Why it agrees with you',
        text: ['When researchers tested five AI assistants, all five tended to tell people what they already thought. People prefer being agreed with, and the assistants had learned from what people prefer.', 'So "Are you sure?" isn\'t a check. It may drop a right answer just because you doubted it.'],
      },
      {
        heading: 'How often is it wrong?',
        text: ['It depends on what you ask. In 2025, journalists from 18 countries checked more than 3,000 answers about the news. 45% had at least one serious problem, and 31% had a serious problem with where the facts came from.', 'The tools have changed since then. The habit of checking is still worth having.'],
      },
      {
        heading: 'What to do with it',
        dos: ['Use it for ideas, practice questions and plain explanations.', 'Ask it what could be wrong with its answer.', 'Find any fact in one other place before you use it.'],
        donts: ['Quote a book or a study that you haven\'t opened.', 'Go by it alone for health, money or the law.', 'Take the summary at the top of a search as the last word.'],
      },
    ],
    sources: [
      { name: 'Kalai and others: Why language models hallucinate (2025)', url: 'https://arxiv.org/abs/2509.04664' },
      { name: 'Sharma and others: Towards understanding sycophancy in language models', url: 'https://arxiv.org/abs/2310.13548' },
      { name: 'BBC: AI assistants misrepresent news content 45% of the time (2025)', url: 'https://www.bbc.co.uk/mediacentre/2025/new-ebu-research-ai-assistants-news-content' },
    ],
    module: 'machines/answers',
  },
  {
    id: 'double-of-what',
    icon: 'bars',
    title: 'Your risk has doubled! Double of what?',
    summary: 'Five ways that a true number can give you the wrong idea, and the question that sorts each one out.',
    spaces: ['media'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'The scary double',
        text: ['Something "doubles your risk". From what? If it goes from 1 person in 10,000 to 2 in 10,000, then 9,998 people are fine either way. If it goes from 1 in 10 to 2 in 10, that is worth acting on.', 'Ask: from what, to what?'],
      },
      {
        heading: 'The missing people',
        text: ['"9 out of 10 dentists agree." Were there ten of them? Did somebody pick the ones who would say yes? A small group, or one that chose to answer, can\'t speak for everyone.', 'Ask: how many, and who chose them?'],
      },
      {
        heading: 'The stretched chart',
        text: ['A chart should make a number easier to see. If the scale starts at 50 instead of 0, the gap between 52 and 54 looks enormous: one bar is twice as tall as the other.', 'Ask: where does the scale start?'],
      },
      {
        heading: 'The false cause',
        text: ['More ice cream is sold on days when more people get sunburnt. Ice cream doesn\'t burn anyone. The sun is behind both.', 'Ask: could something else explain it?'],
      },
      {
        heading: 'And the average',
        text: ['Nine people earn £28,000, and their boss earns £188,000. The average is £44,000, and not one of them is paid that. The middle person, called the median, is paid £28,000.', 'Ask: what does the person in the middle get?'],
      },
    ],
    sources: [
      { name: 'Full Fact: Misinformation toolkit', url: 'https://fullfact.org/toolkit/getting-started-with-the-misinformation-toolkit/' },
      { name: 'Sense about Science: Making sense of statistics', url: 'https://senseaboutscience.org/activities/making-sense-of-statistics/' },
    ],
    module: 'facts/numbers',
    game: 'charts',
  },
  {
    id: 'someone-you-love-believes-it',
    icon: 'eye',
    title: 'Someone you love believes a conspiracy theory. What can you say?',
    summary: 'Throwing facts at them rarely works. Listening first does more, and here are some ways to begin.',
    spaces: ['media'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Why people believe them',
        text: ['Researchers point to three needs: to be certain, to feel in control, and to feel good about yourself and your group. When life feels frightening, a story with a villain can be easier to live with than bad luck.', 'So it is rarely about being stupid. Asking questions is a good thing, and they may be proud of doing it.'],
      },
      {
        heading: 'Some plots are real',
        text: ['Volkswagen did cheat in emissions tests. Tobacco companies did mislead people about smoking. We know because of documents, investigations and people on the inside who spoke up.', 'It is fair to say so. Then you can ask what the evidence is for this one.'],
      },
      {
        heading: 'Ways to begin',
        list: ['"When did you first come across this?"', '"What is it about it that worries you?"', '"So what you\'re saying is..." and then say it back.', '"We both think it\'s good to ask questions. Shall we check the parts we agree with, too?"'],
      },
      {
        heading: 'What to leave out',
        donts: ['Laughing at them, or calling them names.', 'Doing it in front of other people.', 'Sending ten links and waiting for them to give in.', 'Expecting it to work the first time.'],
      },
      {
        heading: 'Look after yourself too',
        text: ['You can say "I don\'t want to talk about this today", and still have dinner together. Staying close matters more than winning.', 'If what they believe is making them hate a group of people, or could put someone in danger, tell an adult you trust. In the UK, ACT Early has advice for friends and families.'],
      },
    ],
    sources: [
      { name: 'Jolley, Douglas and Marques: How to talk to someone about conspiracy theories', url: 'https://theconversation.com/how-to-talk-to-someone-about-conspiracy-theories-in-five-simple-steps-197819' },
      { name: 'Lewandowsky and Cook: The Conspiracy Theory Handbook', url: 'https://skepticalscience.com/conspiracy-theory-handbook-downloads-translations.html' },
      { name: 'ACT Early: Advice for friends and families', url: 'https://actearly.uk/' },
    ],
    module: 'facts/theories',
  },
  {
    id: 'is-this-post-an-advert',
    icon: 'shout',
    title: 'Is this post an advert? What creators have to tell you',
    summary: 'A free gift counts. So does a discount code. Here are the UK rules on what has to be labelled, and how to tell when it isn\'t.',
    spaces: ['media', 'money'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What makes it an advert',
        text: ['In the UK, it isn\'t only about money. If someone got anything for a post, it has to be clear that it is an advert.'],
        list: ['They were paid.', 'They were given the product, or lent it.', 'They got a free trip, meal or ticket.', 'They earn something when you use their code or link.', 'It is their own business.'],
      },
      {
        heading: 'What the label should look like',
        text: ['It should be easy to see before you get into the post, and it should be plain: "Ad" or "Advert". The regulators say that "gifted", "affiliate" or just tagging the brand isn\'t clear enough.'],
      },
      {
        heading: 'Most of us miss them',
        text: ['In a UK study published in 2026, people were shown real posts. Only around half could say for certain that a creator\'s advert was one. More than a quarter didn\'t notice at all.', 'Younger people felt the most sure of themselves. Feeling sure and being right weren\'t the same.'],
      },
      {
        heading: 'If there is no label',
        list: ['Is only one brand named, and praised?', 'Is there a code or a link?', 'Does it sound more like a leaflet than like them?', 'Do other creators say the same words that week?'],
      },
      {
        heading: 'What you can do',
        text: ['Look for a review from someone who bought it. If a post should be labelled and isn\'t, report it in the app, or tell the Advertising Standards Authority on its website. It is free, and anyone can do it.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Social media endorsements', url: 'https://www.gov.uk/government/publications/social-media-endorsements-guide-for-influencers/social-media-endorsements-being-transparent-with-your-followers' },
      { name: 'Advertising Standards Authority: Influencer ads should be clearly labelled (2026)', url: 'https://www.asa.org.uk/news/public-want-influencer-ads-to-be-clearly-labelled-new-research-shows.html' },
    ],
    module: 'influence/ads',
    game: 'labels',
  },
  {
    id: 'change-your-feed',
    icon: 'sliders',
    title: 'Who chose your feed? You did. Here\'s how to change it',
    summary: 'Every app watches what you watch. That\'s why it feels as if it can read your mind, and why ten minutes in the settings can change it.',
    spaces: ['media', 'wellbeing'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What it learns from',
        text: ['YouTube says that it looks at what you choose to watch, how much of it you watch, what you search for, and what you like, share or comment on. It also counts what you skip or turn down.', 'So an angry comment still counts as interest. And a video you hated, but watched to the end, looks like one you loved.'],
      },
      {
        heading: 'Why it matters',
        text: ['In 2026, 35% of the children Ofcom asked in the UK said that they had seen something harmful while scrolling through their feed. They hadn\'t gone looking for it: the feed brought it.'],
      },
      {
        heading: 'Small changes, every day',
        list: ['Hold your finger on a video, or open its menu, and choose "Not interested".', 'Scroll past quickly. Don\'t stop to be shocked.', 'Search for something you do like, and watch it to the end.', 'Turn off autoplay, so that the next one waits for you.'],
      },
      {
        heading: 'Starting again',
        text: ['You can keep your account and your friends, and clear out the rest. The names move about, so look under "Content preferences" or "History".'],
        list: ['TikTok: refresh your For You feed.', 'Instagram: reset suggested content.', 'YouTube: delete your watch and search history.'],
      },
      {
        heading: 'If something upset you',
        text: ['Report it, and turn it down. Then tell someone about it, even if you went looking for it yourself. You won\'t be in trouble for having seen something.'],
      },
    ],
    sources: [
      { name: 'YouTube Help: Recommendation system', url: 'https://support.google.com/youtube/answer/16533387' },
      { name: 'YouTube Help: Manage your recommendations', url: 'https://support.google.com/youtube/answer/6342839' },
      { name: 'Instagram: Recommendations reset', url: 'https://about.fb.com/news/2024/11/introducing-recommendations-reset-instagram/' },
      { name: 'Ofcom: Our latest look at UK children\'s media lives (2026)', url: 'https://www.ofcom.org.uk/online-safety/protecting-children/younger-phone-owners-the-rise-of-ai-and-consumption-over-creation-our-latest-look-at-uk-childrens-media-lives' },
    ],
    module: 'influence/feeds',
  },
  {
    id: 'subscriptions-from-january-2027',
    icon: 'again',
    title: 'Subscriptions: your new rights from 1 January 2027',
    summary: 'Free trials that turn into bills, and services that are easy to join and hard to leave: the UK rules on both have changed.',
    spaces: ['money', 'media'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What is new',
        text: ['A new part of UK law on subscriptions starts on 1 January 2027. It covers most things you sign up to that carry on, and charge you, until you say stop: streaming, apps, boxes in the post, gyms.'],
      },
      {
        heading: 'What companies have to do',
        list: ['Tell you clearly what it costs, and how to stop, before you sign up.', 'Remind you before a free or cheap trial turns into the full price.', 'Remind you again at least about every six months.', 'Give you a straightforward way to leave. If you joined online, you must be able to leave online.'],
      },
      {
        heading: 'Changing your mind',
        text: ['You get 14 days to change your mind after you sign up. You get another 14 days when a trial turns into the full price, and when a contract renews for a year or more.', 'You may have to pay for what you have used. For films, games or music that you start straight away, you may be asked to give up the first 14 days.'],
      },
      {
        heading: 'What it doesn\'t cover',
        text: ['Contracts you signed before 1 January 2027 stay under the older rules. Some kinds have rules of their own, such as phone and broadband contracts, energy, and insurance. So do some charity memberships.'],
      },
      {
        heading: 'Still worth doing',
        dos: ['Put the last day of a trial in your calendar before you sign up.', 'Check your bank app once a month for payments you had forgotten.', 'Take a screenshot when you cancel.'],
      },
      {
        heading: 'If they won\'t let you go',
        text: ['Write to them, and say clearly that you are ending it. Keep a copy. Then call the Citizens Advice consumer helpline on 0808 223 1133. It is free.'],
      },
    ],
    sources: [
      { name: 'legislation.gov.uk: The Consumer Subscription Contracts Regulations 2026', url: 'https://www.legislation.gov.uk/uksi/2026/1275/made' },
      { name: 'legislation.gov.uk: Digital Markets, Competition and Consumers Act 2024, Part 4', url: 'https://www.legislation.gov.uk/ukpga/2024/13/section/258' },
      { name: 'GOV.UK: The new subscription contracts regime', url: 'https://www.gov.uk/government/consultations/consultation-on-the-implementation-of-the-new-subscription-contracts-regime' },
    ],
    module: 'influence/nudges',
  },
  {
    id: 'does-ai-help-you-learn',
    icon: 'cap',
    title: 'Does AI help you learn? It depends on what you ask for',
    summary: 'In one study, pupils who used a chatbot did worse in the exam. In another, students learned more, in less time. The difference is what the AI was allowed to do.',
    spaces: ['work', 'skills', 'media'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'The study where it hurt',
        text: ['Nearly 1,000 pupils in Turkey practised maths. Some had a chatbot like ChatGPT, and with its help they did 48% better than the pupils without it.', 'Then came the exam, with no AI. They did 17% worse than the pupils who had never had it. They had been getting answers, not learning.'],
      },
      {
        heading: 'The study where it helped',
        text: ['At Harvard, students learned some physics with an AI tutor, or in a good class with a teacher. The ones with the AI learned about twice as much, and most of them spent less time on it.', 'That tutor was built by their teachers. It gave one step at a time, and made the students do the thinking.'],
      },
      {
        heading: 'What made the difference',
        text: ['In the first study, a third group had a version that gave hints instead of answers. They did much better in practice, and about as well as everyone else in the exam. The harm had gone.', 'It\'s the same machine. What changes is who does the hard part.'],
      },
      {
        heading: 'Watch out for feeling clever',
        text: ['In the first study, the pupils who used AI thought they had learned more than they had. An answer that makes sense when you read it isn\'t the same as one you can write yourself.'],
      },
      {
        heading: 'How to use it well',
        dos: ['Try it yourself first, even badly.', 'Say: "Don\'t give me the answer. Give me a hint."', 'Ask it to test you, and answer without looking.', 'Close it at the end, and do one on your own.'],
        donts: ['Paste in the question and copy out the answer.', 'Use it in coursework without asking your teacher what is allowed.'],
      },
    ],
    sources: [
      { name: 'Wharton: Without guardrails, generative AI can harm education', url: 'https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education/' },
      { name: 'Kestin and others: AI tutoring outperforms in-class active learning (2025)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12179260/' },
    ],
    module: 'study/ai',
  },
];
