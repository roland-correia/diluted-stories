// "Fairness": what the law says, and what helps in the moment. The law here is the Equality
// Act 2010, which covers England, Scotland and Wales, as Acas explains it. Northern Ireland
// has its own laws.

import { bankOf } from './written';

export const fairnessSkills: Record<string, string> = {
  law: 'What the law says',
  speaking: 'Speaking up',
  access: 'Making room for everyone',
  words: 'What words do',
};

export const fairnessBank = bankOf('fairness', 'What is the best thing to do?', [
  {
    id: 'which', level: 1, skill: 'law',
    ask: 'Which one of these does the Equality Act protect?',
    best: ['How old you are', 'Age is one of nine: age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex and sexual orientation.'],
    risky: [
      ['The team you support', 'It may matter a great deal to you, but it isn\'t one of the nine.'],
      ['How many friends you have', 'It isn\'t one of the nine things the law protects.'],
    ],
    tip: 'There are nine. The law calls them protected characteristics.',
  },
  {
    id: 'stammer', level: 1, skill: 'access',
    scene: 'A man at your counter has a stammer. He is stuck on a word.',
    best: ['Wait, look at him as usual, and let him finish', 'He knows what he wants to say. Time is all he needs from you.'],
    okay: ['Tell him, "Take your time"', 'It is kindly meant. For many people, though, it draws attention to it. Waiting says the same thing.'],
    risky: ['Finish the word for him', 'You might guess wrong, and he loses the chance to speak for himself.'],
    tip: 'Patience is an adjustment, and it costs nothing.',
  },
  {
    id: 'name', level: 1, skill: 'words',
    scene: 'You are about to introduce Oluwaseun to the team, and you aren\'t sure how to say it.',
    best: ['Ask, "How do you say your name? I\'d like to get it right"', 'It takes five seconds, and it tells them that they matter.'],
    okay: ['Say it as well as you can', 'Trying is good. Asking first would save them from putting you right in front of everyone.'],
    risky: ['"This is, er, I won\'t try to say it!"', 'It makes their name the joke, on their first day.'],
    tip: 'Ask, repeat it, and use it.',
  },
  {
    id: 'accent', level: 1, skill: 'speaking',
    scene: 'In the break room, someone puts on an accent to make fun of a colleague who isn\'t there.',
    best: ['"What did you mean by that?"', 'It is calm, and it hands the question back. It is hard to explain a joke like that out loud.'],
    okay: ['Don\'t laugh', 'It helps, because jokes need an audience. But they may not notice that you minded.'],
    risky: ['Laugh along, to fit in', 'It tells them that it is welcome here, and it tells anyone else listening too.'],
    tip: 'A question is often easier to say than a telling-off.',
  },
  {
    id: 'lanyard', level: 1, skill: 'access',
    scene: 'A customer is wearing a green lanyard with sunflowers on it. She looks unsure about the self-service tills.',
    best: ['Ask, "Is there anything I can do to help?"', 'The sunflower means that she has a disability you may not be able to see. What she needs, only she knows.'],
    okay: ['Keep an eye on her', 'It is thoughtful, but being watched isn\'t the same as being helped.'],
    risky: ['Ask her what is wrong with her', 'She doesn\'t have to tell you that. Ask what would help, not what she has.'],
    tip: 'Ask what would help. Never ask for proof.',
  },
  // ---------------------------------------------------------------- medium
  {
    id: 'ten-years', level: 2, skill: 'law',
    scene: 'A job advert for a shop says, "You must have worked in retail for at least ten years."',
    ask: 'What could be wrong with that?',
    best: ['It rules out younger people, who may be just as good', 'A rule that is the same for everyone can still be unfair to one group. It is called indirect discrimination.'],
    okay: ['It could mean fewer people apply', 'It could. The bigger problem is who it keeps out: almost everybody under 26.'],
    risky: ['Nothing. It is the same rule for everyone', 'That is what makes it hard to spot. What counts is who it puts at a disadvantage.'],
    tip: 'Ask for the skill, not the years.',
  },
  {
    id: 'banter', level: 2, skill: 'words',
    scene: 'Someone at work keeps joking about a colleague\'s religion. When it is raised, they say, "It\'s only banter. I didn\'t mean anything by it."',
    ask: 'Does that make it all right?',
    best: ['No. What counts is the effect it has', 'By law, harassment doesn\'t have to be meant. Jokes can be harassment if they make somebody feel humiliated.'],
    okay: ['Only if they say sorry', 'A sorry helps. But it can still be harassment, and the jokes have to stop.'],
    risky: ['Yes, if it wasn\'t meant', 'The law looks at it from the point of view of the person it happened to.'],
    tip: '"I didn\'t mean it" is a reason to stop, not a reason to carry on.',
  },
  {
    id: 'witness', level: 2, skill: 'law',
    scene: 'Luca backed up a colleague who complained about sexism. Now he has been left out of a project, because he is "a troublemaker".',
    ask: 'What is happening to Luca?',
    best: ['Victimisation, which is against the law', 'You are protected if you complain about discrimination, or if you help someone else to.'],
    okay: ['Bullying', 'It may feel the same. But because it happened after he backed a complaint, the law has its own name for it.'],
    risky: ['Bad luck. He should have stayed out of it', 'If people were punished for speaking up, nobody would.'],
    tip: 'The law protects witnesses too.',
  },
  {
    id: 'on-the-train', level: 2, skill: 'speaking',
    scene: 'On a train, a man is loudly insulting a woman about her headscarf. You feel nervous of him.',
    best: ['Sit by her and talk about something ordinary', 'It gives her company and gives him no audience, and you don\'t have to take him on. This is called distracting.'],
    okay: ['Check on her when he has gone', 'It really does help. If you can do something safely sooner, she won\'t be alone with it.'],
    risky: ['Shout back at him', 'It could make him worse, for both of you. Only speak to him directly if it is safe.'],
    tip: 'You don\'t have to confront anyone. You can distract, get help, write down what you saw or check on them afterwards.',
  },
  {
    id: 'meeting-room', level: 2, skill: 'access',
    scene: 'You are booking a room for a team day. Marcus uses a wheelchair, and your usual room is up a flight of stairs.',
    best: ['Book a room that everybody can get into', 'Nobody has to be carried, or join by video from downstairs. It should be a question before you book, not after.'],
    okay: ['Ask Marcus if he minds joining by video', 'It asks him, which is good. But it makes him choose between missing out and making a fuss.'],
    risky: ['Book the usual room. It\'s only one day', 'It is one day that everyone else gets and he doesn\'t.'],
    tip: 'If one person can\'t get in, it is the wrong room.',
  },
  // ---------------------------------------------------------------- hard
  {
    id: 'sick-days', level: 3, skill: 'law',
    scene: 'In an interview you are asked, "How many days were you off sick last year?"',
    ask: 'What should you know?',
    best: ['Employers can only ask about health at this stage for a few reasons', 'They can ask if you need adjustments for the interview, for example. They can\'t usually ask how often you are ill before they offer you the job.'],
    okay: ['You should answer, but keep it short', 'You can if you want to. But you don\'t have to, and they shouldn\'t have asked.'],
    risky: ['You have to answer honestly, or you could lose the job', 'You never have to lie, but you can say, "I\'d rather talk about how I\'d do the job."'],
    tip: 'Health questions come after the offer, not before it.',
  },
  {
    id: 'colour', level: 3, skill: 'words',
    scene: 'Your friend is upset about something racist that happened to them. Someone says, "I don\'t see colour. We\'re all the same to me."',
    ask: 'What is the trouble with that?',
    best: ['It sounds kind, but it closes the conversation', 'If you can\'t see their colour, you can\'t see what just happened to them. Listening helps more.'],
    okay: ['Nothing, if they mean well', 'They probably do. But your friend is left with nobody who has understood.'],
    risky: ['Your friend is being too sensitive', 'They are telling you what happened. Believe them first.'],
    tip: 'Instead, try, "That sounds awful. Do you want to talk about it?"',
  },
  {
    id: 'time-limit', level: 3, skill: 'law',
    scene: 'Your friend was turned down for a promotion because she is pregnant. She wants to "see how things go" before she does anything.',
    ask: 'What is the most useful thing to tell her?',
    best: ['There is a time limit for making a claim, so ring Acas now', 'It is usually six months less a day for something that happens now. Asking costs nothing and commits her to nothing.'],
    okay: ['Write everything down', 'It is a very good idea. She also needs to know that the clock has started.'],
    risky: ['Wait until the baby is born, when there\'s less going on', 'By then it could be too late to claim.'],
    tip: 'Acas is free, on 0300 123 1100. Going through a complaint at work doesn\'t stop the clock.',
  },
  {
    id: 'your-friend', level: 3, skill: 'speaking',
    scene: 'Your uncle makes a comment about "people like that" at dinner. Your cousin, aged nine, is listening.',
    best: ['"I don\'t agree with that. The people I know aren\'t like that."', 'It is short and calm, and it is really for your cousin, who now knows that not everybody thinks so.'],
    okay: ['Talk to your uncle on his own later', 'It may well go better in private. But your cousin has only heard one side.'],
    risky: ['Tell him that he\'s a bad person, in front of everyone', 'He\'ll defend himself, and nobody will be listening. Talk about what he said, not what he is.'],
    tip: 'You may not change his mind. Someone else is making up theirs.',
  },
  {
    id: 'menu', level: 3, skill: 'access',
    scene: 'A blind customer asks if you have a menu in braille. You don\'t.',
    best: ['"We don\'t, I\'m sorry. Would you like me to read it to you, or send you a link?"', 'It is honest, and it offers two ways for them to choose for themselves.'],
    okay: ['"Shall I tell you what\'s popular?"', 'It is friendly, but everyone else gets to choose from everything.'],
    risky: ['Ask the person with them what they would like', 'Talk to the customer, not over them.'],
    tip: 'If you can\'t offer one thing, offer two others, and let them choose.',
  },
]);
