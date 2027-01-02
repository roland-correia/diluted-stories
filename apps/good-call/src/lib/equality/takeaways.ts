// The key words for sexism, faith and being LGBT+, and what to remember (src/lib/takeaways.ts).

import type { Takeaways } from '../takeaways';

const word = (term: string, meaning: string) => ({ term, meaning });
const from = (from: string, text: string) => ({ from, text });

export const equalityTakeaways: Record<string, Takeaways> = {
  'sexism/roles': {
    words: [word('Sexism', 'Treating somebody as less, or as only good for some things, because of their sex.'), word('Stereotype', 'A fixed idea about a whole group of people, such as "boys don\'t like reading".')],
    learned: [from('who-makes-the-tea', 'Ask who\'d like to. Don\'t sort people.'), from('you-throw-like-a-girl', 'Listen for who the joke is really about.'), from('it-isnt-for-girls', 'Choose the thing, and not who it\'s "for".')],
  },
  'sexism/boys': {
    words: [word('Manosphere', 'Videos and sites that tell men and boys that women are the reason they\'re unhappy.'), word('Misogyny', 'Hating or looking down on women and girls.')],
    learned: [from('man-up', 'Being sad isn\'t being weak.'), from('the-man-in-the-videos', 'Ask who gets paid when you\'re angry.'), from('you-dont-dance', 'You don\'t need permission to like something.')],
  },
  'sexism/work': {
    words: [word('Equal pay', 'The same pay for the same work, or for work that\'s worth the same, whatever your sex.'), word('Pay gap', 'The difference between what the middle man and the middle woman earn an hour, across every job.')],
    learned: [from('do-you-want-children', 'Bring it back to the job.'), from('she-just-said-that', 'Give ideas back to the person who had them.'), from('the-same-job', 'Ask how your pay is worked out, in writing.')],
  },
  'faith/asking': {
    words: [word('Islamophobia', 'Hating or fearing people because they\'re Muslim, or because somebody thinks that they are.'), word('Antisemitism', 'Hating or blaming people because they\'re Jewish, or because somebody thinks that they are.')],
    learned: [from('but-you-dont-look-it', 'There isn\'t a look.'), from('you-all-think-that', 'Nobody has to answer for everybody.'), from('you-dont-believe-in-anything', 'You can be honest and kind at once.')],
  },
  'faith/practice': {
    words: [word('Fasting', 'Going without food, and sometimes water, for a set time.'), word('Halal and kosher', 'Food that Muslims, and Jewish people, can eat by the rules of their faith.')],
    learned: [from('nothing-since-five', 'Ask. Then believe the answer.'), from('the-team-photo', 'It isn\'t a hat if it\'s part of who you are.'), from('ten-quiet-minutes', 'Ask early, and bring a plan.')],
  },
  'lgbt/telling': {
    words: [word('Coming out', 'Telling people that you\'re gay, lesbian, bisexual or trans.'), word('Outing', 'Telling other people about somebody without asking them first.')],
    learned: [from('can-i-tell-you-something', 'Say thank you, and then listen.'), from('somebody-let-it-slip', 'It\'s their news, and not yours.'), from('shes-called-ellie-now', 'You don\'t have to agree with somebody to be kind to them.')],
  },
  'lgbt/words': {
    words: [word('Homophobia', 'Hating or looking down on people because they\'re gay, lesbian or bisexual.'), word('Transphobia', 'Hating or looking down on people because they\'re trans.')],
    learned: [from('thats-so-gay', 'Ask what it means, and wait.'), from('just-asking', 'If you wouldn\'t ask a friend, don\'t ask.'), from('two-dads', 'Every family has its own way.')],
  },
  'lgbt/you': {
    words: [word('Harassment', 'Behaviour that you don\'t want, and that makes you feel small or afraid. It can count even if it\'s meant as a joke.'), word('Confidential', 'They won\'t tell anybody what you say, unless they think that someone is in danger.')],
    learned: [from('do-i-have-to-tell-them', 'Your news, your time, your way.'), from('if-they-found-out', 'Being safe comes before being open.'), from('its-only-banter', 'If it happens every shift, it isn\'t a joke.')],
  },
};
