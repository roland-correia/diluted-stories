// "Reframe": a harsh thought, and the fairest way to look at it. It practises what the NHS
// calls "catch it, check it, change it". The best answer is never the most cheerful one: it is
// the one that fits what happened. Everyday moments only, and never a treatment.

import { bankOf } from './written';

export const reframeSkills: Record<string, string> = {
  worst: 'Expecting the worst',
  proof: 'Looking at all of it',
  guess: 'Guessing what people think',
  blame: 'Blaming yourself',
};

export const reframeBank = bankOf('reframe', 'Which is the fairest way to see it?', [
  {
    id: 'driving-lesson', level: 1, skill: 'worst',
    scene: ['You have your first driving lesson tomorrow.', 'You think: "I\'m going to crash."'],
    best: ['"I\'m nervous, and the instructor has brakes too"', 'It says how you feel, and what is really likely. New drivers do this every day.'],
    risky: [
      ['"I probably will. I\'d better cancel"', 'A picture in your head isn\'t a plan of what will happen. Cancelling only leaves it there for next time.'],
      ['"Nothing bad could ever happen to me"', 'You don\'t believe that, so it won\'t help. A fair thought has to be a true one.'],
    ],
    tip: 'Ask how likely it is, not how bad it would be.',
  },
  {
    id: 'two-wrong', level: 1, skill: 'proof',
    scene: ['You got eight questions right in a quiz, and two wrong.', 'You think: "I\'m terrible at this."'],
    best: ['"I know most of it. There are two things to look at again"', 'It counts all ten answers, and it tells you what to do next.'],
    okay: ['"At least I wasn\'t bottom"', 'True, perhaps. It is about other people, though, and it doesn\'t help you with the two.'],
    risky: ['"I\'m a genius"', 'It swings too far the other way, and it won\'t survive the next quiz.'],
    tip: 'Count the good answers too. They happened.',
  },
  {
    id: 'laughing-group', level: 1, skill: 'guess',
    scene: ['Two people laugh as you walk past.', 'You think: "They\'re laughing at me."'],
    best: ['"They could be laughing about anything"', 'You don\'t know what was said. There are a hundred explanations, and only one of them is about you.'],
    okay: ['"I don\'t care what they think"', 'It can feel strong. It still takes for granted that they were laughing at you.'],
    risky: ['"I should go back and say something"', 'You would be starting a row about a guess.'],
    tip: 'You can\'t hear what other people think.',
  },
  {
    id: 'rainy-picnic', level: 1, skill: 'blame',
    scene: ['You planned a picnic for everyone, and it pours with rain.', 'You think: "I\'ve ruined it."'],
    best: ['"I chose the day. I didn\'t choose the weather"', 'It takes the part that was yours, and leaves the part that wasn\'t.'],
    okay: ['"Nobody will mind"', 'Some of them might, a bit. It is kinder than blaming yourself, and it isn\'t the whole story.'],
    risky: ['"I should never plan anything again"', 'One wet day has become a rule for life.'],
    tip: 'Ask which part was really up to you.',
  },
  {
    id: 'missed-a-day', level: 1, skill: 'proof',
    scene: ['You practised the guitar every day for three weeks. Yesterday you forgot.', 'You think: "I\'ve blown it."'],
    best: ['"I missed one day, and I can play today"', 'Twenty-one days still happened. One gap doesn\'t undo them.'],
    okay: ['"A day off was probably good for me"', 'It might have been. It is a bit of an excuse, too. Playing today is what matters.'],
    risky: ['"There\'s no point carrying on now"', 'This turns one missed day into all of them.'],
    tip: 'One slip isn\'t the end. What you do next counts more.',
  },
  // ---------------------------------------------------------------- medium
  {
    id: 'a-word-later', level: 2, skill: 'worst',
    scene: ['Your manager says, "Can we have a word later?"', 'You think: "I\'m going to lose my job."'],
    best: ['"It could be about lots of things. I\'ll ask what it\'s about"', 'You don\'t know yet, and there is an easy way to find out.'],
    okay: ['"It\'s probably nothing"', 'It may well be. You would still spend the day wondering, so ask.'],
    risky: ['"I\'d better get my excuses ready"', 'You would be answering something nobody has said.'],
    tip: 'If you can check, check. It beats a day of worrying.',
  },
  {
    id: 'parents-arguing', level: 2, skill: 'blame',
    scene: ['Your parents have been arguing a lot.', 'You think: "It\'s because of me."'],
    best: ['"Adults argue about their own things. It isn\'t my job to fix it"', 'Even if you heard your name, how they talk to each other is up to them. If it frightens you, tell someone you trust.'],
    okay: ['"They always make up in the end"', 'That may be true, and it can be a comfort. It still leaves you thinking it was your fault.'],
    risky: ['"If I\'m really good, they\'ll stop"', 'It gives you a job that nobody your age can do. It was never yours.'],
    tip: 'Being near a problem isn\'t the same as causing it.',
  },
  {
    id: 'forgotten-line', level: 2, skill: 'guess',
    scene: ['You forgot a line in the school play.', 'You think: "Everyone will remember that for ever."'],
    best: ['"Most people have already moved on to their own day"', 'Think of the last play you saw. How many mistakes do you remember? People notice us much less than we think.'],
    okay: ['"The rest of it went well"', 'Good, and worth remembering. It doesn\'t quite answer the worry about what they think.'],
    risky: ['"I should have pretended to be ill"', 'You would have missed all the lines you got right.'],
    tip: 'You are the only one who watches you that closely.',
  },
  {
    id: 'not-hired', level: 2, skill: 'proof',
    scene: ['You had an interview, and they chose someone else.', 'You think: "Nobody will ever hire me."'],
    best: ['"One employer chose somebody else, and I got as far as the interview"', 'Both halves are true. The thought only had room for one of them.'],
    okay: ['"I didn\'t want it anyway"', 'It protects you for a day or two. If you did want it, it stops you learning from it.'],
    risky: ['"I should stop applying"', '"Nobody" and "ever" are very big words for one interview.'],
    tip: 'Watch for always, never, nobody and everyone.',
  },
  {
    id: 'ninety-five', level: 2, skill: 'proof',
    scene: ['You got 95 out of 100.', 'You think: "It doesn\'t count unless it\'s perfect."'],
    best: ['"That\'s a very good mark, and it isn\'t 100. Both are fine"', 'You can want to do better without throwing away what you did.'],
    okay: ['"I\'ll get 100 next time"', 'It is good to aim high. It still says that 95 wasn\'t enough.'],
    risky: ['"I shouldn\'t have made those silly mistakes"', 'That is 5 marks getting all of the attention, and 95 getting none.'],
    tip: 'All or nothing leaves out nearly everything.',
  },
  {
    id: 'needs-help', level: 2, skill: 'blame',
    scene: ['Everyone else seems to understand the homework.', 'You think: "I should be able to do this without help."'],
    best: ['"This is hard for me right now, and asking is how people learn it"', 'It is honest about today, and it doesn\'t say anything about tomorrow.'],
    okay: ['"I bet some of them are lost as well"', 'Quite likely. It makes you feel less alone, and the homework is still there.'],
    risky: ['"There must be something wrong with me"', 'Finding something hard isn\'t a fault. It is what learning feels like.'],
    tip: '"Should" often means "I am being hard on myself".',
  },
  // ---------------------------------------------------------------- hard
  {
    id: 'forgot-birthday', level: 3, skill: 'blame',
    scene: ['You forgot your best friend\'s birthday, and they were hurt.', 'You think: "I\'m a horrible friend."'],
    best: ['"I forgot, and it hurt them. I can say sorry today"', 'You did get something wrong, and this doesn\'t hide it. It is about what you did, not who you are, and it leaves you something to do.'],
    okay: ['"Everyone forgets things sometimes"', 'True, and kind to you. It skips over the friend who was hurt.'],
    risky: ['"They should have reminded me"', 'It moves the blame instead of looking at it.'],
    tip: 'When you did get it wrong, say what you did, then put it right.',
  },
  {
    id: 'two-days-left', level: 3, skill: 'worst',
    scene: ['You have an exam in two days, and you have hardly started.', 'You think: "I\'m going to fail."'],
    best: ['"I\'ve left it late. What are the most useful things to do in two days?"', 'It doesn\'t pretend that everything is fine. It turns a prediction into a plan.'],
    okay: ['"It\'ll be all right"', 'It might calm you down. It might also stop you from starting.'],
    risky: ['"There\'s no point starting now"', 'Two days is enough to learn something. Zero days isn\'t.'],
    tip: 'When some of it is true, look for the part you can still change.',
  },
  {
    id: 'not-picked', level: 3, skill: 'proof',
    scene: ['You have tried out for the team three times, and not been picked.', 'You think: "I\'ll never be good enough."'],
    best: ['"I\'m not there yet. I could ask what they\'re looking for"', '"Yet" leaves room to get better, and asking tells you how.'],
    okay: ['"They don\'t know what they\'re missing"', 'It cheers you up. If there is something to learn from three tries, though, you would miss it.'],
    risky: ['"I\'m just not a sporty person"', 'You have made it about who you are, and that is hard to train.'],
    tip: 'Add "yet", then ask what would help.',
  },
  {
    id: 'feels-dangerous', level: 3, skill: 'worst',
    scene: ['You are on your way to a party where you don\'t know many people, and your stomach is in knots.', 'You think: "If I feel this bad, something must be going to go wrong."'],
    best: ['"Feeling scared tells me that I\'m nervous. It doesn\'t tell me what will happen"', 'Feelings are real, and they aren\'t forecasts. Plenty of good evenings start with a knot in your stomach.'],
    okay: ['"I\'ll just try not to feel nervous"', 'Fighting a feeling often makes it louder. You can be nervous and go anyway.'],
    risky: ['"I\'d better go home, to be safe"', 'If you felt unsafe there, leaving would be right. Being nervous before you arrive isn\'t the same thing.'],
    tip: 'A feeling tells you about now, not about later.',
  },
  {
    id: 'called-rude', level: 3, skill: 'guess',
    scene: ['A friend says that you were rude to them yesterday.', 'You think: "They\'re always having a go at me."'],
    best: ['"I didn\'t mean it like that. I\'ll ask how it sounded to them"', 'You can both be right: you didn\'t mean it, and it hurt. Asking is how you find out.'],
    okay: ['"They were probably just having a bad day"', 'Possible. It is a guess, too, and it lets you off without asking.'],
    risky: ['"I won\'t bother talking to them, then"', '"Always" has turned one comment into a whole friendship.'],
    tip: 'If you are guessing at what someone meant, ask them.',
  },
]);
