// Lessons for Friendship, and for break-ups and control in Dating (src/lib/lessons.ts). What is said
// about friendship comes from Hall (2018), Boothby and others (2018) and Liu and others (2022); the signs
// of control are GOV.UK's, the NHS's and the Crown Prosecution Service's. All read on 2 January 2027.

import type { Lesson } from '../lessons';

export const relationshipsLessons: Record<string, Lesson> = {
  // ---------------------------------------------------------------- friendship
  'friendship/meeting': {
    opener: ['After a first chat, people usually like you more than you think they did.', 'So the next hello is less of a risk than it feels.'],
    sections: [
      {
        heading: 'Easy first words',
        items: ['"Is anybody sitting here?"', '"How do you know everyone?"', '"Have you worked out where the canteen is?"', '"I like your bag. Where\'s it from?"'],
        after: 'They don\'t have to be clever. They only have to be friendly.',
      },
      {
        heading: 'What turns a hello into a friend',
        points: [
          { term: 'Seeing them again.', text: 'Join something that happens every week, with the same people.' },
          { term: 'Having fun together.', text: 'Games, food and jokes bring people closer than working side by side does.' },
          { term: 'Hours.', text: 'One study put it at about 50 together to feel like casual friends, and more than 200 to become close.' },
          { term: 'Asking.', text: 'Somebody has to say, "Shall we get food after this?"' },
        ],
      },
    ],
    habit: { name: 'Two words more', text: 'Once a day, I\'ll say one more thing than hello to somebody that I don\'t know well.' },
  },
  'friendship/rows': {
    opener: ['Good friends fall out. What matters is what happens next.', 'You can\'t win a row with somebody you want to keep.'],
    sections: [
      {
        heading: 'Say it so that they can hear it',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['"You always do this."', '"Yesterday, when you told them, I felt stupid."'],
            ['"You don\'t care about me."', '"I needed you, and I didn\'t know how to ask."'],
            ['"Everybody thinks so too."', '"This is how it was for me."'],
            ['"Fine. Whatever."', '"I\'m too angry to talk now. Tomorrow?"'],
          ],
        },
      },
      {
        heading: 'A sorry that works',
        points: [
          { term: 'Say what you did.', text: '"I called you a liar in front of everyone."' },
          { term: 'Say that it was wrong.', text: 'And leave out the "but". It turns a sorry back into a row.' },
          { term: 'Put it right.', text: '"I\'ll tell them that it wasn\'t true."' },
          { term: 'Then wait.', text: 'They don\'t have to forgive you today.' },
        ],
      },
    ],
    habit: { name: 'Sleep, then send', text: 'When I\'m angry, I\'ll write it, leave it until the morning, and read it again before I send it.' },
  },
  'friendship/distance': {
    opener: ['Most friendships don\'t end. They change size.', 'Being left out hurts, and it isn\'t always on purpose.'],
    sections: [
      {
        heading: 'What it can mean',
        table: {
          head: ['What you see', 'It could also be'],
          rows: [
            ['They went out without you', 'Somebody thought that somebody else had asked you.'],
            ['They write less', 'A new job, a new partner, or a bad month.'],
            ['You run out of things to say', 'You\'ve both changed. That\'s allowed.'],
          ],
        },
        after: 'You can\'t tell from outside. Ask.',
      },
      {
        heading: 'Is it one-sided?',
        items: ['Do they ask how you are, and wait for the answer?', 'Do they turn up when there\'s nothing in it for them?', 'Can you say no without paying for it?', 'Do you feel better after seeing them, most of the time?'],
        ordered: true,
        after: 'Nobody gets every one of them right every week. Look at the last few months.',
      },
    ],
    habit: { name: 'One old friend', text: 'Once a month, I\'ll write to somebody I\'ve lost touch with. Only, "This made me think of you."' },
  },

  // ---------------------------------------------------------------- dating
  'dating/endings': {
    opener: ['Ending it well is a kindness, even when it hurts.', 'And if you\'re the one who\'s hurting, it does get lighter.'],
    sections: [
      {
        heading: 'If you\'re ending it',
        points: [
          { term: 'Be clear.', text: '"I don\'t want us to be together any more." Not "maybe", and not "a break", unless you mean it.' },
          { term: 'Be short.', text: 'Give one honest reason. A list of their faults helps nobody.' },
          { term: 'Be safe.', text: 'If you\'re afraid of them, do it by message or with somebody nearby. You don\'t owe them a meeting.' },
        ],
      },
      {
        heading: 'If it\'s been ended',
        points: [
          { term: 'Let it be sad.', text: 'You\'ve lost something. Crying isn\'t going backwards.' },
          { term: 'Make it hard to look.', text: 'Mute them, and move the photos out of sight.' },
          { term: 'Fill the gap.', text: 'Plan something for the time when you used to see them.' },
          { term: 'Keep eating and sleeping.', text: 'If you still can\'t after two weeks, tell a doctor.' },
        ],
      },
      {
        heading: 'If they won\'t let it end',
        text: 'Calling again and again, turning up, or saying that they\'ll hurt themselves if you go isn\'t love. Tell somebody you trust. If anyone is in danger now, ring 999.',
      },
    ],
    habit: { name: 'A friend for the evenings', text: 'When I want to look at their page, I\'ll message a friend instead.' },
  },
  'dating/control': {
    opener: ['Control often starts as something that looks like love.', 'It can happen to anyone, in any kind of relationship. It\'s never your fault.'],
    sections: [
      {
        heading: 'Love, or control?',
        table: {
          head: ['Love sounds like', 'Control sounds like'],
          rows: [
            ['"Have fun! Tell me about it tomorrow."', '"Who was there? Show me."'],
            ['"You look great."', '"You\'re not going out in that."'],
            ['"I miss you."', '"If you loved me, you\'d stay in."'],
            ['"I was wrong. I\'m sorry."', '"Look what you made me do."'],
          ],
        },
      },
      {
        heading: 'Signs to look for',
        mark: 'dot',
        items: ['They come between you and your friends or family', 'They check your phone, or want to know where you are all the time', 'They decide what you wear, who you see or what you spend', 'They put you down, and then say that you\'re too sensitive', 'You\'re careful all the time, so that they don\'t get angry'],
        after: 'One of them, once, may be a bad day. Look for a pattern. In England and Wales, controlling a partner again and again can be a crime.',
      },
      {
        heading: 'Who can help',
        points: [
          { term: 'Under 19.', text: 'Childline, 0800 1111. Free, day and night.' },
          { term: 'Women in England.', text: 'The National Domestic Abuse Helpline, 0808 2000 247. Free, day and night. Scotland, Wales and Northern Ireland have their own, on GOV.UK.' },
          { term: 'Men.', text: 'The Men\'s Advice Line, 0808 801 0327.' },
          { term: 'LGBT+ people.', text: 'Galop, 0800 999 5428.' },
          { term: 'Worried about what you do?', text: 'The Respect Phoneline, 0808 802 4040, is for people who want to change.' },
        ],
      },
      {
        heading: 'If you\'re in danger',
        text: 'Ring 999. If you can\'t speak, press 55 on a mobile when you\'re asked, and you\'ll be put through to the police.',
      },
      {
        heading: 'You can ask the police',
        minAge: 16,
        text: 'If you\'re worried about somebody\'s past, you can ask the police whether they have been abusive before. In England and Wales, it\'s often called Clare\'s Law. You can ask about a friend\'s partner too.',
      },
    ],
    habit: { name: 'One person who knows', text: 'I\'ll keep one person outside my relationship that I can tell anything to.' },
  },

  // -------------------------------------------------------------- online
  // From the UK's National Cyber Security Centre: staying secure online (December 2026), and
  // recovering a hacked account. Read on 2 January 2027.
  'online/accounts': {
    opener: ['Your email is the key to everything else that you use.', 'Look after that one first.'],
    sections: [
      {
        heading: 'In this order',
        ordered: true,
        items: ['Start with your email.', 'If it offers a passkey, turn it on.', 'If it doesn\'t, use a password that you don\'t use anywhere else, and turn on two-step sign-in.', 'Get a password manager to make and remember the rest.', 'Keep your backup codes somewhere that isn\'t your phone.'],
      },
      {
        heading: 'If somebody gets in',
        ordered: true,
        items: ['Get back in, through the company\'s own help pages.', 'In your email settings, check that nothing\'s being sent on to somebody else.', 'Change the password, there and anywhere else that you used it.', 'Log out everywhere.', 'Tell your friends. If you\'ve lost money, tell your bank.'],
      },
      {
        heading: 'Selling your phone',
        text: 'Copy what you want to keep. Then look for "erase all content" or "factory reset" in the settings. Deleting your photos isn\'t enough.',
      },
    ],
    habit: { name: 'Email first', text: 'Tonight, I\'ll give my email its own password or passkey, and turn on two-step sign-in.' },
  },
};
