// The key words of Thinking, and what to remember from each of its modules (src/lib/takeaways.ts).

import type { Takeaways } from '../takeaways';

const word = (term: string, meaning: string) => ({ term, meaning });
const from = (from: string, text: string) => ({ from, text });

export const skillsTakeaways: Record<string, Takeaways> = {
  'thinking/deciding': {
    words: [word('Sunk cost', 'Money or time that has gone, whatever you do next.'), word('Trade-off', 'Giving up some of one thing to get more of another.')],
    learned: [from('the-forty-pound-ticket', 'Money that\'s gone shouldn\'t choose for you.'), from('round-in-circles', 'Ask yourself what you\'d tell a friend.'), from('hair-and-college', 'Be quick when you can undo it, and slow when you can\'t.')],
  },
  'thinking/reasons': {
    words: [word('Ad hominem', 'Going for the person instead of what they said. It\'s Latin for "to the person".'), word('Correlation', 'When two things rise and fall together. One may not cause the other.'), word('False choice', 'Being told that there are only two choices when there are more.')],
    learned: [from('you-cant-talk', 'Answer the point, not the person.'), from('since-the-tablets-came', 'Together isn\'t the same as because.'), from('sure-that-youre-right', 'Look for the best reason against you.')],
  },
  'thinking/goals': {
    words: [word('Habit', 'Something that you do without having to decide.'), word('Milestone', 'A point on the way that shows how far you\'ve come.')],
    learned: [from('from-monday-everything', 'Start with one, and make it small.'), from('the-guitar-in-the-corner', 'Choose the moment, and don\'t wait for the mood.'), from('three-hundred-by-july', 'Check on it, write it down, tell someone.')],
  },
};
