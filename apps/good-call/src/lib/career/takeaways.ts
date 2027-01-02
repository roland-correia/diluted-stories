// The key words for applying and for getting on at work, and what to remember (src/lib/takeaways.ts).

import type { Takeaways } from '../takeaways';

const word = (term: string, meaning: string) => ({ term, meaning });
const from = (from: string, text: string) => ({ from, text });

export const careerTakeaways: Record<string, Takeaways> = {
  'applying/cvs': {
    words: [word('CV', 'One or two pages about what you have done, for somebody who may give you a job.'), word('ATS', 'Applicant tracking software: a program that some employers use to read and sort CVs.')],
    learned: [from('nothing-to-put-on-it', 'School, clubs and helping at home all count. Say what you did.'), from('the-beautiful-template', 'Plain gets read.'), from('it-sounds-amazing', 'Be able to talk about every line.')],
  },
  'applying/letters': {
    words: [word('Cover letter', 'A short letter or email that goes with your CV, and says why you want this job.'), word('Yours faithfully', 'How to end a letter when you don\'t know the person\'s name. If you do, it\'s "Yours sincerely".')],
    learned: [from('ten-jobs-tonight', 'If it could go to anyone, it isn\'t finished.'), from('dear-who', 'Look for a name first. It takes two minutes.'), from('the-missing-year', 'One calm line about a gap is enough.')],
  },
  'applying/references': {
    words: [word('Reference', 'What somebody says about you to an employer, such as what you were like to work with.'), word('Conditional offer', 'A job that\'s yours if the checks go well, such as your references.')],
    learned: [from('two-names-please', 'Ask people before you write their names.'), from('can-we-call-your-boss', 'You can ask them to wait until there\'s an offer.'), from('only-the-dates', 'A short reference isn\'t a bad one.')],
  },
  'applying/contacts': {
    words: [word('Network', 'The people you know, and the people that they know.'), word('Follow up', 'To get back in touch after you\'ve met or been given a name.')],
    learned: [from('nobody-you-know', 'You need to know who to ask, and not somebody famous.'), from('the-first-message', 'Ask for something small: three short questions.'), from('tell-him-i-sent-you', 'Write in the same week, and say who sent you.')],
  },
  'progress/starting': {
    words: [word('Induction', 'The first days in a job, when somebody shows you how things work and how to stay safe.'), word('Probation', 'The first weeks or months in a job, when both sides see how it goes.')],
    learned: [from('everyones-busy', 'Write your questions down, and ask them together.'), from('two-hundred-boxes', 'Say it early, and bring a next step.'), from('nobody-does-the-training', 'Learn how, and then lift. Training has to be free.')],
  },
  'progress/feedback': {
    words: [word('Feedback', 'What somebody tells you about your work, so that you can do it better.'), word('Constructive', 'Meant to help, and about something that you can change.')],
    learned: [from('youre-too-quiet', 'Ask for one example.'), from('good-thanks', 'Ask for one thing that would make it better.'), from('three-days-late', 'Say what happened, and not what they\'re like.')],
  },
  'progress/leading': {
    words: [word('Delegate', 'To give somebody a job to do, and trust them to do it.'), word('Deadline', 'The day or time when something has to be finished.')],
    learned: [from('one-of-five', 'Give people a job that they can start today.'), from('youre-the-captain', 'Say what will change before you need it to.'), from('the-loudest-idea', 'Write first, and talk after.')],
  },
  'progress/raises': {
    words: [word('Pay rise', 'More pay for the job that you already do.'), word('Negotiate', 'To talk until you both agree on something.')],
    learned: [from('a-year-and-nothing', 'Ask for a time, and bring proof.'), from('she-turned-21', 'Check your pay after every birthday.'), from('not-right-now', 'Turn a no into a date.')],
  },
  'progress/leaving': {
    words: [word('Notice', 'How long you keep working after you say that you\'re leaving, or after they say that your job is ending.'), word('Redundancy', 'When your job ends because the employer doesn\'t need it any more, and not because of you.')],
    learned: [from('the-awful-shift', 'Decide on a good day, and not on a bad one.'), from('the-job-is-going', 'Get it in writing, and sign nothing today.'), from('any-last-words', 'Leave the door open behind you.')],
  },
  'study/notes': {
    words: [word('Cornell method', 'A page in three parts: ideas, questions, and one line that sums it up.'), word('Summary', 'The main idea, in a few words of your own.')],
    learned: [from('every-word-he-says', 'Main ideas, in your own words.'), from('but-not-if-cold', 'Go over them the same day.'), from('half-a-page-of-theirs', 'Shut the book before you write.')],
  },
  'study/essays': {
    words: [word('Plagiarism', 'Using somebody else\'s words or ideas as if they were yours.'), word('Reference', 'A note that says where a fact, an idea or a quote came from.'), word('Paraphrase', 'To say somebody else\'s idea in your own words.')],
    learned: [from('forty-minutes-on-one-line', 'Plan first. The start can wait.'), from('seventy-two-percent', 'No source, no fact.'), from('just-swap-some-words', 'Your words, and their name.')],
  },
};
