// "Pitch": what is this advert doing to you? Lines from the kind of advert that sells a way to
// make money, each one leaning on a trick, and a few that are fair. Everyone in them is made
// up. The tricks are the ones the Advertising Standards Authority and the Financial Conduct
// Authority warn about.

import type { ChoiceQuestion, Level } from './types';

export const pitchSkills: Record<string, string> = {
  pressure: 'Being pushed',
  show: 'Being shown a life',
  proof: 'Being shown the winners',
  price: 'What it really costs',
  fair: 'Spotting a fair one',
};

type Trick = 'rush' | 'blame' | 'life' | 'name' | 'winners' | 'free' | 'sure' | 'fair';
const NAMES: Record<Trick, string> = {
  rush: 'Rushing you',
  blame: 'Making it your fault',
  life: 'Selling a life, and not a skill',
  name: 'Borrowing somebody you trust',
  winners: 'Showing only the winners',
  free: "Calling it free when it isn't",
  sure: 'Promising what nobody can',
  fair: 'Nothing. This one is fair',
};
const NOT: Record<Trick, string> = {
  rush: 'Nothing here tells you to hurry.',
  blame: "It doesn't say anything about whose fault it would be.",
  life: "It isn't showing off how anybody lives.",
  name: "It doesn't use anybody famous, or anyone you know.",
  winners: "It isn't using other people's results.",
  free: 'Nothing here says that it is free.',
  sure: "It doesn't promise you a result.",
  fair: 'Read it again. Something here is doing more than telling you what it sells.',
};
const SKILL: Record<Trick, string> = { rush: 'pressure', blame: 'pressure', life: 'show', name: 'show', winners: 'proof', sure: 'proof', free: 'price', fair: 'fair' };

interface Pitch {
  id: string;
  level: Level;
  says: string | string[];
  from: string;
  is: Trick;
  why: string;
  /** The other two to choose from. */
  or: [Trick, Trick];
  not?: Partial<Record<Trick, string>>;
  tip: string;
}

