// "Stories": five decisions in a row, where each one changes what comes next. What you have left
// (money, or energy) carries over, and so does what you chose. Every way through is five turns long, and
// every turn says why, straight away. The rules in them are the same as in the modules, where
// the sources are (health, house, travel, renting, earning, car, arriving).

import type { ChoiceQuestion, Level, Option } from './types';

type Call = 'best' | 'okay' | 'risky';

/** How a story is going: what is left, what was chosen at each turn, and how many were the best call. */
export interface Going {
  story: string;
  left: number;
  picked: Record<string, Call>;
}
type Depends<T> = T | ((so: Going) => T);

interface Turn {
  id: string;
  skill: string;
  when: string;
  scene: string;
  ask?: string;
  /** The words, the reason, what it costs or brings in, and the turn it leads to (or the end). */
  best: Choice;
  okay: Choice;
  risky: Choice;
  tip: string;
}
type Choice = [text: string, why: string, change: Depends<number>, next: Depends<string>];

interface Story {
  id: string;
  name: string;
  level: Level;
  /** What is counted, and how much there is at the start. */
  counts: { name: string; money: boolean; from: number };
  /** The first is where it starts. */
  turns: Turn[];
  /** The first that fits how it went. The last one always does. */
  ends: { when?: (so: Going) => boolean; title: string; text: string }[];
}

const END = 'end';
const calls = (so: Going, call: Call) => Object.values(so.picked).filter((x) => x === call).length;

