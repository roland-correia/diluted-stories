// Lessons for Buying (src/lib/lessons.ts): returns, parcels and subscriptions. What they say is from
// Citizens Advice, Which? and the government's guidance on subscription contracts (December 2026),
// read on 2 January 2027. The rules are the UK's; the advice pages are for England.

import type { Lesson } from '../lessons';

export const moneyLessons: Record<string, Lesson> = {
  'buying/returns': {
    opener: ['Changing your mind and getting something faulty are two different things.', 'Know which one it is, and you know what to ask for.'],
    sections: [
      {
        heading: 'Can you send it back?',
        table: {
          head: ['What happened', 'What you can ask for'],
          rows: [
            ['You went off it, and you bought it in a shop', 'Whatever the shop\'s policy says. It doesn\'t have to say yes.'],
            ['You went off it, and you bought it online', 'Your money back, if you tell them within 14 days of getting it.'],
            ['It\'s faulty, in the first 30 days', 'All of your money back.'],
            ['It\'s faulty, after 30 days', 'They get one try at mending or swapping it. Then your money back.'],
          ],
        },
        after: 'After six months, you may have to show that it was faulty from the start, and you may not get all of it back.',
      },
      {
        heading: 'No 14 days for these',
        points: [
          { term: 'Made for you.', text: 'Anything with your name on it, or made to measure.' },
          { term: 'Opened.', text: 'Things with a seal for hygiene, like earrings. Also discs and software.' },
          { term: 'Won\'t keep.', text: 'Flowers and fresh food.' },
          { term: 'From a person.', text: 'Somebody selling their own things, not a business.' },
        ],
      },
    ],
    habit: { name: 'Photo of the receipt', text: 'When I buy something, I\'ll take a photo of the receipt before I leave the shop.' },
  },
  'buying/parcels': {
    opener: ['A parcel goes missing, and everybody points at somebody else.', 'If you bought it from a business, it\'s the seller who has to sort it out.'],
    sections: [
      {
        heading: 'Nothing came?',
        items: ['Check the address that you gave.', 'Look for a photo, a card or a message. Ask next door.', 'Write to the seller. Ask them to find it, or to send another.', 'If they don\'t answer, ask your bank or card company for your money back.'],
        ordered: true,
        after: 'The seller chases the courier. You don\'t have to.',
      },
      {
        heading: 'If you told them where to leave it',
        text: 'A neighbour or a "safe place" that you picked is your choice. If it goes missing from there, the seller usually doesn\'t owe you another one.',
      },
      {
        heading: 'A text that asks for money',
        text: '"Pay £1.99 and we\'ll bring it back" is nearly always a scam. Don\'t use the link. Go to the seller\'s own site instead.',
      },
    ],
    habit: { name: 'Somewhere with a lock', text: 'When something costs a lot, I\'ll have it sent to a shop or a locker.' },
  },
  'buying/subscriptions': {
    opener: ['Some things are easy to join, and hard to leave.', 'From 1 January 2027, new rules in the UK are on your side.'],
    sections: [
      {
        heading: 'If you signed up on or after 1 January 2027',
        points: [
          { term: 'They have to remind you.', text: 'Before a trial turns into a bill, and about every six months after that.' },
          { term: 'You can leave online.', text: 'If you could join online, you can leave online. An email address on its own isn\'t enough.' },
          { term: 'You get 14 days when you join.', text: 'And 14 more when a trial turns into a payment, or when it renews for a year.' },
          { term: 'You pay for what you used.', text: 'Cancel four days into a year, and they can keep about four days\' worth.' },
        ],
        after: 'Films, games and music can be different. They may ask you to give up the first 14 days, so that you can start at once.',
      },
      {
        heading: 'If you signed up before that',
        text: 'The older rules still count. So does asking. It\'s always worth writing to say that you\'re leaving.',
      },
      {
        heading: 'Stopping the payment isn\'t leaving',
        text: 'You can tell your bank to stop a card payment, and it has to. But you may still owe the company, so tell them too, in writing.',
      },
    ],
    habit: { name: 'The day before', text: 'When I start a trial, I\'ll put a reminder in my phone for the day before it ends.' },
  },
  // --------------------------------------------------------------- earning
  // From the National Crime Agency and the Home Office on county lines, read on 2 January 2027.
  'earning/exploitation': {
    opener: ['Easy money, gifts and favours can be traps. If someone is pulling you into crime, you are the victim, and help is there.'],
    sections: [
      {
        heading: 'How it often goes',
        points: [
          { term: 'A present.', text: 'Trainers, food, a vape, or somebody who listens to you.' },
          { term: 'A favour.', text: '"Drop this off for me." "Can I use your bank account?"' },
          { term: 'A debt.', text: '"You lost it, so you owe us." Sometimes they set that up themselves.' },
          { term: 'A threat.', text: 'Now it\'s about your family, or about telling the police.' },
        ],
      },
      {
        heading: 'What they say, and what\'s true',
        table: {
          head: ['They say', 'What\'s true'],
          rows: [
            ['"You\'ll be the one who gets arrested"', 'If they pushed you into it, you may be a victim of a crime. Say so, and get help.'],
            ['"It\'s only a bag"', 'You don\'t know what\'s in it. They won\'t be there if you\'re stopped.'],
            ['"Nobody will believe you"', 'Childline hears this a lot. They\'ll listen, and they won\'t judge you.'],
            ['"You owe us"', 'It\'s how they keep you. You don\'t have to pay it off.'],
          ],
        },
      },
      {
        heading: 'Getting out',
        items: ['Tell an adult you trust, or ring Childline on 0800 1111.', 'Keep the messages.', 'Don\'t go and meet them on your own, even to give something back.', 'If you\'re in danger now, call 999.'],
      },
    ],
    habit: { name: 'Name your adult', text: 'Think of one adult you could tell if someone offered you easy money or asked you to carry something.' },
  },
};
