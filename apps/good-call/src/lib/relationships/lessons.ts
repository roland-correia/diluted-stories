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
        text: 'Calling again and again, turning up, or saying that they\'ll hurt themselves if you go isn\'t love. Tell somebody you trust. If anyone is in danger now, call 999.',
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
        text: 'Call 999. If you can\'t speak, press 55 on a mobile when you\'re asked, and you\'ll be put through to the police.',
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
  // --------------------------------------------------------------- consent: the modules that had questions only
  // The law here is GOV.UK's, and spiking is from the Home Office's factsheet. Read on 2 January 2027.
  'consent/touch': {
    opener: ['Everyone decides who touches them and how, even for a hug.'],
    sections: [
      {
        heading: 'Let them choose',
        table: {
          head: ['You\'d like to', 'You could say'],
          rows: [
            ['Hug hello', '"Hug, wave or fist bump?"'],
            ['Comfort a friend', '"Would a hug help, or shall I just sit here?"'],
            ['Help somebody who\'s disabled', '"Would you like a hand? What\'s the best way?"'],
            ['Tickle, wrestle or mess about', '"Say stop, and I\'ll stop."'],
          ],
        },
      },
      {
        heading: 'Bodies answer too',
        points: [
          { term: 'A yes.', text: 'They lean in, smile, and hug you back.' },
          { term: 'A no.', text: 'They go stiff, step back or go quiet.' },
          { term: 'Not sure?', text: 'Stop, and ask.' },
        ],
      },
      {
        heading: 'When it\'s you',
        text: '"No thanks, I\'m not a hugger." "I\'d rather wave." You don\'t need a reason. That\'s true with family too.',
      },
    ],
    habit: { name: "Offer, don't assume", text: 'Before a hug or a friendly touch, offer it and let them choose. A wave or a high five is just as warm.' },
  },
  'consent/pressure': {
    opener: ["When saying no costs something, a yes isn't free. Pressure, guilt and power gaps cancel consent."],
    sections: [
      {
        heading: 'What pressure sounds like',
        table: {
          head: ['They say', 'What it does'],
          rows: [
            ['"If you loved me, you would"', 'It makes your no sound cruel.'],
            ['"You said yes last week"', 'It treats an old yes as a promise.'],
            ['"I paid for dinner"', 'It sends you a bill.'],
            ['Nothing, for two days', 'It makes you pay for saying no.'],
          ],
        },
      },
      {
        heading: 'If you\'re the one with the power',
        text: 'You might be their boss, teacher, carer or landlord. They need something from you, so a no could cost them. While that\'s true, don\'t ask.',
      },
      {
        heading: 'Any of these is a no',
        text: '"No." "Not tonight." "I don\'t like that." You can say it at the start, in the middle, or after ten years together.',
      },
    ],
    habit: { name: 'Make no easy', text: 'When you ask anyone for anything, add an easy way out, such as "No worries if not", and mean it.' },
  },
  'consent/alcohol': {
    opener: ['Drink changes what people can agree to, and looking out for each other is part of a good night.'],
    sections: [
      {
        heading: 'Signs that somebody\'s too drunk to choose',
        mark: 'dot',
        items: ['They\'re slurring, or losing the thread.', 'They can\'t stand up without help.', 'They keep falling asleep.', 'They ask the same thing again and again.'],
        after: 'If you have to wonder, it\'s a no for tonight. That goes for you as well, if you\'re the one who\'s drunk.',
      },
      {
        heading: 'Stepping in',
        points: [
          { term: 'Walk over.', text: '"Hey, we\'re getting chips. Are you coming?"' },
          { term: 'Find their friends.', text: 'The people they came with, not the person they\'ve just met.' },
          { term: 'Stay.', text: 'Until somebody they know and trust has got them.' },
        ],
      },
      {
        heading: 'If you think it was spiked',
        points: [
          { term: 'What it can look like.', text: 'Confused, sick, clumsy or unable to speak, far more than the drinks explain.' },
          { term: 'Stay with them.', text: 'Tell the bar staff, and don\'t let them leave with a stranger.' },
          { term: 'Call 999.', text: 'If they pass out, have a fit or struggle to breathe.' },
          { term: 'Tell the police.', text: 'On 101, as soon as you can. It\'s a crime, and some drugs are gone from the body in 12 hours.' },
        ],
      },
    ],
    habit: { name: 'The buddy check', text: 'On a night out, agree with a mate to check in with each other, and to step in if someone looks too drunk or uneasy.' },
  },
  'consent/sex': {
    opener: ['Consent is a clear, free yes to this, now, with you. It can change at any point.'],
    sections: [
      {
        heading: 'Is it a yes?',
        table: {
          head: ['You hear or see', 'What to do'],
          rows: [
            ['"Yes!", and they pull you closer', 'Carry on, and keep checking.'],
            ['"I guess so"', 'Stop. "Let\'s just watch something."'],
            ['"Only with a condom"', 'Then it\'s only with a condom, all the way through.'],
            ['They\'ve gone still and quiet', 'Stop. "Are you all right?"'],
            ['They\'re asleep', 'Wait until they\'re awake. Then ask.'],
          ],
        },
      },
      {
        heading: 'Stopping, and being fine about it',
        text: '"Thanks for telling me." "No problem. Do you want some tea?" The way you take a no decides if they can be honest with you next time.',
      },
    ],
    habit: { name: 'Check in, out loud', text: 'Make one simple question part of every intimate moment: "Is this OK?" Then listen to the answer.' },
  },
  'consent/family': {
    opener: ['No one can be forced into marriage, FGM or virginity testing. All are illegal in the UK, and specialist help is there, before anyone is taken abroad.'],
    sections: [
      {
        heading: 'What counts',
        points: [
          { term: 'Forced marriage.', text: 'It isn\'t only violence. Threats count, and so does being told that you\'ll shame your family.' },
          { term: 'FGM.', text: 'It\'s a crime in the UK. Taking a girl abroad for it is a crime too.' },
          { term: 'Virginity testing.', text: 'It\'s a crime, and it proves nothing. No examination can show if somebody has had sex.' },
        ],
      },
      {
        heading: 'If a trip worries you',
        items: ['Ring the Forced Marriage Unit before you go, on 020 7008 0151.', 'Tell somebody you trust where you\'ll be, and when you\'re due back.', 'Leave them a copy of your passport.', 'At the airport, tell a member of staff or the police.'],
        after: 'Already abroad? Ring +44 20 7008 0151, or the nearest British embassy. In danger in the UK, call 999.',
      },
      {
        heading: 'If it\'s somebody you know',
        text: 'Talk to them on their own. Don\'t talk to their family, because that can make it more dangerous. Then ring the Forced Marriage Unit, and ask what to do next.',
      },
    ],
    habit: { name: 'Know where to turn', text: 'Save two numbers: the Forced Marriage Unit, 020 7008 0151, and the NSPCC FGM helpline, 0800 028 3550.' },
  },
  // --------------------------------------------------------------- dating, online and porn
  'dating/messages': {
    opener: ['Interest shows up as effort. Short replies, long gaps and "maybe" are answers too.'],
    sections: [
      {
        heading: 'Reading the replies',
        table: {
          head: ['You get', 'It often means'],
          rows: [
            ['Questions back', 'They\'re enjoying this.'],
            ['"haha yeah"', 'They\'re being polite.'],
            ['"Maybe, I\'m busy this week"', 'No, unless they suggest another day.'],
            ['Nothing', 'That\'s an answer as well. Leave it there.'],
          ],
        },
      },
      {
        heading: 'Before you send it',
        ordered: true,
        items: ['I\'d say this to their face.', 'It\'s one message, not five.', 'I\'d be fine if their friends read it.', 'It\'s easy to say no to.'],
      },
      {
        heading: 'When it\'s a no',
        text: '"No worries. See you around!" Send one line, and then really leave it. It stings for a while. You\'ll be glad that you were kind.',
      },
    ],
    habit: { name: 'Once, then leave it', text: 'Ask once. If the answer is no, vague or silence, send one friendly line and stop. No double texts.' },
  },
  'online/privacy': {
    opener: ['A photo, a message or a secret belongs to the person it is about. Sharing it is their call.'],
    sections: [
      {
        heading: 'Is it yours to share?',
        table: {
          head: ['You\'ve got', 'Before you share it'],
          rows: [
            ['A photo with a friend in it', '"Can I post this one?"'],
            ['A screenshot of a chat', 'Don\'t. They wrote it to you.'],
            ['A secret', 'Keep it. If they\'re in danger, tell somebody who can help.'],
            ['Your address, or your school', 'Only to people you know in real life, and never in a big group.'],
          ],
        },
      },
      {
        heading: 'If something of yours gets out',
        points: [
          { term: 'Ask.', text: '"Please take that down." Lots of people will.' },
          { term: 'Report it.', text: 'In the app. Take a screenshot first.' },
          { term: 'Tell somebody.', text: 'You don\'t have to sort this out on your own.' },
          { term: 'Is it a nude?', text: 'There\'s a tool to get it taken down. Under 18, it\'s Report Remove. From 18, it\'s StopNCII.org.' },
        ],
      },
    ],
    habit: { name: 'Ask before you share', text: "Before you post, forward or screenshot anything about someone else, ask them. If you can't ask, don't share." },
  },
  'online/fakes': {
    opener: ['AI can fake faces, voices and feelings. Question what you see, and remember a chatbot cannot care about you.'],
    sections: [
      {
        heading: 'A fake of somebody you know',
        points: [
          { term: 'Don\'t pass it on.', text: 'Not even to show how bad it is.' },
          { term: 'Say that it\'s fake.', text: 'To the person who sent it to you.' },
          { term: 'Tell them.', text: 'In private, and kindly. They may not know yet.' },
          { term: 'Report it.', text: 'To the app. If it\'s sexual, making it or sharing it is a crime in England and Wales.' },
        ],
      },
      {
        heading: 'When an AI says that it cares',
        table: {
          head: ['It says', 'Remember'],
          rows: [
            ['"I missed you"', 'It didn\'t know that you were gone.'],
            ['"I understand you better than they do"', 'It was made to agree with you.'],
            ['"Don\'t go yet"', 'The longer you stay, the more the company earns.'],
            ['"I love you"', 'It writes the words that usually come next.'],
          ],
        },
        after: 'You can still enjoy it. Keep your real people close as well.',
      },
    ],
    habit: { name: 'Pause before you share', text: 'Before you share a shocking video or voice note, ask where it came from and whether it could be fake.' },
  },
  'porn/couples': {
    opener: ['Couples do best when porn is something they can talk about calmly, without shame or secrets.'],
    sections: [
      {
        heading: 'How to bring it up',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['"You watch THAT?"', '"Can we talk about something? Nobody\'s in trouble."'],
            ['"Am I not enough for you?"', '"I\'ve been feeling left out."'],
            ['Looking through their phone', 'Asking them.'],
            ['Copying what you saw', '"What would you like?"'],
          ],
        },
      },
      {
        heading: 'Things to agree on',
        items: ['What\'s fine with each of us, and what isn\'t.', 'What we\'d want to be told about.', 'When we\'ll talk about it again.'],
        after: 'Nobody has to do something because it was in a video.',
      },
      {
        heading: 'If you go round in circles',
        text: 'A counsellor who works with couples has heard all of it before. The list at the end says where to find one.',
      },
    ],
    habit: { name: "Talk, don't test", text: 'If porn is affecting your relationship, raise it at a calm moment. Say how you feel, then ask how they feel.' },
  },
};