export const stories: Story[] = [
  // ---------------------------------------------------------------- easy
  {
    id: 'flat', name: 'First flat', level: 1,
    counts: { name: 'Money left', money: true, from: 150 },
    turns: [
      {
        id: 'food', skill: 'money', when: 'Saturday',
        scene: 'You have the keys to your first room. You have £150 until you are paid next Saturday, and the cupboards are empty.',
        best: ['Buy pasta, rice, eggs and vegetables for the week.', 'Seven days of food for the price of two takeaways. It is the biggest saving you can make all week.', -28, 'alarm'],
        okay: ['Get a takeaway tonight, and do a food shop tomorrow.', 'You have moved house, so one treat is fair. You are still doing the shop, and that is what counts.', -42, 'alarm'],
        risky: ['Get takeaways for a few days, until you have settled in.', 'Each one feels small. By Monday, half the week\'s money has gone.', -75, 'tight'],
        tip: 'Do the food shop first. What is left is what you can spend.',
      },
      {
        id: 'alarm', skill: 'safe', when: 'Sunday',
        scene: 'The smoke alarm beeps once a minute. The corner shop is open.',
        best: ['Buy a new battery, and press the button to test it.', 'One beep a minute means the battery is running out. It costs £4, and now it works.', -4, 'bill'],
        okay: ['Take the battery out, and message your landlord now.', 'Telling them is right, and it is their job if it is wired in. Until they come, nothing will wake you.', 0, 'bill'],
        risky: ['Put the alarm in a drawer, so that you can sleep.', 'It is quiet now, and it will be just as quiet if there is a fire.', 0, 'smoke'],
        tip: 'One beep a minute: new battery. Lots of beeps: get out.',
      },
      {
        id: 'tight', skill: 'people', when: 'Monday',
        scene: 'You look at your bank app. There are five days to go, and most of the money has gone. Your sister rings, and asks how it\'s going.',
        best: ['Tell her, and plan five cheap dinners with her.', 'It is a good thing to be honest about, and eggs, beans and pasta can carry you to Saturday.', -18, 'bill'],
        okay: ['Say that it is all great, and live on noodles.', 'You will get there. You will also be tired and hungry, and nobody will know why.', -7, 'bill'],
        risky: ['Say that it is all great, and stop looking at the app.', 'The number is the same when you don\'t look. You just find out later.', -30, 'bill'],
        tip: 'Look at the number, even when you don\'t want to.',
      },
      {
        id: 'bill', skill: 'people', when: 'Wednesday',
        scene: 'Your housemate says that your share of the gas and electricity is £22, by Friday.',
        best: ['Ask to see the bill, and pay your share today.', 'Looking at it is normal, and not rude. Now you know what it will be next month.', -22, 'rice'],
        okay: ['Pay it straight away, and don\'t ask about it.', 'It is paid, which is good for everybody. You still don\'t know what you are paying for.', -22, 'rice'],
        risky: ['Say yes, and wait to see if they bring it up again.', 'They will. They have to pay the whole bill, with or without you.', 0, 'row'],
        tip: 'Bills come every month. Put the date in your phone.',
      },
      {
        id: 'smoke', skill: 'safe', when: 'Wednesday',
        scene: 'You put some toast under the grill and sat down for a minute. Your housemate shook you awake. The kitchen was full of smoke, and the alarm was in the drawer.',
        best: ['Say sorry, and put the alarm back up with a new battery tonight.', 'It was a close one, and everybody is all right. What you do tonight is what makes it safe.', -4, 'rice'],
        okay: ['Say sorry, and promise to sort it out at the weekend.', 'You mean it. That is three more nights without one.', 0, 'rice'],
        risky: ['Ask them not to tell the landlord.', 'They live there as well. Now they are worried, and the alarm is still in the drawer.', 0, 'rice'],
        tip: 'Never cook when you might fall asleep.',
      },
      {
        id: 'rice', skill: 'health', when: 'Thursday',
        scene: 'You are home for lunch. There is a pan of rice that you cooked last night, and it has been on the cooker ever since.',
        best: ['Bin it, and have eggs on toast.', 'Rice that has sat out all night can make you ill, even if you heat it up again.', 0, 'out'],
        okay: ['Bin it, and buy a sandwich.', 'Good call on the rice. You had eggs in the fridge, and they were free.', -4, 'out'],
        risky: ['Fry it with some egg. It would be a waste to throw it away.', 'Saving food is a good habit. Frying can\'t undo a night on the cooker.', 0, 'ill'],
        tip: 'Rice goes in the fridge within an hour, and gets eaten the next day.',
      },
      {
        id: 'row', skill: 'people', when: 'Thursday',
        scene: 'Your housemate has paid your share of the bill, and isn\'t speaking to you.',
        best: ['Say sorry, pay them now, and set a reminder for next month.', 'Short and real. The reminder is what shows that you mean it.', -22, 'out'],
        okay: ['Send the money, and say nothing about it.', 'The money is settled. It may stay a bit cold in the kitchen.', -22, 'out'],
        risky: ['Tell them that it is only £22.', 'It is £22 that they were short of. Now it is about how you see them.', 0, 'out'],
        tip: 'People forgive a late payment. They remember being brushed off.',
      },
      {
        id: 'out', skill: 'money', when: 'Friday',
        scene: 'You are paid tomorrow. Your friends are going out tonight, and they want you to come.',
        best: ['Go, and tell them you have £10 to spend.', 'You get to see them, and nobody offers you a round that you can\'t pay back.', -10, END],
        okay: ['Ask them round to yours first, and go home early.', 'A good way to see people for less. It is fine to say that money is the reason.', -5, END],
        risky: ['Go, and put it all on a credit card.', 'Tonight becomes next month\'s problem, with interest on top.', 0, END],
        tip: 'Say the number out loud. It is easier for everybody.',
      },
      {
        id: 'ill', skill: 'health', when: 'Friday',
        scene: 'You have been sick all night. You are supposed to be at work in the café at nine.',
        best: ['Ring work now, take small sips of water, and stay at home.', 'With a stomach bug, you stay away from food at work until you have been well for two days.', 0, END],
        okay: ['Text someone from work, and ask them to pass it on.', 'They may not see it in time. Ring, as it only takes a minute.', 0, END],
        risky: ['Go in, as you can\'t lose the money.', 'You would be handing it out with the sandwiches. Most cafés would send you home.', 0, END],
        tip: 'Been sick? Stay off work with food for 48 hours after it stops.',
      },
    ],
    ends: [
      { when: (so) => calls(so, 'best') >= 4, title: 'You live here now', text: 'You ate well, you are safe, and your housemate likes you. That is most of it. The next week will be easier.' },
      { when: (so) => Boolean(so.picked.ill), title: 'A rough end to the week', text: 'It was the rice. Everybody has a week like this one. Try it again, and see where it turns.' },
      { when: (so) => calls(so, 'risky') >= 2, title: 'You made it to Saturday', text: 'Only just. None of it was one big mistake. It was a few small ones, each leading to the next.' },
      { title: 'You made it to Saturday', text: 'You had a few wobbles, and nothing that you can\'t put right next week.' },
    ],
  },
  {
    id: 'rough', name: 'Feeling rough', level: 1,
    counts: { name: 'Energy, out of 10', money: false, from: 9 },
    turns: [
      {
        id: 'throat', skill: 'health', when: 'Monday morning',
        scene: 'You wake up with a sore throat and a runny nose. You live away from home, and you have college today and work tomorrow.',
        best: ['Stop at a pharmacy on the way in, and ask.', 'A pharmacist can look at a sore throat, and tell you what helps. You don\'t have to book.', -1, 'work'],
        okay: ['Stay in bed, and see how it goes.', 'Rest is good for you. Something for your throat would make it easier.', 0, 'work'],
        risky: ['Take the antibiotics that your sister had left over.', 'Most sore throats are caused by a virus, and antibiotics do nothing for those. These were meant for her.', -1, 'work'],
        tip: 'Everyday illness? Pharmacy first.',
      },
      {
        id: 'work', skill: 'people', when: 'Tuesday afternoon',
        scene: 'It is worse. You are coughing, and you have a shift at the café at five.',
        best: ['Ring your manager now.', 'The sooner they know, the easier it is to find someone. Nobody wants a cough with their coffee.', 0, 'doctor'],
        okay: ['Ask in the group chat if anybody can swap.', 'It is kind to look for cover. Your manager still has to hear it from you.', -1, 'doctor'],
        risky: ['Go in. They will be short of people.', 'You will give it to them, and then they will be even shorter.', -3, 'shiver'],
        tip: 'Ring early. You don\'t have to explain every detail.',
      },
      {
        id: 'doctor', skill: 'health', when: 'Wednesday',
        scene: 'Your mum asks who your doctor is there. You never signed up with one.',
        best: ['Sign up online today, while you have the time.', 'It is free, and takes about 15 minutes. You don\'t have to be ill to do it.', -1, 'night'],
        okay: ['Ring your doctor at home, and ask what to do.', 'They may be able to talk to you on the phone. They can\'t see you from there.', -1, 'night'],
        risky: ['Tell her you will do it when you need one.', 'That could be tonight, and forms are hard work with a temperature.', 0, 'night'],
        tip: 'Sign up with a doctor in your first week.',
      },
      {
        id: 'shiver', skill: 'health', when: 'Wednesday',
        scene: 'You came home from work shivering. You have a temperature of 38.5, and you have taken as much paracetamol as the packet says.',
        best: ['Stay at home, drink plenty, and ask 111 if unsure.', 'Most temperatures pass in a few days. 111 can tell you if this one needs somebody to look at it.', -1, 'night'],
        okay: ['Rest today, and go back to work tomorrow.', 'Resting is right. Tomorrow is too soon with a temperature like that.', -2, 'night'],
        risky: ['Have a cold and flu drink as well, to help you sleep.', 'Most of them have paracetamol in them too, so that would be too much, and it can harm your liver. If you have already had one, ring 111.', -1, 'night'],
        tip: 'Read the packet. Cold and flu drinks often have paracetamol in them.',
      },
      {
        id: 'night', skill: 'safe', when: 'Thursday, two in the morning',
        scene: 'You wake up with the worst headache you have ever had. Your neck is stiff, and the light hurts your eyes.',
        best: ['Ring 999 now.', 'Those three together can be meningitis. It can get worse in hours, so nobody will mind if it turns out to be something else.', 0, 'ward'],
        okay: ['Use 111 online.', 'They would tell you to ring 999. You would get there, a little later than you could have.', -1, 'ward'],
        risky: ['Lie down in the dark, and see how it is in the morning.', 'It feels like the right thing for a headache. With a stiff neck as well, it can\'t wait.', -3, 'late'],
        tip: 'A bad headache, a stiff neck and light that hurts: 999.',
      },
      {
        id: 'ward', skill: 'people', when: 'Friday',
        scene: 'The hospital ran some tests. It was flu, and not meningitis. You\'re going home, and you feel a bit silly.',
        best: ['Thank them, and decide that you would do it again.', 'They would much rather see you and send you home. Next time, it might not be flu.', 2, END],
        okay: ['Say sorry for wasting their time.', 'It is kind of you, and there is nothing to be sorry for. You had three warning signs.', 1, END],
        risky: ['Decide to wait a bit longer next time.', 'That is how people wait too long. It is the signs that count, and not how it turned out.', 0, END],
        tip: 'Being wrong about an emergency is fine. Being late isn\'t.',
      },
      {
        id: 'late', skill: 'people', when: 'Saturday',
        scene: 'Your housemate found you at seven, confused and very hot, and rang 999. You are on a ward, and you are getting better. They ask what they should have known.',
        best: ['Tell them the signs to look for.', 'A bad headache, a stiff neck, light that hurts, or a rash that doesn\'t fade. Now two of you know. Any one of them is enough to ring for help.', 2, END],
        okay: ['Tell them that they did everything right.', 'They did, and they need to hear it. Tell them the signs as well, for the next person.', 1, END],
        risky: ['Tell them that it was only a headache.', 'It wasn\'t, and they saved you from something worse.', 0, END],
        tip: 'Tell one friend what the signs are.',
      },
    ],
    ends: [
      { when: (so) => Boolean(so.picked.late), title: 'That was too close', text: 'You are going to be all right, because someone rang. Try it again, and see what changes if you ring at two in the morning.' },
      { when: (so) => calls(so, 'best') >= 4, title: 'You looked after yourself', text: 'You asked early, you rested, and you rang when it mattered. That is all anybody can do.' },
      { title: 'On the mend', text: 'You got there. Some of it took more out of you than it had to, so see what you would change.' },
    ],
  },
  {
    id: 'term', name: 'Your first term away', level: 1,
    counts: { name: 'Energy, out of 10', money: false, from: 6 },
    turns: [
      {
        id: 'hall', skill: 'people', when: 'Day one',
        scene: 'Your family has just driven off. You are in a small room with a lot of boxes. There are voices in the kitchen down the corridor.',
        best: ['Go in with a packet of biscuits, and say your name.', 'Everybody is new, and nobody knows what to say. Biscuits give you all something to do.', 0, 'ring'],
        okay: ['Unpack for an hour first, and leave your door open while you do it.', 'An open door is a kind of hello, and your room starts to feel like yours. Go in before bed.', 0, 'ring'],
        risky: ['Shut your door, and wait until they have gone.', 'It is quiet, and tomorrow it will be a bit harder. They will know each other\'s names by then.', -1, 'sandwich'],
        tip: 'The first hello is the cheapest one.',
      },
      {
        id: 'ring', skill: 'people', when: 'Day four',
        scene: 'Your mum rings every evening at eight. Tonight, there is a quiz downstairs at eight.',
        best: ['Go to the quiz, and ring her tomorrow.', 'She will be glad that you went. It is hard to get to know a place while you are talking to another one.', 1, 'toast'],
        okay: ['Talk to her for ten minutes, and get there late.', 'You get a bit of both. Walking in late is harder than walking in with everybody else.', 0, 'toast'],
        risky: ['Stay in and talk to her. You have never liked quizzes anyway.', 'It isn\'t about the quiz. It is an hour with the people you will live with all year.', -1, 'toast'],
        tip: 'Ring home often enough to feel better, and not so often that you are never here.',
      },
      {
        id: 'sandwich', skill: 'people', when: 'Day four',
        scene: 'You have hardly spoken to anybody. You are eating a sandwich on your bed, and you can hear them laughing.',
        best: ['Take your dinner to the kitchen, and ask, "Can I sit here?"', 'Nobody is counting the days. Four words, and you are at the table.', 1, 'toast'],
        okay: ['Message your friends at home, and tell them how it is.', 'It is good to have them. They can\'t sit with you, though, so try the kitchen tomorrow.', 0, 'toast'],
        risky: ['Book a train home for the weekend.', 'It will feel lovely. The weekend is also when people here get to know each other.', -1, 'toast'],
        tip: 'It is never too late for "Can I sit here?"',
      },
      {
        id: 'toast', skill: 'health', when: 'Week two',
        scene: 'You have slept for five hours a night, and you have lived on toast. Your throat is starting to hurt.',
        best: ['Cook something with vegetables in it, and be in bed by eleven.', 'It is dull, and it works. Everything else feels harder when you are tired and hungry.', 1, 'bus'],
        okay: ['Sleep until two on Saturday to catch up.', 'You will feel better on Saturday. On Sunday night, you may lie awake.', 0, 'bus'],
        risky: ['Have three coffees and go out. You are only new once.', 'You are only new once, and you will be ill for most of it.', -2, 'bus'],
        tip: 'Sleep and food first. Then see how bad it looks.',
      },
      {
        id: 'bus', skill: 'people', when: 'Week three',
        scene: 'It hits you on the bus. You miss your bed, your dog and the way that your dad makes eggs. You think, "I can\'t do this."',
        best: ['Tell somebody here tonight, and decide nothing big until the end of term.', 'The person next door may say, "Me too." And a bad Tuesday is no day for a big decision.', 1, 'club'],
        okay: ['Have a good cry, and put your music on.', 'It helps, and there is nothing wrong with crying. Tell somebody as well, so that you aren\'t alone with it.', 0, 'club'],
        risky: ['Look up how to leave, and fill in the form.', 'You are deciding about three years on the worst day of three weeks.', -1, 'form'],
        tip: 'Missing home doesn\'t mean that you are in the wrong place.',
      },
      {
        id: 'club', skill: 'people', when: 'Week four',
        scene: 'Two things are on tonight: a climbing club that meets every week, and a huge party.',
        best: ['Go to the climbing club.', 'You will see the same twelve people next week, and the week after. That is how friends are made.', 1, END],
        okay: ['Go to the party with somebody from your corridor.', 'It could be a great night. You may never see most of them again, so try the club next week.', 0, END],
        risky: ['Stay in. You have tried hard enough for one month.', 'A night in is fine. Friendship takes hours, though, and you have only just started.', -1, END],
        tip: 'Choose the thing that happens every week.',
      },
      {
        id: 'form', skill: 'people', when: 'Week four',
        scene: 'The form is filled in. You have been here for 25 days. All that is left is to send it.',
        best: ['Take it to your tutor, and talk it through first.', 'Sometimes leaving is right. A tutor knows what you would lose, what you would keep, and what else there is.', 1, END],
        okay: ['Put it in a drawer until the end of term.', 'If you still want to go by then, it will still be there. Tell somebody that it is in there.', 0, END],
        risky: ['Send it now, so that it is over.', 'It might be the right choice. You have made it alone, at midnight, in week four.', -1, END],
        tip: 'Talk to somebody who has seen a hundred week fours.',
      },
    ],
    ends: [
      { when: (so) => so.picked.form === 'risky', title: 'On the train home', text: 'You may be right, and you may not. Ring your tutor in the morning, as it may not be too late to talk. Then try it again, and see where it turned.' },
      { when: (so) => calls(so, 'best') >= 4, title: 'It feels like yours', text: 'Somebody saved you a seat at breakfast. You didn\'t do anything huge. You only kept turning up.' },
      { title: 'Still here', text: 'Some days are good, and some are long. That is what a first term is like for a lot of people. See which day you would change.' },
    ],
  },
  // ---------------------------------------------------------------- medium
  {
    id: 'lisbon', name: 'Four days in Lisbon', level: 2,
    counts: { name: 'Money left', money: true, from: 560 },
    turns: [
      {
        id: 'dates', skill: 'check', when: 'Two months before',
        scene: 'You and two friends have found flights. Your passport runs out three weeks after you would get home.',
        best: ['Renew it first on GOV.UK, and then book.', 'You need three months left on the day you leave. Now your new number goes on the booking too.', -102, 'insure'],
        okay: ['Book now, and renew it after that.', 'It should be back in time. If it isn\'t, the flight is paid for and you aren\'t on it.', -102, 'insure'],
        risky: ['Book, and leave it. It will still be in date.', 'In date isn\'t enough. Nobody has told you yet, and the airline will.', 0, 'insure'],
        tip: 'For most of Europe: three months left on the day you leave.',
      },
      {
        id: 'insure', skill: 'check', when: 'That evening',
        scene: 'Insurance for the trip is £12. You have a free health card already.',
        best: ['Buy it now.', 'It covers you from today, so it can help if you are too ill to go. The card is good, and it doesn\'t do that.', -12, (so) => (so.picked.dates === 'risky' ? 'desk' : 'square')],
        okay: ['Buy it at the airport.', 'It is better than none. It is often dearer there, and you have had two months without it.', -25, (so) => (so.picked.dates === 'risky' ? 'desk' : 'square')],
        risky: ['Leave it. You have the card.', 'The card doesn\'t pay for private care, things that are stolen, or a flight home.', 0, (so) => (so.picked.dates === 'risky' ? 'desk' : 'square')],
        tip: 'Buy it the same day you book.',
      },
      {
        id: 'square', skill: 'safe', when: 'Day one',
        scene: 'In the square, a man ties a bracelet on to your wrist. "A gift," he says. Then he wants 20 euros, and his friend is standing behind you.',
        best: ['Take it off, give it back, and walk to where it\'s busy.', 'You didn\'t ask for it, so you owe him nothing. His friend is there to watch your bag.', 0, 'phone'],
        okay: ['Give him five euros to make him go away.', 'It is cheap, and it is over. Watch where your purse or wallet goes back to.', -5, 'phone'],
        risky: ['Open your wallet, to show him that you only have a fifty.', 'Now it is gone, and so are they.', -45, 'phone'],
        tip: 'A gift that you have to pay for isn\'t a gift.',
      },
      {
        id: 'desk', skill: 'people', when: 'The airport, six in the morning',
        scene: '"I can\'t let you travel on this," says the woman at the desk. "There isn\'t enough time left on it."',
        best: ['Ask what it costs to move your flight, and book an urgent passport appointment.', 'It is dear, and it works. Your friends go today, and you get there two days later.', -310, 'phone'],
        okay: ['Go home, renew it, and buy a new flight.', 'You will get there. Moving the flight that you have is often cheaper than buying one, so ask first.', -340, 'phone'],
        risky: ['Tell her that it is in date, and ask for her manager.', 'It is the country\'s rule, and she can\'t change it. An hour later, you pay for the same things, and a dearer flight.', -360, 'phone'],
        tip: 'Ask "what can I do now?", and not "whose fault is it?"',
      },
      {
        id: 'phone', skill: 'check', when: 'The second night',
        scene: 'Your phone was on the table, and now it isn\'t. Your bank card was in the case.',
        best: ['Borrow a phone, lock yours, ring your bank, and ask the police for a report.', 'The bank blocks the card before anybody uses it. Your insurance will ask for the report.', 0, 'ankle'],
        okay: ['Go back to the last two places and look for it.', 'Fair enough, as people do leave them behind. In that half an hour, somebody spent £35 on your card.', -35, 'ankle'],
        risky: ['Open the text on your friend\'s phone: "We found your phone. Sign in here."', 'The thief sent it. They need your password to sell the phone, and now they have it, and your account.', -90, 'ankle'],
        tip: 'Lock the phone first. Look for it afterwards.',
      },
      {
        id: 'ankle', skill: 'health', when: 'The last day',
        scene: 'You slipped on a steep street. Your ankle is swollen, and you can\'t put weight on it. There is a private clinic on the corner.',
        best: ['Ask for a public hospital, and show your health card.', 'The card gets you treated like somebody who lives there, often for little or nothing.', -10, END],
        okay: ['Go to the clinic on the corner.', 'They will help. It is private, so the bill is yours, unless you have insurance. With it, keep the receipt.', (so) => (so.picked.insure === 'risky' ? -95 : -10), END],
        risky: ['Take your friend\'s strong painkillers, and get on the plane.', 'If it is broken, you could do it more harm. Those tablets were given to them, and not to you.', 0, END],
        tip: 'Ask "is this public or private?" before they treat you.',
      },
    ],
    ends: [
      { when: (so) => Boolean(so.picked.desk), title: 'You got there in the end', text: 'One date in a passport cost more than the rest of the trip. Everybody you tell will check theirs.' },
      { when: (so) => calls(so, 'best') >= 4, title: 'A trip to remember', text: 'Things went wrong, as they do. You had done the dull jobs early, so you were ready for them.' },
      { title: 'Home, with stories', text: 'You had a good time, and some of it was dear. See which ten minutes at the start would have saved the most.' },
    ],
  },
  {
    id: 'favour', name: 'A small favour', level: 2,
    counts: { name: 'In your account', money: true, from: 60 },
    turns: [
      {
        id: 'offer', skill: 'check', when: 'Friday',
        scene: 'Somebody from your old school messages you. "Can some money go through your account? It\'s for a mate. You keep £200."',
        best: ['Say no, and tell them that it\'s a crime.', 'It is called money muling, and the money is nearly always stolen. They may not know that either.', 0, 'kofi'],
        okay: ['Leave it on read.', 'You are safe. They will ask somebody else next, and it may be somebody you like.', 0, 'kofi'],
        risky: ['Send your bank details. It\'s only numbers.', 'It is your name on that account. Whatever goes through it is yours to explain.', 0, 'arrives'],
        tip: 'If it\'s legal, why can\'t they use their own account?',
      },
      {
        id: 'kofi', skill: 'people', when: 'Monday',
        scene: 'Your friend Kofi said yes to the same offer. £2,000 has landed in his account. "Easiest money ever," he says.',
        best: ['Tell him not to touch it, and ring his bank with him.', 'If he tells them before he moves it, he is much better off. Having you next to him makes it easier.', 0, 'blocked'],
        okay: ['Tell him to be careful.', 'He won\'t know what that means. Say the words: it is stolen, and don\'t send it on.', 0, 'blocked'],
        risky: ['Ask him to put you in touch with them, as you could use £200.', 'They send you £2,000 as well, and you pass it on that night. Now there are two of you in it.', 200, 'closed'],
        tip: 'A good friend says it plainly.',
      },
      {
        id: 'arrives', skill: 'check', when: 'Tuesday',
        scene: 'There is £2,000 more in your account. "Send £1,800 on by tonight," says a message from a number you don\'t know.',
        best: ['Leave it alone, and ring your bank now.', 'This is the last easy place to stop. Ring 159, or the number on your card, and tell them everything.', 0, 'frozen'],
        okay: ['Send it all back to the account that it came from.', 'It feels honest. That account may be another victim\'s, or the thief\'s. Only the bank can sort it out.', 0, 'frozen'],
        risky: ['Send the £1,800, and keep £200.', 'You have now moved stolen money, and been paid for it. That can mean prison.', 200, 'closed'],
        tip: 'Money that you weren\'t expecting: touch nothing, and ring the bank.',
      },
      {
        id: 'blocked', skill: 'people', when: 'Two days later',
        scene: 'The bank has frozen Kofi\'s account while it looks into it. His rent is due on Friday, and it might take longer than that. He asks you what to do.',
        best: ['Ask the bank what it needs, and tell the landlord today.', 'Most people will wait a week if they hear about it first. The bank can go faster when it has everything.', 0, 'threat'],
        okay: ['Wait for the bank to get in touch.', 'They will. The landlord won\'t know why the rent is late, though.', 0, 'threat'],
        risky: ['Open an account with another bank, and say nothing about this.', 'Banks tell each other about fraud. Hiding it would look worse than what happened.', 0, 'threat'],
        tip: 'Bad news is easier to hear early.',
      },
      {
        id: 'frozen', skill: 'people', when: 'Two days later',
        scene: 'The bank has frozen your account while it looks into it. You have £10 in cash, and your rent is due on Friday.',
        best: ['Ask the bank what it needs, and tell your landlord today.', 'Most people will wait a week if they hear about it first. The bank can go faster when it has everything.', 0, 'threat'],
        okay: ['Wait for the bank to get in touch.', 'They will. Your landlord won\'t know why the rent is late, though.', 0, 'threat'],
        risky: ['Ask the person who messaged you to lend you the rent.', 'Then you owe money to people who steal it. That is how a small favour turns into a second one.', 0, 'threat'],
        tip: 'Tell people before they have to ask.',
      },
      {
        id: 'closed', skill: 'check', when: 'Two weeks later',
        scene: 'Your card is refused in a shop. Your bank has closed the account, and taken back what it could. The letter says that there is a mark against your name, and it can stay for years.',
        best: ['Tell an adult you trust, and get free advice before you answer.', 'Citizens Advice can help you write to the bank. Tell them everything, as half a story is worse than none.', (so) => -so.left, 'threat'],
        okay: ['Try another bank tomorrow.', 'It is worth asking about a basic account. Most will see the mark, so get advice as well.', (so) => -so.left, 'threat'],
        risky: ['Ask the person who got you into it to sort it out.', 'They have gone, or they will offer you another "favour" to make up for it.', (so) => -so.left, 'threat'],
        tip: 'You can still ask for help, even when it\'s partly your fault.',
      },
      {
        id: 'threat', skill: 'safe', when: 'That night',
        scene: 'A message comes. "You cost us money. We know where you live."',
        best: ['Keep the message, don\'t reply, and tell the police.', 'Ring 101, or 999 if you feel in danger now. Threats like this work best on people who stay quiet.', 0, 'younger'],
        okay: ['Block the number.', 'Good, and take a picture of it first. The police will want to see it.', 0, 'younger'],
        risky: ['Send them what you have, so that they leave you alone.', 'Paying tells them that it works. They will be back next week.', (so) => -Math.min(so.left, 40), 'younger'],
        tip: 'Don\'t pay, don\'t reply, and don\'t be alone with it.',
      },
      {
        id: 'younger', skill: 'people', when: 'A month later',
        scene: 'Your neighbour\'s son is 14. He shows you a message on his phone. "£200 for a small favour?"',
        best: ['Tell him what happened, and what it cost.', 'A true story from somebody he knows will stay with him longer than any poster.', 0, END],
        okay: ['Tell him to say no.', 'Right, and he will want to know why. You are the best person to tell him.', 0, END],
        risky: ['Say that it is up to him.', 'He asked you because he wasn\'t sure. Now he is on his own with it.', 0, END],
        tip: 'They look for people who don\'t know yet. Tell one.',
      },
    ],
    ends: [
      { when: (so) => Boolean(so.picked.closed), title: 'It wasn\'t a small favour', text: 'A mark like that can stop you getting a phone contract, a loan or a flat. People do come back from it, and it starts with telling somebody.' },
      { when: (so) => calls(so, 'best') >= 4, title: 'You kept your name clean', text: 'And you helped somebody else to keep theirs. That offer goes round every school.' },
      { title: 'You got out of it', text: 'It was closer than it looked. The easiest place to stop is always the first message.' },
    ],
  },
  {
    id: 'newhere', name: 'New to the UK', level: 2,
    counts: { name: 'Money left', money: true, from: 600 },
    turns: [
      {
        id: 'visa', skill: 'safe', when: 'September',
        scene: 'You came to the UK to study for a degree, three weeks ago. A café offers you 16 hours a week. The manager asks to see your visa, and all you have is a passport.',
        best: ['Log in to GOV.UK, make a share code and send it to her.', 'She checks it in two minutes, and you start on Saturday. By October, you have put £180 away.', 180, 'hours'],
        okay: ['Show her the email that says you got your visa.', 'She can\'t use that, so she tells you about share codes. You start two weeks later than you could have.', 70, 'hours'],
        risky: ['Ask her to pay you in cash, and skip the forms.', 'She says no. A man down the road says yes. He pays you in an envelope, far less than the law says, and only when he remembers.', 20, 'envelope'],
        tip: 'Your visa is online. A share code shows it.',
      },
      {
        id: 'hours', skill: 'safe', when: 'October',
        scene: 'Your visa says 20 hours a week in term time. Somebody is off sick, and your boss asks you to do 26 this week.',
        best: ['Say that you can do 20, and that it is a rule of your visa.', 'She didn\'t know. Now she won\'t ask again, and you have four more hours of pay.', 45, 'council'],
        okay: ['Say that you are busy, and do your usual 16.', 'You are safe. Tell her why, or she will ask you again next week.', 0, 'council'],
        risky: ['Do it. Nobody is going to count.', 'Your payslip counts. Breaking a rule of your visa can cost you your place here.', 110, 'council'],
        tip: 'Each week is counted on its own, and all of your jobs go in together.',
      },
      {
        id: 'envelope', skill: 'people', when: 'October',
        scene: 'He owes you for two weeks. "Who are you going to tell?" he says. "You\'re not from here."',
        best: ['Leave, and ring Acas for free advice about what he owes you.', 'You are allowed to work, so you have the same rights to your pay as anyone. Acas can tell you how to ask for it.', 0, 'council'],
        okay: ['Leave, and forget about the money.', 'Going is right. It is still your money, and there are free ways to ask for it.', 0, 'council'],
        risky: ['Stay, and hope that he pays you next week.', 'He gives you £20, so that you come back. That is how it works.', 20, 'council'],
        tip: 'Everybody who works has to be paid at least the minimum wage.',
      },
      {
        id: 'council', skill: 'money', when: 'November',
        scene: 'A Council Tax bill for £390 comes to your house. All three of you who live there are full-time students.',
        best: ['Tell the council that you are all students, and send the proof.', 'It goes down to nothing. Your university can give you a letter to send.', 0, 'phone'],
        okay: ['Pay your third for now, and ask about it later.', 'It is honest, and you didn\'t owe it. Getting it back takes until spring.', -130, 'phone'],
        risky: ['Leave it on the fridge. Students don\'t pay.', 'They don\'t, and the council doesn\'t know that you are one. The next letter has costs added to it, and your share is £25.', -25, 'phone'],
        tip: 'You may not have to pay. You do have to say so.',
      },
      {
        id: 'phone', skill: 'money', when: 'The end of November',
        scene: 'Your phone dies. A shop offers you a new one for £34 a month, for two years. You go home in the summer.',
        best: ['Buy a used one, with a guarantee, and keep the SIM that you have.', 'It is £140, once. Nothing is left to pay when you go.', -140, 'winter'],
        okay: ['Ask for the cheapest new one, on a 12-month contract.', 'A good question to ask. It is £18 a month, and it still runs on after you have gone.', -18, 'winter'],
        risky: ['Sign for the £34 one. You need a phone.', 'You do. This one comes to more than £800, and most of it is for after you have left.', -34, 'winter'],
        tip: 'Ask how long it lasts before you ask what it costs.',
      },
      {
        id: 'winter', skill: 'people', when: 'December',
        scene: 'It is dark by four. Almost everybody has gone home for the holidays, and you are staying. A message comes: "Anybody else still here?"',
        best: ['Answer, and cook something from home for whoever comes.', 'Four people come, from four countries. One of them asks for the recipe.', -18, END],
        okay: ['Look up what the university has on over the holidays.', 'Most of them do something for the people who stay. Answer the message as well.', 0, END],
        risky: ['Don\'t answer. It would sound desperate.', 'They asked first. It would have sounded like "me too".', 0, END],
        tip: 'If somebody asks who is there, say that you are.',
      },
    ],
    ends: [
      { when: (so) => so.picked.hours === 'risky', title: 'Six hours too many', text: 'You got away with it, so far. It was £110, against everything that you came here for. Try it again, and say no.' },
      { when: (so) => Boolean(so.picked.envelope), title: 'Paid in an envelope', text: 'You got out, and you know your rights now. It all started with the forms that somebody offered to skip.' },
      { when: (so) => calls(so, 'best') >= 4, title: 'You know how it works here', text: 'You could explain it to the next person who arrives. They will need you to.' },
      { title: 'Into the new year', text: 'You are still here, and you have learned a lot of it the long way round. See which month you would change.' },
    ],
  },
  // ---------------------------------------------------------------- hard
  {
    id: 'deposit', name: 'A room of your own', level: 3,
    counts: { name: 'Money left', money: true, from: 1900 },
    turns: [
      {
        id: 'hold', skill: 'check', when: 'The advert',
        scene: 'A room near work is £500 a month, which is less than all the others. "Six people want it," says the landlord. "Send £300 today, and it\'s yours."',
        best: ['Say that you will pay once you have seen it.', 'If it is real, they will show it to you. In England, the most that they can ask for to hold a room is one week\'s rent, and this is more than twice that.', 0, 'view'],
        okay: ['Ask them to send you a video of the room before you pay.', 'It is better than nothing. A video can be of anywhere, so it can\'t show that it is theirs to rent.', 0, 'view'],
        risky: ['Send the £300, before somebody else does.', 'The price, the hurry and paying before you see it: all three signs at once.', -300, 'gone'],
        tip: 'See it, and then pay.',
      },
      {
        id: 'view', skill: 'check', when: 'The viewing',
        scene: 'It is real, and it is nice. There is a dark patch behind the curtain, and it is wet. "I\'ll paint that," says the landlord. "Can you sign today?"',
        best: ['Ask what is causing it, and for the repair in writing before you sign.', 'Paint hides it. Before you sign is when you have the most say.', 0, 'pay'],
        okay: ['Sign, and take photos of it.', 'The photos will help you later. You are living with the damp until then.', 0, 'pay'],
        risky: ['Sign, and don\'t mention it again.', 'In the winter it will be your problem, with nothing to show that it was there first.', 0, 'pay'],
        tip: 'Look behind the curtains, and run the taps.',
      },
      {
        id: 'gone', skill: 'people', when: 'The next day',
        scene: 'The number doesn\'t work, and the address is somebody else\'s home.',
        best: ['Ring your bank on 159 now, and then report it.', 'Banks often have to pay you back when you have been tricked like this, and the sooner they know, the better. You get your £300 back.', 300, 'pay'],
        okay: ['Warn people online about the advert, and ring the bank next week.', 'Kind, and it may help others. Ring first, as the bank may still be able to stop it. It takes weeks longer, and they keep back £100.', 200, 'pay'],
        risky: ['Put it down to experience, tell nobody, and be more careful the next time.', 'It isn\'t your fault, and it isn\'t too late. Lots of people stay quiet because they feel silly, and it costs them £300.', 0, 'pay'],
        tip: 'Paid a scammer? Ring your bank first.',
      },
      {
        id: 'pay', skill: 'money', when: 'Moving in',
        scene: 'You have found a room and you like it. The landlord wants £500 for the first month, a deposit of £575, and £150 for "admin".',
        best: ['Pay the rent and the deposit, and say that fees aren\'t allowed.', 'In England, they can\'t charge you for admin, references or credit checks. Say it politely, and in writing.', -1075, 'scheme'],
        okay: ['Pay all three, and ask for a receipt that lists each one of them.', 'You have proof, and you can ask for the £150 back. It is easier not to pay it at all.', -1225, 'scheme'],
        risky: ['Pay in cash with no paperwork, and get £100 off.', 'You save £100 and lose the proof. If there is no record, there is nobody to ask for the deposit.', -975, 'scheme'],
        tip: 'Rent, and a deposit of up to five weeks. Nearly everything else is banned.',
      },
      {
        id: 'scheme', skill: 'check', when: 'Five weeks later',
        scene: 'A landlord in England has 30 days to put your deposit in a protected scheme, and to tell you which one. You haven\'t heard anything.',
        best: ['Look it up on the websites of all three schemes, and then ask in writing.', 'It takes five minutes. If they didn\'t do it, a court can make them pay you up to three times as much.', 0, 'leave'],
        okay: ['Ask them about it the next time you see them.', 'They may say that it is done. Ask for the name of the scheme, and check.', 0, 'leave'],
        risky: ['Stop paying the rent until they tell you.', 'You could lose your home over it, and then they are the one with a case.', 0, 'leave'],
        tip: 'Never stop the rent to win an argument.',
      },
      {
        id: 'leave', skill: 'people', when: 'A year later',
        scene: 'You are moving out. You cleaned all weekend. The landlord wants to keep £300 of your deposit for "cleaning".',
        best: ['Send your photos from the first day and the last, and use the scheme\'s free service.', 'Somebody who doesn\'t work for either of you looks at the proof. They have to show that it is dirtier than it was.', (so) => (so.picked.pay === 'risky' ? 275 : 575), END],
        okay: ['Offer to split it.', 'It is quick, and it is £150 that you may not have owed. Ask for proof first.', (so) => (so.picked.pay === 'risky' ? 275 : 425), END],
        risky: ['Say nothing, and let them have it.', 'Some landlords ask because most people don\'t argue. It takes ten minutes to ask why.', 275, END],
        tip: 'Take photos on the day you move in. They are worth hundreds.',
      },
    ],
    ends: [
      { when: (so) => so.picked.pay === 'risky', title: 'No paper, no proof', text: 'Saving £100 at the start cost you £300 at the end, as nobody had a record of your deposit. Try it again with a receipt.' },
      { when: (so) => calls(so, 'best') >= 4, title: 'You know your rights', text: 'You asked before you paid, and you kept the proof. Whoever you live with next is lucky.' },
      { title: 'On to the next one', text: 'You had a home for a year, and you learned what to ask. See where the money went, and what would have kept it.' },
    ],
  },
  {
    id: 'wheels', name: 'Your first car', level: 3,
    counts: { name: 'Money left', money: true, from: 3200 },
    turns: [
      {
        id: 'meet', skill: 'check', when: 'The advert',
        scene: 'You find the car you want for £1,600. "Meet me at the services tonight," says the seller. "Bring cash."',
        best: ['Ask to see it at their home, in daylight.', 'The address should match the one in the log book. It is how you know that the car is theirs to sell.', 0, 'history'],
        okay: ['Go, and take your uncle with you in case.', 'Two of you is safer. You still can\'t see much in the dark, or find them again.', 0, 'history'],
        risky: ['Go tonight with the £1,600, before it sells.', 'Dark, cash, and no address. It is a good way to lose the money, and sometimes more than that.', 0, 'night'],
        tip: 'At their home, in daylight, with the log book.',
      },
      {
        id: 'history', skill: 'check', when: 'Saturday',
        scene: 'It looks lovely. You type its number plate into the free MOT history on GOV.UK. Last year, it failed on its brakes, and it had done more miles than it has now.',
        best: ['Walk away, and keep looking.', 'Miles don\'t go down. Somebody has changed them, so nothing else they say can be trusted. You find another for £1,500.', -1500, 'cover'],
        okay: ['Offer £1,300, as it has problems.', 'You got money off, and you got the problems. You don\'t know what they are yet.', -1300, 'cover'],
        risky: ['Buy it. They seem like a nice person.', 'Most people who cheat you do. The MOT history doesn\'t care if you like them.', -1600, 'cover'],
        tip: 'The MOT history is free. Read it before you go, and not after.',
      },
      {
        id: 'night', skill: 'safe', when: 'Ten that night',
        scene: 'The car park is nearly empty. There are two men, and no car. "It\'s round the back," says one of them.',
        best: ['Say that you have left the money in your car, and drive away.', 'Any excuse will do. Nothing that you could buy is worth going round the back for. You find a car for £1,500 the next week.', -1500, 'cover'],
        okay: ['Ask them to bring it round to the front.', 'Good thinking, and it gives you time. Stay near people, and be ready to go. You leave, and buy another one for £1,500.', -1500, 'cover'],
        risky: ['Go with them. You have come all this way, and it will only take a minute.', 'You were lucky. There was a car, and it was a bad one, and you paid the full £1,600 to get away.', -1600, 'cover'],
        tip: 'If it feels wrong, go. You don\'t owe anybody a reason.',
      },
      {
        id: 'cover', skill: 'money', when: 'Insurance',
        scene: 'In your name, it is £1,150 for the year. A friend says, "Put your dad as the main driver. Mine was £640." You would be the one driving it every day.',
        best: ['Keep it in your name, and get a price with a black box.', 'A black box shows how you drive, and it is often cheaper for a new driver. You pay £1,000.', -1000, 'light'],
        okay: ['Pay the £1,150, and get it over with.', 'You are covered, and it is honest. Ten more minutes of looking could have saved you something.', -1150, 'light'],
        risky: ['Put your dad as the main driver.', 'It is called fronting, and it is fraud. They find out when you crash, and then they don\'t pay.', -640, 'light'],
        tip: 'The main driver is whoever drives it most.',
      },
      {
        id: 'light', skill: 'safe', when: 'November',
        scene: 'You are on your way to work. A red light shaped like an oil can comes on.',
        best: ['Stop somewhere safe, turn off the engine, and ring for help.', 'Red means stop. It was low on oil, and a garage puts it right for £80.', -80, 'scrape'],
        okay: ['Drive slowly to the garage, a mile away.', 'You were lucky. An engine with no oil can break in minutes. This time, it costs £200.', -200, 'scrape'],
        risky: ['Carry on, as you are nearly at work, and have it looked at on Saturday.', 'It stops for good two streets later. Without oil, the metal parts get too hot, and jam.', 0, 'dead'],
        tip: 'Red: stop. Yellow: get it looked at soon.',
      },
      {
        id: 'scrape', skill: 'people', when: 'December',
        scene: 'You scrape a parked car. There is nobody in it, and nobody saw you.',
        best: ['Leave a note with your details, and tell the police today.', 'If you can\'t give your details to the owner there and then, the law says to tell the police within 24 hours. Tell your insurer too.', (so) => (so.picked.cover === 'risky' ? -250 : -100), END],
        okay: ['Leave a note with your name and number, and drive on.', 'Most people think that this is enough. It is kind, and you still have to tell the police within 24 hours.', (so) => (so.picked.cover === 'risky' ? -250 : -100), END],
        risky: ['Go. It is only a scratch.', 'Leaving is the crime, and there are cameras everywhere. It can cost you your licence.', 0, END],
        tip: 'Nobody there? Leave a note, and tell the police as well.',
      },
      {
        id: 'dead', skill: 'money', when: 'The garage',
        scene: '"The engine has gone," says the mechanic. "It\'s £2,400 for another one. I can give you £250 for it as it is."',
        best: ['Take the £250, cancel the insurance, and take the bus while you save.', 'It costs more to mend than it is worth. You may get some of the insurance back too.', 250, END],
        okay: ['Ask another garage what they would charge.', 'Always worth a call. This time, they say the same. Take the £250.', 250, END],
        risky: ['Borrow £2,400, and have it mended.', 'You would owe more than the car is worth, for years, and the rest of it is just as old.', 0, END],
        tip: 'Don\'t spend more on a car than it is worth.',
      },
    ],
    ends: [
      { when: (so) => Boolean(so.picked.dead), title: 'Back on the bus', text: 'One red light, and two more minutes of driving. Try it again, and stop when it tells you to.' },
      { when: (so) => so.picked.cover === 'risky', title: 'Driving on a lie', text: 'It has been fine so far, and it would stop being fine on the day that you needed it most. You would pay for everything yourself.' },
      { when: (so) => calls(so, 'best') >= 4, title: 'Safe, legal and yours', text: 'You asked the dull questions, and they saved you thousands. Enjoy it.' },
      { title: 'Still on the road', text: 'You have a car, and a few lessons that cost more than they had to. See which one you would change.' },
    ],
  },
];

