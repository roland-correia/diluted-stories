// "Steps": something big that is hard to start, cut down until it isn't. Which first step is
// small enough? When will you do it? What comes before what? What do you do when you are stuck?
//
// It is built on two things: the NHS's advice to split tasks up, and studies of "if-then" plans,
// in which people who had decided when and where they would act were more likely to begin (both
// are in the game's sources). It is for everybody, and it suits people with ADHD in particular.

import type { ChoiceQuestion, Level, OrderQuestion } from './types';
import { bankOf } from './written';

const plans: { id: string; level: Level; scene: string; items: [text: string, why: string][]; tip: string }[] = [
  {
    id: 'interview-train', level: 1,
    scene: 'You have an interview in a town you don\'t know. You are going by train.',
    items: [
      ['Check what time you have to be there.', 'Everything else is counted back from this.'],
      ['Find a train that gets in half an hour before.', 'You can\'t choose one until you know when you are due.'],
      ['Work out when to leave the house.', 'This depends on the train, so it comes last.'],
    ],
    tip: 'Start at the end, and count back.',
  },
  {
    id: 'pasta-for-four', level: 1,
    scene: 'You have said that you will cook pasta for four people tonight.',
    items: [
      ['Look at what is in the cupboard.', 'You may have half of it already.'],
      ['Write down what is missing.', 'Now you know what you need, and you won\'t have to hold it in your head.'],
      ['Go to the shop.', 'With a list, you only have to go once.'],
    ],
    tip: 'Look, list, then go.',
  },
  {
    id: 'essay-by-friday', level: 2,
    scene: 'It is Monday. You have an essay to hand in on Friday.',
    items: [
      ['Read the question, and underline what it asks you to do.', 'If you skip this, you can write a good answer to the wrong question.'],
      ['Find three things that help you to answer it.', 'You know what you are looking for now.'],
      ['Write a plan, with one line for each.', 'Put them in order while they are still one line long.'],
      ['Write a rough first draft.', 'It is much easier to write when you know what comes next.'],
    ],
    tip: 'Question, facts, plan, draft.',
  },
  {
    id: 'job-form', level: 2,
    scene: 'You have found a job that you would love.',
    items: [
      ['Check when it closes.', 'It tells you if this is for tonight, or for the weekend.'],
      ['Read what they are looking for, and list it.', 'The list tells you what to write about.'],
      ['Next to each thing, write down a time that you did it.', 'The hard thinking is done before you open the form.'],
      ['Fill in the form.', 'Now it is mostly copying.'],
    ],
    tip: 'Do the thinking before you open the form.',
  },
  {
    id: 'moving-out', level: 3,
    scene: 'You rent a room, and you want to move out this summer.',
    items: [
      ['Read your contract, to see how much notice you have to give.', 'Everything hangs on this. It could be a month, or more.'],
      ['Tell your landlord in writing, with the date.', 'Now there is a day to plan for.'],
      ['Book a van for that day.', 'You can\'t book it until you are sure of the date.'],
      ['Take photos of the empty room.', 'It can only be done once everything is out.'],
    ],
    tip: 'Find the thing that everything else waits for, and do it first.',
  },
  {
    id: 'charity-match', level: 3,
    scene: 'You want to put on a football match for charity.',
    items: [
      ['Ask when you could have the pitch.', 'Without a pitch there is no match, so find this out before anything else.'],
      ['Choose the date.', 'It has to be a day when the pitch is free.'],
      ['Ask people to sign up.', 'They will want to know when it is before they say yes.'],
      ['Pick the teams.', 'You need to know who is coming.'],
    ],
    tip: 'Ask, "What can\'t I do until this is done?"',
  },
];

export const stepsOrders: Omit<OrderQuestion, 'shown'>[] = plans.map((s) => ({
  kind: 'order',
  id: `steps/${s.id}`,
  game: 'steps',
  skill: 'order',
  level: s.level,
  scene: [s.scene],
  ask: 'What order would you do these in?',
  slots: s.items.length === 3 ? ['First', 'Next', 'Last'] : ['First', 'Next', 'After that', 'Last'],
  items: s.items.map(([text, why]) => ({ text, why })),
  method: [s.tip],
}));

