// "True, false or can't tell": short passages and what can be concluded from them, as in
// verbal reasoning tests. Go only by the passage: "can't tell" means it does not say.
// Every organisation here is made up.

import type { ChoiceQuestion, Level } from './types';

export const readingSkills: Record<string, string> = {
  said: 'What it says',
  unsaid: 'What it does not say',
  some: 'Some, most and all',
  cause: 'Cause or coincidence',
  limits: 'Only, unless and until',
};

type Answer = 'true' | 'false' | 'unsaid';

interface Passage {
  id: string;
  level: Level;
  text: string;
  says: { text: string; answer: Answer; skill: string; why: string }[];
}

export const passages: Passage[] = [
  {
    id: 'room',
    level: 1,
    text: 'Staff at Linden House can book the meeting room up to two weeks ahead. Bookings are made online. If nobody arrives within 15 minutes of the start, the booking is cancelled and anyone can use the room.',
    says: [
      { text: 'The meeting room can be booked three weeks ahead.', answer: 'false', skill: 'said', why: 'The passage says up to two weeks ahead, so three weeks is too early.' },
      { text: 'A booking is cancelled if nobody arrives in the first 15 minutes.', answer: 'true', skill: 'said', why: 'The last sentence says so, in almost the same words.' },
      { text: 'The meeting room is the busiest room in the building.', answer: 'unsaid', skill: 'unsaid', why: 'The passage explains how to book the room. It never compares it with other rooms.' },
    ],
  },
  {
    id: 'cafe',
    level: 1,
    text: 'The staff café opens at 7:30 on weekdays. On Saturdays it opens at 9:00 and serves cold food only. It is closed on Sundays.',
    says: [
      { text: 'The café opens later on a Saturday than on a Tuesday.', answer: 'true', skill: 'said', why: 'Tuesday is a weekday, so it opens at 7:30. On Saturday it opens at 9:00, which is later.' },
      { text: 'Staff can buy a hot meal from the café on a Saturday.', answer: 'false', skill: 'limits', why: 'On Saturdays it serves cold food only. The word "only" rules out a hot meal.' },
      { text: 'The café closes at the same time every weekday.', answer: 'unsaid', skill: 'unsaid', why: 'The passage gives opening times. It never says when the café closes.' },
    ],
  },
  {
    id: 'starters',
    level: 1,
    text: 'Every new starter at Brightwell Stores completes a safety course in their first week. The course is online and takes about an hour. Managers receive an email when someone finishes it.',
    says: [
      { text: 'New starters have a month to finish the safety course.', answer: 'false', skill: 'said', why: 'They complete it in their first week.' },
      { text: 'A manager is told when a new starter finishes the course.', answer: 'true', skill: 'said', why: 'Managers receive an email when someone finishes it. "Is told" means the same thing.' },
      { text: 'Most new starters find the course easy.', answer: 'unsaid', skill: 'unsaid', why: 'The passage says how long it takes, not how hard it is.' },
    ],
  },
  {
    id: 'parking',
    level: 1,
    text: 'The car park has 40 spaces. Ten are kept for visitors until 11:00. After that, staff may use any of them that are empty.',
    says: [
      { text: 'At 14:00, staff may park in an empty visitor space.', answer: 'true', skill: 'limits', why: '14:00 is after 11:00, so staff may use any visitor space that is empty.' },
      { text: 'At 9:00, staff may park in an empty visitor space.', answer: 'false', skill: 'limits', why: 'Visitor spaces are kept for visitors until 11:00, and 9:00 is before that.' },
      { text: 'The car park is usually full by 11:00.', answer: 'unsaid', skill: 'unsaid', why: 'The passage gives the number of spaces and the rules. It does not say how busy it gets.' },
    ],
  },
  {
    id: 'survey',
    level: 2,
    text: 'Harlow Print asked its staff about their working hours. Most of those who replied wanted to start earlier. The company is now trying earlier starts in two of its five departments.',
    says: [
      { text: 'Most of the staff at Harlow Print want to start earlier.', answer: 'unsaid', skill: 'some', why: 'It was most of those who replied. We do not know how many replied, or what the others think.' },
      { text: 'Every department is trying earlier starts.', answer: 'false', skill: 'some', why: 'Two of the five departments are trying them, so three are not.' },
      { text: 'Some departments have not changed their hours as part of the trial.', answer: 'true', skill: 'some', why: 'The trial is in two of five departments, so three are not part of it.' },
    ],
  },
  {
    id: 'till',
    level: 2,
    text: "In March, Ferndale Garden Centre moved its till nearer to the door. Its sales in April were 8% higher than in March. April is usually one of the centre's busiest months.",
    says: [
      { text: 'Moving the till caused sales to rise.', answer: 'unsaid', skill: 'cause', why: 'Sales rose after the till moved, but April is usually busy anyway. The passage does not say which one caused it.' },
      { text: 'The centre sold more in April than in March.', answer: 'true', skill: 'said', why: 'Sales in April were 8% higher than in March.' },
      { text: 'April is normally a quiet month for the centre.', answer: 'false', skill: 'said', why: 'It is usually one of the busiest months.' },
    ],
  },
  {
    id: 'driver',
    level: 2,
    text: 'Applicants for the driving job must have held a full licence for at least two years. All applicants who meet this rule and also hold a forklift certificate will be offered an interview. Interviews are in the second week of June.',
    says: [
      { text: 'Someone who has held a full licence for one year meets the rule.', answer: 'false', skill: 'limits', why: 'The rule is at least two years, so one year is not enough.' },
      { text: 'Only people with a forklift certificate will be offered an interview.', answer: 'unsaid', skill: 'limits', why: 'People with the certificate will be offered one. The passage does not say that nobody else will.' },
      { text: 'An applicant who holds a forklift certificate, and has held a full licence for four years, will be offered an interview.', answer: 'true', skill: 'limits', why: 'Four years is more than two, and they hold the certificate, so they meet both parts.' },
    ],
  },
  {
    id: 'parcels',
    level: 2,
    text: 'Parcels ordered before 16:00 leave the warehouse the same day. Parcels ordered later leave the next working day. Standard delivery then takes two to three working days.',
    says: [
      { text: 'A parcel ordered at 17:00 leaves the warehouse the same day.', answer: 'false', skill: 'limits', why: '17:00 is after 16:00, so it leaves the next working day.' },
      { text: 'A parcel ordered at 15:00 leaves the warehouse that day.', answer: 'true', skill: 'limits', why: '15:00 is before 16:00, so it leaves the same day.' },
      { text: 'Most customers choose standard delivery.', answer: 'unsaid', skill: 'unsaid', why: 'The passage says how long standard delivery takes, not how many people choose it.' },
    ],
  },
  {
    id: 'paper',
    level: 3,
    text: 'Between 2023 and 2025, Northgate Logistics cut its paper use by half. Over the same time it moved its invoices online, which the company says saved £12,000 a year. It plans to stop printing delivery notes next year.',
    says: [
      { text: "Moving invoices online halved the company's paper use.", answer: 'unsaid', skill: 'cause', why: 'Both happened over the same time, but the passage does not say one caused the other, or that nothing else changed.' },
      { text: 'Northgate has already stopped printing delivery notes.', answer: 'false', skill: 'said', why: 'It plans to stop next year, so it has not stopped yet.' },
      { text: 'Northgate used less paper in 2025 than in 2023.', answer: 'true', skill: 'said', why: 'It cut its paper use by half between those years, and half is less.' },
    ],
  },
  {
    id: 'holiday',
    level: 3,
    text: 'Unless a manager agrees otherwise, holiday must be requested at least three weeks before it starts. Requests for the school holidays are decided in the order they arrive. No more than two people from a team may be away at the same time.',
    says: [
      { text: "Holiday can sometimes be requested with less than three weeks' notice.", answer: 'true', skill: 'limits', why: '"Unless a manager agrees otherwise" means shorter notice is possible if the manager agrees.' },
      { text: 'Three people from the same team may be away at once.', answer: 'false', skill: 'limits', why: 'No more than two may be away at the same time.' },
      { text: 'Managers often agree to shorter notice.', answer: 'unsaid', skill: 'some', why: 'They can agree. The passage does not say how often they do.' },
    ],
  },
  {
    id: 'apprentices',
    level: 3,
    text: 'All 14 of the firm\'s apprentices go to college one day a week. Some of them also work on Saturdays, and everyone who does is given a weekday off in return.',
    says: [
      { text: 'An apprentice who works on Saturdays gets a weekday off.', answer: 'true', skill: 'some', why: 'Everyone who works on Saturdays is given a weekday off in return.' },
      { text: 'Some of the apprentices do not go to college.', answer: 'false', skill: 'some', why: 'All 14 go to college one day a week.' },
      { text: 'More than half of the apprentices work on Saturdays.', answer: 'unsaid', skill: 'some', why: '"Some" could be two or it could be thirteen. The passage does not say.' },
    ],
  },
  {
    id: 'desks',
    level: 3,
    text: 'A trial of standing desks ran for six weeks in one office of 30 people. Twenty of them filled in a survey afterwards. Of those, 14 said their backs hurt less than before.',
    says: [
      { text: 'Most of the people who filled in the survey said their backs hurt less.', answer: 'true', skill: 'some', why: '14 out of 20 is more than half.' },
      { text: 'Everyone in the office filled in the survey.', answer: 'false', skill: 'some', why: 'Twenty of the 30 people filled it in.' },
      { text: 'Standing desks would help people in other offices in the same way.', answer: 'unsaid', skill: 'cause', why: 'The trial was in one office, and ten people did not answer. The passage says nothing about anywhere else.' },
    ],
  },
];

