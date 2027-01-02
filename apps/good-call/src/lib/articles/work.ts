// Articles for Career. Facts read from their sources on the day in `checked`.

import type { Article } from './types';

const day = '2026-12-31';

export const work: Article[] = [
  {
    id: 'work-in-2027',
    icon: 'calendar',
    title: 'What changes at work in 2027',
    summary: 'From 1 January 2027 you can challenge an unfair dismissal after six months in a job, not two years. More changes follow through the year.',
    spaces: ['work'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'From 1 January',
        list: [
          'Unfair dismissal: in most cases you are protected after six months in a job, instead of two years. The limit on compensation goes too.',
          'Tips: an employer has to ask staff before it writes or changes its rules for sharing them.',
          'Unions: your employer has to tell you about your right to join one.',
        ],
      },
      {
        heading: 'Later in 2027',
        list: [
          '31 January: an agreement to keep quiet can no longer stop you reporting harassment or discrimination at work.',
          'April: a new right to unpaid leave after a bereavement, including the loss of a pregnancy.',
          'April: the minimum wage goes up to £13.21 an hour at 21 and over, £11.27 at 18 to 20, and £8.31 under 18.',
          'October: an employer who turns down a request for flexible working has to explain why that is reasonable.',
        ],
      },
      {
        heading: 'Not dated yet',
        text: ['People on zero-hours and low-hours contracts will get a right to guaranteed hours if they want them, fair notice of shifts, and pay when a shift is cancelled or cut short. The government hasn\'t said when.'],
      },
      {
        heading: 'What hasn\'t changed',
        text: [
          'Some reasons for dismissing someone are unfair from the first day, such as being pregnant. Discrimination is against the law from the first day too, and when you apply.',
          'These changes are for England, Scotland and Wales. Northern Ireland makes its own employment law, though the minimum wage is the same across the UK.',
        ],
      },
      {
        heading: 'If it happens to you',
        text: ['Ask for the reason in writing and note the date. For most problems since 1 October 2026 you have six months, less a day, to start a claim. Talking to your employer doesn\'t stop that clock. Ring Acas early, on 0300 123 1100. It is free.'],
      },
    ],
    sources: [
      { name: 'Acas: Employment Rights Act 2025', url: 'https://www.acas.org.uk/employment-rights-act-2025' },
      { name: 'Acas: Dismissals, law changes', url: 'https://www.acas.org.uk/dismissals/law-changes' },
      { name: 'Acas: Tribunal time limits', url: 'https://www.acas.org.uk/employment-tribunal-time-limits' },
      { name: 'GOV.UK: Minimum wage rates', url: 'https://www.gov.uk/national-minimum-wage-rates' },
    ],
    module: 'rights/contracts',
  },
  {
    id: 'after-gcses',
    icon: 'compass',
    title: 'After GCSEs in England: what you can choose',
    summary: 'A levels, T Levels, an apprenticeship, or one of the V Levels that start in September 2027. What each one is, and what has to happen until you are 18.',
    also: 'bursary bursaries sixth form college a level t level btec options leaving school',
    spaces: ['work', 'parenting'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'The rule until 18',
        text: ['You can leave school on the last Friday in June if you will be 16 by the end of the summer holidays. Then, until you are 18, you have to do one of these:'],
        list: ['Stay in full-time education, such as at a college.', 'Start an apprenticeship.', 'Work or volunteer for 20 hours or more a week, with part-time education or training.'],
        after: 'Scotland, Wales and Northern Ireland have their own rules.',
      },
      {
        heading: 'What you can choose',
        list: [
          'A levels: academic subjects, in more depth.',
          'T Levels: two years learning one kind of work, the size of three A levels, with a placement of at least 315 hours.',
          'V Levels: new from September 2027, for trying out a kind of work before you settle on it. Each is the size of one A level, so you can mix the two. The first are in digital, education and early years, and finance and accounting.',
          'An apprenticeship: a paid job with training. You can apply while you are still at school.',
          'A Level 2 qualification: for getting ready for one of the others, or for a skilled job.',
        ],
      },
      {
        heading: 'English and maths',
        text: ['If you don\'t have a grade 4 in English or maths, your school or college helps you keep working on it as part of your studies. Each school and college decides what grades it asks for, so look before you apply.'],
      },
      {
        heading: 'Help with the cost',
        text: ['At 16 to 19, at a publicly funded school or college in England, you may be able to get a bursary for travel, lunch, books or clothing. Ask the college. Scotland, Wales and Northern Ireland have the Education Maintenance Allowance.'],
      },
      {
        heading: 'Choosing well',
        dos: ['Go to open days, even for places you aren\'t sure about.', 'Ask what people went on to do afterwards.', 'Apply for more than one thing.'],
        donts: ['Don\'t choose something only because your friends have.', 'Don\'t keep quiet if it turns out to be wrong for you. Ask early about changing.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: School leaving age', url: 'https://www.gov.uk/know-when-you-can-leave-school' },
      { name: 'The Education Hub: V Levels explained', url: 'https://educationhub.blog.gov.uk/2026/03/new-v-levels-and-post-16-qualifications-explained/' },
      { name: 'GOV.UK: Introduction of T Levels', url: 'https://www.gov.uk/government/publications/introduction-of-t-levels/introduction-of-t-levels' },
      { name: 'GOV.UK: How apprenticeships work', url: 'https://www.gov.uk/become-apprentice' },
      { name: 'GOV.UK: 16 to 19 Bursary Fund', url: 'https://www.gov.uk/1619-bursary-fund' },
    ],
    module: 'study/revision',
  },
  {
    id: 'cv-with-no-experience',
    icon: 'person',
    title: 'A CV when you have never had a job',
    summary: 'You have more to put on it than you think. Start with school or college, then use things you have done anywhere to show what you are good at.',
    spaces: ['work'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What goes on it',
        list: [
          'Your name, phone number and email address.',
          'Two or three lines about who you are and what you want to do.',
          'Education first, if you have little work history: the place, the dates and your subjects or results.',
          'Anything you have done: volunteering, work experience, a club, helping in a family business.',
          'Skills, each with an example.',
        ],
      },
      {
        heading: 'Turn ordinary things into evidence',
        list: [
          'Looked after a younger brother or sister: responsible, and calm under pressure.',
          'Fixed a bike from videos: solves problems, and teaches yourself.',
          'Ran a stall at a school fair: handled money, and dealt with people.',
          'Turned up to training every week for a year: reliable.',
        ],
      },
      {
        heading: 'Leave these off',
        text: ['Your age, date of birth, nationality and whether you are married. An employer doesn\'t need them to decide whether to interview you.'],
      },
      {
        heading: 'Getting past the software',
        text: ['Some employers use software to sort CVs before a person reads them. It copes best with a plain layout, ordinary headings and the same words as the advert. Many of these systems also look for writing by AI, and may reject it.'],
      },
      {
        heading: 'Before you send it',
        dos: ['Keep it to two pages at most. One is fine.', 'Change it for each job, using words from the advert.', 'Ask someone to read it and look for mistakes.'],
        donts: ['Don\'t use tables, text boxes or photos.', 'Don\'t claim anything you couldn\'t talk about in an interview.', 'Don\'t let AI fill in facts about you. It makes things up.'],
      },
    ],
    sources: [
      { name: 'National Careers Service: How to write a CV', url: 'https://nationalcareers.service.gov.uk/careers-advice/cv-sections' },
      { name: 'Jobhelp: No work experience?', url: 'https://jobhelp.campaign.gov.uk/improve-your-chances-of-getting-a-job/cv-job-applications-interviews/make-your-cv-stand-out/no-work-experience-focus-on-what-you-do-have/' },
    ],
    module: 'applying/cvs',
    game: 'interview',
  },
  {
    id: 'apprenticeships-explained',
    icon: 'climb',
    title: 'Apprenticeships: pay, training and what the levels mean',
    summary: 'An apprenticeship is a real job with training built in. You are paid for all of it, and it can take you as far as a degree.',
    spaces: ['work'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What you get',
        list: [
          'A wage, holiday pay and the same rights as other employees.',
          'At least a fifth of your normal hours spent on training, and you are paid for them.',
          'At least 20 days of paid holiday, plus bank holidays.',
          'A qualification at the end. It takes from eight months to six years.',
        ],
      },
      {
        heading: 'The levels',
        list: ['Level 2: about the same as GCSEs.', 'Level 3: about the same as A levels.', 'Levels 4 and 5: above A level, like a foundation degree.', 'Levels 6 and 7: a bachelor\'s or master\'s degree.'],
      },
      {
        heading: 'What it pays',
        text: [
          'The least you can be paid is £8 an hour if you are under 19 or in your first year. After that, it is the minimum wage for your age. Many employers pay more, so compare the adverts.',
          'Your employer and the government pay for the training, not you. That includes a degree apprenticeship.',
        ],
      },
      {
        heading: 'Who can apply',
        text: ['In England you need to be 16 or over and not in full-time education when you start. You can apply while you are still at school. Scotland, Wales and Northern Ireland run their own.'],
      },
      {
        heading: 'Questions to ask first',
        list: ['What will I be able to do by the end?', 'When does the training happen, and where?', 'How many of your last apprentices finished, and how many stayed on?', 'What happens at the end? A job afterwards isn\'t guaranteed.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Become an apprentice', url: 'https://www.gov.uk/become-apprentice' },
      { name: 'Acas: Apprentices', url: 'https://www.acas.org.uk/apprentices' },
      { name: 'GOV.UK: Pay and conditions for apprentices', url: 'https://www.gov.uk/employing-an-apprentice/pay-and-conditions-for-apprentices' },
      { name: 'GOV.UK: Help to pay for apprenticeship training', url: 'https://www.gov.uk/employing-an-apprentice/get-funding' },
    ],
    module: 'rights/pay',
  },
  {
    id: 'trial-shifts',
    icon: 'cup',
    title: 'Trial shifts: when you should be paid',
    summary: 'An hour or two while someone watches how you do may be unpaid. A real shift, with nobody watching, probably has to be paid.',
    also: 'unpaid work experience internship free',
    spaces: ['work'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'How to tell',
        text: ['There is no fixed number of hours in the law. What matters is whether it is really a test of you, or a shift that needed doing. The government gives examples like these.'],
        list: [
          'Probably doesn\'t have to be paid: two hours in a café, with the owner watching how you get on and showing you what to do.',
          'Probably has to be paid: eight hours of moving boxes in a warehouse, left alone until the end.',
          'More than one day: very likely to have to be paid, whatever they call it.',
        ],
      },
      {
        heading: 'Ask before you go',
        list: ['How long is the trial, and who will I be with?', 'Is it paid? How much, and when?', 'When will you let me know?'],
        after: 'A good employer has the answers ready. Send the question as a message, so you have the reply in writing.',
      },
      {
        heading: 'Warning signs',
        list: ['One trial turns into another.', 'You are left to run things alone.', 'There seem to be new people on trial every week.', 'They want your bank details or ID before you have met anyone.'],
      },
      {
        heading: 'If you should have been paid',
        text: ['Write down the date, your hours and what you did, and keep the messages. Ask for the money in writing. If that doesn\'t work, ring Acas on 0300 123 1100 or complain to HMRC through GOV.UK. HMRC looks into every complaint about the minimum wage.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Calculating the minimum wage, who is eligible', url: 'https://www.gov.uk/guidance/calculating-the-minimum-wage/eligibility-for-the-minimum-wage' },
      { name: 'Acas: National Minimum Wage entitlement', url: 'https://www.acas.org.uk/national-minimum-wage-entitlement' },
    ],
    module: 'rights/pay',
  },
  {
    id: 'working-before-16',
    icon: 'bag',
    title: 'A job while you are at school: the rules',
    summary: 'You can usually start part-time work at 14, and at 13 in some areas. There are limits on when and how long, and the employer often needs a permit.',
    spaces: ['work', 'parenting'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'In term time',
        list: ['12 hours a week at most.', 'Two hours at most on a school day or a Sunday.', 'On a Saturday, five hours at 14, or eight hours at 15 and 16.', 'One hour at most before school.'],
      },
      {
        heading: 'In the holidays',
        list: ['25 hours a week at most at 14.', '35 hours a week at most at 15 and 16.', 'Two hours at most on a Sunday.', 'Two weeks each year with no work at all.'],
      },
      {
        heading: 'At any time',
        text: ['You can\'t start before 7am or finish after 7pm, and you need an hour of break if you work more than four hours. These limits apply until you can legally leave school, even if you have turned 16.'],
      },
      {
        heading: 'The permit',
        text: ['Most councils say the employer must get a permit for you. It matters: without one, their insurance may not cover you if you are hurt. Your council also has a list of jobs you can\'t do at your age. School work experience doesn\'t need a permit.'],
      },
      {
        heading: 'Pay',
        text: [
          'There is no minimum wage until you reach school leaving age, so agree the amount before you start. After that, it is at least £8 an hour at 16 and 17.',
          'If someone asks you to pay them to start work, or to keep the job secret from home, it isn\'t a real job.',
        ],
      },
    ],
    sources: [{ name: 'GOV.UK: Child employment', url: 'https://www.gov.uk/child-employment' }],
    module: 'earning/jobs',
  },
  {
    id: 'asking-for-flexible-hours',
    icon: 'clock',
    title: 'How to ask for hours that fit your life',
    summary: 'Any employee can ask to change their hours, days or place of work from the first day. Your employer has to talk to you about it before saying no.',
    spaces: ['work'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What you can ask for',
        list: ['Fewer hours, or the same hours over fewer days.', 'A different start or finish time.', 'Working from home for some of the week.', 'Sharing one job between two people.'],
      },
      {
        heading: 'What to put in writing',
        list: [
          'The date, and that this is a statutory request for flexible working. Those words matter.',
          'What you want to change, and from when.',
          'Whether you have asked before, and when.',
        ],
        after: 'You don\'t have to give a reason. It can help to say how the work will still get done.',
      },
      {
        heading: 'What happens next',
        text: [
          'They have two months to decide, unless you both agree on longer. They have to talk to you before they refuse, and a refusal needs a business reason from a set list, such as cost or not being able to cover the work.',
          'You can ask twice in any 12 months. If the answer is yes, it changes your contract, so make sure it is what you want for good. You could suggest a trial first.',
        ],
      },
      {
        heading: 'If the reason is a disability',
        text: ['You can ask for the change as a reasonable adjustment instead. If it is reasonable, your employer has to make it.'],
      },
      {
        heading: 'Where it applies',
        text: ['This is the law in England, Scotland and Wales, and it is for employees. Northern Ireland has its own rules. If you aren\'t sure whether you are an employee, ask Acas on 0300 123 1100.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Flexible working', url: 'https://www.gov.uk/flexible-working' },
      { name: 'Acas: Reasonable adjustments at work', url: 'https://www.acas.org.uk/reasonable-adjustments' },
    ],
    module: 'rights/hours',
  },
  {
    id: 'disability-confident-badge',
    icon: 'tick',
    title: 'What a Disability Confident badge tells you, and what it doesn\'t',
    summary: 'The badge shows an employer has signed up to a government scheme. It is a reason to ask good questions, not a promise about the job.',
    spaces: ['work', 'equality'],
    minAge: 13,
    published: '2026-12-30',
    checked: '2026-12-30',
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
          'The scheme is being reformed because disabled people said it wasn\'t clear what the badge meant. The changes start on 1 April 2027 and arrive in stages, as each employer renews.',
          'The levels will be called Foundation, Practitioner and Champion. Employers at the second level will write a progress statement every year, and checks at the third level will be stronger.',
          'The government says plainly that the badge doesn\'t guarantee every disabled person the same experience.',
        ],
      },
      {
        heading: 'Questions worth asking an employer',
        list: [
          'Which level are you, and when did you last renew?',
          'How do I ask for an adjustment at the interview, and who sees my request?',
          'What adjustments have you made for people in this team?',
          'Who would I talk to if an adjustment wasn\'t working?',
        ],
      },
      {
        heading: 'If it doesn\'t match what happened to you',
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
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'Reasonable adjustments',
        text: [
          'If you are disabled, an employer has to make reasonable adjustments so you aren\'t at a disadvantage. That can mean different hours, a piece of equipment, or changing how an interview or test is run. It applies when you are applying as well as once you have the job.',
        ],
      },
      {
        heading: 'Access to Work',
        text: [
          'Access to Work is a government grant for people in England, Scotland and Wales who have a disability or health condition and are in work or about to start. It doesn\'t have to be paid back, and it doesn\'t affect your other benefits. Northern Ireland has its own scheme.',
          'It can help pay for things your employer doesn\'t have to provide. It can\'t be used for the reasonable adjustments your employer must make.',
        ],
        list: [
          'Special equipment and software',
          'A support worker, such as a British Sign Language interpreter or a job coach',
          'Travel to and from work, if you can\'t use public transport',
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
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'Signs to slow down for',
        list: [
          'You are offered the job without a proper interview.',
          'You are asked to pay for a background check, training or equipment.',
          'The pay is high for easy work, such as liking videos or rating products.',
          'They want your bank details or passport before there is a contract.',
          'They only use a messaging app, and the email address doesn\'t match the company.',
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
        donts: ['Don\'t pay to get a job.', 'Don\'t let anyone move money through your account.', 'Don\'t carry on in a chat app because it feels friendly.'],
      },
      {
        heading: 'Why passing on money is serious',
        text: ['Moving money for someone else can be money laundering, even if you didn\'t know where it came from. Your account can be closed, and it can lead to prison. If it has already happened, stop, and tell your bank.'],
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
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'Practise the real thing',
        text: [
          'A large review of brain-training studies found that people get better at the exercises they practise. There was less evidence that they improve at similar tasks, and very little that it helps in everyday life.',
          "So our games copy the real tasks: the questions in employers' tests, checking records, planning a rota, sorting an inbox, answering a customer and building an interview answer. A better score here means you are better at this kind of question. It doesn't mean you are cleverer, and it doesn't predict how you will do at work.",
        ],
      },
      {
        heading: 'You don\'t need hundreds of tests',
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
        donts: ['Don\'t leave it all to the night before.', 'Don\'t use leaked questions, or ask someone else to take the test for you.'],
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
  {
    id: 'results-day',
    icon: 'mend',
    title: 'Not the results you wanted? What to do next',
    summary: 'It feels as if everything has ended. It hasn\'t. What you can do today for GCSEs, A levels and BTECs, and what can wait until next week.',
    also: 'results day failed exams resit resits retake clearing remark appeal grades gcse a level',
    spaces: ['work'],
    minAge: 13,
    published: day,
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Before you do anything',
        text: ['Have something to eat, and tell one person. Then talk to somebody at your school or college, that same day if you can. They have done this many times.'],
      },
      {
        heading: 'If you think the mark is wrong',
        text: ['In England, you can\'t ask the exam board yourself for a GCSE or an A level. Ask your school or college to ask for a review. There is a deadline, and it is soon. Ask them first whether your grade could go down.'],
      },
      {
        heading: 'If it\'s GCSE English or maths',
        text: ['You don\'t have to stop everything for a year. In England, if you get less than a grade 4, you carry on with it alongside whatever you do next, at school or college.'],
      },
      {
        heading: 'If you missed your university offer',
        text: ['Sign in to UCAS before you ring anyone. Universities sometimes take people who missed their grades by a little. If yours hasn\'t, Clearing is how universities fill the places they have left. More than 50,000 people a year find theirs that way. In 2026 it ran from 2 July to 19 October, and it opens at about the same time each summer.'],
        list: ['Search the list on ucas.com.', 'Ring the university yourself. They want to hear from you, not from your mum.', 'Have your grades, your UCAS number and your questions in front of you.', 'Ask about somewhere to live before you say yes.'],
      },
      {
        heading: 'If you are having second thoughts',
        text: ['Then this may be good news. You can do an apprenticeship at any level up to a full degree, and be paid while you do it. You can resit, or work for a year, and apply later. Lots of people do, and arrive surer of what they want.'],
      },
      {
        heading: 'What to leave alone today',
        dos: ['Speak to a teacher or a careers adviser. They do this every year.', 'Sleep on anything that costs money.'],
        donts: ['Don\'t say yes to the first place because you are scared.', 'Don\'t read everyone else\'s posts. The people who are upset aren\'t posting.', 'Don\'t use a chatbot to find places. It can\'t see what is left.'],
      },
      {
        heading: 'If it is getting too much',
        text: ['You are more than a grade, and you don\'t have to sort it out alone. Childline is on 0800 1111 if you are under 19, and Samaritans are on 116 123 at any age.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Challenging a grade or a result', url: 'https://www.gov.uk/appeal-qualification-result' },
      { name: 'GOV.UK: English and maths from 16 to 19', url: 'https://www.gov.uk/government/publications/16-to-19-funding-maths-and-english-condition-of-funding' },
      { name: 'UCAS: What is Clearing?', url: 'https://www.ucas.com/applying/after-you-apply/clearing-and-results-day/what-is-clearing' },
      { name: 'UCAS: Results day', url: 'https://www.ucas.com/applying/after-you-apply/clearing-and-results-day/results-day' },
      { name: 'GOV.UK: Become an apprentice', url: 'https://www.gov.uk/become-apprentice' },
    ],
    module: 'routes/choosing',
  },
  {
    id: 'a-cover-letter-in-four-parts',
    icon: 'mail',
    title: 'A cover letter in four parts, with an example to pull apart',
    summary: 'Who it goes to, what goes in each part, and one short letter for a Saturday job, with the reason for every line.',
    spaces: ['work'],
    minAge: 13,
    published: '2027-01-01',
    checked: '2027-01-01',
    parts: [
      {
        heading: 'Who it goes to',
        text: ['Try to find a name. Look at the advert, then at their website, and then phone and ask. If you can\'t find one, "Dear Sir or Madam" is fine.'],
      },
      {
        heading: 'The four parts',
        list: ['Which job it is, and where you saw it.', 'Why them. One true thing about them that you like.', 'Why you. Two things from the advert, and a time when you did each.', 'Thank you, and how to reach you.'],
        after: 'Three to five short paragraphs are enough, and it can be an email.',
      },
      {
        heading: 'An example',
        text: ['This one starts with "Dear Ms Okafor", and goes on:', 'I\'d like to apply for the Saturday job in your bakery, which I saw in the window on Tuesday.', 'I walk past at eight most mornings, and there\'s always a queue. I\'ve noticed that your staff remember people\'s orders, and I\'d like to learn to do that.', 'You ask for somebody who\'s on time and good with customers. I\'ve had a paper round for a year, and I\'ve missed one day. At my school\'s summer fair, I ran the drinks stall for three hours, and took the money.', 'Thank you for reading this. You can reach me on the number below, any day after four.'],
        after: 'It ends with "Yours sincerely", and a name: Ade Brown.',
      },
      {
        heading: 'Why it works',
        list: ['The second part could only be about this shop.', 'It answers what the advert asked for, in the same words.', 'It says what Ade did, and not what Ade is like. "I\'ve missed one day" is better than "I\'m very reliable".', 'It can be read in less than a minute.'],
      },
      {
        heading: 'If you use AI',
        text: ['Write down your own facts first, and ask it to help with the order and the spelling. Then read it out loud. If it doesn\'t sound like you, change it. They may ask you about any line in it.'],
      },
      {
        heading: 'Before you send it',
        dos: ['Check their name, and the name of the company.', 'Use the same font as your CV.', 'Keep a copy. You\'ll want it before the interview.'],
        donts: ['Send the same one to everybody.', 'Tell them your life story.', 'Say sorry for what you haven\'t done yet.'],
      },
    ],
    sources: [
      { name: 'National Careers Service: How to write a cover letter', url: 'https://nationalcareers.service.gov.uk/careers-advice/covering-letter' },
      { name: 'National Careers Service: How to write a CV', url: 'https://nationalcareers.service.gov.uk/careers-advice/cv-sections' },
    ],
    module: 'applying/letters',
  },
  {
    id: 'the-first-week-in-a-job',
    icon: 'hello',
    title: 'The first week in a job: what you should be given, and what to ask',
    summary: 'What your employer has to tell you on the first day, what you should be shown, and what to do if nobody does.',
    spaces: ['work'],
    minAge: 13,
    published: '2027-01-01',
    checked: '2027-01-01',
    parts: [
      {
        heading: 'On the first day, in writing',
        text: ['Everybody who is an employee or a worker should get the main facts about the job on day one. It isn\'t a favour.'],
        list: ['Who you work for, and what your job is.', 'What you\'re paid, and when.', 'Your hours and days, and if they can change.', 'How much holiday you get.', 'How long any trial period is, and any training that you have to do.'],
      },
      {
        heading: 'On the first day, shown to you',
        list: ['Where the fire exits are, and who does first aid.', 'How to tell someone that a thing isn\'t safe.', 'The tools, the logins and the clothes that you need.', 'The toilets, and where you can have lunch.', 'Somebody to ask when you\'re stuck.'],
      },
      {
        heading: 'If nobody shows you',
        text: ['It\'s often because they\'re busy, and not because it\'s a bad place. Try: "Could someone show me how to do this safely before I start?" If the answer is always no, that tells you something.', 'They have to give you the health and safety training that you need, and they can\'t charge you for it.'],
      },
      {
        heading: 'What people remember about you',
        list: ['That you were there five minutes early.', 'That you wrote things down.', 'That you said "I don\'t know how to do this yet", and not "fine".', 'That you learned two or three names.'],
      },
      {
        heading: 'If you\'re tired and lost by Wednesday',
        text: ['So is nearly everybody. You\'re learning people, places and rules all at once. Give it three or four weeks before you decide how you feel about the job.'],
      },
      {
        heading: 'When it isn\'t nerves',
        text: ['Tell somebody if you aren\'t paid for your training, if anybody shouts at you or touches you, or if something isn\'t safe. Acas is free, on 0300 123 1100. If you\'re at school or college, tell them too.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Written statement of employment particulars', url: 'https://www.gov.uk/employment-contracts-and-conditions/written-statement-of-employment-particulars' },
      { name: 'Acas: Induction checklist', url: 'https://www.acas.org.uk/template-checklist-for-induction-of-new-staff' },
      { name: 'Health and Safety Executive: Training', url: 'https://www.hse.gov.uk/simple-health-safety/training/decide.htm' },
    ],
    module: 'progress/starting',
  },
  {
    id: 'ways-in-without-uni',
    icon: 'steps',
    title: 'Electrician, chef, soldier, police: ways in without uni',
    summary: 'Six jobs that you can train for without going to university first, what you need to start, and what they pay.',
    also: 'plumber electrician chef army soldier police officer paramedic trade trades no degree without uni college apprenticeship career',
    spaces: ['work'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Plumber or electrician',
        text: ['You can go to college first, or start with an apprenticeship and be paid while you learn. For an electrician\'s apprenticeship you usually need five GCSEs at grade 4 or above, with English and maths.', 'Pay: about £24,000 to £27,000 at the start, and up to £46,000 to £49,000 later.'],
      },
      {
        heading: 'Chef',
        text: ['You can go to college, do an apprenticeship, or start in a kitchen and work your way up. Expect evenings, weekends and bank holidays.', 'Pay: about £22,000 at the start, and up to £40,000.'],
      },
      {
        heading: 'Soldier',
        text: ['You can apply from 16, and you don\'t need any qualifications unless the role is a technical one. There\'s a two-day assessment, with a medical and a fitness test. Take your time over it: it\'s a big promise to make.', 'Pay: about £27,000 at the start, and up to £51,000.'],
      },
      {
        heading: 'Police officer',
        text: ['You can apply for a two-year programme without a degree. You usually need GCSEs in English and maths, and one or two A levels or the same level of something else. There are also cadets, from 13 to 18.', 'Pay: about £32,000 at the start, and up to £52,000.'],
      },
      {
        heading: 'Paramedic',
        text: ['This one does end in a degree. But you can do it as an apprenticeship, over three years, and be paid while you learn. You could also start as an ambulance care assistant, and train from there.', 'Pay: about £32,000 at the start, and up to £48,000.'],
      },
      {
        heading: 'Check before you pay',
        text: ['Before you sign up with a training firm, find out exactly what you\'d come out with. Then ring two employers, and ask if they\'d take it.'],
        after: 'These are for England, and the pay is an average. It changes from place to place.',
      },
    ],
    sources: [
      { name: 'National Careers Service: Electrician', url: 'https://nationalcareers.service.gov.uk/job-profiles/electrician' },
      { name: 'National Careers Service: Plumber', url: 'https://nationalcareers.service.gov.uk/job-profiles/plumber' },
      { name: 'National Careers Service: Chef', url: 'https://nationalcareers.service.gov.uk/job-profiles/chef' },
      { name: 'National Careers Service: Soldier', url: 'https://nationalcareers.service.gov.uk/job-profiles/soldier' },
      { name: 'National Careers Service: Police officer', url: 'https://nationalcareers.service.gov.uk/job-profiles/police-officer' },
      { name: 'National Careers Service: Paramedic', url: 'https://nationalcareers.service.gov.uk/job-profiles/paramedic' },
    ],
    module: 'routes/apprenticeships',
  },
  {
    id: 'something-wrong-at-work',
    icon: 'warning',
    title: 'You\'ve seen something wrong at work. Who do you tell?',
    summary: 'Fraud, danger, or a cover-up. The law can protect you if you report it in the right place, and there\'s free advice before you do.',
    also: 'whistleblowing whistleblower report employer fraud unsafe cover up illegal nda',
    spaces: ['work'],
    minAge: 16,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'It has a name',
        text: ['It\'s called whistleblowing: telling somebody that something at work is illegal or dangerous, when it affects other people too. In the UK, your employer isn\'t allowed to punish you for it.'],
      },
      {
        heading: 'What counts',
        list: ['A crime, such as fraud.', 'Somebody\'s health or safety is in danger.', 'Harm to the environment.', 'Sexual harassment.', 'Somebody\'s covering it up.'],
        after: 'If it\'s about how you are treated yourself, that\'s usually a grievance, which is a different thing.',
      },
      {
        heading: 'Who to tell',
        list: ['Your employer. Ask if there\'s a whistleblowing policy.', 'Or the right official body. For a care home, for example, it\'s the Care Quality Commission.', 'Talk to a lawyer or a charity first, if you aren\'t sure.'],
        after: 'Going to the media first can lose you the law\'s protection.',
      },
      {
        heading: 'Write it down',
        text: ['What you saw, when, and who was there. Keep to what you know. You can ask them to keep your name private, but say so at the start.'],
      },
      {
        heading: 'Did they tell you to sign something?',
        text: ['A contract that says "you can\'t talk about this" can\'t stop you from reporting wrongdoing to the right place.'],
      },
      {
        heading: 'Free advice',
        text: ['The charity Protect helps people to decide what to do, before they do it. Acas can help if you\'re treated badly afterwards.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Whistleblowing for employees', url: 'https://www.gov.uk/whistleblowing' },
      { name: 'GOV.UK: Who to tell, and what to expect', url: 'https://www.gov.uk/whistleblowing/who-to-tell-what-to-expect' },
      { name: 'Acas: Whistleblowing at work', url: 'https://www.acas.org.uk/whistleblowing-at-work' },
      { name: 'Acas: Non-disclosure agreements', url: 'https://www.acas.org.uk/non-disclosure-agreements' },
    ],
    module: 'rights/contracts',
  },
  {
    id: 'how-to-become-anything',
    icon: 'badge',
    title: 'Nurse, vet or firefighter? Look up any job in five minutes',
    summary: 'There are often two or three ways in, and many of them pay you while you learn. How to look one up, with nine jobs to start with.',
    also: 'how to become a nurse teacher firefighter vet accountant hairdresser barber cabin crew youth worker electrician paramedic career careers job profile qualifications what job',
    spaces: ['work'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Where to look',
        text: ['The National Careers Service has a page for nearly every job. It tells you the ways in, what grades you need, what you would do all day, and what it pays. Look for "How to become", and read all of it, not only the first line.'],
      },
      {
        heading: 'Nine jobs, and the ways in',
        list: [
          'Nurse: a degree, which usually takes three years, or an apprenticeship.',
          'Paramedic: a degree, or an apprenticeship that ends in the same degree.',
          'Teacher: a degree that includes teaching, a year of training after any degree, or an apprenticeship.',
          'Vet: a university degree. It\'s the only way in, and it\'s hard to get a place.',
          'Firefighter: apply to your local service, or do an apprenticeship. You need to be 18, and to have a driving licence.',
          'Electrician: an apprenticeship, or college first.',
          'Accountant: an apprenticeship after school, or training with a firm after a degree.',
          'Hairdresser: college, or an apprenticeship of one to two years.',
          'Cabin crew: apply to an airline once you\'re 18.',
        ],
      },
      {
        heading: 'Before you decide',
        list: ['Look at what you need to have now. Some jobs ask for a science at GCSE or A level.', 'Talk to somebody who does it. Ask what they do on a bad day.', 'Try a small piece of it: a day at work with them, volunteering, or cadets.'],
      },
      {
        heading: 'Not in England?',
        text: ['My World of Work covers Scotland, Careers Wales covers Wales, and nidirect covers Northern Ireland. The ways in can be different. In another country, look for the group that gives out the licence for that job.'],
      },
    ],
    sources: [
      { name: 'National Careers Service: Explore careers', url: 'https://nationalcareers.service.gov.uk/explore-careers' },
      { name: 'National Careers Service: Nurse', url: 'https://nationalcareers.service.gov.uk/job-profiles/nurse' },
      { name: 'National Careers Service: Firefighter', url: 'https://nationalcareers.service.gov.uk/job-profiles/firefighter' },
      { name: 'National Careers Service: Vet', url: 'https://nationalcareers.service.gov.uk/job-profiles/vet' },
    ],
    module: 'routes/choosing',
  },
  {
    id: 'erasmus-is-back',
    icon: 'globe',
    title: 'Erasmus+ is back: study or work in Europe, with help to pay',
    summary: 'The UK has joined again. The first places are for the school year that starts in September 2027, and you don\'t have to be at university.',
    also: 'erasmus turing scheme study abroad exchange placement europe year abroad gap year travel work abroad',
    spaces: ['work'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'What it is',
        text: ['It\'s a European programme that helps people to study, train or work in another country for a while. It can be two days or many months. The money goes towards travel, a place to stay and food.'],
      },
      {
        heading: 'Who can go',
        list: ['School pupils, on an exchange with another school.', 'Apprentices and college students, to work or train.', 'University students, for part of a degree.', 'Youth groups, and people who work with them.'],
      },
      {
        heading: 'How you get a place',
        text: ['You don\'t apply on your own. Your school, college, university, employer or youth group asks for the money, and then offers the places. So the most useful thing you can do now is to ask one question: "Are we applying for Erasmus+ for 2027 to 2028?"'],
      },
      {
        heading: 'What it won\'t do',
        list: ['It won\'t pay for everything. Ask what\'s left for you to pay, and if there\'s extra help.', 'It doesn\'t give you a visa. Check what the country asks for.', 'It may not stretch to everybody who wants to go.'],
      },
      {
        heading: 'What about the Turing Scheme?',
        text: ['It pays for places all over the world, and it\'s still running for the 2026 to 2027 school year. After that, it stops. Is your trip before September 2027? Ask about Turing.'],
      },
    ],
    sources: [
      { name: 'Education Hub: What you need to know', url: 'https://educationhub.blog.gov.uk/2026/05/erasmus-what-you-need-to-know/' },
      { name: 'GOV.UK: The UK joins Erasmus+', url: 'https://www.gov.uk/government/news/uk-and-eu-finalise-agreement-to-bring-uk-into-erasmus-in-2027' },
      { name: 'GOV.UK: Turing Scheme', url: 'https://www.gov.uk/guidance/turing-scheme-apply-for-funding-for-international-placements' },
      { name: 'University of Manchester: Erasmus+', url: 'https://www.goabroad.manchester.ac.uk/finance-and-funding/erasmus-/' },
    ],
    module: 'routes/choosing',
  },
  {
    id: 'a-year-out',
    icon: 'passport',
    title: 'A year out before uni: how to keep your place',
    summary: 'It\'s called deferring. When to ask, what the university can say, and the part that people find out too late.',
    also: 'defer deferring deferred deferral entry gap year year out ucas university place delay',
    spaces: ['work'],
    minAge: 16,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'What it means',
        text: ['You apply at the same time as everybody else, and start a year later. Most places let you put it off for one year only.'],
      },
      {
        heading: 'If you haven\'t applied yet',
        list: ['Call the university first. Some say no, and some say no for certain subjects.', 'Choose the later start date for that choice on UCAS.', 'Say in your personal statement why you want the year, and what you\'ll do with it.'],
      },
      {
        heading: 'If you have applied already',
        text: ['Ask the university. It\'s their choice, and not your right. If you already have an offer, they may ask you to apply again.'],
      },
      {
        heading: 'What people find out too late',
        list: ['You still need the same grades, in the same summer.', 'While you hold that place, you can\'t apply anywhere else.', 'If you change your mind, it isn\'t always easy to undo.'],
      },
      {
        heading: 'The other way',
        text: ['You can apply during your year out, with your grades already in your hand. You\'ll know what you got, and you can change your mind about the subject. Before you leave, ask your school if they\'ll still write your reference.'],
      },
      {
        heading: 'What to do with the year',
        text: ['Work for some of it, if you can. Money in the bank is useful, and so is a manager who can say that you turn up. Write down what you did each month, because you\'ll be asked.'],
      },
    ],
    sources: [
      { name: 'UCAS: Deferred entry', url: 'https://www.ucas.com/undergraduate/applying-university/when-apply/deferred-entry' },
      { name: 'UCAS: How to make a deferred application', url: 'https://www.ucas.com/faqs/how-do-i-make-deferred-application-2025-or-later' },
      { name: 'University of Reading: Questions about deferring', url: 'https://www.reading.ac.uk/ready-to-study/study/how-to-apply/how-to-apply-ug/undergraduate-deferral-faqs' },
    ],
    module: 'routes/university',
  },
  {
    id: 'something-to-join',
    icon: 'play',
    title: 'Nothing to put on your CV? Three things you can join',
    summary: 'The Duke of Edinburgh\'s Award, cadets and volunteering. What you do, what each one costs, and how to ask for help with it.',
    also: 'dofe duke of edinburgh award bronze silver gold cadets st john ambulance scouts guides ncs volunteering clubs youth group things to do bored boredom make friends',
    spaces: ['work', 'relationships'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'The Duke of Edinburgh\'s Award',
        text: ['Most people call it DofE. You do something active, learn a skill, help somebody, and go on an expedition. It isn\'t a competition, and you choose what to do. It\'s for ages 14 to 24.'],
        list: ['Bronze: from the school year when you turn 14.', 'Silver: from the school year when you turn 15.', 'Gold: from 16.'],
        after: 'Joining costs £33, or £40 for Gold. Schools may add more for kit and travel, and they have to tell you what it\'s for.',
      },
      {
        heading: 'Cadets',
        text: ['There are cadets for first aid, the police, the fire service, and the army, navy and air force. You meet most weeks, and you don\'t have to want the job. St John Ambulance cadets are 11 to 17. They cost £12.50 a month, and you can ask for help to pay.'],
      },
      {
        heading: 'Volunteering',
        text: ['A food bank, an animal shelter, a charity shop, or a team that needs a scorer. Ask about ages first, because insurance can stop some places from taking people under 16. Many of them pay you back for travel and food, so ask about that too.'],
      },
      {
        heading: 'If money is the problem',
        text: ['Say so, to one adult who runs it: "I\'d like to do this, and we can\'t pay for all of it. Is there any help?" They\'re asked all the time, and there\'s often a fund or some kit to borrow.'],
      },
      {
        heading: 'How to put it on a CV',
        text: ['Say what you did, and not only that you were there. "I ran the till on Saturdays for six months" is better than "volunteer".'],
      },
    ],
    sources: [
      { name: 'DofE: The basics', url: 'https://www.dofe.org/do/basics/' },
      { name: 'St John Ambulance: Cadets', url: 'https://www.sja.org.uk/get-involved/young-people/cadets/' },
      { name: 'GOV.UK: When you can volunteer', url: 'https://www.gov.uk/volunteering/when-you-can-volunteer' },
    ],
    module: 'applying/cvs',
  },
];
