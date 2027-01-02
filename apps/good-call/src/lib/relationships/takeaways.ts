// The key words of Friendship, and of break-ups and control in Dating, and what to remember from
// each (src/lib/takeaways.ts).

import type { Takeaways } from '../takeaways';

const word = (term: string, meaning: string) => ({ term, meaning });
const from = (from: string, text: string) => ({ from, text });

export const relationshipsTakeaways: Record<string, Takeaways> = {
  'friendship/meeting': {
    words: [word('Small talk', 'Easy chat about nothing much. It\'s how people find out if they get on.'), word('Casual friend', 'Somebody you like to spend time with, but don\'t tell everything to.')],
    learned: [from('by-the-door', 'Most people are waiting for someone else to go first.'), from('six-weeks-and-nobody', 'Friends are made in hours, so see the same people every week.'), from('seen-and-no-reply', 'Ask twice, then move on.')],
  },
  'friendship/rows': {
    words: [word('Grudge', 'Anger that you keep hold of, long after it happened.'), word('Go-between', 'Somebody who passes messages between two people who aren\'t talking.')],
    learned: [from('i-told-you-in-private', 'Talk to the person, not to the crowd.'), from('three-days-of-nothing', 'A real sorry has no "but" after it.'), from('stuck-in-the-middle', 'You can be a friend to both of them, and carry messages for neither.')],
  },
  'friendship/distance': {
    words: [word('Drifting apart', 'When two friends see each other less and less, and nobody decided it.'), word('One-sided', 'When one person does nearly all of the giving.')],
    learned: [from('the-party-you-saw-online', 'Ask what happened before you decide what it means.'), from('not-much-to-say', 'A friendship can get smaller without ending.'), from('only-when-they-need-a-lift', 'Look at what\'s left when you take the favours away.')],
  },
  'dating/endings': {
    words: [word('Closure', 'The feeling that something has really ended. You can find it without their help.'), word('Rebound', 'Starting to see somebody new very soon, to stop missing the last person.')],
    learned: [from('you-keep-putting-it-off', 'Clear is kind. Slow isn\'t.'), from('their-page-every-night', 'Make it hard to look, and easy to talk.'), from('i-dont-know-what-ill-do', 'Get them help. You don\'t have to go back.')],
  },
  'dating/control': {
    words: [word('Coercive control', 'When somebody runs a partner\'s life by frightening them, watching them or cutting them off from others.'), word('Gaslighting', 'Making somebody doubt what they saw, heard or felt.'), word('Isolation', 'Being kept away from the people who care about you.')],
    learned: [from('nothing-to-hide', 'Trust is what you have when nobody needs to check.'), from('happier-when-you-stay-home', 'Love doesn\'t need you to have fewer people.'), from('he-worries', 'If it\'s a friend, keep the door open.')],
  },
  'online/accounts': {
    words: [word('Passkey', 'A way to sign in with your face, your finger or your phone\'s PIN, and no password.'), word('Password manager', 'An app that makes strong passwords, and remembers them for you.'), word('Two-step sign-in', 'A second check after your password, like a code. Also called 2FA.')],
    learned: [from('her-name-and-a-seven', 'Your email first. Then a different one for everything.'), from('did-you-send-me-this', 'Only the company itself can give it back to you.'), from('it-is-in-the-river', 'Save your backup codes tonight.')],
  },
};
