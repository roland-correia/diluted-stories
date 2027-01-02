// Lessons and key words for Brains (src/lib/lessons.ts, src/lib/takeaways.ts): ADHD, autism, dyslexia,
// dyspraxia, finding out, and getting support. What they say is from the NHS, GOV.UK, Acas, the
// National Autistic Society and the British Dyslexia Association, read on 2 January 2027.
// It talks about differences, not faults, and says "autistic person", as most autistic people prefer.

import type { Lesson } from '../lessons';
import type { Takeaways } from '../takeaways';

const word = (term: string, meaning: string) => ({ term, meaning });
const from = (from: string, text: string) => ({ from, text });

export const brainsLessons: Record<string, Lesson> = {
  'brains/adhd': {
    opener: ['ADHD affects how you focus, how you feel time passing, and how easy it is to sit still.', 'It isn\'t laziness, and it isn\'t your fault.'],
    sections: [
      {
        heading: 'What it can look like',
        points: [
          { term: 'Focus.', text: 'Hard to start, or hard to finish. And then, on the right thing, hours go by.' },
          { term: 'Time.', text: 'You lose track of it, and run late.' },
          { term: 'Things.', text: 'Keys, phones and forms go missing.' },
          { term: 'Energy.', text: 'You feel restless, talk a lot, or act before you\'ve thought.' },
        ],
        after: 'Some people have all of these, and some have only a few. In women and girls, it\'s missed more often.',
      },
      {
        heading: 'Worth a try',
        table: {
          head: ['When', 'Try'],
          rows: [
            ['You can\'t start', 'A step so small that it\'s silly. Open the page. Write the title.'],
            ['You forget', 'One list, where you can\'t miss it.'],
            ['You lose things', 'One home for each thing.'],
            ['It goes on too long', '15 or 20 minutes, then a break.'],
          ],
        },
        after: 'Moving around, regular meals and enough sleep can all help too.',
      },
      {
        heading: 'Medicine',
        text: 'It helps some people, and not everybody wants it. A specialist has to start it, and check how you\'re doing. It\'s never something to borrow.',
      },
    ],
    habit: { name: 'One home for my keys', text: 'I\'ll choose one place by the door, and put my keys there every time I come in.' },
  },
  'brains/autism': {
    opener: ['Being autistic changes how you hear, feel and see the world, and how you talk with people.', 'No two autistic people are the same.'],
    sections: [
      {
        heading: 'When it\'s too much',
        points: [
          { term: 'Before.', text: 'Know your own signs. Some people go quiet. Some get snappy, or need to move.' },
          { term: 'During.', text: 'Get away from the noise and the light. Talking can wait.' },
          { term: 'After.', text: 'Rest. You don\'t have to say sorry for it.' },
        ],
      },
      {
        heading: 'Say what you mean',
        table: {
          head: ['Instead of', 'Say'],
          rows: [
            ['"Soon"', '"Before three o\'clock"'],
            ['"Can you sort the kitchen out?"', '"Can you wash up, and wipe the table?"'],
            ['"Come round whenever"', '"Come round at six on Friday"'],
          ],
        },
        after: 'Clear words help everybody, not only autistic people.',
      },
      {
        heading: 'Masking',
        text: 'It means hiding what you need, or copying other people, to fit in. Lots of autistic people do it without knowing. It takes a lot of energy, so find some places where you don\'t have to.',
      },
    ],
    habit: { name: 'My way out', text: 'Before I go somewhere loud, I\'ll find out where I can go if I need it to be quiet.' },
  },
  'brains/dyslexia': {
    opener: ['Dyslexia makes reading, writing and spelling harder work.', 'It has nothing to do with how clever you are.'],
    sections: [
      {
        heading: 'Let the computer do it',
        table: {
          head: ['When there\'s', 'Try'],
          rows: [
            ['A lot to read', 'Have it read out to you. Most phones and computers can, for free.'],
            ['A lot to write', 'Say it out loud, and let it type. Tidy it up after.'],
            ['Too much on the page', 'Bigger letters, more space, or another colour behind them.'],
            ['Something important', 'Ask somebody to read it before you send it.'],
          ],
        },
        after: 'You can do some of this here too. Press "Aa" at the top for bigger letters, more space and other backgrounds.',
      },
      {
        heading: 'It isn\'t only reading',
        mark: 'dot',
        items: ['Remembering things in order', 'Planning, and managing your time', 'Telling left from right', 'Numbers'],
        after: 'It can touch all of these. Lots of dyslexic people are also good at explaining things, and at solving problems.',
      },
      {
        heading: 'In an exam',
        text: 'You may be able to have more time, or to have the questions read out. Ask your school or college early, because it takes time to set up.',
      },
    ],
    habit: { name: 'Read it to me', text: 'When I\'ve got a lot to read, I\'ll have it read out to me first.' },
  },
  'brains/dyspraxia': {
    opener: ['Dyspraxia makes it harder to move smoothly, and to keep your balance.', 'It can also make it harder to plan, and to find your way.'],
    sections: [
      {
        heading: 'Small changes that help',
        table: {
          head: ['When it\'s hard to', 'Try'],
          rows: [
            ['Write by hand', 'Typing it, or recording it.'],
            ['Carry things', 'Fewer things, more trips, and cups with lids.'],
            ['Learn how to do something', 'One step at a time, written down or filmed.'],
            ['Get somewhere new', 'Doing the trip once, before it counts.'],
          ],
        },
      },
      {
        heading: 'Who can help',
        points: [
          { term: 'A GP.', text: 'If it\'s getting in the way at home, at school or at work.' },
          { term: 'An occupational therapist.', text: 'They find easier ways to do everyday things.' },
          { term: 'A physiotherapist.', text: 'They help with balance and strength.' },
        ],
      },
      {
        heading: 'If it\'s new',
        text: 'People are born with dyspraxia. If your balance or your movement has changed or got worse, see a GP.',
      },
    ],
    habit: { name: 'One dry run', text: 'Before my first day somewhere, I\'ll do the whole trip once to learn the way.' },
  },
  'brains/answers': {
    opener: ['Finding out can be a relief. It can also take a long time.', 'You can have help before you have an answer.'],
    sections: [
      {
        heading: 'Who to ask',
        table: {
          head: ['You\'re wondering about', 'Start with'],
          rows: [
            ['ADHD or autism', 'A GP, or the SENCO at school.'],
            ['Dyslexia', 'The SENCO. Doctors don\'t test for it, and most people have to pay for the full test.'],
            ['Dyspraxia', 'A GP.'],
          ],
        },
      },
      {
        heading: 'Take with you',
        items: ['Three things that are hard, with an example of each', 'How long it\'s been like this', 'How it gets in your way', 'Somebody who knows you well, if you\'d like them there'],
      },
      {
        heading: 'While you wait',
        text: 'Ask for changes at school or at work now. In England, ask your GP about "Right to Choose". It may let you pick a clinic with a shorter wait.',
      },
      {
        heading: 'Telling people',
        text: 'You don\'t have to. You can tell one person. Or you can say only what helps: "It\'s easier for me if it\'s written down."',
      },
    ],
    habit: { name: 'Three examples', text: 'This week, I\'ll write down three times when something was harder for me than it looked for other people.' },
  },
  'brains/support': {
    opener: ['Schools, unis and employers have to make fair changes for disabled people.', 'You can ask for one, whatever you call yourself.'],
    sections: [
      {
        heading: 'Who to ask',
        table: {
          head: ['Where', 'Who, and what for'],
          rows: [
            ['School or college', 'The SENCO, or learning support. More time, clear instructions, a quiet room.'],
            ['Uni', 'The disability team. In England, Disabled Students\' Allowance can pay for software, equipment and helpers.'],
            ['Work', 'Your manager. A quiet desk, written instructions, more time to read things.'],
            ['Work, when it costs more', 'Access to Work. It\'s a government grant, and you don\'t pay it back.'],
          ],
        },
      },
      {
        heading: 'What to say',
        points: [
          { term: 'What\'s hard.', text: '"I lose track when there are lots of instructions at once."' },
          { term: 'What would help.', text: '"Could you write them down for me?"' },
          { term: 'When to look again.', text: '"Can we see how it\'s going in two weeks?"' },
        ],
      },
      {
        heading: 'A laptop for uni',
        text: 'Don\'t buy one until they\'ve looked at what you need. You can\'t claim for anything that you bought first. If they agree to a new one, you pay the first £200.',
      },
    ],
    habit: { name: 'One clear ask', text: 'This week, I\'ll ask one person for one change that would help me.' },
  },
};

