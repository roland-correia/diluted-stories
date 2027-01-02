// Articles for Skills. Facts read from their sources on the day in `checked`.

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
        text: ['Researchers at Stanford University looked at pay records for millions of workers in the United States, up to June 2026. They found no sign of AI wiping out jobs across the country.', 'For people aged 22 to 25, in the jobs most open to AI, it was different. There were 19% fewer of them than if those jobs had kept up with others. Mostly, they hadn\'t been hired in the first place.'],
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
    also: 'python coding languages learn online free',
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
    id: 'a-plan-for-a-bad-week',
    icon: 'star',
    title: 'How to make a plan that survives a bad week',
    summary: 'Most plans are made on a good day, for a good day. Here is how to build one that still works when you are tired, busy or fed up.',
    also: 'goals habits motivation procrastination discipline routine new year resolution',
    spaces: ['skills', 'work'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Say when, and where',
        text: ['"I want to revise more" is a wish. "When I get home, I will do ten minutes at the kitchen table" is a plan. A review of 94 tests found that plans like this made people clearly more likely to do what they meant to.', 'Tie it to something that already happens: a meal, a bus, brushing your teeth.'],
      },
      {
        heading: 'Make a tiny version',
        text: ['Decide now what counts on your worst day. One page. Two minutes. Putting your shoes on and standing outside. It sounds silly, and it keeps the thread from breaking.'],
      },
      {
        heading: 'Plan for what will go wrong',
        text: ['You know what stopped you last time. Write it down, with an answer. "If it is raining, I will do it indoors." "If I am asked out, I will do the tiny version first."'],
      },
      {
        heading: 'Keep count where you can see it',
        text: ['A review of 138 studies found that checking on a goal helps people to reach it. It worked better when they wrote it down, or when somebody else could see.', 'So put a cross on a calendar, or send a friend one word every evening. Don\'t let an empty box ruin it. Two crosses and a gap are still two crosses.'],
      },
      {
        heading: 'After a gap',
        dos: ['Do the tiny version today.', 'Ask what got in the way, as you would ask a friend.', 'Make it smaller, if it keeps failing.'],
        donts: ['Wait for Monday.', 'Do double to make up for it.', 'Decide what kind of person you are from one bad week.'],
      },
      {
        heading: 'When to stop',
        text: ['You are allowed to drop a goal that isn\'t yours any more. Decide it on a good day, and not in the middle of a bad one.'],
      },
    ],
    sources: [
      { name: 'Gollwitzer and Sheeran (2006), on plans that say when and where', url: 'https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes' },
      { name: 'Harkin and others (2016), on checking your progress', url: 'https://pubmed.ncbi.nlm.nih.gov/26479070/' },
    ],
    module: 'thinking/goals',
  },
  {
    id: 'maths-makes-you-panic',
    icon: 'sliders',
    title: 'Maths makes you panic? It doesn\'t mean that you\'re bad at it',
    summary: 'In a study of schoolchildren, most of the ones who were scared of maths did fine in the tests. What goes wrong, and what to try.',
    also: 'maths anxiety math anxiety numbers scared of maths hate maths cannot do maths exam gcse maths dyscalculia',
    spaces: ['skills'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'It has a name',
        text: ['Maths anxiety is a tight, sick or blank feeling when you have to do something with numbers. It can come in a lesson, in a test, or when it\'s your turn to split the bill.'],
      },
      {
        heading: 'It isn\'t the same as being bad at maths',
        text: ['Researchers at Cambridge tested children who had a lot of it. More than three out of four of them had normal or high marks. Teachers often miss it, because the marks look fine.'],
      },
      {
        heading: 'Why it matters',
        text: ['It goes round in a circle. You panic, so you do worse than you could. Then you have a bad mark to panic about. Many people start to keep away from maths, and get less practice than everybody else.'],
      },
      {
        heading: 'Things to try',
        list: [
          'Go back to something that you can do, and start there. Ten easy ones warm you up.',
          'Do a little, often. Ten minutes a day is easier to begin than an hour on Sunday.',
          'Look at one that\'s worked out already, and say why each step is there.',
          'In a test, do the ones you know first.',
          'Gone blank? Put the pen down, breathe out slowly three times, and write down what the question gives you.',
        ],
      },
      {
        heading: 'Tell somebody',
        text: ['Say it to your teacher like this: "I panic in maths, even when I know it. Can I see an example before I have a go?" If numbers have always been much harder for you than everything else, ask about dyscalculia too.'],
      },
      {
        heading: 'Out of school',
        text: ['The National Numeracy Challenge is free, and nobody sees how you do. It uses prices, recipes and pay, and it starts at your level.'],
      },
    ],
    sources: [
      { name: 'University of Cambridge: Where maths anxiety comes from', url: 'https://www.cam.ac.uk/research/news/report-examines-origins-and-nature-of-maths-anxiety' },
      { name: 'University of Cambridge: Understanding more about maths anxiety', url: 'https://www.cne.psychol.cam.ac.uk/understanding-more-about-maths-anxiety' },
      { name: 'National Numeracy', url: 'https://www.nationalnumeracy.org.uk/' },
    ],
    module: 'study/revision',
    game: 'numbers',
  },
];
