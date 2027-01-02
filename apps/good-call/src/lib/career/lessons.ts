// The lessons (src/lib/lessons.ts) for applying for a job and getting on in one. What they say is
// from the National Careers Service, Acas, GOV.UK and the Health and Safety Executive, read on
// 1 January 2027.

import type { Lesson } from '../lessons';

export const careerLessons: Record<string, Lesson> = {
  // -------------------------------------------------------------- applying
  'applying/cvs': {
    opener: ['A CV has one job: to get you an interview.', 'Somebody will look at it quickly, so make it easy to read.'],
    sections: [
      {
        heading: 'What goes in',
        ordered: true,
        items: ['My name, phone number and email address.', 'Two or three lines on who I am, and what I want.', 'School, college and anything I have passed.', 'What I have done: jobs, volunteering, clubs, helping at home.'],
        after: 'Keep it to two pages or fewer. One is fine.',
      },
      {
        heading: 'What stays out',
        table: {
          head: ['Leave out', 'Because'],
          rows: [
            ['Your age and your date of birth', 'They say nothing about how you\'d do the job.'],
            ['Columns, boxes and pictures', 'Some employers use software to read CVs first, and it can miss what\'s inside them.'],
            ['Anything you couldn\'t talk about', 'They\'ll ask about it.'],
          ],
        },
      },
      {
        heading: 'Say what you did',
        points: [
          { term: 'Flat.', text: '"I am a hard worker and a team player."' },
          { term: 'Better.', text: '"I ran the cake stall at my school fair. We sold out, and raised £140."' },
        ],
        after: 'The second one can be true of only one person.',
      },
    ],
    habit: { name: 'The list', text: 'When I do something that I\'m proud of, I\'ll write it down that day. My next CV is half done.' },
  },
  'applying/letters': {
    opener: ['A cover letter says why you, and why them.', 'Three to five short paragraphs are enough. It can be an email.'],
    sections: [
      {
        heading: 'What each part does',
        ordered: true,
        items: ['Say which job it is, and where I saw it.', 'Say one thing that I like about them, and mean it.', 'Pick two things from the advert, and show that I can do them.', 'Thank them, and say how to reach me.'],
      },
      {
        heading: 'How to begin and end',
        table: {
          head: ['You start with', 'You end with'],
          rows: [
            ['Dear Ms Khan', 'Yours sincerely'],
            ['Dear Sir or Madam', 'Yours faithfully'],
          ],
        },
        after: 'A name is better. Look on their website first.',
      },
      {
        heading: 'The same line, twice',
        points: [
          { term: 'To anyone.', text: '"I am very interested in working for your company."' },
          { term: 'To them.', text: '"I come in every Saturday, and I\'ve seen how you talk to people who are in a hurry."' },
        ],
      },
    ],
    habit: { name: 'Swap the name', text: 'Before I send it, I\'ll ask: would this still make sense with another firm\'s name on it? If so, I\'ll change a line.' },
  },
  'applying/references': {
    opener: ['A reference is somebody who will say what you\'re like to work with.', 'You don\'t need to have had a job to have one.'],
    sections: [
      {
        heading: 'Who can you ask?',
        items: ['A teacher or a tutor.', 'A coach, or somebody who runs a club.', 'Somebody you\'ve volunteered for.', 'A neighbour that you\'ve worked for.', 'A manager, now or before.'],
        after: 'Not your family, and not a friend.',
      },
      {
        heading: 'What the rules are',
        points: [
          { term: 'They don\'t have to give one.', text: 'In most jobs, an employer can say no, unless it was agreed in writing.' },
          { term: 'It has to be fair and true.', text: 'It can be short: your job, your pay and your dates.' },
          { term: 'You can ask to see it.', text: 'Once you start, you can ask your new employer for a copy.' },
          { term: 'It should come at the end.', text: 'The best time to ask for one is when they offer you the job.' },
        ],
      },
      {
        heading: 'What to send them',
        text: '"Hello Mr Lee. I\'m applying for a Saturday job at the library. Would you be happy to be one of my references? They\'d like to know if I\'m reliable. They may call in the next two weeks."',
      },
    ],
    habit: { name: 'Ask, tell, thank', text: 'I\'ll ask first, tell them about the job, and let them know how it went.' },
  },
  'applying/contacts': {
    opener: ['A lot of jobs begin with a conversation.', 'You don\'t have to be loud, or know anybody important.'],
    sections: [
      {
        heading: 'Who do you know already?',
        items: ['People who teach you, or used to.', 'Friends of your family, and your friends\' families.', 'People you\'ve met at work, at a club or when you helped somewhere.', 'Anyone who left your school a few years ago.'],
      },
      {
        heading: 'What to ask',
        points: [
          { term: 'How did you start?', text: 'Everybody has an answer, and it\'s rarely the one that you expect.' },
          { term: 'What do you do all day?', text: 'It tells you if you\'d like it.' },
          { term: 'Who else should I talk to?', text: 'One name turns into two.' },
        ],
      },
      {
        heading: 'Stay safe',
        items: ['If you\'re under 18, tell an adult that you trust who you\'re writing to.', 'Ask a teacher to put you in touch, if you can.', 'Meet at their workplace or in a public place, and take somebody with you.', 'Nobody real will ask for money, or for photos.'],
      },
    ],
    habit: { name: 'The same week', text: 'When someone gives me a name, I\'ll write to them in the same week, and say who sent me.' },
  },
  // -------------------------------------------------------------- progress
  'progress/starting': {
    opener: ['Nobody expects you to know everything on the first day.', 'They notice if you turn up, listen and ask.'],
    sections: [
      {
        heading: 'Before you go in',
        ordered: true,
        items: ['I know where it is, and how long it takes.', 'I know who to ask for.', 'I know what to wear. If I\'m not sure, I\'ve asked.', 'I have what they asked me to bring.'],
      },
      {
        heading: 'Good questions for the first week',
        items: ['"Who do I tell if I\'m ill or late?"', '"What does a good day look like in this job?"', '"What do people often get wrong at first?"', '"When\'s a good time to ask you things?"'],
      },
      {
        heading: 'When you get something wrong',
        points: [
          { term: 'Say it early.', text: 'Most mistakes are small for the first hour.' },
          { term: 'Say what you\'ve done.', text: '"I\'ve called them, and they can take it back today."' },
          { term: 'Say what you\'ll change.', text: 'One sentence is enough. Then let it go.' },
        ],
        after: 'If you haven\'t been shown how to do something safely, ask first. The training has to be free.',
      },
    ],
    habit: { name: 'The notebook', text: 'I\'ll write down the answer the first time, so that I never have to ask the same thing twice.' },
  },
  'progress/feedback': {
    opener: ['Feedback is information. It can still sting.', 'You can ask for the useful kind, and you can give it.'],
    sections: [
      {
        heading: 'When you get it',
        ordered: true,
        items: ['I\'ve taken a breath before I answer.', 'I\'ve asked for one example.', 'I\'ve said it back, to check that I understood.', 'I\'ve picked one thing to try.'],
        after: 'You don\'t have to agree with all of it.',
      },
      {
        heading: 'When you give it',
        table: {
          head: ['About them', 'About what happened'],
          rows: [
            ['"You\'re so lazy."', '"It was due on Monday, and I couldn\'t start."'],
            ['"You never listen."', '"I said it twice, and it isn\'t in there."'],
            ['"That was rubbish."', '"I got lost in the middle part."'],
          ],
        },
        after: 'People can change what happened next time. They can\'t change who they are by Friday.',
      },
      {
        heading: 'Good to hear, too',
        text: 'Tell people what worked, and be exact. "Your first slide made everyone laugh, and then they listened" is something that they can do again.',
      },
    ],
    habit: { name: 'One thing', text: 'When I hand something in, I\'ll ask, "What\'s one thing that would make it better?"' },
  },
  'progress/leading': {
    opener: ['You don\'t need a title to lead.', 'Most of it is making things clear, and noticing people.'],
    sections: [
      {
        heading: 'What a group needs to know',
        ordered: true,
        items: ['What are we making, in one sentence?', 'Who is doing what?', 'By when?', 'What do we do if we get stuck?'],
      },
      {
        heading: 'How to hear everyone',
        points: [
          { term: 'Write first.', text: 'Two quiet minutes for everybody\'s ideas, before anyone talks.' },
          { term: 'Go round.', text: 'Each person says one thing. They can pass.' },
          { term: 'Speak last.', text: 'If you say yours first, people will agree with it.' },
        ],
      },
      {
        heading: 'If someone isn\'t helping',
        text: 'Ask before you blame. "I noticed that you haven\'t started. Is anything in the way?" Then give them something small, with a day on it. If nothing changes, tell the person who set the work, early.',
      },
    ],
    habit: { name: 'Who, what, when', text: 'Before we leave, I\'ll say it out loud: who is doing what, and by when.' },
  },
  'progress/raises': {
    opener: ['Most people find it hard to ask for more money.', 'It\'s a normal thing to ask, and a plan makes it easier.'],
    sections: [
      {
        heading: 'When do they have to?',
        points: [
          { term: 'Your birthday.', text: 'The minimum wage goes up at 18, and again at 21.' },
          { term: 'Every April.', text: 'The rates change on 1 April.' },
          { term: 'Your contract.', text: 'If it promises a pay rise when you do certain things, and you\'ve done them, they have to pay it.' },
        ],
        after: 'Otherwise, it\'s their choice. So it helps to give them good reasons.',
      },
      {
        heading: 'Get ready',
        ordered: true,
        items: ['I\'ve written down three things that I do now, and didn\'t before.', 'I\'ve looked at what the same job pays in three adverts.', 'I\'ve picked a number.', 'I\'ve asked for a time to talk, and said what it\'s about.'],
      },
      {
        heading: 'What to say',
        text: '"I\'ve been here for a year. I now open the shop, train the new people and do the orders. I\'d like to talk about moving my pay to £13.50." Then stop talking, and let them think.',
      },
    ],
    habit: { name: 'The proof file', text: 'I\'ll keep a note of good things that I\'ve done at work, and add to it on the last day of each month.' },
  },
  'progress/leaving': {
    opener: ['People leave jobs all the time, and jobs end.', 'How you go is the last thing that they remember.'],
    sections: [
      {
        heading: 'If you want to go',
        ordered: true,
        items: ['I\'ve slept on it.', 'I\'ve read what my contract says about notice.', 'I\'ve told my manager before I tell everyone else.', 'I\'ve put it in writing, with my last day.'],
        after: 'After a month in a job, you have to give at least a week.',
      },
      {
        heading: 'If your job is going',
        points: [
          { term: 'It has to be fair.', text: 'They can\'t pick you because of your age, your sex, a disability or a pregnancy.' },
          { term: 'You should get notice.', text: 'And a chance to talk about it with them.' },
          { term: 'Redundancy pay.', text: 'By law, it starts after two years in the job. Your contract may give you more.' },
          { term: 'Sign nothing on the day.', text: 'Take it home. Acas will talk to you for free, on 0300 123 1100.' },
        ],
      },
      {
        heading: 'A letter that\'s enough',
        text: '"Dear Priya, I\'m writing to give my notice. My last day will be Friday 12 March. Thank you for everything that I\'ve learned here. Yours sincerely, Sam."',
      },
    ],
    habit: { name: 'Sleep on it', text: 'I won\'t quit on a bad day. If I still want to go in the morning, I\'ll go properly.' },
  },

  // -------------------------------------------------------------- study
  // From Cornell University's Learning Strategies Center and the writing centre at the University
  // of North Carolina, read on 2 January 2027.
  'study/notes': {
    opener: ['Notes are for thinking, not for copying.', 'Good notes are the ones that you can use later.'],
    sections: [
      {
        heading: 'Three parts to a page',
        points: [
          { term: 'On the right.', text: 'The main ideas, in your own words. Leave gaps.' },
          { term: 'On the left.', text: 'Questions, added after the lesson. What might a test ask?' },
          { term: 'At the bottom.', text: 'One line: what was it all about?' },
        ],
        after: 'It\'s called the Cornell method. To revise, cover the right side, and answer the questions on the left.',
      },
      {
        heading: 'When it\'s going too fast',
        items: ['Missed a word? Leave a gap and a question mark.', 'Use your own short forms, and always the same ones.', 'Ask if the slides will be online.'],
      },
      {
        heading: 'If writing\'s hard',
        text: 'Type, draw, or ask if you can record it. There\'s no right way for notes to look.',
      },
    ],
    habit: { name: 'The same day', text: 'After a lesson, I\'ll spend five minutes on my notes that same day.' },
  },
  'study/essays': {
    opener: ['When an essay won\'t start, it\'s often because you don\'t know what you want to say yet.', 'So sort that out first.'],
    sections: [
      {
        heading: 'In this order',
        ordered: true,
        items: ['Read the question twice. What does it ask you to do?', 'Answer it in one sentence.', 'List three or four points that back up your answer.', 'Write a paragraph for each: the point, the proof, and why it matters.', 'Now write the start and the end.'],
      },
      {
        heading: 'Is it copying?',
        table: {
          head: ['You', 'Is it OK?'],
          rows: [
            ['Use their exact words, in quotation marks, with their name', 'Yes, for a line or two.'],
            ['Put their idea in your words, and say whose it is', 'Yes.'],
            ['Change a few of their words', 'No. It\'s still their sentence.'],
            ['Let AI write it', 'Only if your school or uni says so.'],
          ],
        },
      },
      {
        heading: 'Say where it\'s from',
        text: 'As you go, save who said it, when, and the link or the page. Your school or uni will tell you how to set it out.',
      },
    ],
    habit: { name: 'Save the link', text: 'When I use a fact, I\'ll save where it came from before I write another word.' },
  },
  // --------------------------------------------------------------- interview
  // STAR is as the National Careers Service explains it. What the law says is from Acas and GOV.UK. Read on 2 January 2027.
  'interview/opening': {
    opener: ['Opening questions are really asking one thing: why you, for this job, with these people.'],
    sections: [
      {
        heading: 'What they really want to know',
        table: {
          head: ['They ask', 'They mean'],
          rows: [
            ['"Tell me about yourself"', 'Why would you be good at this job?'],
            ['"Why do you want to work here?"', 'Will you care about it, and will you stay?'],
            ['"What do you know about us?"', 'Did you look?'],
            ['"What\'s your weakness?"', 'Do you notice things, and do something about them?'],
          ],
        },
      },
      {
        heading: 'One minute about you',
        points: [
          { term: 'Now.', text: '"I\'m in my last year at school, and I help at a youth club."' },
          { term: 'Good at.', text: '"I\'m the one who remembers everybody\'s name."' },
          { term: 'Why here.', text: '"I\'d like to do that for your customers."' },
        ],
      },
      {
        heading: 'The night before',
        items: ['Look at their website, and find two things that you like.', 'Read the advert again. Pick out three words that they use.', 'Say your first answer out loud, twice.', 'Check your clothes, and how you\'ll get there.'],
      },
    ],
    habit: { name: 'Your three sentences', text: "Write what you do now, what you're good at, and why this job. Say it out loud twice." },
  },
  'interview/examples': {
    opener: ['"Tell me about a time" wants one real example: the situation, what you did, and how it turned out.'],
    sections: [
      {
        heading: 'Tell it in four parts',
        points: [
          { term: 'Situation.', text: '"It was a Saturday, and two people were off sick."' },
          { term: 'Task.', text: '"I had the till, and there was a queue to the door."' },
          { term: 'Action.', text: '"I asked for help, and told the queue how long it would be."' },
          { term: 'Result.', text: '"Hardly anybody left. Now we have a plan for it."' },
        ],
        after: 'It\'s called STAR. Spend most of your time on the action, and say "I", not "we".',
      },
      {
        heading: 'You have more stories than you think',
        table: {
          head: ['They ask about', 'It could come from'],
          rows: [
            ['Working in a team', 'Sport, a group project, or cooking for your family.'],
            ['A difficult person', 'A customer, a neighbour, or a cousin that you look after.'],
            ['Too much to do', 'Exams and a job in the same month.'],
            ['A mistake', 'Something small and real, that you put right.'],
          ],
        },
      },
    ],
    habit: { name: 'Bank three stories', text: 'Write down three real examples from work, study or life, each with what you did and how it turned out.' },
  },
  'interview/tricky': {
    opener: ['Pausing, asking for the question again and asking for adjustments all show good judgement.'],
    sections: [
      {
        heading: 'Lines to have ready',
        table: {
          head: ['What happens', 'You could say'],
          rows: [
            ['Your mind goes blank', '"Could I have a second to think about that?"'],
            ['You don\'t understand the question', '"Do you mean at work, or in general?"'],
            ['It came out wrong', '"Let me say that again."'],
            ['They ask about a gap', '"I was looking after family. I\'m ready to start now."'],
            ['"Any questions for us?"', '"What would my first week be like?"'],
          ],
        },
      },
      {
        heading: 'Asking for what you need',
        text: 'If you\'re disabled, they have to make reasonable changes. That can include autism, ADHD, dyslexia or a mental health condition. Ask before the day. "Could I see the questions in writing?" "Is there somewhere quiet to wait?"',
      },
    ],
    habit: { name: 'Practise the pause', text: 'Answer one hard question out loud, starting with a breath: "Let me think about that for a second."' },
  },
  'interview/video': {
    opener: ['A video interview is still a conversation. Check your setup, keep short notes, and speak to the camera.'],
    sections: [
      {
        heading: 'Ten minutes before',
        ordered: true,
        items: ['The light\'s in front of me, not behind me.', 'The camera\'s as high as my eyes. A pile of books will do.', 'My phone\'s on silent, and everybody at home knows.', 'I\'ve opened the link, and the charger\'s in.'],
      },
      {
        heading: 'While you\'re on',
        points: [
          { term: 'Look at the camera.', text: 'When you\'re talking, it\'s the same as looking at them.' },
          { term: 'Use notes, not a script.', text: 'Three words for each story.' },
          { term: 'If it freezes.', text: '"Sorry, I lost you after the word team. Could you say it again?"' },
          { term: 'If nobody\'s there.', text: 'Some interviews are recorded. Use the practice question to get used to it.' },
        ],
      },
    ],
    habit: { name: 'Record a practice answer', text: 'Record yourself answering one interview question on your phone, then watch it back once.' },
  },
  // --------------------------------------------------------------- work-tests
  'work-tests/style': {
    opener: ['Work style questionnaires have no right answers, only honest ones. Think of real examples, and answer as you are.'],
    sections: [
      {
        heading: 'How they work',
        points: [
          { term: 'You choose.', text: '"Which is more like you?" Often, both are good.' },
          { term: 'It asks again.', text: 'The same idea comes back in other words.' },
          { term: 'It looks at the fit.', text: 'How you like to work, next to what the job is like.' },
        ],
      },
      {
        heading: 'Answering as you are',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['Picking what sounds best', 'Picking what you did last time.'],
            ['"Strongly agree" to everything', 'Keeping it for the ones that really are you.'],
            ['Starting at midnight', 'Doing it rested, and in one go.'],
            ['Asking a friend to do it', 'Doing it yourself. You\'re the one who\'ll have the job.'],
          ],
        },
      },
    ],
    habit: { name: 'Three real examples', text: 'Write down three real times you planned ahead, adapted to a change and helped someone. Use them to answer honestly.' },
  },
  'work-tests/warehouse': {
    opener: ['In warehouse and logistics tests, safety comes first, then accuracy, then speed.'],
    sections: [
      {
        heading: 'In this order',
        points: [
          { term: 'Safe.', text: 'Stop anything that could hurt somebody, and say so.' },
          { term: 'Right.', text: 'Scan it, count it, and check the label.' },
          { term: 'Quick.', text: 'Only when the first two are done.' },
        ],
      },
      {
        heading: 'What a good answer looks like',
        table: {
          head: ['What you see', 'What to do'],
          rows: [
            ['A box in front of the fire exit', 'Move it if it\'s safe to, and tell somebody now.'],
            ['Somebody lifting a heavy box alone', '"Hang on, I\'ll take the other end."'],
            ['A target that you can\'t reach safely', 'Tell your supervisor before the shift ends.'],
            ['Something that you broke', 'Own up. The ones that people hide cause the trouble.'],
          ],
        },
      },
    ],
    habit: { name: 'Safe, right, quick', text: 'When you answer a judgement question, check your choice in that order: is it safe, is it right, is it quick?' },
  },
  'work-tests/public': {
    opener: ["Public service tests look for fairness, accuracy and respect for people's privacy."],
    sections: [
      {
        heading: 'What they\'re looking for',
        table: {
          head: ['They care about', 'It looks like'],
          rows: [
            ['Being fair', 'The same rule for your neighbour and for a stranger.'],
            ['Privacy', '"I can\'t share that. I can pass on a message."'],
            ['Honesty', '"I think there\'s a mistake in these figures."'],
            ['Respect', 'Explaining it again, without a sigh.'],
          ],
        },
      },
      {
        heading: 'If you don\'t like the rule',
        points: [
          { term: 'Apply it.', text: 'In the same way, to everybody.' },
          { term: 'Look for the help in it.', text: 'There\'s often some: more time, an appeal, or another service.' },
          { term: 'Say so later.', text: 'To your manager, and not across the counter.' },
        ],
      },
    ],
    habit: { name: 'Fair to everyone', text: 'Before you choose an answer, ask: would this be fair to every member of the public, and could I explain it openly?' },
  },
  'work-tests/in-tray': {
    opener: ['An in-tray tests how you prioritise: read everything, sort it by deadline and impact, and hand on what others should do.'],
    sections: [
      {
        heading: 'Which one first?',
        table: {
          head: ['It is', 'So'],
          rows: [
            ['Important, and due today', 'Do it first.'],
            ['Important, and due next week', 'Choose a time for it, and write it down.'],
            ['Urgent, and somebody else\'s job', 'Hand it on, with everything that they need.'],
            ['Not important, and not urgent', 'Leave it until last.'],
          ],
        },
      },
      {
        heading: 'Ten emails, one clock',
        points: [
          { term: 'Read them all.', text: 'The last one may change the first one.' },
          { term: 'Look for dates.', text: 'Then for anybody who\'s stuck until you answer.' },
          { term: 'Write down why.', text: 'They often ask you to explain your order.' },
          { term: 'Something missing?', text: 'Ask one short question, and get on with the next thing.' },
        ],
      },
    ],
    habit: { name: 'Skim, sort, start', text: 'Next time your inbox is busy, skim everything first, sort it by deadline and impact, then start.' },
  },
  // --------------------------------------------------------------- administrator
  'administrator/trust': {
    opener: ['Confidentiality and honesty are the heart of office work. When in doubt, check before you share.'],
    sections: [
      {
        heading: 'Before you share, pay or send',
        table: {
          head: ['They want', 'What to do'],
          rows: [
            ['Somebody\'s phone number', 'Take a message, and pass it on.'],
            ['Your login, for a minute', '"I can\'t lend it. I can do it for you now."'],
            ['Money sent to a new account, today', 'Ring the number that you already had for them.'],
            ['The petty cash to match', 'Say what\'s missing. Never change the list.'],
          ],
        },
      },
      {
        heading: 'If you send it to the wrong person',
        points: [
          { term: 'Tell your manager.', text: 'Now, not after lunch. Some mistakes have to be reported within 72 hours.' },
          { term: 'Say what was in it.', text: 'Names, addresses and bank details matter most.' },
          { term: 'Don\'t hide it.', text: 'If you delete your copy, they still have theirs.' },
        ],
      },
    ],
    habit: { name: 'Verify first', text: 'Before you share personal information, check who is asking and whether they are allowed to know.' },
  },
  'administrator/priorities': {
    opener: ['When everything is urgent: ask, plan, and tell people early.'],
    sections: [
      {
        heading: 'Three questions that save an afternoon',
        text: '"When do you need it?" "What would a good one look like?" "What should I put down to do this?"',
      },
      {
        heading: 'When it won\'t all fit',
        points: [
          { term: 'Say so early.', text: 'At 11 in the morning, not at 4.' },
          { term: 'Say how long.', text: '"This takes two hours, and so does that."' },
          { term: 'Let them choose.', text: '"Which would you like first?"' },
        ],
      },
      {
        heading: 'Back after a week off',
        points: [
          { term: 'Ask.', text: '"What changed while I was away?"' },
          { term: 'Sort.', text: 'Your manager\'s messages first. Then anything with a date in it.' },
          { term: 'Let go.', text: 'A lot of it has sorted itself out.' },
        ],
      },
    ],
    habit: { name: 'Flag it early', text: 'If something will be late, tell the person as soon as you know, not at the deadline.' },
  },
  'administrator/people': {
    opener: ['Professional relationships rest on discretion, calm and taking feedback well.'],
    sections: [
      {
        heading: 'When somebody\'s upset',
        points: [
          { term: 'Listen.', text: 'All the way to the end.' },
          { term: 'Say it back.', text: '"You came all this way, and nobody had told you."' },
          { term: 'Say what you can do.', text: '"I can book you in for three o\'clock."' },
        ],
        after: 'You can be sorry that it happened without saying that it was your fault.',
      },
      {
        heading: 'Words to borrow',
        table: {
          head: ['What happens', 'You could say'],
          rows: [
            ['They want the gossip', '"I can\'t talk about it. You could ask her how she is."'],
            ['Somebody takes the credit', '"I\'m glad that it helped. I\'ll send everybody the file I made."'],
            ['"You were a bit short with people"', '"Thanks for telling me. Could you give me an example?"'],
          ],
        },
      },
    ],
    habit: { name: 'Listen, sum up, reply', text: 'When someone is upset or critical, let them finish, sum up what you heard, then reply.' },
  },
  'administrator/asking': {
    opener: ['Asking for training, time or adjustments is part of doing a job well.'],
    sections: [
      {
        heading: 'A good ask has three parts',
        points: [
          { term: 'What\'s hard.', text: '"I lose track when people give me jobs in the corridor."' },
          { term: 'What would help.', text: '"Could you send them in a message?"' },
          { term: 'What they get.', text: '"Then nothing gets missed."' },
        ],
      },
      {
        heading: 'What you can ask for',
        table: {
          head: ['You need', 'Good to know'],
          rows: [
            ['Somebody to show you how', 'It\'s normal. Nobody can know a system before they\'ve seen it.'],
            ['Different hours', 'You can ask from your first day. They have to answer within two months.'],
            ['A change because you\'re disabled', 'They have to make it, if it\'s reasonable.'],
            ['Less to do', 'Show them the list, and ask what comes first.'],
          ],
        },
        after: 'The law here is for England, Scotland and Wales.',
      },
    ],
    habit: { name: 'One clear ask', text: 'Write down one thing that would help you work better, and ask for it.' },
  },
  // --------------------------------------------------------------- customer-service
  'customer-service/complaints': {
    opener: ['Listen first, never guess, and say what you can do.'],
    sections: [
      {
        heading: 'Small changes, calmer people',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['"That\'s our policy"', '"I can\'t refund it myself. I can ask my manager."'],
            ['"I think so"', '"I don\'t know. I\'ll find out, and ring you by four."'],
            ['"You should have read it"', '"I can see how that happened."'],
            ['"Calm down"', '"That sounds really annoying. Let\'s sort it out."'],
          ],
        },
      },
      {
        heading: 'If the mistake was yours',
        points: [
          { term: 'Tell them first.', text: 'Before they pay, travel or sign.' },
          { term: 'Say sorry once.', text: '"I\'m sorry, I gave you the wrong price."' },
          { term: 'Then help.', text: '"Here\'s what I can do."' },
        ],
      },
      {
        heading: 'A bad review',
        text: 'Write two calm lines where everybody can see them. Then move it somewhere private. "I\'m sorry about your wait. Please message us, and we\'ll put it right."',
      },
    ],
    habit: { name: 'Heard, then helped', text: "With your next complaint, repeat back what the customer needs before you offer a fix." },
  },
  'customer-service/pressure': {
    opener: ['Staying calm under pressure is a skill, and so is knowing when to hand over or end a conversation.'],
    sections: [
      {
        heading: 'Angry, or abusive?',
        table: {
          head: ['They', 'What to do'],
          rows: [
            ['Shout that they\'ve waited for an hour', 'They\'re angry about the wait. Listen, and help.'],
            ['Call you names', '"I want to help. I can\'t if you speak to me like that."'],
            ['Do it again', 'End it, in the way your employer has shown you. Write down what happened.'],
            ['Threaten you', 'Get away, and get help. Call 999 if you\'re in danger.'],
          ],
        },
      },
      {
        heading: 'When the queue\'s out of the door',
        points: [
          { term: 'Look up.', text: '"I\'ll be with you in five minutes." People mostly want to know that you\'ve seen them.' },
          { term: 'Ask for help early.', text: 'When you first notice, not when you can\'t cope.' },
          { term: 'One at a time.', text: 'The person in front of you gets all of you.' },
        ],
      },
      {
        heading: 'After a bad one',
        items: ['Take two minutes away from the counter.', 'Tell somebody what happened.', 'If they\'re still outside, don\'t leave on your own.'],
      },
    ],
    habit: { name: 'Your exit line', text: 'Prepare one calm line for abuse: "I want to help, but I can\'t carry on if you speak to me like that."' },
  },
};
