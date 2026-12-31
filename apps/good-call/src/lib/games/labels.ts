// "Labels": what kind of thing is this? An advert, an opinion, a report or a joke look much
// the same in a feed, and each one needs reading in its own way. The names are made up.

import type { ChoiceQuestion, Level } from './types';

export const labelsSkills: Record<string, string> = {
  advert: 'Spotting an advert',
  opinion: 'Fact or opinion',
  report: 'Knowing a report',
  joke: 'Getting the joke',
};

type Kind = 'advert' | 'opinion' | 'report' | 'joke';
const NAMES: Record<Kind, string> = { advert: 'An advert', opinion: 'An opinion', report: 'A news report', joke: 'A joke' };
const NOT: Record<Kind, string> = {
  advert: 'An advert wants you to buy, book or join something. Nothing here does.',
  opinion: 'An opinion says what someone thinks or feels. This does something else.',
  report: 'A report says what happened, and who says so. This one doesn\'t.',
  joke: 'A joke is made up, and not meant to be believed. This one is meant.',
};

interface Post {
  id: string;
  level: Level;
  from: string;
  says: string | string[];
  is: Kind;
  why: string;
  /** Where the usual reason for a wrong answer doesn't fit. */
  not?: Partial<Record<Kind, string>>;
  tip: string;
}

const posts: Post[] = [
  { id: 'best-pizza', level: 1, from: 'Leo', says: 'Marco\'s does the best pizza in town. Nowhere else comes close.', is: 'opinion', why: '"Best" is what Leo thinks. Someone else could love another place, and neither of them would be wrong.', tip: 'Best, worst, boring, amazing: words like these are somebody\'s view.' },
  { id: 'half-price-trainers', level: 1, from: 'StepUp Shoes', says: 'Your feet will thank you. Half price until Sunday. Tap to shop.', is: 'advert', why: 'A shop is talking, and it wants you to buy. "Tap to shop" gives it away.', tip: 'Ask what it wants you to do next.' },
  { id: 'bridge-closed', level: 1, from: 'Northgate News', says: 'Mill Bridge will close for repairs from Monday, the council said on Tuesday. Drivers should use the ring road.', is: 'report', why: 'It says what is happening, when, and who said so. You could check it with the council.', tip: 'A report tells you who said it.' },
  { id: 'cat-resigns', level: 1, from: 'The Daily Whisker', says: 'Local cat quits after 11 years as manager. "I was never thanked," says Mittens.', is: 'joke', why: 'A cat with a job, and a quote from it. Nobody is meant to believe it.', not: { report: 'It is dressed up as one. Cats don\'t give quotes, though.' }, tip: 'If it sounds impossible, look at who posted it.' },
  { id: 'match-score', level: 1, from: 'Eastfield Live', says: 'Eastfield 2, Harbour Town 1. Osei scored both, the second in the 88th minute.', is: 'report', why: 'Every part of it can be checked: the score, the scorer and the minute.', tip: 'Facts can be checked. Opinions can only be agreed with, or not.' },
  { id: 'homework-ban', level: 1, from: 'Priya', says: 'Homework should be banned. We do enough at school.', is: 'opinion', why: '"Should" is the clue. Priya is saying what she wants to happen, not what did.', tip: 'Look for should, must and ought to.' },

  { id: 'morning-routine', level: 2, from: 'Zofia, 400,000 followers', says: ['My morning routine! Up at 6, a stretch, and then my GlowGreens.', 'I honestly can\'t start the day without them. Link in my bio.'], is: 'advert', why: 'It looks like a chat about her day. One product is named, praised and linked, so she may well earn from it.', not: { opinion: 'She may really like it. The link is there so that you will buy it.' }, tip: 'One brand, a lot of love and a link: treat it as an advert, whether it says so or not.' },
  { id: 'phone-column', level: 2, from: 'Northgate News, Comment', says: 'Schools are wrong to ban phones. They teach nobody how to live with one.', is: 'opinion', why: 'It is in a newspaper, and it is still one person\'s view. "Comment" says so at the top.', not: { report: 'It is on a news site. A report would tell you what schools are doing, not whether they are right.' }, tip: 'News sites print opinions too. Look for "Comment" or "Opinion".' },
  { id: 'monday-cancelled', level: 2, from: 'The Weekly Yawn', says: 'Government cancels Mondays "until further notice". Tuesdays will now be held twice.', is: 'joke', why: 'It is written just like the news, and that is the joke. The name of the site is the other clue.', not: { report: 'It sounds like one. Search for it, and no real news site has it.' }, tip: 'If it is funny and written like the news, look up the site.' },
  { id: 'sleep-study', level: 2, from: 'Science Today', says: 'Teenagers who slept an hour longer did better in a memory test, researchers have found. The study had 64 people in it.', is: 'report', why: 'It tells you what was found, and how many people it was based on. That lets you judge it for yourself.', tip: 'A good report gives you what you need to doubt it.' },
  { id: 'bank-story', level: 2, from: 'Northgate News', says: ['Five ways to make your money go further', 'Paid for by Harbour Bank. Open an account today.'], is: 'advert', why: 'The second line says who paid for it. A bank bought this space, and wrote it to look like the articles around it.', not: { report: 'It sits among the news, and it is laid out the same way. "Paid for by" tells you it isn\'t.' }, tip: 'Look for "Paid for by", "Sponsored" and "Partner content".' },
  { id: 'film-review', level: 2, from: 'Sam', says: 'Two hours long, and it felt like four. The ending makes no sense. Save your money.', is: 'opinion', why: 'The film may last two hours, and that is a fact. The rest is how it felt to Sam.', not: { advert: 'It is about spending money. An advert wouldn\'t tell you to keep it.' }, tip: 'A post can have one fact in it, and still be an opinion.' },
];

