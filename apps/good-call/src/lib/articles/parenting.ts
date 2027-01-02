// Articles for Parenting. Facts read from their sources on the day in `checked`.

import type { Article } from './types';

const day = '2026-12-31';

export const parenting: Article[] = [
  {
    id: 'when-your-teenager-worries',
    icon: 'cloud',
    title: 'When your teenager won\'t tell you what\'s wrong',
    summary: 'Moods come and go. Worry that stops them from living their life is different. Here is how to tell, and how to get them talking.',
    spaces: ['parenting'],
    minAge: 18,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What is usual, and what isn\'t',
        text: ['Nerves before an exam, a slammed door, a day in bed: most of it passes. It is time to act when a worry is very strong or keeps getting worse, or when it stops them from doing what they used to enjoy.'],
        list: ['They have stopped seeing friends, or going to school.', 'They are sleeping or eating very differently.', 'They are tearful, hopeless or angry most days.', 'They keep expecting the worst.'],
      },
      {
        heading: 'Pick your moment',
        text: ['Talk in the car, over the washing-up, or on a walk. It is easier when nobody has to look at anybody.', 'Try "You don\'t seem like yourself, and I wondered what is going on." It leaves room. "Are you being bullied?" only lets them say no.'],
      },
      {
        heading: 'When they do talk',
        dos: ['Assume that they had a reason for what they did.', 'Ask what they think would help.', 'Thank them for telling you.'],
        donts: ['Don\'t fix it in the first five minutes.', 'Don\'t say that it is nothing. It isn\'t nothing to them.', 'Don\'t answer "I hate you" with a row. It is rarely about you.'],
      },
      {
        heading: 'Save your battles',
        text: ['If all they ever hear is nagging, they stop listening. Let the clothes and the bedroom go for now, so that you are still talking when it matters.'],
      },
      {
        heading: 'Getting help',
        text: ['Speak to a doctor, or to someone at school. You can go without them at first. Both can put you in touch with children and young people\'s mental health services.', 'If they are hurting themselves, or you think that they might, get help today: call 111, or 999 if they are in danger now.'],
      },
      {
        heading: 'And you',
        text: ['It is frightening to watch, and it doesn\'t mean that you have failed. Talk to someone yourself. They will notice that you do.'],
      },
    ],
    sources: [
      { name: 'NHS: Anxiety in children', url: 'https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/anxiety-in-children/' },
      { name: 'NHS: Worried about your teenager?', url: 'https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/worried-about-your-teenager/' },
      { name: 'NHS: Talking to your teenager', url: 'https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/talk-to-your-teenager/' },
    ],
  },
  {
    id: 'first-phone',
    icon: 'phone',
    title: 'A first phone: what to agree before you hand it over',
    summary: 'Most children get a smartphone around the move to secondary school. You don\'t have to be first, and a short agreement now saves a lot of arguments later.',
    spaces: ['parenting'],
    minAge: 18,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What other families do',
        text: ['Ofcom found that 56% of 10-year-olds have a smartphone, and 83% of 11-year-olds. So "everyone has one" is close to true at 11, but not at 10.'],
      },
      {
        heading: 'What the government says',
        list: [
          'On 17 December 2026 it said it will consult on advice that children of primary school age or younger shouldn\'t have a smartphone.',
          'Advice on screens for ages 5 to 18 is due in the New Year.',
          'Since September 2026, schools in England are expected to stop phones being used during the school day. Ask what yours does before you buy one.',
          'Draft rules would keep social media accounts for people of 16 and over from 26 May 2027. Parliament hasn\'t approved them yet.',
        ],
      },
      {
        heading: 'There is a middle step',
        text: ['If the reason is the walk to school, a phone that only calls and texts does that job. You can move up later. Going back is much harder.'],
      },
      {
        heading: 'Agree these first, together',
        list: [
          'Where it sleeps. Outside the bedroom is easiest if it starts that way.',
          'When it is put away for everyone, adults too, such as at meals.',
          'Who says yes to a new app.',
          'What happens if it breaks or gets lost.',
          'What to do if something upsetting comes up. "Show me, and you won\'t lose your phone."',
        ],
      },
      {
        heading: 'Set it up',
        dos: ['Give their real age on every account. Some protections for under-18s only work if you do.', 'Turn location off for apps that don\'t need it.', 'Do the settings with them, so they know what is on and why.'],
        donts: ['Don\'t check it in secret. If you are going to look, say so.', 'Don\'t count on filters alone. Children tell you about problems when it feels safe to.'],
      },
    ],
    sources: [
      { name: 'Ofcom: Our latest look at UK children\'s media lives', url: 'https://www.ofcom.org.uk/online-safety/protecting-children/younger-phone-owners-the-rise-of-ai-and-consumption-over-creation-our-latest-look-at-uk-childrens-media-lives' },
      { name: 'GOV.UK: Young people in the Plan for Britain', url: 'https://www.gov.uk/government/news/reclaiming-childhood-young-people-at-heart-of-governments-plan-for-britain' },
      { name: 'GOV.UK: Mobile phones in schools', url: 'https://www.gov.uk/government/publications/mobile-phones-in-schools' },
      { name: 'GOV.UK: Raising the age of access to social media', url: 'https://www.gov.uk/government/publications/raising-the-age-of-access-to-social-media-explanatory-memorandum' },
      { name: 'ICO: Location settings', url: 'https://ico.org.uk/switched-on-to-privacy/choosing-settings/location-settings/' },
    ],
  },
  {
    id: 'help-with-childcare-costs',
    icon: 'family',
    title: 'Help with childcare costs in England',
    summary: 'Working parents can get 30 free hours a week from nine months old. Whether or not you work, every 3 and 4-year-old can get 15.',
    spaces: ['parenting', 'money'],
    minAge: 18,
    published: day,
    checked: day,
    parts: [
      {
        heading: '30 hours for working parents',
        text: [
          'It covers children from nine months to four years old, for 38 weeks a year. Some places let you take fewer hours over more weeks.',
          'You need to earn at least £203.36 a week if you are 21 or over, £173.60 at 18 to 20, or £128 if you are under 18 or an apprentice. If you have a partner, so do they. Neither of you can expect to earn more than £100,000 in the tax year.',
        ],
      },
      {
        heading: 'Without the work rule',
        list: ['All 3 and 4-year-olds: 15 hours a week, for 38 weeks.', 'Some 2-year-olds: 15 hours, if you get certain benefits. Ask your council.'],
      },
      {
        heading: 'Tax-Free Childcare',
        text: [
          'For every £8 you pay in, the government adds £2, up to £500 every three months for each child. For a disabled child, it is up to £1,000. It covers children up to 11, or 16 if they are disabled. You can use it for clubs after school and in the holidays too.',
          'You can have it as well as the free hours, but not with Universal Credit. Universal Credit has its own help with childcare. Compare the two before you change anything.',
        ],
      },
      {
        heading: 'Dates that catch people out',
        list: [
          'For hours that start in April, apply by 31 March. For September, by 31 August. For January, by 31 December.',
          'Sign in every three months to confirm your details. If you forget, it can stop.',
        ],
      },
      {
        heading: 'Extra charges',
        text: ['A nursery can ask you to pay for meals, nappies or trips. For the free hours, you don\'t have to say yes. They should agree something else, such as bringing your own. If they won\'t, tell your council.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Free childcare if you are working', url: 'https://www.gov.uk/free-childcare-if-working' },
      { name: 'GOV.UK: Tax-Free Childcare', url: 'https://www.gov.uk/tax-free-childcare' },
    ],
  },
  {
    id: 'help-with-food',
    icon: 'bottle',
    title: 'Help with food: school meals, milk, fruit and vitamins',
    summary: 'Since September 2026, every child in England whose family gets Universal Credit can have free school meals. You still have to apply.',
    spaces: ['parenting', 'money'],
    minAge: 18,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Free school meals',
        list: [
          'Your child can have them if you get Universal Credit, whatever you earn. Before September 2026 there was an income limit.',
          'Some other benefits count too.',
          'All children in reception, year 1 and year 2 at a government-funded school get them already.',
          'If you can\'t claim benefits because of your immigration status, ask the school or council. Your child may still qualify.',
        ],
        after: 'Apply through your council on GOV.UK. If your child is in the first three years, tell them about your benefits anyway, because the school can get extra money.',
      },
      {
        heading: 'In the holidays',
        text: ['A child who qualifies for free school meals can also join the Holiday Activity and Food Programme. Ask your council what is on near you.'],
      },
      {
        heading: 'Healthy Start',
        text: [
          'This is for you if you are more than 10 weeks pregnant or have a child under 4, get Universal Credit, and take home £408 or less a month from work. If you are under 18 and pregnant, you don\'t need to get any benefits.',
          'You get a card with money added every four weeks. It buys milk, fruit, vegetables, pulses and infant formula, and you can collect free vitamins with it.',
        ],
      },
      {
        heading: 'How to apply',
        list: ['Online: search for Healthy Start on the NHS website.', 'If you are under 18 or get Pension Credit: ring 0300 330 7010.', 'In Scotland: apply for Best Start Foods instead.'],
      },
      {
        heading: 'If you need food today',
        text: ['Ask your council, your child\'s school or Citizens Advice. They can point you to a food bank or emergency help. They are asked every day, and no one will think less of you.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Apply for free school meals', url: 'https://www.gov.uk/apply-free-school-meals' },
      { name: 'NHS: Healthy Start', url: 'https://www.healthystart.nhs.uk/' },
      { name: 'NHS: Healthy Start, how to apply', url: 'https://www.healthystart.nhs.uk/how-to-apply/' },
    ],
    module: 'budgeting/planning',
  },
  {
    id: 'reading-together',
    icon: 'heart',
    title: 'Reading together: ten minutes that do a lot',
    summary: 'Reading with a child helps with language, attention and feelings, from babies to the early teens. It also counts if the reader is tired and does the voices badly.',
    spaces: ['parenting'],
    minAge: 18,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What it does',
        text: ['The charity BookTrust and the Open University looked at the research on children and reading. They found that children who read, and are read to:'],
        list: ['learn to talk, read and write more easily', 'pay attention for longer', 'understand other people\'s feelings better, above all through stories', 'feel closer to the person reading with them'],
      },
      {
        heading: 'If your child is little',
        dos: ['Let them turn the pages and stop where they like.', 'Read the same book again. They ask for it because they know what comes next.', 'Talk about the pictures. You don\'t have to read every word.', 'Use the language you speak best.'],
      },
      {
        heading: 'If your child is older',
        dos: ['Let them choose. Comics, football books and recipes all count.', 'Keep reading to them after they can do it alone, if they still like it.', 'Read your own book in the same room.'],
        donts: ['Don\'t turn it into a test.', 'Don\'t take it away as a punishment, or make it one.'],
      },
      {
        heading: 'If reading is hard for you',
        text: ['Tell the story from the pictures, or listen to an audiobook together. Your child gets your time and the words, and that is what matters. If you would like help with your own reading, a charity called Read Easy has local groups of volunteers who teach adults.'],
      },
      {
        heading: 'It can be free',
        text: ['Your local library lends books, and many lend audiobooks for a phone too. Ask at your school about swapping books with other families.'],
      },
    ],
    sources: [
      { name: 'BookTrust: The benefits of reading', url: 'https://www.booktrust.org.uk/what-we-do/impact-and-research/Research/the-benefits-of-reading/' },
      { name: 'Read Easy: Learn to read', url: 'https://readeasy.org.uk/' },
    ],
  },
  {
    id: 'missing-school',
    icon: 'calendar',
    title: 'Missing school in England: what is allowed, and what a fine costs',
    summary: 'A child can only miss school if they are too ill or the school has agreed first. If your child doesn\'t want to go, ask for help before it becomes a pattern.',
    spaces: ['parenting'],
    minAge: 18,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What is allowed',
        text: ['Your child can be off if they are too ill to go in, or if the school said yes in advance. Schools can agree to a day off in exceptional circumstances. A holiday isn\'t usually one of them.'],
      },
      {
        heading: 'What a fine costs',
        list: [
          'The first: £80 for each parent if you pay within 21 days, or £160 after that.',
          'A second within three years, for the same child: £160.',
          'After two fines in three years there are no more fines, but you could be taken to court.',
        ],
      },
      {
        heading: 'If your child won\'t go',
        text: ['There is usually a reason. It can be a friendship, a lesson, noise, worry or something at home. Schools and councils have to deal with attendance, but they can also help you.'],
        dos: ['Ask "What is the hardest part of the day?" It is easier to answer than "Why?"', 'Email the school early, and say what you have noticed.', 'Ask for a meeting and a plan, with one named person.', 'If you think they may need extra support to learn, ask for the SENCO.'],
        donts: ['Don\'t wait until the letters start.', 'Don\'t say they are ill if they aren\'t. It hides the reason.'],
      },
      {
        heading: 'If they are ill for a long time',
        text: ['Extra support is there for a child who can\'t go to school because of their health. Ask the school and your council what they can arrange.'],
      },
      {
        heading: 'Outside England',
        text: ['Scotland, Wales and Northern Ireland have their own rules.'],
      },
    ],
    sources: [{ name: 'GOV.UK: School attendance and absence', url: 'https://www.gov.uk/school-attendance-absence' }],
  },
  {
    id: 'screens-under-five',
    icon: 'play',
    title: 'Screens under five: what the new guidance says',
    summary: 'For two to five-year-olds, aim for no more than an hour a day. Under two, keep screens for things you do together.',
    spaces: ['parenting'],
    minAge: 18,
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'The short version',
        text: ['In March 2026 the government published its first screen time guidance for parents of under-fives in England. It was written with parents and an expert panel, and it says avoiding screens altogether isn\'t realistic for most families.'],
        list: [
          'Under two: avoid screens, except for things you share and talk about together.',
          'Two to five: aim for no more than one hour a day.',
          'Keep screens away from mealtimes and the hour before bed.',
          'Choose slow programmes made for their age, not fast clips made for social media.',
        ],
      },
      {
        heading: 'Watching together matters',
        text: ['Talking about what is on the screen is linked to better development than watching alone. Ask what might happen next, or name what you both see.'],
      },
      {
        heading: 'Small swaps to try',
        dos: ['A story in place of a programme before bed.', 'A simple game at the table, such as I spy.', 'Put your own phone away at the same time.'],
        donts: ['Don\'t try to change everything in one day.', 'Don\'t feel you have failed after a hard day with more screen time than you planned.'],
      },
      {
        heading: 'If your child uses a screen to communicate or learn',
        text: ['The guidance says these limits shouldn\'t apply in the same way to screens used as assistive technology by children with special educational needs or disabilities.'],
      },
    ],
    sources: [
      { name: 'Education Hub, GOV.UK: advice for parents on screen time for young children', url: 'https://educationhub.blog.gov.uk/2026/03/new-advice-for-parents-on-screen-time-for-young-children/' },
    ],
    module: 'parent-toddler/growing',
  },
  {
    id: 'talking-toys',
    icon: 'message',
    title: 'Talking toys with AI: what to check before you buy',
    summary: 'Avoid them for under-fives. For older children, check who made it, what it records and what you can control, and use it together.',
    spaces: ['parenting'],
    minAge: 18,
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'What is different about them',
        text: [
          'A toy with a chatbot inside listens, sends what your child says over the internet and makes up a new answer each time. That isn\'t the same as a toy that plays recorded phrases. Its answers can be wrong, and they can change as a conversation goes on.',
          'In November 2026, tests in the UK found some of these toys could give answers that weren\'t suitable for children. They aren\'t banned. The product safety regulator is looking into them.',
        ],
      },
      {
        heading: 'Before you buy',
        list: [
          'Is there a maker you can find, with a UK address and a UKCA or CE mark?',
          'What age is the chatbot itself for? It can be older than the age on the box.',
          'What does it record, where is it kept, and can you delete it?',
          'Can you turn the microphone off, or use the toy without the internet?',
          'Is there an app where a parent can set limits and read the conversations?',
          'Is there a subscription to pay later?',
        ],
      },
      {
        heading: 'If you do have one',
        dos: ['Set it up yourself, with as little information as possible.', 'Keep it in a room you share.', 'Explain that it is a computer program, not a friend, and that it can be wrong.'],
        donts: ['Don\'t leave it in a bedroom overnight.', 'Don\'t let your child give it their full name, school, address or secrets.'],
      },
      {
        heading: 'If it says something worrying',
        text: ['Turn it off. Tell your child they did the right thing by telling you. Write down what it said, and contact the shop and the maker. You can report an unsafe product to Trading Standards through Citizens Advice.'],
      },
    ],
    sources: [{ name: 'Parent Zone: AI chatbot toys, what to check before you buy', url: 'https://parentzone.org.uk/article/ai-chatbot-toys-what-check-you-buy' }],
    module: 'parent-preschool/growing',
  },
  {
    id: 'toddler-tantrums',
    icon: 'feeling',
    title: 'When a toddler loses it: what helps, and what to avoid',
    summary: 'Tantrums are normal and they pass. Staying calm and keeping to what you said helps more than anything clever.',
    spaces: ['parenting'],
    minAge: 18,
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'Why they happen',
        text: ['Tantrums usually start at around 18 months. Toddlers have big feelings and not enough words. By the age of four, tantrums are far less common.'],
      },
      {
        heading: 'In the moment',
        dos: [
          'Check the simple things first: tired, hungry, too much going on.',
          'Try a distraction early, such as something out of the window.',
          'Stay calm and wait. Ignore the people looking.',
          'Name the feeling: "I know you are angry that we have to go."',
        ],
        donts: [
          'Don\'t shout back. It doesn\'t end the tantrum.',
          'Don\'t change a no into a yes to make it stop.',
          'Don\'t bribe with sweets.',
          'Don\'t hit, bite or kick back. It teaches that hurting is allowed.',
        ],
      },
      {
        heading: 'Afterwards',
        text: ['Give them a cuddle, and notice the good moments out loud. Children learn most from what gets your attention.'],
      },
      {
        heading: 'When to ask for help',
        text: ['If you are worried about how your child behaves, talk to your health visitor or GP. Coram Family Lives has a free helpline on 0808 800 2222. Asking is a sign of a good parent, not a bad one.'],
      },
    ],
    sources: [{ name: 'NHS: Temper tantrums', url: 'https://www.nhs.uk/baby/babys-development/behaviour/temper-tantrums/' }],
    module: 'parent-toddler/feelings',
  },
  {
    id: 'baby-monitors',
    icon: 'video',
    title: 'Baby monitors: what they can and can\'t do',
    summary: 'A monitor can give you peace of mind. There is no research showing that one prevents sudden infant death, so safer sleep still comes first.',
    spaces: ['parenting'],
    minAge: 18,
    published: '2026-12-30',
    checked: '2026-12-30',
    // Infant safety: waits for a specialist to review it.
    draft: true,
    parts: [
      {
        heading: 'What the evidence says',
        text: ['The Lullaby Trust says there is no research showing that monitors help prevent sudden infant death syndrome (SIDS). It recommends staying in the same room as your baby while they sleep for the first six months, day and night.'],
      },
      {
        heading: 'If you choose a movement monitor',
        list: [
          'Look for one classed as a medical device, with a CE or UKCA mark. Many are sold only as "reassurance" monitors.',
          'They don\'t work reliably if you share a bed with your baby, because they pick up your movement.',
          'More detail, such as heart rate, can add to worry rather than ease it.',
        ],
      },
      {
        heading: 'Know what you would do',
        text: ['Read what to do if the alarm sounds before you use it, and share it with anyone who looks after your baby. If a baby doesn\'t respond, call 999.'],
      },
    ],
    sources: [{ name: 'The Lullaby Trust: Baby monitors', url: 'https://www.lullabytrust.org.uk/baby-safety/baby-product-information/baby-monitors/' }],
    module: 'parent-newborn/safety',
  },
];