const names: Record<Answer, string> = { true: 'True', false: 'False', unsaid: "Can't tell" };
/** Why the other answers are tempting, by what was chosen and what was right. */
const wrong: Record<string, string> = {
  'true/unsaid': 'It may well be true, but the passage never says so.',
  'false/unsaid': 'The passage does not say the opposite, so it cannot be called false.',
  'unsaid/true': 'There is enough here to be sure that it is true.',
  'unsaid/false': 'There is enough here to be sure: the passage says something different.',
  'true/false': 'The passage says something different.',
  'false/true': 'Look again: the passage backs this up.',
};

export const readingBank: ChoiceQuestion[] = passages.flatMap((p) =>
  p.says.map((s, i): ChoiceQuestion => ({
    kind: 'choice',
    id: `reading/${p.id}-${i}`,
    game: 'reading',
    skill: s.skill,
    level: p.level,
    scene: [p.text],
    ask: s.text,
    options: (['true', 'false', 'unsaid'] as Answer[]).map((a) => ({
      text: names[a],
      call: a === s.answer ? 'best' : 'risky',
      why: a === s.answer ? s.why : wrong[`${a}/${s.answer}`],
    })),
    method: [
      'Find the sentence the statement is about.',
      s.skill === 'some'
        ? 'Check the size words: some, most, all and none do not mean the same thing.'
        : s.skill === 'cause'
          ? 'One thing following another does not show that it caused it.'
          : s.skill === 'limits'
            ? 'Look for the words that set a limit: only, unless, until, before, at least.'
            : 'Use only what is written, not what usually happens.',
      s.why,
    ],
  })),
);