const list = <T>(x: T | T[]): T[] => (Array.isArray(x) ? x : [x]);
const KINDS: Kind[] = ['advert', 'opinion', 'report', 'joke'];

const named: ChoiceQuestion[] = posts.map((p) => ({
  kind: 'choice',
  id: `labels-${p.id}`,
  game: 'labels',
  skill: p.is,
  level: p.level,
  ask: 'What is this?',
  chat: { with: p.from, lines: list(p.says).map((text) => ({ from: 'them' as const, text })) },
  options: [p.is, ...KINDS.filter((k) => k !== p.is)].map((k) => ({ text: NAMES[k], why: k === p.is ? p.why : (p.not?.[k] ?? NOT[k]), call: k === p.is ? ('best' as const) : ('risky' as const) })),
  method: [p.tip],
}));

// The harder ones have two kinds in them at once, and ask which part is which.
interface Part {
  id: string;
  skill: Kind;
  scene?: string;
  from: string;
  says: string[];
  ask: string;
  best: [string, string];
  risky: [string, string][];
  tip: string;
}
const parts: Part[] = [
  {
    id: 'which-can-you-check', skill: 'opinion', from: 'Noor', says: ['The new bus route is a disaster. It runs every 40 minutes. Whoever planned it has never taken a bus.'],
    ask: 'Which part could you check?',
    best: ['It runs every 40 minutes', 'There is a timetable. You could look at it, and Noor would be right or wrong.'],
    risky: [['It is a disaster', 'That is how Noor feels about it. No timetable can settle that.'], ['Whoever planned it has never taken a bus', 'It is said as if it were a fact. Noor is only guessing, to make a point.']],
    tip: 'Pick out the part you could look up. The rest is a view.',
  },
  {
    id: 'the-loaded-word', skill: 'report', scene: 'Two sites report the same meeting. This is one of them.', from: 'Eastfield Live', says: ['Councillors have forced through a plan to close the swimming pool. The vote was 9 to 7.'],
    ask: 'Which word tells you what the writer thinks?',
    best: ['"Forced"', 'A vote of 9 to 7 is a vote. "Forced through" makes it sound unfair before you have read any more.'],
    risky: [['"Vote"', 'That is just what happened. It doesn\'t lean either way.'], ['"Close"', 'That is what the plan would do. The other site would use the same word.']],
    tip: 'Swap the word for a plain one, such as "passed". If the feeling goes, the word was doing the work.',
  },
  {
    id: 'the-missing-label', skill: 'advert', from: 'Kai, 90,000 followers', says: ['Best weekend EVER at Lakeside Lodge! They looked after us so well. You all need to go. #blessed'],
    ask: 'What would you most want to know?',
    best: ['Did Kai pay for it?', 'If the lodge gave Kai the weekend, this is an advert. In the UK, it should say so at the start.'],
    risky: [['How many rooms does it have?', 'Good to know if you are going. It doesn\'t help you to work out what the post is.'], ['Was the weather good?', 'It might explain the smile. It won\'t tell you why Kai wrote it.']],
    tip: 'When someone tells you that you need to go, ask who paid for them to be there.',
  },
  {
    id: 'the-lost-joke', skill: 'joke', scene: 'A joke site wrote a story about a town banning umbrellas. Now a screenshot of it is going round, without the site\'s name.', from: 'Your aunt', says: ['Have you SEEN this?? They\'re banning umbrellas! This country!!'],
    ask: 'What went wrong?',
    best: ['The part that showed it was a joke has been cut off', 'On the site, everyone could tell. In a screenshot, it is only a headline, and people take it as news.'],
    risky: [['The joke site lied', 'It never meant anyone to believe it. Its readers know what it is.'], ['Your aunt made it up', 'She believes it. She is passing on what she was sent.']],
    tip: 'When a story seems mad, search for its headline. You may find where it began.',
  },
  {
    id: 'the-expert', skill: 'report', from: 'Science Today', says: ['Coffee may help you remember, says a study of 40 people. The study was paid for by a coffee company.'],
    ask: 'What is the fair way to take it?',
    best: ['It is worth knowing, and too soon to be sure', 'Forty people isn\'t many, and the company had a reason to hope. It isn\'t proof that they are wrong, either.'],
    risky: [['It is an advert, so forget it', 'It is a report, and it tells you who paid. That is what an honest one does.'], ['Science has proved it', 'One small study is a start. It takes several, by different people, to be sure.']],
    tip: 'Ask who paid. Then ask if anyone else has found the same.',
  },
  {
    id: 'two-headlines', skill: 'opinion', scene: 'The same thing happened, and two sites wrote about it. One said "Fans celebrate in the streets". This is the other one.', from: 'Northgate News', says: ['Fans cause chaos in the streets'],
    ask: 'How can both be true?',
    best: ['Each one picked a different part of the same night', 'Some people sang, and some blocked a road. What a headline leaves out matters as much as what it says.'],
    risky: [['They can\'t. One of them is lying', 'Neither has to be. Both could have photos of what they describe.'], ['It doesn\'t matter, as nobody reads headlines', 'Many people read nothing else. So the choice of words matters a lot.']],
    tip: 'Read about it in two places that see things differently.',
  },
];
const harder: ChoiceQuestion[] = parts.map((p) => ({
  kind: 'choice',
  id: `labels-${p.id}`,
  game: 'labels',
  skill: p.skill,
  level: 3,
  ...(p.scene ? { scene: [p.scene] } : {}),
  ask: p.ask,
  chat: { with: p.from, lines: p.says.map((text) => ({ from: 'them' as const, text })) },
  options: [{ text: p.best[0], why: p.best[1], call: 'best' as const }, ...p.risky.map(([text, why]) => ({ text, why, call: 'risky' as const }))],
  method: [p.tip],
}));

export const labelsBank: ChoiceQuestion[] = [...named, ...harder];
