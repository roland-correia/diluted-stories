// Lessons for Thinking (src/lib/lessons.ts). The research: Arkes and Blumer (1985) on money that has gone,
// Grossmann and Kross (2014) on advice for a friend, Gollwitzer and Sheeran (2006) on plans that say when
// and where, and Harkin and others (2016) on keeping count. Checked on 2 January 2027.

import type { Lesson } from '../lessons';

export const skillsLessons: Record<string, Lesson> = {
  'thinking/deciding': {
    opener: ['A good choice can still turn out badly, and a bad one can get lucky.', 'So judge how you chose, and not only how it went.'],
    sections: [
      {
        heading: 'How long should it take?',
        table: {
          head: ['Can you undo it?', 'Then'],
          rows: [
            ['Easily: a haircut, a film, a phone case', 'Choose today.'],
            ['With some trouble: a phone contract, a flat', 'Sleep on it, and compare two or three.'],
            ['Hardly: leaving school, a big loan, a tattoo', 'Take weeks, and ask people who\'ve done it.'],
          ],
        },
      },
      {
        heading: 'Three ways to get unstuck',
        points: [
          { term: 'Ask what you\'d tell a friend.', text: 'People think more wisely about other people\'s problems than about their own.' },
          { term: 'Forget what you\'ve spent.', text: 'Money and hours that have gone don\'t come back, whatever you choose.' },
          { term: 'Say what good enough is.', text: 'Write down three things that it must do. Then stop looking when you find it.' },
        ],
      },
    ],
    habit: { name: 'What would I tell a friend?', text: 'When I\'m stuck on a choice, I\'ll write down what I\'d tell a friend, and read it back.' },
  },
  'thinking/reasons': {
    opener: ['Somebody can be wrong for good reasons, and right for bad ones.', 'Look at the reasons.'],
    sections: [
      {
        heading: 'Four weak reasons',
        table: {
          head: ['What it sounds like', 'What\'s wrong with it'],
          rows: [
            ['"Well, you do it too!"', 'It\'s about you, not about the point.'],
            ['"It went up after we changed it."', 'After isn\'t the same as because.'],
            ['"Either we do this, or it\'s over."', 'There are nearly always more than two choices.'],
            ['"My uncle did it, and he was fine."', 'One person isn\'t everybody.'],
          ],
        },
      },
      {
        heading: 'Questions that help',
        items: ['"How do you know?"', '"What would change your mind?"', '"What else could explain it?"', '"Who would disagree, and why?"'],
        after: 'Ask them kindly, and ask yourself the same ones.',
      },
      {
        heading: 'When you\'re the one who\'s wrong',
        text: '"You\'re right. I hadn\'t thought of that." It takes five seconds, and it ends the argument.',
      },
    ],
    habit: { name: 'The other side first', text: 'Before I say what I think, I\'ll say the best reason against it.' },
  },
  'thinking/goals': {
    opener: ['Wanting it isn\'t a plan.', 'A plan says when, where, and what you\'ll do on a bad day.'],
    sections: [
      {
        heading: 'From a wish to a plan',
        table: {
          head: ['A wish', 'A plan'],
          rows: [
            ['"I want to get fit."', '"After school on Tuesdays, I\'ll walk home instead of taking the bus."'],
            ['"I should read more."', '"When I get into bed, I\'ll read two pages."'],
            ['"I\'ll save some money."', '"On payday, £20 goes into the other account."'],
          ],
        },
      },
      {
        heading: 'What keeps it going',
        points: [
          { term: 'One at a time.', text: 'Four new things in one week are hard to remember.' },
          { term: 'A tiny version.', text: 'Decide now what you\'ll do on your worst day. Two minutes counts.' },
          { term: 'A mark on paper.', text: 'People who keep count get further, and more so when it\'s written down.' },
          { term: 'A way back.', text: 'You\'ll miss a day. Do the tiny version the day after.' },
        ],
      },
    ],
    habit: { name: 'When, then', text: 'I\'ll turn one wish into a plan: "When ..., I\'ll ...", and put it where I can see it.' },
  },
};