const FIRST = 'What is the best first step?';
const WHEN = 'Which plan is most likely to happen?';
const STUCK = 'What would you do now?';

export const stepsChoices: ChoiceQuestion[] = bankOf('steps', FIRST, [
  // ---------------------------------------------------------------- easy
  {
    id: 'messy-room', level: 1, skill: 'size',
    scene: 'Your bedroom is a mess. You have been meaning to tidy it for a week.',
    best: ['Put away five things', 'You can do it now, and you will know when you have finished. Most people carry on after the five.'],
    okay: ['Sort out the desk', 'It is smaller than the whole room. It could still take an hour, so cut it down again.'],
    risky: ['Do the whole room tonight', 'That is the job that you have been putting off all week. It is no smaller today.'],
    tip: 'A good first step takes less than five minutes.',
  },
  {
    id: 'blank-page', level: 1, skill: 'size',
    scene: 'You have an essay to write, and the page is blank.',
    best: ['Type the question at the top', 'It takes a minute, and the page isn\'t blank any more.'],
    okay: ['Write the introduction', 'It is a real step. It is also the hardest part, and it is easier to write at the end.'],
    risky: ['Wait until you are in the mood to write', 'The mood often turns up after you start, and not before.'],
    tip: 'Start with something that you can\'t get wrong.',
  },
  {
    id: 'start-running', level: 1, skill: 'size',
    scene: 'You want to start running. You haven\'t run since school.',
    best: ['Put your trainers by the door tonight', 'It is done in a minute, and tomorrow you will nearly fall over them.'],
    okay: ['Run for half an hour tomorrow morning', 'It is clear, and it has a day. Half an hour is a lot for a first go, though.'],
    risky: ['Sign up for a big race, to give you a push', 'It costs money, and it is months away. You still haven\'t been for a run.'],
    tip: 'Make tomorrow\'s step easier tonight.',
  },
  {
    id: 'ring-the-doctor', level: 1, skill: 'when',
    scene: 'You need to ring the doctor. You keep forgetting.', ask: WHEN,
    best: ['"When I sit down with my breakfast, I\'ll ring"', 'Breakfast will happen anyway, and it will remind you.'],
    okay: ['"I\'ll ring tomorrow morning"', 'It has a day. But a morning is long, and nothing in it will remind you.'],
    risky: ['"I\'ll ring as soon as I get a minute to myself"', 'You won\'t notice the minute when it comes.'],
    tip: 'Tie it to something that you do every day.',
  },
  {
    id: 'learn-spanish', level: 1, skill: 'when',
    scene: 'You want to practise your Spanish.', ask: WHEN,
    best: ['"Ten minutes, on the bus home"', 'It has a time, a place and an end.'],
    okay: ['"Ten minutes a day, every single day"', 'The size is good. You would have to choose the time again every day, though.'],
    risky: ['"Lots more, whenever I have some free time"', 'Free time fills up with other things.'],
    tip: 'Say when, where, and for how long.',
  },
  {
    id: 'phone-again', level: 1, skill: 'stuck',
    scene: 'You are doing your homework. Every two minutes, you pick up your phone.', ask: STUCK,
    best: ['Put it in another room until you have done one question', 'Now it takes effort to get it, and one question isn\'t long to wait.'],
    okay: ['Turn it over, so that you can\'t see the screen', 'It helps a little. It is still in reach, and your hand knows where it is.'],
    risky: ['Tell yourself to stop picking it up', 'You have been doing that for an hour. Move the phone, and you don\'t have to be strong.'],
    tip: 'Change the room, not yourself.',
  },

  // ---------------------------------------------------------------- medium
  {
    id: 'write-a-cv', level: 2, skill: 'size',
    scene: '"Write my CV" has been on your list for a month.',
    best: ['Write down three things that you have done', 'They can be in any order, and badly spelled. It is the start of a CV.'],
    okay: ['Look at some examples to see what a good one is like', 'They are useful. They can also eat the whole evening, with nothing written.'],
    risky: ['Keep Sunday free, and write the whole thing', 'You have had four Sundays. A whole CV is too big to start.'],
    tip: 'If it has been on the list for weeks, it is too big. Cut it up.',
  },
  {
    id: 'pile-of-letters', level: 2, skill: 'size',
    scene: 'There is a pile of letters that you haven\'t opened. You are scared that they are bills.',
    best: ['Open one, and only read it', 'You don\'t have to pay it, or answer it, today. Now you know what one of them is.'],
    okay: ['Sort them into piles by who sent them', 'It gets your hands on them. You still won\'t know what any of them say.'],
    risky: ['Leave them all until you have been paid', 'Bills grow while you aren\'t looking. Many places will give you longer, if you tell them early.'],
    tip: 'When you are scared of it, looking is a whole step.',
  },
  {
    id: 'three-deadlines', level: 2, skill: 'size',
    scene: 'You have missed three deadlines at college, and you have started to avoid your tutor.',
    best: ['Send two lines: "I\'ve fallen behind. Can we talk this week?"', 'It is short, it is true, and now you aren\'t on your own with it.'],
    okay: ['Write a long email that explains everything that went wrong', 'You can tell them all that when you meet. An email like this can take days to send.'],
    risky: ['Catch up on all of it first, and then tell them', 'It would be a fourth deadline, and only you would know about it.'],
    tip: 'Asking for help can be the smallest step there is.',
  },
  {
    id: 'after-tea', level: 2, skill: 'when',
    scene: 'You mean to revise after tea. Then somebody puts the TV on.', ask: WHEN,
    best: ['"When I put my plate in the sink, I\'ll go to my desk"', 'You go before you sit down. Getting up off the sofa is the hard part.'],
    okay: ['"I\'ll start at seven on the dot, whatever is on"', 'A time is good. At seven you will be on the sofa, though, and it will be halfway through.'],
    risky: ['"I\'ll just watch one episode first, and then start"', 'The next one starts on its own. Your revision doesn\'t.'],
    tip: 'Catch yourself between two things, not in the middle of one.',
  },
  {
    id: 'due-on-the-20th', level: 2, skill: 'when',
    scene: 'You have to send a form by the 20th.', ask: WHEN,
    best: ['Put "do the form" in your calendar for 6pm on the 15th', 'You have five days left if something is missing.'],
    okay: ['Put "FORM DUE" in your calendar for the 20th, in red', 'It will tell you about it on the day that it is too late to fix anything.'],
    risky: ['Keep it in your head, because the 20th is easy to remember', 'So was the last one. Let something else do the remembering.'],
    tip: 'Write down the day that you will do it, and not only the day that it is due.',
  },
  {
    id: 'same-question', level: 2, skill: 'stuck',
    scene: 'You have been looking at the same maths question for forty minutes.', ask: STUCK,
    best: ['Leave a gap, do the next one, and ask about it tomorrow', 'You get the marks that you can get, and somebody else can look at this one.'],
    okay: ['Have a ten-minute break, and then come back to it', 'A break often helps. Just don\'t let it take the whole night.'],
    risky: ['Stay there until you have worked it out, however late it gets', 'You will be tired, and the other nine questions will be empty.'],
    tip: 'Stuck for ten minutes? Move on, and mark the place.',
  },
  {
    id: 'ten-things', level: 2, skill: 'stuck',
    scene: 'There are ten things going round in your head, and you can\'t start any of them.', ask: STUCK,
    best: ['Write down all ten, and put a circle round one', 'Your head can stop holding them. Now there is only one to do.'],
    okay: ['Do whichever one is the easiest', 'It gets you moving. The other nine are still going round, though, so write them down too.'],
    risky: ['Do a little bit of each of them, so that nothing gets left out', 'You would finish the day with ten things started, and none of them done.'],
    tip: 'Get it out of your head, and then choose one.',
  },

  // ---------------------------------------------------------------- hard
  {
    id: 'learn-to-drive', level: 3, skill: 'size',
    scene: 'You are 17, and you want to learn to drive. There are lessons, two tests and a lot of money to think about.',
    best: ['Apply for a provisional licence', 'You can\'t have a lesson on the road, or book a test, without one. Everything else waits for it.'],
    okay: ['Work out what the whole thing is going to cost you', 'You will need to. But you can do it while you wait for the licence to come.'],
    risky: ['Book your theory test, so that you have a date to work towards', 'You can\'t. They ask for your licence number when you book.'],
    tip: 'Look for the step that the others are waiting for.',
  },
  {
    id: 'sell-cakes', level: 3, skill: 'size',
    scene: 'Everybody loves your cakes. You want to start selling them.',
    best: ['Ask three people what they would pay for one', 'It is free, you can do it today, and it tells you if the idea works.'],
    okay: ['Think of a name for it, and design a logo', 'It is fun, and it feels like work. It won\'t tell you if anybody will buy one.'],
    risky: ['Order 500 boxes now, while they are on offer', 'You don\'t know if you will sell five.'],
    tip: 'First, do the cheapest thing that could prove you wrong.',
  },
  {
    id: 'wrong-subject', level: 3, skill: 'size',
    scene: 'You started college in September, and you hate your subject. You want to leave.',
    best: ['Ask your tutor for ten minutes, to find out what else there is', 'You may be able to change subject and stay. You won\'t know until you ask.'],
    okay: ['Make a list of everything that you hate about it', 'It will help you to explain. But a list on its own doesn\'t change anything.'],
    risky: ['Stop going in, and decide what to do after that', 'Now you are missing work, and you still haven\'t decided.'],
    tip: 'Before you close a door, find out what is behind the others.',
  },
  {
    id: 'quiet-in-meetings', level: 3, skill: 'when',
    scene: 'You want to speak up more in meetings. Each time, you stay quiet.', ask: WHEN,
    best: ['"When we get to the second thing on the list, I\'ll ask a question"', 'You know when, and you know what. You don\'t have to be brave for the whole hour.'],
    okay: ['"I\'m definitely going to say something in this meeting"', 'You have decided to, and not when. The hour will be over while you wait for a good moment.'],
    risky: ['"I\'ll start to speak up once I feel a bit more confident there"', 'It usually works the other way. You do it, and then you feel more confident.'],
    tip: '"If this happens, I\'ll do that."',
  },
  {
    id: 'snacks-again', level: 3, skill: 'when',
    scene: 'You are trying to save. You still buy snacks on the way home every day.', ask: WHEN,
    best: ['"When I can see the shop, I\'ll cross over"', 'You decide once, now, and not every day outside the door.'],
    okay: ['"I\'ll only spend half as much on snacks this week"', 'It is a fair goal. It doesn\'t say what to do when you are outside the shop and hungry.'],
    risky: ['"I\'m never going to buy a single snack again"', 'One bad day, and it is broken. Then it is easy to give up on the whole thing.'],
    tip: 'Decide what you will do at the moment when it usually goes wrong.',
  },
  {
    id: 'missed-two-days', level: 3, skill: 'stuck',
    scene: 'You went to the gym every other day for three weeks. Now you have missed a whole week, and you feel like giving up.', ask: STUCK,
    best: ['Go tomorrow, for ten minutes', 'It isn\'t about getting fit tomorrow. It is about being somebody who goes.'],
    okay: ['Start again properly on Monday, with the full plan', 'It has a day. But each day that you leave it makes it harder to walk back in.'],
    risky: ['Go for two hours tomorrow, to make up for what you missed', 'You will ache, and you will have one more reason not to go back.'],
    tip: 'Missed some? Do a tiny one next, and not a bigger one.',
  },
  {
    id: 'nearly-finished', level: 3, skill: 'stuck',
    scene: 'Your presentation has been nearly finished for a week. You keep changing the colours.', ask: STUCK,
    best: ['Show it to one person, and fix what they get stuck on', 'They will see what matters. It is hardly ever the colours.'],
    okay: ['Choose a time to stop tonight, and stop when it comes', 'A good way to end it. You still won\'t know if it makes sense to anybody else.'],
    risky: ['Start it again, with a better design from the beginning', 'You would be a week behind, with a new set of colours to choose.'],
    tip: 'Done, and seen by somebody, beats perfect.',
  },
]);
