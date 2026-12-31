// "Headlines": here is what happened, so which headline is fair? The studies and places are
// made up. What goes wrong in the unfair ones is what goes wrong in real ones.

import { bankOf } from './written';

export const headlinesSkills: Record<string, string> = {
  risk: 'Big words, small numbers',
  cause: 'What caused it',
  some: 'Some, most and all',
  slant: 'Words that lean',
};

export const headlinesBank = bankOf('headlines', 'Which headline is fair?', [
  {
    id: 'six-of-ten', level: 1, skill: 'some',
    scene: 'A school asked 100 pupils if they like the new uniform. 58 said yes.',
    best: ['More than half like the new uniform', '58 in 100 is more than half. It says that, and no more.'],
    risky: [['Pupils love the new uniform', '42 of them didn\'t say yes, and nobody was asked about love.'], ['Pupils reject the new uniform', 'Most of them said yes. This turns it upside down.']],
    tip: 'Check that the headline has the same number in it as the story.',
  },
  {
    id: 'one-shop', level: 1, skill: 'some',
    scene: 'One shop on the high street has closed. The other 30 are open.',
    best: ['High street shop closes', 'One shop, one closing. You know what happened.'],
    risky: [['High street dying as shops shut', 'One shop out of 31 has shut. "Dying" isn\'t in the story.'], ['Is this the end of shopping?', 'A question can suggest something that it couldn\'t say. The answer here is no.']],
    tip: 'When a headline is a question, try answering it with "no".',
  },
  {
    id: 'ice-cream', level: 1, skill: 'cause',
    scene: 'On hot days, a beach sells more ice cream. On hot days, more people also get stung by jellyfish.',
    best: ['Stings and ice cream sales both go up in the heat', 'The heat brings people to the beach. That explains both.'],
    risky: [['Ice cream attracts jellyfish', 'They go up together because of the heat. One doesn\'t cause the other.'], ['Jellyfish stings are good for business', 'The shop sells more because it is hot, not because people are stung.']],
    tip: 'If two things rise together, look for a third one behind them.',
  },
  {
    id: 'twice-as-many', level: 1, skill: 'risk',
    scene: 'Last year one person in town was hit by a falling branch. This year it was two people. 80,000 people live there.',
    best: ['Two people hit by falling branches this year', 'You get the real number, and you can see how rare it is.'],
    risky: [['Falling branch danger DOUBLES', 'It is true, and it hides the fact that it went from one person to two.'], ['Is it safe to go outside?', '79,998 people weren\'t hit. It is trying to frighten you into reading.']],
    tip: 'With small numbers, "doubles" means very little.',
  },
  {
    id: 'meeting', level: 1, skill: 'slant',
    scene: 'At a public meeting, a mother asked the mayor why the park was still closed. The mayor explained.',
    best: ['Mayor asked about closed park', 'It says what happened, and leaves you to decide how you feel about it.'],
    risky: [['Furious mum SLAMS mayor', 'She asked a question. Nobody said that she was angry.'], ['Mayor dodges question on park', 'The mayor explained. "Dodges" says the opposite.']],
    tip: 'Slams, blasts, destroys: ask what the person really did.',
  },
  {
    id: 'may-help', level: 1, skill: 'risk',
    scene: 'A study found that people who walked every day felt a little less stressed. The difference was small.',
    best: ['Daily walk may ease stress a little', '"May" and "a little" match what was found.'],
    risky: [['Walking cures stress', 'It helped a bit. "Cures" means that it goes away.'], ['Stressed? You aren\'t walking enough', 'It blames you for something that the study never looked at.']],
    tip: '"May" is often the most honest word in a headline.',
  },

  {
    id: 'screen-time', level: 2, skill: 'cause',
    scene: 'Researchers asked 2,000 teenagers how long they spend on their phones, and how they feel. Those who felt low spent longer on them.',
    best: ['Teenagers who feel low spend longer on their phones', 'It says that the two go together, and that is all the study can show.'],
    okay: ['Phones may be making teenagers sad', 'They may be. It could also be that people who feel low pick up their phones more.'],
    risky: ['Phones make teenagers sad, study proves', 'Nobody changed how long anyone spent on a phone, so it can\'t show which came first.'],
    tip: 'Ask which came first. If the study can\'t tell, the headline shouldn\'t.',
  },
  {
    id: 'mice', level: 2, skill: 'some',
    scene: 'A new medicine helped mice with memory problems. It hasn\'t been tried on people.',
    best: ['New medicine helps mice to remember', 'It says who it helped. Many things that work in mice don\'t work in people.'],
    okay: ['New hope for memory problems', 'There is some. It leaves out the most important word, which is "mice".'],
    risky: ['Memory loss: cure found', 'It isn\'t a cure, and no person has had it yet.'],
    tip: 'Look for who was tested: how many, and were they people?',
  },
  {
    id: 'crime-up', level: 2, skill: 'risk',
    scene: 'Bike thefts in a city went from 200 to 230 in a year. The year before that, there were 310.',
    best: ['Bike thefts up on last year, but down on 2024', 'Both are true, and you need both to see what is going on.'],
    okay: ['Bike thefts up 15% in a year', '30 more out of 200 is 15%. Without the year before, it looks like the start of something.'],
    risky: ['Bike theft out of control', '230 is a lot fewer than 310. Nothing in the numbers says that.'],
    tip: 'One year isn\'t a pattern. Ask what happened before.',
  },
  {
    id: 'poll', level: 2, skill: 'some',
    scene: 'A radio station asked its listeners to vote online: should cars be banned from the centre? 91% of the votes said no.',
    best: ['Most who voted in our poll don\'t want a car ban', 'It says who was asked. People who feel strongly are the ones who vote.'],
    okay: ['91% against car ban in radio poll', 'The number is right, and "radio poll" is a warning. Many readers will miss it.'],
    risky: ['91% of the city says no to car ban', 'The city wasn\'t asked. Only the listeners who chose to vote were counted.'],
    tip: 'Find out who was asked, and who chose to answer.',
  },
  {
    id: 'protest', level: 2, skill: 'slant',
    scene: 'About 300 people marched through a town about rents. The police said there was no trouble.',
    best: ['Hundreds march over rents', 'How many, what they did and why. No opinion in it.'],
    okay: ['Town centre brought to a halt by march', 'There may have been queues. It makes the traffic the story, and leaves out what it was about.'],
    risky: ['Mob takes over town centre', 'A mob is violent, and the police said there was no trouble.'],
    tip: 'Crowd, protesters, mob: the word tells you what the writer thinks of them.',
  },
  {
    id: 'exam-app', level: 2, skill: 'cause',
    scene: 'Pupils who chose to use a revision app got better marks than the ones who didn\'t.',
    best: ['Pupils who used the app got better marks', 'That is what was seen. It doesn\'t say why.'],
    okay: ['Could an app improve your marks?', 'A fair question. The pupils who chose it may have been keener to begin with.'],
    risky: ['App boosts marks', 'To know that, you would have to give it to half of a group, picked at random, and compare them.'],
    tip: 'People who choose to do something are often different from the start.',
  },

  {
    id: 'cancer-bacon', level: 3, skill: 'risk',
    scene: 'A study followed people for years. Of every 100 who ate a certain food every day, 7 got an illness. Of every 100 who didn\'t, 6 did.',
    best: ['Eating it daily linked to 1 extra case in 100 people', 'You can picture that, and decide for yourself if it is worth it to you.'],
    okay: ['Eating it daily raises risk by 17%', 'From 6 to 7 is about 17% more, so it is true. It sounds far bigger than 1 in 100.'],
    risky: ['Eat this and you have a 17% chance of getting ill', 'The chance goes from 6% to 7%. 17% is how much the 6 grew by.'],
    tip: 'Turn it into people out of 100. Then decide how you feel.',
  },
  {
    id: 'average-pay', level: 3, skill: 'some',
    scene: 'At a small firm, nine people earn £28,000 a year, and the owner earns £188,000. The average is £44,000.',
    best: ['Nine in ten staff earn £28,000', 'It tells you what you would be likely to earn there.'],
    okay: ['Average pay at firm is £44,000', 'The sum is right. Nobody there earns it, because one large number pulls it up.'],
    risky: ['Staff earn £44,000 at local firm', 'Not one of them does.'],
    tip: 'Ask what most people get, not only what the average is.',
  },
  {
    id: 'no-evidence', level: 3, skill: 'cause',
    scene: 'Scientists looked for a link between a new phone mast and headaches. They didn\'t find one. They say they will keep looking.',
    best: ['No link found between phone mast and headaches', 'It says what they looked for, and what they found.'],
    okay: ['Phone mast is safe, say scientists', 'It may well be. They looked at headaches, and they didn\'t say "safe".'],
    risky: ['Scientists can\'t rule out phone mast danger', 'They hardly ever say that anything is ruled out. This makes being careful sound like a warning.'],
    tip: '"Can\'t rule out" is nearly always true, so it tells you nearly nothing.',
  },
  {
    id: 'quote-cut', level: 3, skill: 'slant',
    scene: 'A coach said: "We were terrible in the first half. After that, I have never been prouder of a team."',
    best: ['Coach proud of team after poor first half', 'Both halves of what was said are in there, in the right order.'],
    okay: ['Coach: "I have never been prouder"', 'It is a true quote. You would never know how the game began.'],
    risky: ['"We were terrible," admits coach', 'The words are real. Cutting off the rest makes them mean the opposite.'],
    tip: 'A real quote can still mislead. Look for the rest of it.',
  },
]);
