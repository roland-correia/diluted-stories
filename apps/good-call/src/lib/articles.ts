// Articles: short reads for the spaces (src/lib/spaces.ts), on the website and in the app.
//
// Every fact comes from the sources listed under it, read on the day in `checked`.
// Written in our own words. A `draft` article is never published: it waits for a
// specialist to review it first (infant safety, health, anything that could do harm if wrong).
// To add one: write it here, list its sources, and set `checked` to today.

import type { IconId } from './module-icons';
import type { SpaceId } from './spaces';

export interface Part {
  heading: string;
  text?: string[];
  list?: string[];
  /** Two short lists, side by side in meaning: what helps, and what to avoid. */
  dos?: string[];
  donts?: string[];
}

export interface Article {
  id: string;
  /** Its picture in a list, on its space's colour (src/lib/module-icons.ts). */
  icon: IconId;
  title: string;
  /** One or two sentences: the whole point, for people who read no further. */
  summary: string;
  spaces: SpaceId[];
  minAge: number;
  published: string;
  checked: string;
  parts: Part[];
  sources: { name: string; url: string }[];
  /** A module to go on to: its key in src/lib/site.ts. */
  module?: string;
  draft?: boolean;
  /** Also leads to the games (src/lib/games). */
  games?: boolean;
}

const today = '2026-12-30';

