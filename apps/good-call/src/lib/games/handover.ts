// "Handover": would you give this job to AI? Hand it over, hand it over and check it, or do it
// yourself. The three answers stay in one order, and each of them is right about as often. The
// ideas are from the research that the module Limits lists.

import type { ChoiceQuestion, Level } from './types';

export const handoverSkills: Record<string, string> = {
  chores: 'Everyday jobs',
  facts: 'Facts and figures',
  learning: 'When you are learning',
  people: 'When it is about people',
};

type Who = 'give' | 'check' | 'keep';
const NAMES: Record<Who, string> = { give: 'Hand it over', check: 'Hand it over, then check it', keep: 'Do it yourself' };
const ORDER: Who[] = ['give', 'check', 'keep'];

interface Job {
  id: string;
  level: Level;
  skill: string;
  scene: string;
  is: Who;
  why: string;
  /** Why each of the others is not the best. */
  not: Partial<Record<Who, string>>;
  /** One that would also be fine. */
  okay?: Who;
  tip: string;
}

const jobs: Job[] = [
  // ---------------------------------------------------------------- easy
  { id: 'quiz-names', level: 1, skill: 'chores', scene: 'You need 20 silly team names for a quiz tonight.', is: 'give', why: "It's quick at lists, and nothing bad happens if one is no good. You'll choose the ones you like.", not: { check: "There's nothing here to get wrong. Just choose the ones that make you laugh.", keep: "You could, and it may be fun. It's also just the kind of thing that it's for." }, okay: 'check', tip: 'Lots of ideas, and no harm if they are bad: hand it over.' },
  { id: 'say-sorry', level: 1, skill: 'people', scene: 'You let a friend down, and you want to say sorry.', is: 'keep', why: "It means something because you thought about it. Three clumsy lines of your own are better than a perfect page.", not: { give: "If they found out, they'd wonder if you meant any of it.", check: "Checking doesn't make the words yours." }, tip: 'If it has to be yours to count, write it yourself.' },
  { id: 'bus-time', level: 1, skill: 'facts', scene: 'You have a train to catch, and you want to know when the last bus goes.', is: 'keep', why: "The bus company's own app has today's times. A chatbot can give you an old one, and sound just as sure.", not: { give: "It may be out of date. You'd be the one at the bus stop.", check: "If you have to look it up to check, you may as well look it up first." }, okay: 'check', tip: 'For anything that changes, go to where it comes from.' },
  { id: 'long-letter', level: 1, skill: 'chores', scene: 'A three-page letter about your phone contract. You want to know what it says.', is: 'check', why: "It's good at putting hard words into plain ones. It can also leave something out, so look for the dates and the amounts yourself.", not: { give: 'If it misses a fee, it is you who pays.', keep: "You can, if you have time. It can save you most of the work." }, tip: 'Let it explain, then find the important numbers in the real one.' },
  { id: 'maths-homework', level: 1, skill: 'learning', scene: 'You have ten maths questions for homework. There is a test next week.', is: 'keep', why: "The point of them is the practice. If it does them, it gets the practice and you don't.", not: { give: "You'd have ten right answers, and you'd still not know how to do them.", check: "Checking an answer isn't the same as finding it." }, tip: 'Try it first. Ask for a hint when you are stuck, and not the answer.' },
  { id: 'tidy-list', level: 1, skill: 'chores', scene: 'You have a messy shopping list, and you want it in the order of the shop.', is: 'give', why: "It's dull, it's quick, and a mistake costs you ten steps back to the bread.", not: { check: "You'd find out soon enough. It isn't worth your time.", keep: 'You could. It saves you a job that you will have every week.' }, okay: 'check', tip: 'Dull, small and often: hand it over.' },

  // ---------------------------------------------------------------- medium
  { id: 'packing', level: 2, skill: 'chores', scene: 'You are going camping for the first time, and you want a packing list.', is: 'check', why: "It gives you a good start. It doesn't know that you have a cat allergy, or that the site has no water.", not: { give: "It doesn't know where you are going, or who with.", keep: "You could, but you've never done it. It may think of a tent peg when you wouldn't." }, okay: 'give', tip: 'Use its list as a start, and add what only you know.' },
  { id: 'dose', level: 2, skill: 'facts', scene: 'You want to know how much medicine to give your little sister.', is: 'keep', why: 'Read the label, or ask a pharmacist. A wrong number here could really hurt her.', not: { give: 'It can be wrong, and sound certain.', check: 'The label is the check, so go to it first.' }, tip: 'If a mistake could hurt somebody, ask a person whose job it is.' },
  { id: 'explain-again', level: 2, skill: 'learning', scene: "You've read a page about photosynthesis twice, and you still don't get it.", is: 'check', why: 'Ask it to explain in another way, and then to test you. Compare it with your book, as it can get a detail wrong.', not: { give: "If you just copy what it says, you'll still not get it.", keep: 'You could read it a third time. A new explanation often works better.' }, tip: 'Ask it to teach you and test you, and not to do it for you.' },
  { id: 'group-message', level: 2, skill: 'people', scene: 'You are planning a trip with six people. You want a poll for the dates.', is: 'give', why: "It's only asking when people are free. Nobody minds who wrote it.", not: { check: 'A quick look does no harm. There is very little to get wrong.', keep: 'You could, and it would take a bit longer.' }, okay: 'check', tip: 'Simple messages that are only about facts can be handed over.' },
  { id: 'friends-secret', level: 2, skill: 'people', scene: 'A friend has told you something private. You want to know how to help.', is: 'keep', why: "It was told to you. What you type may be kept, and a person who knows them can help more.", not: { give: "You would be passing on their secret.", check: "The problem isn't whether it's right. It's that the secret isn't yours to share." }, tip: 'Leave out names and details, or ask a person you trust.' },
  { id: 'cover-letter', level: 2, skill: 'people', scene: 'You are applying for a job in a bakery, and have to write a short letter.', is: 'check', why: "Tell it about you, and use what it gives you as a first draft. Then put your own words in, and take out anything that isn't true.", not: { give: "It may say that you have done things you haven't. Yours would also sound like everybody else's.", keep: "It's a good way too. Some people find that starting is the hard part." }, okay: 'keep', tip: 'It can write the first draft. You write the last one.' },
  { id: 'sums-in-a-table', level: 2, skill: 'facts', scene: 'Your club took money on 14 days. You need the total for the treasurer.', is: 'check', why: 'Ask for it, then add it up with a calculator or a spreadsheet. Chatbots can slip on long sums.', not: { give: "It looks right, and that's the trouble. It is somebody else's money.", keep: 'A spreadsheet would be just as quick.' }, okay: 'keep', tip: 'Words are what it is best at. Check the numbers.' },
  { id: 'rename-photos', level: 2, skill: 'chores', scene: 'You have copies of 60 holiday photos, and want ideas for what to call each folder.', is: 'give', why: "They're only names, you have copies, and you can change them back.", not: { check: 'You will see if they make sense as you use them.', keep: 'You could. It would take your evening.' }, okay: 'check', tip: 'If you can undo it easily, you can hand it over.' },

  // ---------------------------------------------------------------- hard
  { id: 'who-gets-in', level: 3, skill: 'people', scene: 'Forty people want ten places on your team. Someone says that AI could choose.', is: 'keep', why: "People deserve a reason from someone who can explain it. It may also be unfair in ways that you can't see.", not: { give: "You couldn't tell anyone why they weren't chosen.", check: "It would still be choosing, and you'd only see what it picked. Use it to tidy the forty forms." }, tip: "Don't let it decide about people." },
  { id: 'news-claim', level: 3, skill: 'facts', scene: 'You want three facts about a war in the news for a school talk.', is: 'check', why: 'It can help you find what to look for. Then find each one in two places that you trust, as it can be out of date, or make up a source.', not: { give: "You'd be standing up in front of everyone with something that may not be true.", keep: 'That works too, and you would learn more. It takes longer.' }, okay: 'keep', tip: 'Ask it where to look, and go and look.' },
  { id: 'essay-plan', level: 3, skill: 'learning', scene: 'You have written an essay. You want to know which part is weakest.', is: 'check', why: "The thinking is done, and it's yours. Ask what is unclear, then decide if you agree. Look at your school's rules first.", not: { give: "If you take every change it offers, it won't be your essay any more.", keep: 'You could. It is hard to see your own gaps, though.' }, tip: 'After you have done the thinking, it is a good reader.' },
  { id: 'wiring', level: 3, skill: 'facts', scene: 'A plug socket in your room is buzzing. You want to know how to fix it.', is: 'keep', why: "Switch it off, tell an adult, and get an electrician. It can't see the socket, and electricity can kill.", not: { give: 'It would tell you something. You would be the one with the screwdriver.', check: "You can't check this by trying it." }, tip: "If you couldn't tell that it was wrong until too late, don't." },
  { id: 'code-works', level: 3, skill: 'learning', scene: 'It has written some code for your website, and it runs.', is: 'check', why: 'Running is not the same as right. Try it with silly answers, and ask what each part does before you put it online.', not: { give: 'It may leave a door open for somebody to get in.', keep: 'You can, if you want to learn to code from the start. This is a good way to begin.' }, tip: "Don't share anything that you couldn't explain." },
  { id: 'meeting-notes', level: 3, skill: 'people', scene: "Your club's meeting was written down, with nobody minding. You need a list of who does what.", is: 'check', why: 'It is good at this. Read through the names, as it can give a job to the wrong person.', not: { give: 'Somebody may end up with a job that they never agreed to.', keep: 'It would take you an hour, and it is good at this.' }, tip: 'When names are in it, read it through.' },
  { id: 'hundred-labels', level: 3, skill: 'chores', scene: 'You want 100 made-up names and towns, to test a form that you built.', is: 'give', why: "They don't have to be true. It is better than using real people's details.", not: { check: "There's nothing to check, as they're all made up.", keep: 'It would take ages, and yours would be no better.' }, okay: 'check', tip: 'Made-up things for testing are a perfect job for it.' },
];

export const handoverBank: ChoiceQuestion[] = jobs.map((q) => ({
  kind: 'choice',
  id: `handover-${q.id}`,
  game: 'handover',
  skill: q.skill,
  level: q.level,
  scene: [q.scene],
  ask: 'What would you do?',
  options: ORDER.map((who) => ({ text: NAMES[who], why: who === q.is ? q.why : q.not[who]!, call: who === q.is ? ('best' as const) : who === q.okay ? ('okay' as const) : ('risky' as const) })),
  method: [q.tip],
}));