const pitches: Pitch[] = [
  // ---------------------------------------------------------------- easy
  { id: 'seven-left', level: 1, from: 'An advert', says: 'Only 7 places left! The price doubles at midnight.', is: 'rush', why: "A video can have as many places as they like. The clock is there so that you don't stop to think.", or: ['winners', 'fair'], tip: 'Come back tomorrow. The price is very often the same.' },
  { id: 'the-car', level: 1, from: 'An advert', says: 'This is my third car this year. I left school with nothing. You could be next.', is: 'life', why: "You've seen a car. You haven't been told what he does, or what you would learn.", or: ['rush', 'free'], tip: 'Anyone can hire a car for a day. Ask what the business is.' },
  { id: 'meet-jay', level: 1, from: 'An advert', says: 'Meet Jay. He joined in May, and made £9,400 in June.', is: 'winners', why: "Jay may be real. You aren't told how many people joined in May, or how the rest of them did.", or: ['life', 'rush'], not: { life: "It's about one person's results, and not how he lives." }, tip: 'Ask how somebody typical did, and not the best one.' },
  { id: 'free-class', level: 1, from: 'An advert', says: 'FREE class this Sunday! (You need a £49 starter pack to take part.)', is: 'free', why: 'If you have to pay £49 to take part, it costs £49.', or: ['blame', 'name'], tip: 'Look for the small words in brackets, or at the bottom.' },
  { id: 'every-day', level: 1, from: 'An advert', says: 'Make £200 a day, every day. It cannot fail.', is: 'sure', why: 'Nobody can promise what you will earn. Anything that can make money can lose it.', or: ['free', 'fair'], tip: 'If it really couldn\'t fail, they wouldn\'t need your money.' },
  { id: 'evening-class', level: 1, from: 'A college', says: 'Bookkeeping for beginners. 10 Tuesday evenings, £120 in all. You will learn to keep simple accounts. Full refund if you leave after the first week.', is: 'fair', why: 'It says what you learn, how long it takes, what it costs and how to get your money back.', or: ['rush', 'sure'], tip: 'Fair ones sound a bit dull. They tell you things that you can check.' },

  // ---------------------------------------------------------------- medium
  { id: 'the-actor', level: 2, from: 'An advert', says: 'You know her from TV. She put in £250, and now she never has to work again.', is: 'name', why: 'Scammers use the faces of famous people who have never heard of them. Some of the videos are made with AI.', or: ['free', 'blame'], tip: "Look for it on the famous person's own page. You won't find it." },
  { id: 'do-the-work', level: 2, from: 'The small print', says: 'If you do not get results, you did not do the work. No refunds.', is: 'blame', why: "It's decided before you start that it can't be their fault. It also tries to put you off asking for your money.", or: ['winners', 'rush'], tip: "You can have rights to a refund, whatever a page says. Citizens Advice can tell you." },
  { id: 'just-pay-postage', level: 2, from: 'An advert', says: 'The book is yours, free! Just pay £6.95 postage. (Then £39 a month. Cancel at any time.)', is: 'free', why: 'The book is how they get your card. The £39 a month is the real thing that you are buying.', or: ['name', 'rush'], tip: 'A free thing that needs your card is a reason to stop.' },
  { id: 'three-calls', level: 2, from: 'A message', says: "I've had three people ask about your place since we spoke. I can hold it until 6. Are you serious about changing your life?", is: 'rush', why: 'It gives you a deadline, and makes saying no feel like giving up on yourself.', or: ['free', 'fair'], tip: 'Say: "I never decide on the same day." See what they do.' },
  { id: 'screenshots', level: 2, from: 'An advert', says: ['My students this week:', '+£812', '+£1,440', '+£2,096'], is: 'winners', why: 'Pictures of numbers are easy to fake. Even if these are real, nobody posts the ones with a minus.', or: ['blame', 'life'], tip: 'Ask to see everybody, or ask how many lost money.' },
  { id: 'laptop-beach', level: 2, from: 'An advert', says: 'My office today: this beach. My boss: nobody. My hours: two. Link in bio.', is: 'life', why: 'You still have no idea what the work is. That is the part it should have told you.', or: ['sure', 'rush'], not: { sure: "It doesn't say that you would get this. It lets you think it." }, tip: 'Say what they sell, in one sentence. If you can\'t, neither can they.' },
  { id: 'loses-often', level: 2, from: 'A trading app', says: '74% of people lose money when they trade with this company. You should think about whether you can afford to lose yours.', is: 'fair', why: 'This is the kind of warning that UK firms have to show. It is honest, and it is telling you something important: most people lose.', or: ['winners', 'sure'], not: { winners: 'It does the opposite. It tells you how many lose.' }, tip: 'A fair warning is still a warning. Read the number.' },
  { id: 'plumber-week', level: 2, from: 'A local plumber', says: 'Looking for a Saturday helper, 16 or over. £8.50 an hour. You will mostly carry things and make tea, and learn a lot if you ask.', is: 'fair', why: 'It tells you the pay, the age and the dull parts. People who are honest about the dull parts are usually honest about the rest.', or: ['life', 'name'], tip: 'Look for what it admits.' },

  // ---------------------------------------------------------------- hard
  { id: 'not-for-everyone', level: 3, from: 'An advert', says: 'This is not for everyone. Most people like being average, and that is fine. I only work with the 1%.', is: 'rush', why: 'It pushes you without a clock. You want to prove that you are not "most people", and paying is how you do it.', or: ['winners', 'fair'], not: { winners: "Nobody's results are shown here. It only says who it wants.", fair: 'It sounds honest, as it seems to turn people away. It turns nobody away.' }, tip: 'When an advert makes you want to prove something, stop.' },
  { id: 'average-student', level: 3, from: 'An advert', says: 'Our average student makes £3,100 a month! *Average of the 12 students who replied to us.', is: 'winners', why: 'Twelve people chose to reply, and the ones doing well are the ones who do. You are not told how many were asked.', or: ['free', 'blame'], tip: 'Ask who is missing from the number.' },
  { id: 'money-back', level: 3, from: 'The small print', says: 'Money back if it does not work! You must finish all 90 days, send us a diary for each one, and ask within 24 hours of the last.', is: 'free', why: 'It sounds as if you risk nothing. Hardly anybody could do all of that, so you are really paying the full price.', or: ['name', 'life'], not: { name: "It doesn't use anybody famous." }, tip: 'Read how to get a refund before you pay, and not after.' },
  { id: 'i-lost-too', level: 3, from: 'An advert', says: 'I lost £4,000 before I found this. I do not want that to happen to you, so I am sharing it with a few people.', is: 'name', why: "It makes them feel like a friend who has been where you are. You've never met them, and the story costs nothing to write.", or: ['winners', 'rush'], not: { winners: "There's no winner here. It's a story about losing, so that you trust them.", rush: '"A few people" hints at it. The story is doing most of the work.' }, tip: 'Trust is what is being sold. Ask for proof, as you would from anyone.' },
  { id: 'up-to', level: 3, from: 'An advert', says: 'Earn up to £900 a week from your phone.', is: 'sure', why: '"Up to £900" includes £0. It puts a big number in your head, and promises nothing at all.', or: ['life', 'fair'], not: { fair: "It is true of nearly any job. That's the trick." }, tip: 'Read "up to" as "less than".' },
  { id: 'honest-tutor', level: 3, from: 'A tutor', says: 'I teach video editing, £25 an hour. Here are six films I edited, with the names of the people who paid for them. Most of my students do it as a hobby. Two now do it for work.', is: 'fair', why: 'You can look at the work, and ring the people. It tells you what usually happens, and not only the best of it.', or: ['winners', 'sure'], not: { winners: 'It tells you about most of them, and not only the two who did best.' }, tip: 'This is what good proof looks like. Use it to judge the others.' },
  { id: 'regulated', level: 3, from: 'An advert', says: 'We are registered with the government, so your money is 100% safe.', is: 'sure', why: 'Any company can be registered at Companies House for a small fee. It says nothing about your money. Firms that look after money need to be allowed to by the FCA.', or: ['rush', 'free'], tip: "Look up the firm on the FCA's own website. Nothing that can make money is 100% safe." },
];

export const pitchBank: ChoiceQuestion[] = pitches.map((q) => ({
  kind: 'choice',
  id: `pitch-${q.id}`,
  game: 'pitch',
  skill: SKILL[q.is],
  level: q.level,
  ask: 'What is it doing?',
  chat: { with: q.from, lines: (Array.isArray(q.says) ? q.says : [q.says]).map((text) => ({ from: 'them' as const, text })) },
  options: [{ text: NAMES[q.is], why: q.why, call: 'best' as const }, ...q.or.map((other) => ({ text: NAMES[other], why: q.not?.[other] ?? NOT[other], call: 'risky' as const }))],
  method: [q.tip],
}));
