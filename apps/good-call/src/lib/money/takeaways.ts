// The key words of Buying, and what to remember from each of its modules (src/lib/takeaways.ts).

import type { Takeaways } from '../takeaways';

const word = (term: string, meaning: string) => ({ term, meaning });
const from = (from: string, text: string) => ({ from, text });

export const moneyTakeaways: Record<string, Takeaways> = {
  'buying/returns': {
    words: [word('Cooling-off period', 'Days when you can change your mind, for any reason. Online, it\'s 14.'), word('Faulty', 'Broken, not fit for its job, or not what they said it was.'), word('Returns policy', 'A shop\'s own rules on what it will take back.')],
    learned: [from('gone-off-it', 'No fault? Then it\'s up to the shop.'), from('day-ten', 'Bought online? Say so within 14 days.'), from('not-our-problem', 'The shop puts it right, not the maker.')],
  },
  'buying/parcels': {
    words: [word('Courier', 'The company that carries a parcel from the seller to you.'), word('Chargeback', 'When your bank takes your money back from the seller.')],
    learned: [from('it-says-delivered', 'Finding it is the seller\'s job.'), from('leave-it-by-the-bin', 'If you choose the place, you take the risk.'), from('six-weeks-of-nothing', 'No answer? Ask your bank.')],
  },
  'buying/subscriptions': {
    words: [word('Renew', 'To start again by itself, and take another payment.'), word('Free trial', 'A time to try something for nothing, before it starts to cost money.'), word('Cancel', 'To end the deal, not just the payment.')],
    learned: [from('nine-to-five-only', 'Joined online? You should be able to leave online.'), from('the-trial-ran-out', 'You may have 14 days after a trial turns into a bill.'), from('only-a-few-pounds', 'Add up the small payments. They hide.')],
  },
};
