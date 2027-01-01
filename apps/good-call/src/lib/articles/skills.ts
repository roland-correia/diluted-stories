// Articles for Skills. Facts read from their sources on the day in `checked`. Driving is
// about England, Scotland and Wales, and says so.

import type { Article } from './types';

const day = '2027-01-01';

export const skills: Article[] = [
  {
    id: 'ask-ai-well',
    icon: 'message',
    title: 'How to ask AI for something, and get it',
    summary: 'A short question gets a vague answer. Say what it can\'t know, say what you want back, and then keep talking to it.',
    spaces: ['skills'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Three things that help',
        list: ['Tell it what it can\'t know: who it is for, what you have tried, and how long you have.', 'Say exactly what you want back: five ideas, a table, or 100 words.', 'Keep going. Say what is wrong with the first answer, and ask again.'],
        after: 'This is the short version of a guide from MIT\'s business school.',
      },
      {
        heading: 'Before and after',
        text: ['Before: "Make me a revision plan."', 'After: "I have a biology test in nine days. I can do half an hour on school nights. Cells are fine, and genetics isn\'t. Make a plan, with a quick quiz every third day."', 'The second one takes half a minute longer to write, and gives it something to work with.'],
      },
      {
        heading: 'Lines worth keeping',
        list: ['"Ask me five questions before you answer."', '"Explain it as if I were ten. Then test me on it."', '"Here is my paragraph. Tell me what isn\'t clear, and don\'t rewrite it."', '"What could be wrong with what you just said?"'],
      },
      {
        heading: 'Jobs for an ordinary week',
        list: ['Turn what is in the fridge into three meals.', 'Turn a long email into what you have to do, and by when.', 'Plan a day out on a budget, and then check the times and prices yourself.', 'Practise a hard conversation before you have it.'],
      },
      {
        heading: 'Every time',
        dos: ['Check any fact in one other place.', 'Read it out loud, and change what doesn\'t sound like you.'],
        donts: ['Type in anything that would cause trouble if it were made public, like a password, an address or somebody\'s secret.', 'Use it for schoolwork without asking what is allowed.'],
      },
    ],
    sources: [
      { name: 'MIT Sloan: Effective prompts for AI', url: 'https://mitsloanedtech.mit.edu/ai/basics/effective-prompts/' },
      { name: 'National Cyber Security Centre: ChatGPT and large language models, what\'s the risk?', url: 'https://www.ncsc.gov.uk/blog-post/chatgpt-and-large-language-models-whats-the-risk' },
    ],
    module: 'machines/prompts',
    game: 'handover',
  },
  {
    id: 'what-not-to-use-ai-for',
    icon: 'hand',
    title: 'What not to use AI for',
    summary: 'It is good at some hard things and bad at some easy ones, and it sounds sure of both. Here is when to leave it out.',
    spaces: ['skills'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'You can\'t always tell',
        text: ['In one study, people at a big consulting firm did their work with and without AI. On jobs that suited it, AI made them much better. On a job that didn\'t, the people using it were less likely to get it right: 19 percentage points less, on average.', 'Wrong answers can look just as believable as right ones.'],
      },
      {
        heading: 'When being wrong would hurt',
        text: ['Medicine, the law, and big decisions about money. Use AI to work out what to ask. Then ask a pharmacist, an adviser or an official website.'],
      },
      {
        heading: 'When the point is to learn',
        text: ['Nearly 1,000 pupils in Turkey practised maths, some of them with a chatbot. They did better while they had it. In the exam, without it, they did 17% worse than pupils who had never used it.'],
      },
      {
        heading: 'When it should be you',
        text: ['An apology. A thank you. A message to somebody who is grieving. The effort is what you are giving them, and it doesn\'t have to be perfect.'],
      },
      {
        heading: 'When it is private',
        text: ['The National Cyber Security Centre says not to put anything sensitive into a public chatbot. That goes for other people\'s secrets, as well as yours.'],
      },
      {
        heading: 'When you need a person',
        text: ['AI can help you to find the words. It can\'t sit with you, or come and find you. If you are under 19, Childline is free on 0800 1111. Samaritans are on 116 123, for anyone.'],
      },
      {
        heading: 'Three questions',
        list: ['What happens if it is wrong?', 'Would I be able to tell?', 'Is doing it the whole point?'],
        after: 'If it could hurt, if you couldn\'t tell, or if doing it is the point, do it yourself.',
      },
    ],
    sources: [
      { name: 'MIT Sloan: What AI is good and bad at', url: 'https://mitsloan.mit.edu/ideas-made-to-matter/working-definitions/what-is-jagged-ai-frontier' },
      { name: 'Wharton: Without guardrails, generative AI can harm education', url: 'https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education/' },
      { name: 'National Cyber Security Centre: ChatGPT and large language models, what\'s the risk?', url: 'https://www.ncsc.gov.uk/blog-post/chatgpt-and-large-language-models-whats-the-risk' },
    ],
    module: 'machines/limits',
    game: 'handover',
  },
  {
    id: 'will-ai-take-your-job',
    icon: 'rise',
    title: 'Will AI take your job? What we know so far',
    summary: 'There is no sign of jobs vanishing everywhere. But in some kinds of work, it has become harder for young people to get in.',
    spaces: ['skills', 'work'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'The whole world',
        text: ['In 2025, the International Labour Organization looked at jobs everywhere. One worker in four has a job that AI could do some of. About 3 in 100 are in the group where it could do the most.', 'It thinks that most of those jobs will change, and not disappear.'],
      },
      {
        heading: 'People who are starting out',
        text: ['Researchers at Stanford University looked at pay records for millions of workers in the United States, up to June 2026. They found no sign of AI wiping out jobs across the country.', 'For people aged 22 to 25, in the jobs most open to AI, it was different. There were 19% fewer of them than if those jobs had kept up with others. Mostly, they had not been hired in the first place.'],
      },
      {
        heading: 'What made the difference',
        text: ['The falls were in jobs where AI mostly does the task instead of a person. Where it mostly helps a person to do it, numbers held steady or grew.', 'The researchers call this an early sign. It doesn\'t prove that AI is the cause.'],
      },
      {
        heading: 'What you can do',
        dos: ['Learn to use AI for the kind of work you want, and be able to say how you check it.', 'Get experience early: a part-time job, volunteering, or something you made.', 'Look for work where AI helps people, and doesn\'t stand in for them.'],
        donts: ['Choose or drop a whole career because of one headline.', 'Hide that you used AI. Say what it did, and what you did.'],
      },
    ],
    sources: [
      { name: 'International Labour Organization: Generative AI and jobs (2025)', url: 'https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure' },
      { name: 'Brynjolfsson, Chandar and Chen: Canaries in the coal mine? (revised August 2026)', url: 'https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/' },
    ],
    module: 'machines/everyday',
    games: true,
  },
  {
    id: 'teach-yourself-free',
    icon: 'climb',
    title: 'Teach yourself almost anything, for nothing',
    summary: 'Some of the best lessons in the world are free. What they cost is your time, so choose one thing, and finish it.',
    spaces: ['skills'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Where to look',
        list: ['CS50 is how Harvard teaches computer science to beginners. Anyone can follow all eleven weeks, free.', 'freeCodeCamp is a charity. Its lessons, projects and certificates are all free.', 'The National Careers Service lists training near you and online, in England, and what help there is to pay for it.', 'Your library. Ask what you can borrow, and what you can use online.'],
      },
      {
        heading: 'Choose something you can finish',
        text: ['"Coding" never ends. "A website for my aunt\'s salon" does. Pick something you want to make or do, and learn what it needs.'],
      },
      {
        heading: 'A week that works',
        list: ['Watch or read a little. Close it, and try it yourself.', 'Start each time with what you remember from the last time.', 'Spread it out. Short goes on several days beat one long one.', 'Show somebody what you have made, even if it is small.'],
      },
      {
        heading: 'What it can get you',
        text: ['Many firms say that they care more about skills than degrees. In 2024, researchers worked out what that had changed in the United States. It had made the difference for fewer than 1 in 700 people hired.', 'But 37% of the firms that said it did mean it. So look for the ones that ask to see your work, and have some to show them.'],
      },
      {
        heading: 'What to show',
        list: ['What you made, with a link or a photo.', 'Who it was for, and whether they used it.', 'What went wrong, and how you put it right.', 'What AI did, and what you did.'],
      },
      {
        heading: 'When to pay',
        text: ['Pay for what you can\'t get free: a licence, a qualification that employers ask for, or a teacher who looks at your own work. Check that it is real first.'],
      },
    ],
    sources: [
      { name: 'Harvard: CS50', url: 'https://cs50.harvard.edu/x/' },
      { name: 'freeCodeCamp: Questions and answers', url: 'https://www.freecodecamp.org/news/about/' },
      { name: 'National Careers Service: Find training', url: 'https://nationalcareers.service.gov.uk/find-a-course' },
      { name: 'Dunlosky and others (2013), a review of ten learning techniques', url: 'https://scholars.duke.edu/publication/954654' },
      { name: 'Higher Ed Dive: Skills-based hiring, Burning Glass Institute and Harvard (2024)', url: 'https://www.highereddive.com/news/employers-failing-at-skills-based-hiring/707967/' },
    ],
    module: 'learning/choosing',
    game: 'code',
  },
  {
    id: 'ten-thousand-hours',
    icon: 'target',
    title: 'Does it really take 10,000 hours to get good?',
    summary: 'Practice matters, but less than the saying makes out. So if somebody gets there faster than you, it isn\'t because you are lazy.',
    spaces: ['skills'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What the studies found',
        text: ['In 2014, researchers put together 88 studies of people practising. Nearly all of them found that people who practised more were better.', 'But it didn\'t explain everything. Practice was behind about a quarter of the difference between people in games, a fifth in music, and a little less than that in sport.'],
      },
      {
        heading: 'What else might count',
        text: ['The researchers think that it may matter how old you were when you started, and how much you can hold in your head at once. They said that there was more to find out.', 'There isn\'t a magic number. Nobody has to reach 10,000 to be good at something, or to enjoy it.'],
      },
      {
        heading: 'Make your practice count',
        dos: ['Test yourself. In a review of ten ways to learn, this was one of the two best.', 'Spread it over days. That was the other one.', 'Work on the part that you keep getting wrong.'],
        donts: ['Read the same thing over and over. It feels useful, and does little.', 'Only do the parts that you can do already.'],
      },
      {
        heading: 'Who to compare yourself with',
        text: ['You, a month ago. Record yourself, or keep your first try. It is hard to see that you are getting better when it happens slowly.'],
      },
    ],
    sources: [
      { name: 'Association for Psychological Science: Becoming an expert takes more than practice', url: 'https://www.psychologicalscience.org/news/releases/becoming-an-expert-takes-more-than-practice.html' },
      { name: 'Dunlosky and others (2013), a review of ten learning techniques', url: 'https://scholars.duke.edu/publication/954654' },
    ],
    module: 'learning/practice',
  },
  {
    id: 'first-app-with-ai',
    icon: 'code',
    title: 'Make your first app with AI, and keep it safe',
    summary: 'You can describe an app and watch it appear. In one big test, nearly half of what AI wrote had a security hole, so here is how to do it well.',
    spaces: ['skills'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Start with one sentence',
        text: ['Say who it is for, and the one thing that it does. "It tells my mum which bin goes out this week." If you need to say "and", save that part for later.'],
      },
      {
        heading: 'Build it in small pieces',
        list: ['Ask for a plan before any code, and cut it down.', 'Add one thing, and try it before you add another.', 'Keep a copy each time that it works.', 'When it breaks, paste in the exact message, and say what you did just before.'],
      },
      {
        heading: 'Try to break it',
        text: ['Leave a box empty. Type in a huge number, or a name like O\'Neill. Open it on an old phone. Then watch somebody else use it, and say nothing.'],
      },
      {
        heading: 'Where the holes are',
        text: ['In 2025, a security firm gave 80 coding jobs to more than 100 AI models. In 45% of cases, the code that came back had a security weakness. Bigger models did no better than small ones.', 'It can work perfectly, and still let a stranger in.'],
      },
      {
        heading: 'Before anybody else uses it',
        dos: ['Ask AI what could go wrong, and check each answer.', 'Keep passwords and keys out of any code that other people can see.', 'Get somebody who codes to look at it, if it will keep anything about people.'],
        donts: ['Ask for names, emails or photos that you don\'t need.', 'Take payments in your first app.', 'Tell people that it is safe because it looks finished.'],
      },
      {
        heading: 'Is it cheating?',
        text: ['Not if you say so. You chose the problem, tested it and put it right. If there is a part that you can\'t explain, you have found the next thing to learn.'],
      },
    ],
    sources: [
      { name: 'Help Net Security: Veracode\'s test of code written by AI (2025)', url: 'https://www.helpnetsecurity.com/2025/08/07/create-ai-code-security-risks/' },
    ],
    module: 'building/planning',
    game: 'code',
  },
  {
    id: 'theory-test-free',
    icon: 'car',
    title: 'The theory test: what it costs, and what you can have free',
    summary: 'The test is £23. Practising can cost nothing: GOV.UK has free mock tests, and there is one here too.',
    spaces: ['skills'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What is in it',
        list: ['50 questions in 57 minutes. You need 43. You can mark one and come back to it.', '14 film clips, where you spot a danger as it starts. You need 44 out of 75.', 'You do both on the same day, and have to pass both.'],
        after: 'A pass lasts for two years. If you haven\'t passed your driving test by then, you take it again.',
      },
      {
        heading: 'When, and how much',
        text: ['You can take it from the day you turn 17. It is 16 if you get the higher rate of the mobility part of PIP, a disability benefit. You need a provisional licence first, which is £34 online.', 'The theory test is £23, and the driving test is £62 on a weekday. These are for England, Scotland and Wales. Northern Ireland has its own.'],
      },
      {
        heading: 'What is free',
        list: ['The Highway Code, on GOV.UK. It is one of the three books that the questions are based on.', 'Mock tests on GOV.UK, and three practice film clips.', 'Theory and Signs, here in Games, with a mock test of 50.'],
      },
      {
        heading: 'About our questions',
        text: ['We wrote them from the Highway Code. The real ones belong to the government, and nobody can copy them without a licence. So learn the reason, and not the answer.', 'We don\'t have film clips, so do the three on GOV.UK. The official apps have more, and you have to pay for those.'],
      },
      {
        heading: 'On the day',
        list: ['Take your photocard licence. Without it, you can\'t sit the test, and you lose the £23.', 'Be there 15 minutes early. If you are late, it is cancelled.', 'Your phone goes in a locker, switched off.'],
      },
      {
        heading: 'If reading is hard',
        text: ['Say so when you book. You can hear the questions through headphones. With proof, you can have extra time, or somebody to read them or put them in plainer words. A letter from a teacher can be enough.'],
      },
      {
        heading: 'If you don\'t pass',
        text: ['You can take it again after three full working days. Look at which part you missed, and work on that one.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Theory test for cars', url: 'https://www.gov.uk/theory-test' },
      { name: 'GOV.UK: Free mock tests and clips', url: 'https://www.gov.uk/take-practice-theory-test' },
      { name: 'GOV.UK: Driving test costs', url: 'https://www.gov.uk/driving-test-cost' },
      { name: 'DVSA: Making and selling theory test products', url: 'https://www.gov.uk/guidance/make-and-sell-driving-theory-test-revision-products' },
    ],
    module: 'driving/learning',
    game: 'theory',
  },
  {
    id: 'first-year-of-driving',
    icon: 'speedo',
    title: 'Your first year of driving: what goes wrong, and when',
    summary: 'As many as one new driver in five has some kind of crash in the first year. Here is when it happens, and what you can decide in advance.',
    spaces: ['skills'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Late at night',
        text: ['The Highway Code tells new drivers to stay off the road between midnight and 6am, unless they really have to drive. Many of the worst crashes happen then.', 'It also says to slow down for bends, because that is where new drivers often lose control.'],
      },
      {
        heading: 'With friends in the car',
        text: ['You are in charge of the car, and of them. Tell them that you need to concentrate. If somebody won\'t wear a seat belt, don\'t set off.', 'From 2021 to 2025, 29% of the young drivers who were killed were recorded as not wearing one.'],
      },
      {
        heading: 'Six points, and you start again',
        text: ['If you get six points in your first two years, you lose your licence. You have to pass both tests again to get it back.', 'Holding your phone at the wheel is six points in one go, and a £200 fine.'],
      },
      {
        heading: 'Say who really drives it',
        text: ['Insurance costs a lot for new drivers. Some people say that a parent is the main driver, to make it cheaper. It is called fronting, and it is fraud. It can leave you with no insurance at all.'],
      },
      {
        heading: 'Decide now',
        dos: ['Put your phone where you can\'t reach it.', 'Plan how everybody gets home before you go out.', 'Look into Pass Plus, which is extra training for new drivers.'],
        donts: ['Drive after any alcohol or drugs.', 'Race, or show off.', 'Drive tired because you said that you would.'],
      },
      {
        heading: 'If you are the passenger',
        text: ['You can always get out. "I feel sick, can you pull over?" works when "slow down" doesn\'t.'],
      },
    ],
    sources: [
      { name: 'The Highway Code: Safety code for new drivers', url: 'https://www.gov.uk/guidance/the-highway-code/annex-8-safety-code-for-new-drivers' },
      { name: 'GOV.UK: Using a phone when driving', url: 'https://www.gov.uk/using-mobile-phones-when-driving-the-law' },
      { name: 'Department for Transport: Younger and older car drivers, 2025', url: 'https://www.gov.uk/government/statistics/reported-road-casualties-great-britain-older-and-younger-driver-factsheets/reported-road-casualties-in-great-britain-younger-and-older-car-drivers-factsheet-2025' },
      { name: 'Motor Insurers\' Bureau: Parents of young drivers', url: 'https://www.mib.org.uk/learn-about-insurance/parents-of-young-drivers/' },
    ],
    module: 'driving/solo',
    game: 'stopping',
  },
];
