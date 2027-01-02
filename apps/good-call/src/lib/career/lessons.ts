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
};
