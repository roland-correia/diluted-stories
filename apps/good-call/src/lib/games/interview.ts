// "Build the answer": the STAR method for interview questions. S is the situation you had
// to deal with, T the task you were given, A the action you took, and R the result and
// what you learned (National Careers Service). Every example is made up.

import type { ChoiceQuestion, Level, OrderQuestion } from './types';

export const interviewSkills: Record<string, string> = {
  order: 'Putting it in order',
  missing: 'Finding the gap',
  action: 'Saying what you did',
  result: 'Showing what changed',
  honest: 'Honest answers',
};

const SLOTS = ['Situation', 'Task', 'Action', 'Result'];
const starWhy = ['Situation: where you were and what was going on.', 'Task: what you had to do.', 'Action: what you did, step by step.', 'Result: what happened, and what you learned.'];

const answers: { id: string; level: Level; question: string; parts: [string, string, string, string] }[] = [
  {
    id: 'bakery',
    level: 1,
    question: 'Tell me about a time you worked in a team.',
    parts: [
      'At my weekend job in a bakery, two people were off sick on our busiest Saturday.',
      'The three of us left had to get 40 orders ready by midday.',
      'I listed the orders by collection time, then asked who wanted to bake, box and serve.',
      'Every order was ready on time, and the manager still uses that list.',
    ],
  },
  {
    id: 'coats',
    level: 1,
    question: 'Tell me about a problem you solved.',
    parts: [
      'I volunteer in a charity shop, and donated coats kept vanishing from the stock list.',
      'I was asked to find out why before the winter sale.',
      'I followed one coat from the door to the rail, saw that it was tagged too late, and suggested tagging at the door.',
      'The next stock check matched, and I learned to look at how things are done before blaming anyone.',
    ],
  },
  {
    id: 'lights',
    level: 2,
    question: 'Describe a time you were under pressure.',
    parts: [
      'A week before our school show, the person doing the lights moved away.',
      'I was the stage manager, so I had to find a way to run the lights without them.',
      'I asked for their notes, learned the main cues, and cut the ones we could manage without.',
      'Both nights ran smoothly, and I now write notes for anything only I know how to do.',
    ],
  },
  {
    id: 'pricelist',
    level: 2,
    question: 'Tell me about a mistake you made.',
    parts: [
      "In my first month in an office, I emailed a client last year's price list.",
      'It was up to me to put it right before they placed an order.',
      'I told my manager, rang the client, and sent the right list with a short apology.',
      'They thanked us for being quick, and I now check the date on a file before I attach it.',
    ],
  },
  {
    id: 'queue',
    level: 3,
    question: 'Tell me about something you improved.',
    parts: [
      'The food bank where I help had a long queue every Thursday evening.',
      'I run the welcome desk, and the organiser asked me to shorten the wait there.',
      'I timed a few visits, then tried filling in the forms with people while they queued.',
      'The wait fell from about 30 minutes to 10, and I learned to measure before I change things.',
    ],
  },
];

const gaps: { id: string; level: Level; question: string; parts: (string | null)[]; why: string }[] = [
  {
    id: 'cards',
    level: 1,
    question: 'Tell me about a time something went wrong at work.',
    parts: ['At the café where I work, the card machine broke in the lunch rush.', 'I had to keep the queue moving.', null, 'Everyone was served, and nobody left without paying.'],
    why: 'It jumps from the problem to the happy ending. The interviewer still does not know what you did.',
  },
  {
    id: 'website',
    level: 1,
    question: 'Tell me about something you did without being asked.',
    parts: ["Our club's website was years out of date.", 'I offered to put it right in time for the new season.', 'I rewrote the pages and asked two members to test them.', null],
    why: 'It stops before the end. Say what changed, such as more people joining, and what you learned.',
  },
  {
    id: 'delay',
    level: 2,
    question: 'Tell me about giving someone bad news.',
    parts: [null, 'My job was to tell twelve customers about a delay.', 'I rang each one, explained it plainly and offered a new date.', 'Eleven of the twelve kept their booking.'],
    why: 'It starts in the middle. One sentence on where you were and why there was a delay would set the scene.',
  },
  {
    id: 'club',
    level: 2,
    question: 'Tell me about a time you persuaded people.',
    parts: ['The homework club at our library was about to close because so few people came.', null, 'I made posters, spoke at two assemblies and started a weekly quiz.', 'We went from six people to twenty, and the club stayed open.'],
    why: 'We know the problem and what you did, but not what you were asked, or had decided, to do.',
  },
];

