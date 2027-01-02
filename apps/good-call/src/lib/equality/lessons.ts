// The lessons (src/lib/lessons.ts) on sexism, faith, and being LGBT+. What they say about the law is
// from Acas, GOV.UK and the Office for National Statistics, read on 1 January 2027. They need a
// specialist's eye before release, like everything else about discrimination.

import type { Lesson } from '../lessons';

export const equalityLessons: Record<string, Lesson> = {
  // --------------------------------------------------------------- sexism
  'sexism/roles': {
    opener: ['Sexism is treating someone as less because of their sex.', 'Most of it is small, and so common that people stop seeing it.'],
    sections: [
      {
        heading: 'How it sounds',
        table: {
          head: ['What people say', 'What it says underneath'],
          rows: [
            ['"You throw like a girl."', 'Girls are bad at sport.'],
            ['"I need some strong boys."', 'Girls aren\'t strong, and every boy is.'],
            ['"She\'s so bossy."', 'A boy who did that would be a leader.'],
            ['"Is your dad babysitting?"', 'Looking after children isn\'t a dad\'s job.'],
          ],
        },
      },
      {
        heading: 'The swap test',
        text: 'Swap the boy for a girl, or the girl for a boy. Would anybody still say it? If it suddenly sounds odd, you\'ve found something.',
      },
      {
        heading: 'What you can do',
        items: ['Ask who\'d like to, before you choose for them.', 'Notice who always clears up.', 'Say something small. It doesn\'t have to be a speech.'],
      },
    ],
    habit: { name: 'The swap test', text: 'When something feels off, I\'ll swap the boy and the girl in my head, and see if it still makes sense.' },
  },
  'sexism/boys': {
    opener: ['Boys get told how to be a boy, all day long.', 'You\'re allowed to choose which bits you keep.'],
    sections: [
      {
        heading: 'What you may have been told',
        table: {
          head: ['They say', 'In real life'],
          rows: [
            ['Real men don\'t cry.', 'People cry. It usually helps.'],
            ['Sort it out on your own.', 'The strongest people that you know have somebody to call.'],
            ['Women only want money.', 'Ask three women what they\'d like in a boyfriend.'],
            ['Never say sorry.', 'Then you never get to put anything right.'],
          ],
        },
      },
      {
        heading: 'How the videos work',
        ordered: true,
        items: ['It starts with something useful, like lifting weights.', 'Then it says why you\'re unhappy, and whose fault it is.', 'Then it says that only he will tell you the truth.', 'Then there\'s something to buy.'],
        after: 'You can like the first part, and leave before the second.',
      },
      {
        heading: 'If a mate is going that way',
        text: 'Don\'t laugh at him. Ask what he likes about it. It\'s often that he\'s lonely, or that somebody hurt him. Spend time with him away from the screen.',
      },
    ],
    habit: { name: 'Ask a real one', text: 'When a video tells me what women think, I\'ll ask a woman that I know.' },
  },
  'sexism/work': {
    opener: ['Work has to be fair, whatever your sex.', 'The law covers men and women, from the advert to the last day.'],
    sections: [
      {
        heading: 'What isn\'t allowed',
        mark: 'no',
        items: ['Turning you down because you\'re a woman, or a man.', 'Turning you down because you\'re pregnant, or might be one day.', 'Paying you less than a man, or a woman, who does the same work, just because of your sex.', 'Sexual jokes, comments or touching that you don\'t want.'],
        after: 'Your employer has to try to stop the last one before it happens, and not only after.',
      },
      {
        heading: 'What the pay gap means',
        text: 'In April 2026, the middle woman in full-time work earned 6.8% less an hour than the middle man. Ten years before, it was 9.4%. That compares everybody in every job. It isn\'t two people who do the same one.',
      },
      {
        heading: 'If it happens to you',
        ordered: true,
        items: ['I\'ve written down what was said, when, and who was there.', 'I\'ve told somebody that I trust.', 'I\'ve told a manager, in writing.', 'I\'ve called Acas. It\'s free, on 0300 123 1100.'],
        after: 'Don\'t wait too long. For most things, you have a few months to start a claim.',
      },
    ],
    habit: { name: 'Say whose it was', text: 'In meetings, when I use somebody\'s idea, I\'ll say their name.' },
  },
  // ---------------------------------------------------------------- faith
  'faith/asking': {
    opener: ['You can\'t tell what somebody believes by looking.', 'And two people with the same faith can live it very differently.'],
    sections: [
      {
        heading: 'Easy to ask, easy to answer',
        table: {
          head: ['Try', 'In place of'],
          rows: [
            ['"What do you do for Eid?"', '"Why do you have to do that?"'],
            ['"Is there anything that you don\'t eat?"', '"Can\'t you just have a bit?"'],
            ['"What\'s it like?"', '"Do you really believe that?"'],
          ],
        },
        after: 'They can always say that they\'d rather not talk about it.',
      },
      {
        heading: 'Three things to remember',
        points: [
          { term: 'One person isn\'t all of them.', text: 'Nobody has to explain what a stranger did.' },
          { term: 'Not having a religion counts.', text: 'The law protects people who don\'t believe, in the same way.' },
          { term: 'You can disagree.', text: 'You can think that an idea is wrong, and still be kind to the person.' },
        ],
      },
      {
        heading: 'When it\'s hate',
        text: 'If somebody is threatened, hurt or followed because of their religion, it\'s a crime. Call 101, or 999 if it\'s happening now. If you\'re at school, tell a teacher as well.',
      },
    ],
    habit: { name: 'Ask, don\'t guess', text: 'When I\'m not sure what somebody does or eats, I\'ll ask them, and not their friend.' },
  },
  'faith/practice': {
    opener: ['Faith can be part of an ordinary day: what you eat, wear and do at one o\'clock.', 'Making room for it is usually easy.'],
    sections: [
      {
        heading: 'What it can look like',
        mark: 'dot',
        items: ['Not eating or drinking until the sun goes down.', 'A turban, a headscarf, a cross or a skullcap.', 'Ten quiet minutes to pray.', 'A day off for a festival.', 'Food without pork, without beef, or with no meat at all.'],
        after: 'Plenty of people with a faith do none of these.',
      },
      {
        heading: 'What the rules are',
        points: [
          { term: 'At work.', text: 'They should listen when you ask. A rule that makes it harder for one religion needs a good reason.' },
          { term: 'At school.', text: 'It should nearly always be possible to fit it in with the uniform. They can say no for a good reason, such as safety in a science lesson.' },
        ],
      },
      {
        heading: 'How to ask for it',
        text: '"It\'s Diwali on Friday week. Could I swap my shift with Ben? He\'s said yes." Early, clear, and with a way that it could work.',
      },
    ],
    habit: { name: 'Look ahead', text: 'Before I plan something with food or a date, I\'ll check that it works for everybody.' },
  },
  // ----------------------------------------------------------------- lgbt
  'lgbt/telling': {
    opener: ['If somebody tells you, they trust you.', 'You don\'t need the perfect words.'],
    sections: [
      {
        heading: 'What the letters mean',
        points: [
          { term: 'Lesbian, gay, bisexual.', text: 'Who you\'re attracted to: the same sex, or more than one.' },
          { term: 'Transgender, or trans.', text: 'When somebody feels that their gender isn\'t the same as the sex that they were born with.' },
          { term: 'The plus.', text: 'Other words that people use for themselves.' },
        ],
        after: 'They\'re different things. Being trans doesn\'t tell you who somebody is attracted to.',
      },
      {
        heading: 'If a friend tells you',
        ordered: true,
        items: ['I\'ve said thank you.', 'I\'ve asked how they are.', 'I\'ve asked who else knows.', 'I\'ve carried on being the same friend.'],
      },
      {
        heading: 'What to keep to yourself',
        text: 'All of it, unless they say that you can share it. The only reason to tell an adult is if you think that somebody is in danger. If so, tell your friend that you\'re going to.',
      },
    ],
    habit: { name: 'Ask them', text: 'When somebody asks me about a friend, I\'ll say, "That\'s one to ask them."' },
  },
  'lgbt/words': {
    opener: ['Words land on people who you didn\'t know were there.', 'In any class, bus or office, somebody may be listening.'],
    sections: [
      {
        heading: 'What to say when you hear it',
        points: [
          { term: 'Ask.', text: '"What do you mean by that?"' },
          { term: 'Turn it round.', text: '"What\'s gay about a flat battery?"' },
          { term: 'Be plain.', text: '"I don\'t like that. Can you not?"' },
          { term: 'Be there after.', text: '"Are you all right? That wasn\'t fair."' },
        ],
        after: 'Only if it\'s safe. If not, get away, and tell somebody.',
      },
      {
        heading: 'Questions that nobody has to answer',
        mark: 'dot',
        items: ['About their body.', 'About what they do in bed.', 'About what they used to be called.', 'How they know.'],
      },
      {
        heading: 'If you get it wrong',
        text: '"Sorry, Ellie." Then carry on. Everybody slips. What people remember is if you try.',
      },
    ],
    habit: { name: 'One small line', text: 'I\'ll have one line ready, so that I don\'t freeze the next time that I hear it.' },
  },
  'lgbt/you': {
    opener: ['If you\'re working out who you are, you don\'t have to be quick.', 'You don\'t need a word for it today, and you can change your mind.'],
    sections: [
      {
        heading: 'If you want to tell someone',
        ordered: true,
        items: ['I\'ve picked one person who\'s been kind about it before.', 'I\'ve picked a time when they\'re not in a rush.', 'I know what I\'d like them to keep to themselves.', 'I know who I can call if it goes badly.'],
        after: 'You can write it down, or send a message. It counts just as much.',
      },
      {
        heading: 'If home might not be safe',
        text: 'Then it\'s all right not to tell them. Talk to somebody else first. Akt helps people from 16 to 25 who\'ve been made to leave home, or who are afraid that they will be.',
      },
      {
        heading: 'Who to talk to',
        points: [
          { term: 'Switchboard.', text: 'For anybody who\'s LGBT+, or not sure. Free, on 0800 0119 100.' },
          { term: 'Childline.', text: 'If you\'re under 19. Free, day and night, on 0800 1111.' },
          { term: 'Galop.', text: 'If somebody has hurt or threatened you. Free, on 0800 999 5428.' },
        ],
        after: 'If you feel that you can\'t go on, call Samaritans, on 116 123. In danger, call 999.',
      },
    ],
    habit: { name: 'One person', text: 'I\'ll think of one person who I could tell, even if I\'m not ready yet.' },
  },
};
