// "Turn it round": a conversation with an unhappy customer, one reply at a time. The next
// part carries on from the best reply, so every conversation shows how it can go well.

import type { ChoiceQuestion, Level, Line } from './types';

export const customerSkills: Record<string, string> = {
  listen: 'Listening first',
  clear: 'Saying what happens next',
  own: 'Owning a mistake',
  limits: 'Kind but firm',
};

type Reply = [text: string, why: string];
interface Turn {
  skill: string;
  /** What you know, or what has just happened. */
  scene?: string;
  them?: string;
  ask?: string;
  best: Reply;
  okay: Reply;
  risky: Reply;
  /** What was said if the best reply is an action, not words. */
  after?: string;
}
interface Conversation {
  id: string;
  level: Level;
  with: string;
  turns: Turn[];
}

export const conversations: Conversation[] = [
  {
    id: 'parcel',
    level: 1,
    with: 'Jo, a customer',
    turns: [
      {
        skill: 'listen',
        scene: 'You answer the phone for an online shop.',
        them: "My parcel was meant to come on Monday. It's Thursday, and nobody has told me anything!",
        best: ["I'm sorry, that's three days with no word. Can I take your order number and find out where it is?", 'It names the problem in their own terms, says sorry for it, and starts on the answer.'],
        okay: ["I'm sorry to hear that. What's your order number?", 'It is polite and quick, but it could be said to anyone. Naming the three days shows that you listened.'],
        risky: ["The courier handles deliveries, so you'd need to ask them.", 'It hands the problem back to the customer. Find out first, then explain.'],
      },
      {
        skill: 'clear',
        scene: 'Your screen says the parcel is at the local depot.',
        them: "It's 48213. I need it by Saturday. It's a birthday present.",
        best: ["Thank you. It's at the local depot. I'll ask them to deliver it tomorrow, and I'll ring you by three o'clock tomorrow to tell you where we are.", 'It says what you know, what happens next, and when they will hear. It promises the call, which is up to you, not the delivery, which is not.'],
        okay: ["It's at the depot, so it should be with you soon.", 'It is good news, but "soon" leaves them guessing about Saturday.'],
        risky: ["Don't worry, it will definitely be there by Saturday.", 'You cannot be sure of that yet. If it goes wrong, a broken promise is added to a late parcel.'],
      },
      {
        skill: 'clear',
        scene: "It is nearly three o'clock the next day. The depot has not answered you.",
        ask: 'What do you do?',
        best: ['Ring Jo now, say the depot has not answered yet, and agree when you will ring again.', 'You keep your promise, even without good news. Knowing when they will hear next lets them make a plan.'],
        okay: ['Wait for the depot, then ring with the full answer.', 'A full answer is good, but silence was the problem in the first place.'],
        risky: ['Email Jo to say the depot is to blame.', 'It breaks the promise to ring, and blame does not find the parcel.'],
      },
    ],
  },
  {
    id: 'price',
    level: 1,
    with: 'Sal, a customer',
    turns: [
      {
        skill: 'own',
        scene: 'You work in a shop that always honours the price on the shelf. You check, and the label is out of date.',
        them: "The shelf said £8. You've just charged me £11.",
        best: ["You're right, the label is out of date. That's our mistake, and I'm sorry. I'll give you the £3 back now.", 'It agrees with the facts, owns the mistake and puts it right, in that order.'],
        okay: ["OK, I'll refund the £3.", 'It fixes the money. A short apology and a reason would help them trust the next price too.'],
        risky: ['The till is always right. Someone must have moved the label.', 'You have just checked, and the customer is right. Arguing makes a £3 problem bigger.'],
      },
      {
        skill: 'listen',
        them: 'This happened last month as well, you know.',
        best: ["Twice is frustrating. I'll tell the manager today that it has happened again, and I'll take that label down now.", 'It hears the new part, that this is the second time, and says what will change.'],
        okay: ["I'm sorry about that.", 'It is kind, but it ends there. The second time needs something to change.'],
        risky: ["I wasn't working here last month.", 'It protects you and leaves the customer alone with the problem. To them, you are the shop.'],
      },
      {
        skill: 'own',
        scene: 'Sal has gone. There are three people in the queue, and the old label is still up.',
        ask: 'What do you do?',
        best: ['Take the label down, which takes ten seconds, then serve the next person.', 'It is quick, it keeps your word, and it stops the same thing happening again.'],
        okay: ['Serve the queue, then change the label at the end of the day.', 'The queue matters, but until then anyone could be charged the wrong price.'],
        risky: ["Leave it. Prices aren't your job.", 'You told Sal you would. A problem you have seen is yours until you pass it on.'],
      },
    ],
  },
  {
    id: 'headphones',
    level: 2,
    with: 'Ash, a customer',
    turns: [
      {
        skill: 'limits',
        scene: 'Ash bought some headphones in your shop 70 days ago. They work, but Ash has gone off them. The shop gives refunds for a change of mind for 30 days.',
        them: "I just don't like them. I want my money back.",
        best: ["I can't refund these, because our limit for a change of mind is 30 days. If there were a fault, that would be different. Is it the fit? We could try some other ear pads.", 'It gives a clear no, the reason for it, what would be different, and something you can do.'],
        okay: ["I'm sorry, it's been more than 30 days, so I can't.", 'It is clear and honest, but it leaves them with nowhere to go. Add what you can do.'],
        risky: ["Leave it with me. I'm sure we can work something out.", 'It avoids saying no for now, and raises a hope that you will have to take away.'],
      },
      {
        skill: 'limits',
        them: "That's ridiculous. The other shop gives you 90 days.",
        best: ["I can see why that's annoying. Ours is 30, and I can't change it. I can check the fit now, or show you how to tell head office.", 'It understands the feeling without giving way, then offers two real choices.'],
        okay: ['Our limit is 30 days.', 'It is true, and staying calm is good. On its own it sounds like a wall.'],
        risky: ['Then you should have shopped there.', 'It wins the argument and loses the customer.'],
      },
      {
        skill: 'listen',
        them: 'Fine. I want to speak to your manager.',
        best: ["Of course. I'll get them now, and I'll explain so you don't have to say it all again.", 'It is their right to ask. Saving them from repeating it lowers the temperature.'],
        okay: ["I'll get them, but they'll tell you the same thing.", 'You do fetch them, but starting with "but" sets up another argument.'],
        risky: ["There's no point. They'll say no as well.", 'Blocking the way to a manager turns a no about headphones into a complaint about you.'],
      },
    ],
  },
  {
    id: 'bursary',
    level: 2,
    with: 'Dev, a caller',
    turns: [
      {
        skill: 'clear',
        scene: "You answer the phone at a college. You are not sure of the rules on bursaries, which are payments that help with the cost of studying.",
        them: 'If I start in January, do I still get the bursary?',
        best: ["I'm not certain, and I don't want to guess about money. I'll ask the finance team and ring you by midday tomorrow. What's the best number?", 'It is honest, it takes the job on, and it gives a time.'],
        okay: ["I'm not sure. You could try the finance team.", 'It is honest, but now the caller has to do the chasing.'],
        risky: ['I think so, yes.', 'They may turn down work or sign up because of it. A guess about money can cost them.'],
      },
      {
        skill: 'clear',
        scene: 'The finance team tells you that people who start in January get half the yearly amount. You ring Dev back.',
        them: 'So what did they say?',
        best: ["You'd get half the yearly amount, because you'd be joining halfway through. I can put that in an email for you today.", 'It gives the answer first, then the reason, and puts it in writing.'],
        okay: ['Yes, you do get it.', 'It is true, but it leaves out the part that matters most to their plans: it is half.'],
        risky: ["It's complicated. It's all on our website.", 'You have the answer in front of you. Sending them to look for it wastes the call.'],
      },
      {
        skill: 'listen',
        scene: 'The college also has a hardship fund. The student support team decides who can get it.',
        them: "Half? I can't do the course on that.",
        best: ["That's a real worry. There's also a hardship fund, and our support team can tell you if it would cover you. Shall I put you through?", 'It hears the worry, offers a next step, and does not promise something you do not decide.'],
        okay: ["I'm sorry. There's a hardship fund on the website.", 'It is useful, but it is one more thing for them to find. Offer to put them through.'],
        risky: ["Sorry, I don't make the rules.", 'It is true and it ends the conversation just when they needed a next step.'],
      },
    ],
  },
  {
    id: 'soup',
    level: 3,
    with: 'A customer',
    turns: [
      {
        skill: 'own',
        scene: 'You work in a café. A customer has waited 20 minutes, and the kitchen has just told you their dish has run out. You are allowed to offer a free drink.',
        them: "Twenty minutes, and NOW you tell me it's gone?",
        best: ["You should have been told sooner, and I'm sorry. I can bring you soup or a toastie in five minutes, and your drink is on us. What would you like?", 'It owns the wait, gives a time, and offers a choice.'],
        okay: ["Sorry, we've run out. Would you like the menu again?", 'It is polite, but it treats a 20-minute wait like a small thing.'],
        risky: ["We're really busy today. It's not my fault.", 'It may not be your fault, but they did not ask whose fault it was.'],
      },
      {
        skill: 'limits',
        them: "You're all useless. Are you stupid or something?",
        best: ['I want to put this right for you, and I need us to speak politely. Shall I bring the soup, or give you your money back?', 'It sets a limit calmly, once, and gives them an easy way back into the conversation.'],
        okay: ["So, would you like the soup or the toastie?", 'Letting one remark pass can keep things calm. You are also allowed to say, politely, that it is not OK.'],
        risky: ["There's no need to be so rude. Some people!", 'It answers an insult with one, in front of everybody else.'],
      },
      {
        skill: 'limits',
        scene: 'The customer starts shouting and leans over the counter at you.',
        ask: 'What do you do?',
        best: ['Step back, say you are getting the manager, and go and get them.', 'Your safety comes first. Getting help is good judgement, not giving up.'],
        okay: ['Stay there and calmly repeat the offer.', 'Staying calm is a strength, but this is not about soup any more. Get someone.'],
        risky: ["Raise your voice, so they know you won't be pushed around.", 'Two people shouting is more dangerous than one.'],
      },
    ],
  },
];

export const customerBank: ChoiceQuestion[] = conversations.flatMap((c) => {
  const lines: Line[] = [];
  return c.turns.map((turn, i): ChoiceQuestion => {
    if (turn.them) lines.push({ from: 'them', text: turn.them });
    const chat = { with: c.with, lines: [...lines] };
    if (!turn.ask) lines.push({ from: 'me', text: turn.best[0] });
    const option = (call: 'best' | 'okay' | 'risky') => ({ text: turn[call][0], call, why: turn[call][1] });
    return {
      kind: 'choice',
      id: `customers/${c.id}-${i}`,
      game: 'customers',
      skill: turn.skill,
      level: c.level,
      scene: turn.scene ? [turn.scene] : undefined,
      chat,
      ask: turn.ask ?? 'What do you say?',
      options: [option('best'), option('okay'), option('risky')],
      method: [
        turn.skill === 'listen'
          ? 'Show that you heard this person, not just any customer.'
          : turn.skill === 'clear'
            ? 'Say what you know, what happens next, and when they will hear from you.'
            : turn.skill === 'own'
              ? 'Agree with the facts, say sorry once, then put it right.'
              : 'Say no clearly and kindly, give the reason, then say what you can do.',
      ],
    };
  });
});
