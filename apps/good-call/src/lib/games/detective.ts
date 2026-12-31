// "Detective": real, a scam, or not enough to say? Messages, calls, adverts and offers, a
// few of them genuine, because being suspicious of everything is no help either. Every
// sender, shop and address here is made up. The signs come from the scam library
// (src/lib/scam-library.ts), which lists its sources.

import type { ChoiceQuestion, Level } from './types';

export const detectiveSkills: Record<string, string> = {
  messages: 'Texts and emails',
  calls: 'Calls and visits',
  shopping: 'Buying and selling',
  jobs: 'Job offers',
  money: 'Money offers',
};

type Verdict = 'scam' | 'real' | 'unsure';
interface Case {
  id: string;
  level: Level;
  skill: string;
  scene: string;
  from?: string;
  says?: string;
  is: Verdict;
  /** Why it is what it is. */
  why: string;
  /** Why each of the other two is not the answer. */
  not: Partial<Record<Verdict, string>>;
  tip: string;
}

export const cases: Case[] = [
  // ---------------------------------------------------------------- easy
  {
    id: 'parcel', level: 1, skill: 'messages',
    scene: 'You are not expecting a parcel.',
    from: 'A number you don\'t know', says: 'We tried to deliver your parcel. Pay £1.45 to book again today: parcel-rebook.example',
    is: 'scam', why: 'A small fee, a rush and a link you did not ask for. The fee is not what they want: it is your card details.',
    not: { real: 'You have nothing on its way. Real couriers leave a card, or a message in their own app.', unsure: 'There is enough here: a fee, a rush and a strange link.' },
    tip: 'Never pay through a link in a message. Go to the company yourself.',
  },
  {
    id: 'code', level: 1, skill: 'messages',
    scene: 'You have just tried to sign in to your bank on a new phone.',
    from: 'Your bank', says: 'Your code is 402118. Only use it to sign in to the app. We will never ask you for it.',
    is: 'real', why: 'You asked for it a moment ago, it has no link, and it tells you not to share it.',
    not: { scam: 'It came because of something you did, and it asks for nothing.', unsure: 'You know why it came: you had just tried to sign in. If you hadn\'t, that would be a warning.' },
    tip: 'A code you asked for is fine to use. A code you didn\'t ask for means somebody is trying to get in.',
  },
  {
    id: 'mum', level: 1, skill: 'messages',
    scene: 'You are a parent. This arrives from a number you don\'t have saved.',
    from: 'Unknown number', says: 'Hi Mum, I dropped my phone down the toilet, this is my new number. Can you pay a bill for me? It has to be today x',
    is: 'scam', why: 'A new number, an emergency and a payment. It never says whose child it is, because it was sent to thousands of people.',
    not: { real: 'Your child would not mind you ringing the old number first.', unsure: 'A new number and a payment that can\'t wait is the whole pattern.' },
    tip: 'Ring the number you already have. A real person can wait five minutes.',
  },
  {
    id: 'phone-job', level: 1, skill: 'jobs',
    scene: 'You get this from an account you don\'t follow.',
    from: 'A message on social media', says: 'Earn £300 a day from your phone! No interview, no experience. Just send £25 for your starter pack.',
    is: 'scam', why: 'It asks you to pay to start work, offers far too much, and nobody wants to meet you.',
    not: { real: 'No real employer charges you to start.', unsure: 'A fee to begin is enough on its own.' },
    tip: 'Work pays you. If you have to pay first, it isn\'t a job.',
  },
  {
    id: 'dentist', level: 1, skill: 'messages',
    scene: 'You booked a check-up at your dentist last month.',
    from: 'Your dentist', says: 'A reminder of your check-up on Tuesday 9 March at 10:20. If you can\'t come, please ring the surgery.',
    is: 'real', why: 'It matches something you booked, there is no link, and it asks for no money or details.',
    not: { scam: 'There is nothing here for a scammer to gain.', unsure: 'The date and time match your booking, so you can be sure enough.' },
    tip: 'Ask what a message wants from you. If the answer is nothing, it is probably fine.',
  },
  {
    id: 'gift-cards', level: 1, skill: 'messages',
    scene: 'You are two weeks into a new job. This comes from an address that isn\'t your company\'s.',
    from: 'Your manager\'s name', says: 'I\'m stuck in a meeting and can\'t talk. Buy four £50 gift cards and send me the codes. I\'ll pay you back tonight.',
    is: 'scam', why: 'Gift cards are as good as cash and can\'t be traced. The address is wrong, and "can\'t talk" stops you checking.',
    not: { real: 'No workplace pays for things with gift card codes from new staff.', unsure: 'The wrong address and the gift cards settle it.' },
    tip: 'Anyone who wants gift card codes is stealing from you.',
  },
  // ---------------------------------------------------------------- medium
  {
    id: 'safe-account', level: 2, skill: 'calls',
    scene: 'The number on your screen is the one on the back of your card.',
    from: 'A caller', says: 'This is your bank\'s fraud team. Someone is in your account right now. Move your money to a safe account while I stay on the line.',
    is: 'scam', why: 'Banks never ask you to move money to keep it safe. The number on the screen can be faked.',
    not: { real: 'It looks like your bank\'s number, but that can be faked. The "safe account" belongs to the scammer.', unsure: '"Move your money" is all you need to hear.' },
    tip: 'Hang up and call 159. It puts you through to your bank safely.',
  },
  {
    id: 'odd-payment', level: 2, skill: 'calls',
    scene: 'They know your name and the last four digits of your card. They haven\'t asked you for anything.',
    from: 'A caller', says: 'Hello, I\'m calling from your bank about a payment that looked unusual.',
    is: 'unsure', why: 'Banks do make calls like this, and so do scammers. Details like these can be bought, so they prove nothing.',
    not: { real: 'It may be. But knowing your name and four digits proves nothing.', scam: 'It may be. Banks do ring about odd payments, though, so check it before you ignore it.' },
    tip: 'You don\'t have to decide on the phone. Hang up, call 159 and ask.',
  },
  {
    id: 'refund', level: 2, skill: 'messages',
    scene: 'You did overpay a little tax this year.',
    from: 'HMRC', says: 'You are owed a refund of £286.40. Claim within 24 hours: tax-refund-claim.example',
    is: 'scam', why: 'The deadline and the strange address give it away. Being owed something only makes it easier to believe.',
    not: { real: 'You may be owed a refund, but not through this link.', unsure: 'A 24-hour limit and an address that isn\'t gov.uk are enough.' },
    tip: 'Sign in at gov.uk yourself. If there is a refund, it will be there.',
  },
  {
    id: 'offer', level: 2, skill: 'jobs',
    scene: 'You had an interview at their office last week. The address matches the company\'s website.',
    from: 'The person who interviewed you', says: 'We\'d love to offer you the job. The contract is attached. Please bring your passport on your first day so we can check your right to work.',
    is: 'real', why: 'You met them, the address is right, and employers do have to check your right to work. Nobody has asked for money.',
    not: { scam: 'It asks to see your passport in person, on your first day, which is how it should be done.', unsure: 'You have met them, and the address matches. That is good evidence.' },
    tip: 'Showing documents in person after an interview is normal. Sending them to a stranger beforehand is not.',
  },
  {
    id: 'trainers', level: 2, skill: 'shopping',
    scene: 'An advert takes you to a shop you have never heard of. Trainers are 80% off, there are nine minutes left, and it only takes bank transfers.',
    is: 'scam', why: 'A huge discount, a countdown and a payment you can\'t get back. A real shop takes cards.',
    not: { real: 'Real shops have sales, but they take cards, and they are still there in ten minutes.', unsure: 'Bank transfer only is the giveaway: it leaves you with no way to get your money back.' },
    tip: 'Pay by card in shops you don\'t know. If they won\'t let you, leave.',
  },
  {
    id: 'gmail-job', level: 2, skill: 'jobs',
    scene: 'You know the company. The email came from a free address, not the company\'s, and it has no typing mistakes.',
    from: 'A recruiter', says: 'I saw your CV and think you\'d suit a role with us. Could we speak on Thursday?',
    is: 'unsure', why: 'Some small agencies do use free addresses. Nothing has been asked for yet, but nothing proves who they are.',
    not: { real: 'Knowing the company\'s name is not the same as working there.', scam: 'It might be. But it asks for nothing so far, so check before you delete it.' },
    tip: 'Find the company\'s number on its own website, and ask if they know the person.',
  },
  {
    id: 'held-payment', level: 2, skill: 'shopping',
    scene: 'You are selling a games console online. Your bank balance hasn\'t changed.',
    from: 'The buyer', says: 'I\'ve paid! The money is on hold until you post it and send me the tracking number. Check your email.',
    is: 'scam', why: 'The email is a fake. Money that has arrived is in your account, not on hold in a message.',
    not: { real: 'Look at your balance, not the email. Nothing has arrived.', unsure: 'Your balance hasn\'t changed, so you know the answer.' },
    tip: 'Only post it when you can see the money in your own account.',
  },
  // ---------------------------------------------------------------- hard
  {
    id: 'clone', level: 3, skill: 'money',
    scene: 'You look the firm up on the FCA\'s register and it is there. The phone number on the register is different from the one that rang you.',
    from: 'A caller', says: 'We\'re fully authorised. Look us up. The bond pays 9%, and there are two places left.',
    is: 'scam', why: 'This is a clone: a scammer using a real firm\'s name. The register is right, and the number that rang you isn\'t on it.',
    not: { real: 'The firm is real. The person who rang you isn\'t from it.', unsure: 'The numbers don\'t match, and you are being hurried. That settles it.' },
    tip: 'Ring the number on the register, never the one you were given.',
  },
  {
    id: 'recovery', level: 3, skill: 'money',
    scene: 'You lost £600 to a fake shop last year. The caller knows the exact amount.',
    from: 'A caller', says: 'We\'ve recovered your money. There\'s a £99 release fee, and it will be back with you by Friday.',
    is: 'scam', why: 'People who have been scammed once are put on a list and sold. A fee to get your own money back is the second scam.',
    not: { real: 'Knowing the amount is not proof. The people who took it know it too.', unsure: 'A fee before you get your money back is enough.' },
    tip: 'Nobody genuine charges you to give you your own money.',
  },
  {
    id: 'pass-it-on', level: 3, skill: 'money',
    scene: 'He\'s a friend of a friend, and he seems nice.',
    from: 'Kyle', says: 'My account\'s frozen. Can £800 go into yours? Send me £720 and keep the rest for your trouble.',
    is: 'scam', why: 'This is money laundering, and it would be your name on it. Your bank could close your account, and you could be prosecuted.',
    not: { real: 'There is no good reason to pay a stranger £80 to use their account.', unsure: 'Being paid to pass money on is the crime itself.' },
    tip: 'Never let anybody else\'s money go through your account.',
  },
  {
    id: 'price-rise', level: 3, skill: 'messages',
    scene: 'You pay for this service every month. The email has your full name, no links and no attachments.',
    from: 'A music service', says: 'From 1 May your plan goes from £11.99 to £12.99. You don\'t need to do anything. To change your plan, sign in as you normally would.',
    is: 'real', why: 'It asks for nothing, and it sends you to the app you already use, not to a link.',
    not: { scam: 'There is no link and nothing to hand over, so there is nothing in it for a scammer.', unsure: 'You can check in the app if you like, but nothing here is risky.' },
    tip: 'A good message tells you to go there yourself.',
  },
  {
    id: 'friend', level: 3, skill: 'messages',
    scene: 'It is her real account, and it sounds like her.',
    from: 'Your friend Nia', says: 'Hey, could you lend me £40 till Friday? Bit stuck x',
    is: 'unsure', why: 'It may well be Nia. It may also be somebody who has got into her account, and they can read how she writes.',
    not: { real: 'It probably is. Ringing her takes a minute, and settles it.', scam: 'Friends do ask for help. Ring her before you assume the worst.' },
    tip: 'Before you send money, hear their voice.',
  },
  {
    id: 'flat', level: 3, skill: 'shopping',
    scene: 'The flat is lovely, and £200 a month cheaper than anything near it.',
    from: 'The landlord', says: 'I\'m working abroad so I can\'t show you round. Send the deposit to hold it, and I\'ll post you the keys.',
    is: 'scam', why: 'A low price, no viewing and money up front. The photos have been copied from another advert.',
    not: { real: 'A real landlord abroad would ask an agent or a friend to show you round.', unsure: 'You can\'t see it, and you have to pay first. Walk away.' },
    tip: 'Never pay for a home that nobody has shown you.',
  },
  {
    id: 'door', level: 3, skill: 'calls',
    scene: 'She holds up an ID card and doesn\'t try to come in.',
    from: 'Someone at your door', says: 'I\'m a police officer. I\'d like to ask about a break-in next door. Please ring 101 to check who I am. I\'ll wait out here.',
    is: 'real', why: 'She wants you to check, tells you how, and waits outside. Someone pretending would hurry you, or tell you not to ring.',
    not: { scam: 'A scammer would never ask you to ring 101.', unsure: 'You can be sure in two minutes: ring 101, as she says.' },
    tip: 'Genuine people are glad to be checked. Police will never ask for your card, your PIN or your cash.',
  },
];

const SAY: Record<Verdict, string> = { scam: 'It\'s a scam', real: 'It\'s genuine', unsure: 'Can\'t tell yet' };

export const detectiveBank: ChoiceQuestion[] = cases.map((c) => ({
  kind: 'choice',
  id: `detective-${c.id}`,
  game: 'detective',
  skill: c.skill,
  level: c.level,
  scene: [c.scene],
  ...(c.from ? { chat: { with: c.from, lines: [{ from: 'them' as const, text: c.says! }] } } : {}),
  ask: 'What do you think?',
  // Always in this order, so nobody has to look for the word they want.
  options: (['scam', 'real', 'unsure'] as Verdict[]).map((v) => ({
    text: SAY[v],
    call: v === c.is ? 'best' : v === 'unsure' ? 'okay' : 'risky',
    why: v === c.is ? c.why : c.not[v]!,
  })),
  method: [c.tip],
}));