const lines: { id: string; level: Level; skill: string; scene: string; ask: string; best: [string, string]; okay: [string, string]; risky: [string, string]; method: string[] }[] = [
  {
    id: 'helped',
    level: 1,
    skill: 'action',
    scene: 'The question is: "Tell me about a time you helped someone at work."',
    ask: 'Which line makes the best Action?',
    best: ['I showed her the booking screen, then let her do the next one while I sat beside her.', 'It says exactly what you did, so the interviewer can picture it.'],
    okay: ['I helped her until she understood the booking system.', 'It is about you, but it stays general. How did you help?'],
    risky: ["We all helped her, because that's the kind of team we are.", '"We" hides your part. The interviewer wants to know what you did.'],
    method: ['Start with "I" and a verb: I asked, I listed, I rang.', 'Add enough detail for a stranger to picture it.'],
  },
  {
    id: 'stockroom',
    level: 2,
    skill: 'result',
    scene: 'You are describing how you reorganised a stockroom.',
    ask: 'Which line makes the best Result?',
    best: ['Finding an item now takes about one minute instead of ten, and I learned to ask the people who use a room before I change it.', 'It shows the difference and what you learned.'],
    okay: ['It was much tidier, and people were pleased.', 'It is good news, but there is nothing to measure it by.'],
    risky: ['I think it went quite well in the end.', 'It sounds unsure, and does not say what changed.'],
    method: ['Say what was different afterwards. A time, a number or something a person said all work.', 'Finish with what you learned.'],
  },
  {
    id: 'weakness',
    level: 2,
    skill: 'honest',
    scene: 'The question is: "What is your biggest weakness?"',
    ask: 'Which answer works best?',
    best: ['I used to say yes to everything. Now I check my week first, and offer a date I can keep.', 'It is real, and it shows what you are doing about it.'],
    okay: ['I sometimes take on too much.', 'It is honest, but it stops too early. What do you do about it?'],
    risky: ["I'm a perfectionist. I just care too much.", 'It is a boast dressed as a weakness, and it tells them very little.'],
    method: ['Choose something true that would not stop you doing the job.', 'Spend most of the answer on what you do about it.'],
  },
  {
    id: 'leading',
    level: 3,
    skill: 'honest',
    scene: 'You have never had a paid job. They ask for an example of leading people.',
    ask: 'Which answer works best?',
    best: ["I haven't led people at work yet. At my football club I run the warm-up for 15 children, so I plan it and keep everyone moving.", 'It is honest about work and gives real evidence from somewhere else. Examples from home, hobbies and volunteering count.'],
    okay: ["I haven't done that in a job, but I learn quickly.", 'It is honest, but it gives no evidence. Is there an example outside work?'],
    risky: ['Make up an example from a job, so you have something to say.', 'It can fall apart at the first follow-up question, and a false answer can cost you the job.'],
    method: ['Say plainly what you have not done.', 'Then give the nearest real example, from anywhere in your life.'],
  },
  {
    id: 'differently',
    level: 3,
    skill: 'result',
    scene: 'You have described a project that finished late. They ask: "What would you do differently?"',
    ask: 'Which answer works best?',
    best: ["I'd ask for help on the first day, not the third. I did that on the next project, and it finished on time.", 'It names one change and shows that it worked.'],
    okay: ["I'd probably start earlier.", 'It is sensible, but anyone could say it. What did you learn from this project?'],
    risky: ['Nothing, really. The delay was down to someone else.', 'It misses the chance to show that you learn, and it blames a colleague.'],
    method: ['Pick one thing you had control over.', 'If you have tried it since, say what happened.'],
  },
];

export const interviewOrders: Omit<OrderQuestion, 'shown'>[] = answers.map((a) => ({
  kind: 'order',
  id: `interview/${a.id}`,
  game: 'interview',
  skill: 'order',
  level: a.level,
  scene: [`The question is: "${a.question}"`],
  ask: 'Put the answer in order.',
  slots: SLOTS,
  items: a.parts.map((text, i) => ({ text, why: starWhy[i] })),
  method: ['Set the scene, say what you had to do, say what you did, then say what happened.', 'The Action is about you. The Result says what changed, and what you learned.'],
}));

export const interviewChoices: ChoiceQuestion[] = [
  ...gaps.map((g): ChoiceQuestion => ({
    kind: 'choice',
    id: `interview/${g.id}`,
    game: 'interview',
    skill: 'missing',
    level: g.level,
    scene: [`The question is: "${g.question}"`, g.parts.filter(Boolean).join(' ')],
    ask: 'Which part of the answer is missing?',
    options: SLOTS.map((name, i) => ({ text: name, call: g.parts[i] === null ? 'best' : 'risky', why: g.parts[i] === null ? g.why : `It is there: "${g.parts[i]}"` })),
    method: ['Look for each part in turn: Situation, Task, Action, Result.', g.why],
  })),
  ...lines.map((l): ChoiceQuestion => ({
    kind: 'choice',
    id: `interview/${l.id}`,
    game: 'interview',
    skill: l.skill,
    level: l.level,
    scene: [l.scene],
    ask: l.ask,
    options: (['best', 'okay', 'risky'] as const).map((call) => ({ text: l[call][0], call, why: l[call][1] })),
    method: l.method,
  })),
];
