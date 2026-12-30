// "First things first": put the jobs in order, as in an in-tray exercise. Safety comes
// first, then whatever is due soonest or is holding somebody else up, then the rest.
// The details that decide it (the time, who is waiting) are always in the question.

import type { Level, OrderQuestion } from './types';

export const inboxSkills: Record<string, string> = {
  safety: 'Safety first',
  deadline: 'Real deadlines',
  waiting: 'Who is waiting on you',
  noise: 'Loud or important',
};

interface Tray {
  id: string;
  level: Level;
  skill: string;
  scene: string;
  jobs: [text: string, why: string][];
}

export const trays: Tray[] = [
  {
    id: 'garden',
    level: 1,
    skill: 'safety',
    scene: 'It is 9:00 at a garden centre, and you are on your own at the front of the shop.',
    jobs: [
      ['Put a warning sign by a spill at the entrance and mop it up.', 'Someone could slip at any moment. Safety comes before everything else.'],
      ['Serve the customer waiting at the till.', 'They are waiting now, and it only takes a minute or two.'],
      ['Refill the leaflet rack.', 'It is useful, but nothing goes wrong if it waits.'],
    ],
  },
  {
    id: 'papers',
    level: 1,
    skill: 'deadline',
    scene: 'It is 13:00 in an office. Each job takes about half an hour.',
    jobs: [
      ['Print the papers for the 14:00 meeting.', 'It has the nearest deadline, and people need the papers in the room.'],
      ['Send in the room booking, which closes at 17:00 today.', 'It is due today, but there is time once the papers are done.'],
      ['Update the phone list by the end of next week.', 'It has the most time, so it can wait.'],
    ],
  },
  {
    id: 'reception',
    level: 1,
    skill: 'safety',
    scene: 'It is 10:00 on a reception desk.',
    jobs: [
      ['Get the first aider for a visitor who says they feel faint.', "Someone's health comes first. Everyone else will understand."],
      ['Sign in the delivery driver standing at the desk.', 'They are waiting in front of you, and cannot leave until it is done.'],
      ["Sort yesterday's lost property.", 'Nobody is waiting for it this minute.'],
    ],
  },
  {
    id: 'lunch',
    level: 1,
    skill: 'deadline',
    scene: 'It is 11:45 in a café. Lunch starts at 12:00.',
    jobs: [
      ['Throw away the chicken that has been out of the fridge all morning.', 'It could make someone ill, so it goes before anyone can serve it.'],
      ["Write today's lunch menu on the board.", 'Customers need it at 12:00, in 15 minutes.'],
      ['Order napkins for next week.', 'It matters, but it can be done after lunch.'],
    ],
  },
  {
    id: 'figures',
    level: 2,
    skill: 'waiting',
    scene: 'It is 14:00. You finish at 17:00, and each job takes about 20 minutes.',
    jobs: [
      ['Report a fire exit that will not open.', 'If there were a fire, people could be trapped. It cannot wait.'],
      ['Send a colleague the figures they need for their report, due at 15:00.', 'They cannot finish until you do, and they have an hour.'],
      ['Reply to a supplier who needs an answer by 16:30.', 'It is due today, but later than the report.'],
      ['Tidy the shared folder.', 'It would help, but nobody is waiting for it.'],
    ],
  },
  {
    id: 'opening',
    level: 2,
    skill: 'deadline',
    scene: 'It is 9:30 in a shop. The doors open at 10:00.',
    jobs: [
      ['Clear the boxes blocking the fire exit.', 'People need a way out before anyone is let in.'],
      ['Count the cash into the till.', 'The shop cannot take money without it, so it must be done before 10:00.'],
      ["Put out the labels for today's offer.", 'Customers will want them, but the shop can open without them.'],
      ["Check next month's stock order.", 'It has weeks to go.'],
    ],
  },
  {
    id: 'callback',
    level: 2,
    skill: 'waiting',
    scene: 'It is 16:00 and you finish at 17:00. Each job takes 15 minutes.',
    jobs: [
      ['Ring a customer you promised to call by 16:30.', 'You gave them a time, and it is the nearest one.'],
      ['Send in your timesheet, due at 17:00 today.', 'It is due before you go, but after the call.'],
      ["Write the agenda for tomorrow's 11:00 meeting.", 'It could be done first thing tomorrow if today runs out.'],
      ['Read the staff newsletter.', 'It has no deadline at all.'],
    ],
  },
  {
    id: 'monday',
    level: 2,
    skill: 'deadline',
    scene: 'It is 9:00 on a Monday, and you are back from a week off. Four emails need you.',
    jobs: [
      ["Payroll: a mistake in your team's pay must be fixed by 10:00.", 'It has the nearest deadline, and people could be paid the wrong amount.'],
      ['A colleague: "I need you to approve my order before midday."', 'They are stuck until you answer, and midday comes next.'],
      ['A client: "Could we meet this week?"', 'It deserves an answer today, but nothing stops while they wait an hour or two.'],
      ["A company selling tickets for next year's conference.", 'It can wait, or be deleted.'],
    ],
  },
  {
    id: 'urgent',
    level: 3,
    skill: 'noise',
    scene: 'It is 11:00. Every message below is marked URGENT.',
    jobs: [
      ["Report that a customer was sent someone else's personal details.", 'The sooner a privacy mistake is reported, the more can be done to put it right.'],
      ["Send the director's office a figure for a call at 12:00.", 'The deadline is real and it is an hour away.'],
      ["Comment on a colleague's slides for tomorrow morning.", 'It is needed today, but there is an afternoon to do it.'],
      ['"URGENT!!! Choose your sandwich for the lunch next week."', 'Capital letters do not make a deadline.'],
    ],
  },
  {
    id: 'laptop',
    level: 3,
    skill: 'waiting',
    scene: 'It is 9:00. A new colleague starts at 13:00. IT needs three hours to get a laptop ready once you ask.',
    jobs: [
      ["Ask IT to get the new colleague's laptop ready.", 'It takes you two minutes, but it starts a three-hour wait. After 10:00 it would be too late.'],
      ['Finish your report, due at 11:00. It takes an hour.', 'It is the nearest deadline of your own.'],
      ["Plan the new colleague's first afternoon.", 'It is needed by 13:00, and there is time after the report.'],
      ['Book their training for next month.', 'It is worth doing, but there are weeks to go.'],
    ],
  },
  {
    id: 'ladder',
    level: 3,
    skill: 'noise',
    scene: 'It is 15:00 in a warehouse office. You leave at 16:00. A manager has just asked, loudly, where last month\'s delivery notes are.',
    jobs: [
      ['Take a broken ladder out of use before anyone climbs it.', 'Somebody could be hurt, however quiet the report was.'],
      ['Correct the address on a parcel. Its van leaves at 15:30.', 'After 15:30 it cannot be fixed.'],
      ['Leave a note for the night shift about a delivery at 20:00.', 'They need it before you leave at 16:00.'],
      ["File last month's delivery notes.", 'Tell the manager when it will be done. Being asked loudly does not make it urgent.'],
    ],
  },
];

export const inboxBank: Omit<OrderQuestion, 'shown'>[] = trays.map((t) => ({
  kind: 'order',
  id: `inbox/${t.id}`,
  game: 'inbox',
  skill: t.skill,
  level: t.level,
  scene: [t.scene],
  ask: 'What order would you do these in?',
  slots: t.jobs.length === 3 ? ['First', 'Next', 'Last'] : ['First', 'Next', 'After that', 'Last'],
  items: t.jobs.map(([text, why]) => ({ text, why })),
  method: [
    'Ask who could be hurt. That always goes first.',
    'Then look for real times: what is due soonest, and who cannot carry on until you act.',
    'What is left is what nobody would miss today, however loudly it was asked for.',
  ],
}));