const turnId = (story: string, turn: string) => `stories-${story}-${turn}`;
const value = <T>(x: Depends<T>, so: Going): T => (typeof x === 'function' ? (x as (so: Going) => T)(so) : x);

export const beginning = (id: string): Going => {
  const story = stories.find((s) => id === turnId(s.id, s.turns[0].id))!;
  return { story: story.id, left: story.counts.from, picked: {} };
};

/** A turn as a question, with what is left at this point. */
function asQuestion(story: Story, turn: Turn, left: number): ChoiceQuestion {
  const option = (call: Call): Option => ({ text: turn[call][0], why: turn[call][1], call });
  return {
    kind: 'choice',
    id: turnId(story.id, turn.id),
    game: 'stories',
    skill: turn.skill,
    level: story.level,
    ask: turn.ask ?? 'What is the best call?',
    scene: [turn.scene],
    table: { caption: story.name, head: ['When', story.counts.name], rows: [[turn.when, story.counts.money ? `£${left.toLocaleString('en-GB')}` : String(left)]] },
    options: [option('best'), option('okay'), option('risky')],
    method: [turn.tip],
  };
}

/** Every turn, as the bank of questions. Only the first turn of a story can start a round. */
export const storiesBank: (ChoiceQuestion & { starts: boolean })[] = stories.flatMap((story) => story.turns.map((turn, i) => ({ ...asQuestion(story, turn, story.counts.from), starts: i === 0 })));

/** What a choice leads to: how it is going now, and the next turn, or nothing at the end. */
export function onward(so: Going, id: string, call: Call): { so: Going; next?: ChoiceQuestion } {
  const story = stories.find((s) => s.id === so.story)!;
  const turn = story.turns.find((t) => turnId(story.id, t.id) === id)!;
  const [, , change, to] = turn[call];
  const now = { ...so, picked: { ...so.picked, [turn.id]: call } };
  now.left = so.left + value(change, so);
  const next = story.turns.find((t) => t.id === value(to, now));
  return { so: now, ...(next ? { next: asQuestion(story, next, now.left) } : {}) };
}

/** How a story ends, from what was chosen on the way. */
export const endingOf = (so: Going): { title: string; text: string } => {
  const { title, text } = stories.find((s) => s.id === so.story)!.ends.find((end) => !end.when || end.when(so))!;
  return { title, text };
};