export const brainsTakeaways: Record<string, Takeaways> = {
  'brains/adhd': {
    words: [word('ADHD', 'Attention deficit hyperactivity disorder. It affects focus, energy and how quickly you act.'), word('Hyperfocus', 'Being so deep in one thing that everything else disappears.')],
    learned: [from('tidied-it-twice', 'Can\'t start? Make the first step tiny.'), from('try-harder', 'A hook by the door beats a promise.'), from('take-one-of-mine', 'Never share ADHD medicine. It\'s dangerous, and it\'s a crime.')],
  },
  'brains/autism': {
    words: [word('Overload', 'When there\'s more noise, light or talking than you can take in.'), word('Masking', 'Hiding what you need, so that you look like everybody else.'), word('Stimming', 'Moving or making a sound again and again, like rocking. It can be calming.')],
    learned: [from('the-lights-are-humming', 'Leave before it\'s too much, not after.'), from('he-has-gone-quiet', 'Less noise, fewer words, more time.'), from('whenever-you-get-a-minute', 'Ask for a day and a time.')],
  },
  'brains/dyslexia': {
    words: [word('Dyslexia', 'A difference in how the brain handles written words. It makes reading and spelling harder.'), word('Screen reader', 'Software that reads out what\'s on a screen.')],
    learned: [from('your-turn-next', 'Tell one teacher, and it stops being a surprise.'), from('forty-pages-by-friday', 'Listening counts as reading.'), from('read-out-for-a-laugh', 'Ask for the software. Report the joke.')],
  },
  'brains/dyspraxia': {
    words: [word('Dyspraxia', 'A condition that makes movement and balance harder. Doctors also call it DCD.'), word('Occupational therapist', 'Somebody who helps you to find easier ways to do everyday things.')],
    learned: [from('two-cups-this-week', 'Say what\'s hard, and what would fix it.'), from('two-buses-away', 'Do the trip before the day.'), from('everybody-else-has-passed', 'Keep the goal. Change the tool.')],
  },
  'brains/answers': {
    words: [word('Assessment', 'Meetings and questions that find out if you have something like ADHD or autism.'), word('SENCO', 'The teacher who sorts out extra support at a school.'), word('Right to Choose', 'A rule in England that lets you pick where the NHS sends you, in most cases.')],
    learned: [from('everyone-is-a-bit-like-that', 'Take three examples with you.'), from('it-could-be-two-years', 'Ask for help now. Don\'t wait for the letter.'), from('mum-wants-to-tell-everyone', 'It\'s your news, so you choose who hears it.')],
  },
  'brains/support': {
    words: [word('Reasonable adjustment', 'A change that a school or an employer makes, so that a disabled person isn\'t left behind.'), word('Access to Work', 'Government money for the support that you need to do a job.')],
    learned: [from('nobody-has-noticed', 'Ask for the SENCO. Bring an example.'), from('two-hundred-people-coughing', 'Ask about exams early.'), from('only-until-sunday', 'Apply first, buy later.'), from('next-to-the-printer', 'A quieter desk is an ordinary thing to ask for.')],
  },
};