const all: Article[] = [
  // ------------------------------------------------------------ work
  {
    id: 'disability-confident-badge',
    icon: 'tick',
    title: 'What a Disability Confident badge tells you, and what it does not',
    summary: 'The badge shows an employer has signed up to a government scheme. It is a reason to ask good questions, not a promise about the job.',
    spaces: ['work', 'equality'],
    minAge: 13,
    published: today,
    checked: today,
    parts: [
      {
        heading: 'What the badge means',
        text: [
          'Disability Confident is a government scheme for employers in England, Scotland and Wales. Employers who join agree to recruit fairly, make reasonable adjustments and support disabled staff. They also agree to offer interviews to disabled people who meet the minimum criteria for the job.',
          'There are three levels. At the first, an employer makes commitments and picks at least one action. At the second, it assesses itself. Only the third is checked by someone outside the organisation.',
        ],
      },
      {
        heading: 'What is changing',
        text: [
          'The scheme is being reformed because disabled people said it was not clear what the badge meant. The changes start on 1 April 2027 and arrive in stages, as each employer renews.',
          'The levels will be called Foundation, Practitioner and Champion. Employers at the second level will write a progress statement every year, and checks at the third level will be stronger.',
          'The government says plainly that the badge does not guarantee every disabled person the same experience.',
        ],
      },
      {
        heading: 'Questions worth asking an employer',
        list: [
          'Which level are you, and when did you last renew?',
          'How do I ask for an adjustment at the interview, and who sees my request?',
          'What adjustments have you made for people in this team?',
          'Who would I talk to if an adjustment was not working?',
        ],
      },
      {
        heading: 'If it does not match what happened to you',
        text: ['GOV.UK lists the employers that have joined, and explains how to raise a problem with one. Your rights under the Equality Act apply to every employer in England, Scotland and Wales, with or without a badge. Northern Ireland has its own disability discrimination law.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Disability Confident reform launch pack', url: 'https://www.gov.uk/government/publications/disability-confident-reform/disability-confident-reform-launch-pack' },
      { name: 'GOV.UK: Disability Confident employer scheme', url: 'https://www.gov.uk/government/collections/disability-confident-campaign' },
    ],
    module: 'interview/tricky',
  },
  {
    id: 'adjustments-and-access-to-work',
    icon: 'sliders',
    title: 'Adjustments and Access to Work: what you can ask for',
    summary: 'Your employer must make reasonable adjustments. Access to Work is a separate grant that can pay for more. You can ask for both.',
    spaces: ['work', 'equality'],
    minAge: 16,
    published: today,
    checked: today,
    parts: [
      {
        heading: 'Reasonable adjustments',
        text: [
          'If you are disabled, an employer has to make reasonable adjustments so you are not at a disadvantage. That can mean different hours, a piece of equipment, or changing how an interview or test is run. It applies when you are applying as well as once you have the job.',
        ],
      },
      {
        heading: 'Access to Work',
        text: [
          'Access to Work is a government grant for people in England, Scotland and Wales who have a disability or health condition and are in work or about to start. It does not have to be paid back, and it does not affect your other benefits. Northern Ireland has its own scheme.',
          'It can help pay for things your employer does not have to provide. It cannot be used for the reasonable adjustments your employer must make.',
        ],
        list: [
          'Special equipment and software',
          'A support worker, such as a British Sign Language interpreter or a job coach',
          'Travel to and from work, if you cannot use public transport',
          'Communication support at a job interview',
          'Support with your mental health at work',
        ],
      },
      {
        heading: 'What an employer can ask about your health',
        text: ['An employer who is recruiting can only ask about your health or disability for certain reasons. These include finding out if you need adjustments for the interview, or if you can do something that is essential to the job. If a question surprises you, it is fine to ask why they need to know.'],
      },
      {
        heading: 'Words you can use',
        list: [
          'To do my best at interview, I need the questions in writing. Could you arrange that?',
          'I am disabled and I would like to talk about adjustments before I start. Who is the best person?',
        ],
      },
    ],
    sources: [
      { name: 'GOV.UK: Access to Work', url: 'https://www.gov.uk/access-to-work' },
      { name: 'GOV.UK: Reasonable adjustments for workers with disabilities', url: 'https://www.gov.uk/reasonable-adjustments-for-disabled-workers' },
      { name: 'GOV.UK: Disability rights in employment', url: 'https://www.gov.uk/rights-disabled-person/employment' },
    ],
    module: 'interview/tricky',
  },
  {
    id: 'is-this-job-real',
    icon: 'work',
    title: 'Is this job real? Check before you apply',
    summary: 'Job scams copy real companies. A few minutes of checking protects your money, your documents and your bank account.',
    spaces: ['work', 'money'],
    minAge: 13,
    published: today,
    checked: today,
    parts: [
      {
        heading: 'Signs to slow down for',
        list: [
          'You are offered the job without a proper interview.',
          'You are asked to pay for a background check, training or equipment.',
          'The pay is high for easy work, such as liking videos or rating products.',
          'They want your bank details or passport before there is a contract.',
          'They only use a messaging app, and the email address does not match the company.',
          'You are asked to receive money or parcels and pass them on.',
        ],
      },
      {
        heading: 'How to check',
        dos: [
          "Find the job on the employer's own website. Type the address yourself.",
          'Ring the company on a number from its website and ask if the job is real.',
          'Ask for the contract in writing before you send any documents.',
        ],
        donts: ['Do not pay to get a job.', 'Do not let anyone move money through your account.', 'Do not carry on in a chat app because it feels friendly.'],
      },
      {
        heading: 'Why passing on money is serious',
        text: ['Moving money for someone else can be money laundering, even if you did not know where it came from. Your account can be closed, and it can lead to prison. If it has already happened, stop, and tell your bank.'],
      },
      {
        heading: 'Where to report it',
        text: ['Report a fake job to JobsAware. If you lost money, call your bank first, then Report Fraud on 0300 123 2040, or Police Scotland on 101.'],
      },
    ],
    sources: [
      { name: 'JobsAware', url: 'https://www.jobsaware.co.uk/' },
      { name: 'Stop! Think Fraud: how to spot fraud', url: 'https://stopthinkfraud.campaign.gov.uk/how-to-spot-fraud/' },
    ],
    module: 'earning/jobs',
  },

  {
    id: 'practice-for-tests',
    icon: 'checklist',
    title: "What practice can do for employers' tests, and what it can't",
    summary: 'Practising the real kind of question helps. General brain training mostly makes you better at brain training. Here is what the research supports, and how our games use it.',
    spaces: ['work'],
    minAge: 13,
    published: today,
    checked: today,
    parts: [
      {
        heading: 'Practise the real thing',
        text: [
          'A large review of brain-training studies found that people get better at the exercises they practise. There was less evidence that they improve at similar tasks, and very little that it helps in everyday life.',
          "So our games copy the real tasks: the questions in employers' tests, checking records, planning a rota, sorting an inbox, answering a customer and building an interview answer. A better score here means you are better at this kind of question. It does not mean you are cleverer, and it does not predict how you will do at work.",
        ],
      },
      {
        heading: 'You do not need hundreds of tests',
        text: ['Researchers put together 122 studies of people who took the same kind of ability test more than once. Scores went up with practice, but there were no more gains after the third time. Getting used to the questions is useful. After that, spend the time on what you keep getting wrong.'],
      },
      {
        heading: 'What helps it stick',
        list: [
          'Test yourself, and spread it out. A review of ten ways to study rated these two the most useful.',
          'Read the explanation. Across 40 studies of learning on a computer, explaining the answer helped more than giving the right answer. Only being told "right" or "wrong" made almost no difference.',
          'Mix the types. In a trial with 54 maths classes, pupils whose practice mixed different kinds of question scored 61% in a surprise test a month later. Those who did one kind at a time scored 38%.',
        ],
      },
      {
        heading: 'How the games use this',
        list: [
          'Every answer is explained, including the wrong ones.',
          'Something you miss comes back the next day. Something you know comes back after a longer and longer gap.',
          'The daily mix is five questions of different kinds. A missed day costs nothing.',
          'The clock is off unless you turn it on. Nobody is ranked, and your results stay on your device.',
        ],
      },
      {
        heading: 'Before a real test',
        dos: [
          "Do the employer's own practice questions first. They show you the format.",
          'Check whether you can use a calculator, and whether you can go back to a question.',
          'Ask for adjustments, such as extra time, as soon as you are invited. Disabled candidates can ask for these.',
          'If you are stuck on a question, make your best guess and move on.',
        ],
        donts: ['Do not leave it all to the night before.', 'Do not use leaked questions, or ask someone else to take the test for you.'],
      },
    ],
    sources: [
      { name: 'Simons and others (2016), a review of brain training: summary by the Association for Psychological Science', url: 'https://www.psychologicalscience.org/publications/brain-training.html' },
      { name: 'Scharfen, Peters and Holling (2018), Retest effects in cognitive ability tests', url: 'https://ideas.repec.org/a/eee/intell/v67y2018icp44-66.html' },
      { name: 'Dunlosky and others (2013), a review of ten learning techniques', url: 'https://scholars.duke.edu/publication/954654' },
      { name: 'Van der Kleij, Feskens and Eggen (2015), Effects of feedback in computer-based learning', url: 'https://eric.ed.gov/?id=EJ1081708' },
      { name: 'Rohrer and others (2019), a trial of mixed practice in maths', url: 'https://eric.ed.gov/?id=ED595322' },
      { name: 'National Careers Service: Psychometric tests', url: 'https://nationalcareers.service.gov.uk/careers-advice/how-to-prepare-for-psychometric-tests/' },
    ],
    module: 'work-tests/tests',
    games: true,
  },

  // ------------------------------------------------------------ money
  {
    id: 'why-anyone-can-be-scammed',
    icon: 'hook',
    title: 'Why anyone can be scammed',
    summary: 'Scams work on feelings, not on intelligence. Once you know the feeling they are pushing, the trick is easier to see.',
    spaces: ['money'],
    minAge: 13,
    published: today,
    checked: today,
    parts: [
      {
        heading: 'What scammers push on',
        list: [
          'Hurry. "Your account closes in ten minutes." There is no time to think, and that is the point.',
          'Fear. A fine, a crime, a child in trouble.',
          'Trust. A bank, the police, a famous face, or a friend whose account was taken over.',
          'Hope. A job, a partner, a win, a way out of debt.',
          'Secrecy. "Do not tell anyone, not even your bank."',
        ],
      },
      {
        heading: 'One habit that beats most of them',
        text: ['Stop, and check another way. Close the message or put the phone down. Then contact the bank, the company or the person yourself, using a number or website you already know. Anyone genuine will understand.'],
      },
      {
        heading: 'Why learning the tricks helps',
        text: ['Researchers have tested showing people common tricks before they meet them. A review of 42 studies found a small, steady gain: people got better at telling false information from true, and trusted true information a little more, not less. Those studies looked at false information in general, not only scams, but it is the same idea behind our Scams modules and the scam library.'],
      },
      {
        heading: 'If someone you know was caught',
        dos: ['Say "I am glad you told me."', 'Help them ring the bank straight away.'],
        donts: ['Do not ask how they could fall for it.', 'Do not take over their money or their phone without asking.'],
      },
    ],
    sources: [
      { name: 'Stop! Think Fraud: how to spot fraud', url: 'https://stopthinkfraud.campaign.gov.uk/how-to-spot-fraud/' },
      { name: 'Journal of Medical Internet Research, 2023: psychological inoculation, a meta-analysis', url: 'https://www.jmir.org/2023/1/e49255' },
    ],
    module: 'scams/tricks',
  },
  {
    id: 'first-hour-after-a-scam',
    icon: 'clock',
    title: 'If you have just been scammed: what to do first',
    summary: 'Call your bank now, on 159 or the number on your card. Then change your passwords, and then report it.',
    spaces: ['money'],
    minAge: 13,
    published: today,
    checked: today,
    parts: [
      {
        heading: 'Straight away',
        list: [
          'Call your bank. For most UK banks you can dial 159, which takes you to your bank safely.',
          'Stop talking to the person. Do not warn them.',
          'If they were on your computer or phone, turn off its internet connection.',
          'Change the password on your email first, then your bank and anything that shared the same password.',
        ],
      },
      {
        heading: 'Getting your money back',
        text: [
          'If you were tricked into sending a bank transfer from one UK account to another, your bank has to consider paying you back. The rule started on 7 October 2024. It covers up to £85,000, and you have 13 months from the last payment to claim.',
          'Most claims should be settled within five working days, though a bank can take up to 35 if it needs more information. A bank can keep back up to £100, but not if you are vulnerable. If you paid by card, ask the bank about getting the payment reversed.',
        ],
      },
      {
        heading: 'Report it',
        list: [
          'In England, Wales or Northern Ireland: Report Fraud, online or on 0300 123 2040.',
          'In Scotland: Police Scotland on 101.',
          'Forward a scam text to 7726, and a scam email to report@phishing.gov.uk.',
        ],
      },
      {
        heading: 'Watch for the second scam',
        text: ['People who have lost money are often contacted again by someone offering to get it back for a fee. That is the same scam with a new face. Nobody genuine calls out of the blue to do this.'],
      },
      {
        heading: 'Be kind to yourself',
        text: ['Feeling ashamed is common, and it is not your fault. Victim Support is free on 08 08 16 89 111, day or night, whether or not you have told the police.'],
      },
    ],
    sources: [
      { name: 'Stop! Think Fraud: reporting fraud', url: 'https://stopthinkfraud.campaign.gov.uk/reporting-fraud/' },
      { name: 'Payment Systems Regulator: refunds for authorised push payment scams', url: 'https://www.psr.org.uk/our-work/app-scams/' },
      { name: 'Stop Scams UK: 159', url: 'https://stopscamsuk.org.uk/159' },
      { name: 'Age UK: AI scams', url: 'https://www.ageuk.org.uk/information-advice/money-legal/scams-fraud/ai-scams/' },
      { name: 'Victim Support', url: 'https://www.victimsupport.org.uk/' },
    ],
    module: 'scams/help',
  },
  {
    id: 'ai-voices-and-faces',
    icon: 'sparkle',
    title: 'AI voices and faces: check the request, not the picture',
    summary: 'Fakes can now look and sound perfect. So stop looking for mistakes, and look at what you are being asked to do.',
    spaces: ['money', 'relationships'],
    minAge: 13,
    published: today,
    checked: today,
    parts: [
      {
        heading: 'What has changed',
        text: [
          'It used to be good advice to ask someone on a video call to turn their head or wave a hand. Age UK now warns that fakes can pass those tests. Spelling mistakes have mostly gone from scam messages too.',
          'That means seeing or hearing someone no longer proves who they are.',
        ],
      },
      {
        heading: 'What still works',
        list: [
          'Look at the request. Money, codes, passwords and secrecy are the warning signs, however real the person seems.',
          'Hang up and ring back on a number you already have.',
          'Agree a family safe word, and ask for it if a call feels wrong.',
          'Be wary of any investment sold by a famous face online. Check the firm with the Financial Conduct Authority first.',
        ],
      },
      {
        heading: 'Protect your own voice and face',
        text: ['Scammers can copy people from what they post. Think about who can see your videos. If your bank uses your voice to log you in and that worries you, you can ask it to turn that off.'],
      },
    ],
    sources: [
      { name: 'Age UK: AI scams', url: 'https://www.ageuk.org.uk/information-advice/money-legal/scams-fraud/ai-scams/' },
      { name: 'Financial Conduct Authority: ScamSmart', url: 'https://www.fca.org.uk/scamsmart' },
    ],
    module: 'scams/impostors',
  },

  // ------------------------------------------------------------ parenting
  {
    id: 'screens-under-five',
    icon: 'phone',
    title: 'Screens under five: what the new guidance says',
    summary: 'For two to five year olds, aim for no more than an hour a day. Under two, keep screens for things you do together.',
    spaces: ['parenting'],
    minAge: 18,
    published: today,
    checked: today,
    parts: [
      {
        heading: 'The short version',
        text: ['In March 2026 the government published its first screen time guidance for parents of under-fives in England. It was written with parents and an expert panel, and it says avoiding screens altogether is not realistic for most families.'],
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
        donts: ['Do not try to change everything in one day.', 'Do not feel you have failed after a hard day with more screen time than you planned.'],
      },
      {
        heading: 'If your child uses a screen to communicate or learn',
        text: ['The guidance says these limits should not apply in the same way to screens used as assistive technology by children with special educational needs or disabilities.'],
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
    published: today,
    checked: today,
    parts: [
      {
        heading: 'What is different about them',
        text: [
          'A toy with a chatbot inside listens, sends what your child says over the internet and makes up a new answer each time. That is not the same as a toy that plays recorded phrases. Its answers can be wrong, and they can change as a conversation goes on.',
          'In November 2026, tests in the UK found some of these toys could give answers that were not suitable for children. They are not banned. The product safety regulator is looking into them.',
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
        donts: ['Do not leave it in a bedroom overnight.', 'Do not let your child give it their full name, school, address or secrets.'],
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
    published: today,
    checked: today,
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
          'Do not shout back. It does not end the tantrum.',
          'Do not change a no into a yes to make it stop.',
          'Do not bribe with sweets.',
          'Do not hit, bite or kick back. It teaches that hurting is allowed.',
        ],
      },
      {
        heading: 'Afterwards',
        text: ['Give them a cuddle, and notice the good moments out loud. Children learn most from what gets your attention.'],
      },
      {
        heading: 'When to ask for help',
        text: ['If you are worried about how your child behaves, talk to your health visitor or GP. Family Lives has a free helpline on 0808 800 2222. Asking is a sign of a good parent, not a bad one.'],
      },
    ],
    sources: [{ name: 'NHS: Temper tantrums', url: 'https://www.nhs.uk/baby/babys-development/behaviour/temper-tantrums/' }],
    module: 'parent-toddler/feelings',
  },
  {
    id: 'baby-monitors',
    icon: 'video',
    title: 'Baby monitors: what they can and cannot do',
    summary: 'A monitor can give you peace of mind. There is no research showing that one prevents sudden infant death, so safer sleep still comes first.',
    spaces: ['parenting'],
    minAge: 18,
    published: today,
    checked: today,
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
          'They do not work reliably if you share a bed with your baby, because they pick up your movement.',
          'More detail, such as heart rate, can add to worry rather than ease it.',
        ],
      },
      {
        heading: 'Know what you would do',
        text: ['Read what to do if the alarm sounds before you use it, and share it with anyone who looks after your baby. If a baby does not respond, call 999.'],
      },
    ],
    sources: [{ name: 'The Lullaby Trust: Baby monitors', url: 'https://www.lullabytrust.org.uk/baby-safety/baby-product-information/baby-monitors/' }],
    module: 'parent-newborn/safety',
  },

  // ------------------------------------------------------------ relationships and online life
  {
    id: 'social-media-under-16',
    icon: 'shout',
    title: 'Social media and under-16s: what the draft rules would change',
    summary: 'The government wants social media accounts to be for people aged 16 and over from 26 May 2027. Parliament has not approved it yet.',
    spaces: ['relationships', 'parenting'],
    minAge: 13,
    published: today,
    checked: today,
    parts: [
      {
        heading: 'Where it has got to',
        text: [
          'Draft rules were put before Parliament on 8 December 2026. They still need to be approved. If they are, services will have to be ready by 26 May 2027.',
          'The duty is on the companies. They would have to check ages in a way that works, and take reasonable steps to stop people getting round it.',
        ],
      },
      {
        heading: 'What would be covered',
        text: [
          'It depends on how a service works, such as whether it has an endless feed. Ofcom, the regulator, is due to publish the list in May 2027.',
          'Services mainly for messaging, calls, playing games, listening to audio, maps, or buying and selling would not be included. Educational and health services would be left out too.',
          'The government has said more rules will follow on livestreaming and on strangers contacting children.',
        ],
      },
      {
        heading: 'If you are under 16',
        list: [
          'Save photos and messages you want to keep, in good time.',
          'Swap numbers with friends you know in real life but only talk to in an app.',
          'Think about what you use it for, and where else you could get that.',
          'If something bad happens online, you can still tell someone. You will not be in trouble for asking for help. Childline is free on 0800 1111.',
        ],
      },
      {
        heading: 'If you are a parent',
        dos: ['Ask what they would miss, and listen to the answer.', 'Plan the change together, before the date.'],
        donts: ['Do not treat it as a punishment.', 'Do not assume every risk goes away. Games and messages are not covered.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Raising the age of access to social media, explanatory memorandum', url: 'https://www.gov.uk/government/publications/raising-the-age-of-access-to-social-media-explanatory-memorandum' },
      { name: 'CMS: Under 16s to be banned from social media from May 2027', url: 'https://cms.law/en/gbr/legal-updates/under-16s-to-be-banned-from-social-media-from-may-2027' },
      { name: 'Childline', url: 'https://www.childline.org.uk/' },
    ],
    module: 'online/feeds',
  },
  {
    id: 'chatbots-as-company',
    icon: 'hello',
    title: 'Chatbots as company: what the research found',
    summary: 'Most children in the UK have used an AI chatbot. A smaller number use one for company. Here is how to think about it, and how to talk about it.',
    spaces: ['relationships', 'parenting'],
    minAge: 13,
    published: today,
    checked: today,
    parts: [
      {
        heading: 'What Ofcom found in 2026',
        list: [
          '81% of 8 to 17 year olds had used an AI chatbot in the last six months, compared with 64% of adults.',
          'Around half of the children who use one do so for schoolwork.',
          '9% of children who use one have turned to it for company or someone to talk to.',
          'Of those who use one for advice or to talk, three in ten said it was because it is always there, or quicker to reply than friends.',
        ],
      },
      {
        heading: 'Good to know',
        text: [
          'A chatbot is built to sound like a person, but nobody is there. It can be wrong and still sound sure. Ofcom found that the longer adults use one, the more human it can seem.',
          'What you type may be kept. Leave out names, addresses, your school and anything you would not want repeated.',
        ],
      },
      {
        heading: 'A check for yourself',
        list: [
          'Have I told a person about this too?',
          'Do I feel better afterwards, or more alone?',
          'Would I act on this advice if a stranger had said it?',
        ],
      },
      {
        heading: 'If you are talking to a child about it',
        dos: ['Ask them to show you how they use it.', 'Ask what it does well, before what worries you.'],
        donts: ['Do not laugh at them for liking it.', 'Do not read their chats in secret, unless you believe they are in danger.'],
      },
      {
        heading: 'If things feel heavy',
        text: ['Talk to a person. Childline is free for under-19s on 0800 1111. Samaritans are free for anyone on 116 123, day or night.'],
      },
    ],
    sources: [
      { name: 'Ofcom: Eight in 10 UK children now using AI chatbots', url: 'https://www.ofcom.org.uk/online-safety/protecting-children/eight-in-10-uk-children-now-using-ai-chatbots-vs.-two-thirds-of-adults' },
      { name: 'Childline', url: 'https://www.childline.org.uk/' },
      { name: 'Samaritans', url: 'https://www.samaritans.org/' },
    ],
    module: 'online/fakes',
  },

  // ------------------------------------------------------------ fairness and equality
  {
    id: 'reporting-hate-crime',
    icon: 'shield',
    title: 'Reporting a hate crime: what counts and how to do it',
    summary: 'If someone commits a crime against you because of who you are, it can be recorded as a hate crime. You do not need proof of why they did it to report it.',
    spaces: ['equality'],
    minAge: 13,
    published: today,
    checked: today,
    parts: [
      {
        heading: 'What it covers',
        text: [
          'The police record a crime as a hate crime if the victim, or anyone else, believes it was driven by hostility towards one of these: race, religion or belief, disability, sexual orientation, or being transgender.',
          'It can be threats, harassment, assault, robbery, damage to property or abuse online.',
        ],
      },
      {
        heading: 'How to report it',
        list: [
          'If it is happening now, or anyone is in danger: call 999.',
          'If it is not an emergency: call 101, or report it online through GOV.UK or your local police.',
          'You can ask someone you trust to help you report it.',
        ],
      },
      {
        heading: 'What to keep',
        text: ['Write down what happened, when, where and what was said, while you remember it. Take screenshots of anything online before you block or report the account.'],
      },
      {
        heading: 'Support',
        text: ['Victim Support is free on 08 08 16 89 111, whether or not you report it. If it happened at school or work, they have duties too: ask for it to be recorded in writing.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Report hate crime', url: 'https://www.gov.uk/report-hate-crime' },
      { name: 'True Vision: what is a hate crime?', url: 'https://www.report-it.org.uk/' },
      { name: 'Victim Support', url: 'https://www.victimsupport.org.uk/' },
    ],
    module: 'racism/everyday',
  },
];

/** Everything published. Drafts wait for a specialist's review. */
export const articles: Article[] = all.filter((article) => !article.draft);
export const draftArticles: Article[] = all.filter((article) => article.draft);

export const articlesIn = (space: SpaceId): Article[] => articles.filter((article) => article.spaces.includes(space));

/** Minutes to read, at a gentle 180 words a minute. */
export function minutesToRead(article: Article): number {
  const words = [article.summary, ...article.parts.flatMap((p) => [p.heading, ...(p.text ?? []), ...(p.list ?? []), ...(p.dos ?? []), ...(p.donts ?? [])])]
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 180));
}
