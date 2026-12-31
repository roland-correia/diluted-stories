// Lessons: short teaching at the start of a module in the reader, after its intro
// and before its questions, shown as cards to tap through (src/components/StepLearn.astro).
// Each section becomes one card, so keep sections short: a table of two columns
// becomes flip cards, points become cards that open, quoted phrases become speech
// bubbles, and numbered items become a self-check with boxes to tick.
// A module without a lesson has a brief instead (src/lib/modules.ts).
//
// Keyed by `${set}/${module}`, as named in src/lib/site.ts.
// Keep every claim to what the evidence or the law supports, and describe nothing
// in detail: these are read by people aged 13 and over.

export interface LessonSection {
  heading: string;
  /** The ages this card is for, when the module teaches different ages differently. */
  minAge?: number;
  maxAge?: number;
  text?: string;
  /** A small table: column headings, then rows of cells. */
  table?: { head: string[]; rows: string[][] };
  /** Points with a bold lead-in: "Your brain is biased." then the rest. */
  points?: { term: string; text: string }[];
  items?: string[];
  /** A self-check: the items get boxes to tick, kept on screen only. (With `points`, it changes nothing.) */
  ordered?: boolean;
  /** A line after the list. */
  after?: string;
}

export interface Lesson {
  /** The opener: one fact or idea to carry through the module. */
  opener: string[];
  sections: LessonSection[];
  /** One habit to try, planned at the end of the module. */
  habit: { name: string; text: string };
}

export const lessons: Record<string, Lesson> = {
  // ---------------------------------------------------------------- scams (13+)
  'scams/tricks': {
    opener: [
      'There are hundreds of scams, and only a handful of tricks.',
      'Learn the tricks and you can spot one you have never seen before.',
    ],
    sections: [
      {
        heading: 'The tricks, in their own words',
        table: {
          head: ['What you hear', 'What it is doing'],
          rows: [
            ['"Only ten minutes left"', 'Rushing you, so there is no time to check.'],
            ['"Don\'t tell anyone yet"', 'Keeping you away from the person who would spot it.'],
            ['"I\'m calling from your bank"', 'Borrowing the trust you already have in someone else.'],
            ['"You\'ve been chosen"', 'Flattering you, so that you stop asking why.'],
            ['"Pay by bank transfer or gift card"', 'Picking a way to pay that is hard to undo.'],
            ['"Just £1.45"', 'Starting small, to get your details or a first yes.'],
          ],
        },
      },
      {
        heading: 'Three questions that catch most of them',
        items: ['Did they contact me, or did I contact them?', 'What happens if I wait until tomorrow?', 'Who could I ask about this right now?'],
        ordered: true,
        after: 'If the honest answer to the second one is "nothing", wait until tomorrow.',
      },
    ],
    habit: { name: 'The one-day rule', text: 'When money comes up out of the blue, say "I\'ll look at it tomorrow." A real offer will still be there.' },
  },
  'scams/messages': {
    opener: ['You don\'t have to work out whether a message is real.', 'You only have to go and check somewhere the sender doesn\'t control.'],
    sections: [
      {
        heading: 'Where to check instead',
        table: {
          head: ['It says it\'s from', 'Check here'],
          rows: [
            ['Your bank', 'Hang up and call 159, or the number on your card.'],
            ['A delivery company', 'The shop\'s own app or order page.'],
            ['HMRC', 'Your tax account, from GOV.UK.'],
            ['Your child, parent or friend', 'The number you already have for them.'],
          ],
        },
      },
      {
        heading: 'Pass it on, then delete it',
        points: [
          { term: 'A text:', text: 'forward it to 7726. It is free.' },
          { term: 'A call:', text: 'text the word Call and the number to 7726.' },
          { term: 'An email:', text: 'forward it to report@phishing.gov.uk.' },
        ],
      },
    ],
    habit: { name: 'Save 159', text: 'Save 159 in your phone now, under the name of your bank. Then you will never need the number a caller gives you.' },
  },
  'scams/shopping': {
    opener: ['Most shopping scams fall apart with one check.', 'The trick is to check before you pay, from somewhere outside the advert.'],
    sections: [
      {
        heading: 'How you pay matters',
        table: {
          head: ['Paying by', 'What it means for you'],
          rows: [
            ['Card', 'Your bank may be able to get the money back if nothing arrives.'],
            ['Bank transfer', 'It leaves straight away. Best kept for people and firms you know.'],
            ['Gift card or crypto', 'No real shop, landlord or official asks for this.'],
          ],
        },
      },
      {
        heading: 'Before you pay',
        items: ['Reviews somewhere other than the seller\'s own site', 'A full address, not only a contact form', 'A way to pay by card', 'For a room, a car or a pet: seen in real life first'],
        ordered: true,
      },
    ],
    habit: { name: 'Look it up from outside', text: 'Before buying from a new shop, search its name somewhere other than its own site. Do it before you put anything in the basket.' },
  },
  'scams/impostors': {
    opener: ['Faces, voices and videos can all be copied now.', 'So the question is not "does it look like them?" but "what are they asking me to do?"'],
    sections: [
      {
        heading: 'What stays true, however real it looks',
        points: [
          { term: 'Love doesn\'t need a transfer.', text: 'Someone who cares about you will understand that you never send money to people you haven\'t met.' },
          { term: 'Celebrities don\'t pick your investments.', text: 'A famous face in an advert proves only that someone copied a famous face.' },
          { term: 'Helplines don\'t come from pop-ups.', text: 'A web page cannot see a virus on your computer.' },
        ],
      },
      {
        heading: 'Agree a family password',
        text: 'Pick a word that nobody outside the family would guess, and never post it. If someone rings in a panic, ask for the word. If they can\'t say it, hang up and ring the number you know.',
      },
    ],
    habit: { name: 'Set a family password', text: 'Tonight, agree one word with the people closest to you, to ask for whenever someone calls in trouble and needs money.' },
  },
  'scams/help': {
    opener: ['If it happens, it is not your fault, and it is not too late to act.', 'The person to blame is the one who lied.'],
    sections: [
      {
        heading: 'What to do, in this order',
        items: ['Stop talking to them. You don\'t owe them a reply.', 'Tell your bank: call 159, or the number on your card.', 'Change any password you gave away.', 'Report it to Report Fraud: online, or on 0300 123 2040. In Scotland, call the police on 101.', 'Tell someone you trust, for you as much as for the money.'],
        ordered: true,
      },
      {
        heading: 'You may get money back',
        text: 'If you were tricked into a UK bank transfer, your bank may have to refund you. Ask straight away. The rules cover claims made within 13 months of the last payment. Card payments have protections of their own.',
      },
    ],
    habit: { name: 'Be the safe person', text: 'Tell one person in your family: "If you ever get caught by a scam, ring me. I won\'t laugh." Then mean it.' },
  },
  // ---------------------------------------------------------------- earning
  'earning/riches': {
    opener: [
      'If someone had a secret way to get rich, they would not need your £49.',
      'Get-rich-quick offers change their clothes every few years. Underneath, they are the same few ideas.',
    ],
    sections: [
      {
        heading: 'The same idea in different clothes',
        points: [
          { term: 'The course.', text: 'Someone shows off a rich life and sells the secret. The money comes from selling the course, not from the secret.' },
          { term: 'The guaranteed return.', text: 'Every real investment can lose money. A promise that it can\'t is the warning.' },
          { term: 'The Ponzi scheme.', text: 'Early investors are paid with the money of later ones. It looks brilliant until new people stop joining.' },
          { term: 'The pyramid.', text: 'You pay to join and earn by recruiting. Most people are at the bottom, with nobody left to recruit.' },
        ],
      },
      {
        heading: 'Check before a penny moves',
        items: ['Can I explain where the profit comes from, in one sentence?', 'Is the firm on the FCA Firm Checker, with the same contact details?', 'Have I told someone who has nothing to gain from it?'],
        ordered: true,
        after: 'Three yeses do not make it safe. One no is enough to stop.',
      },
    ],
    habit: { name: 'Follow the money', text: 'When you see an offer to make money, ask one question before anything else: how does the person telling me about it get paid?' },
  },
  'earning/jobs': {
    opener: ['Money should flow one way in a job: towards you.', 'Fake jobs are after one of three things: your money, your identity or your bank account.'],
    sections: [
      {
        heading: 'Signs of a fake job',
        points: [
          { term: 'You are asked to pay.', text: 'For training, a uniform or a DBS check. The government\'s advice is never to send money before you start.' },
          { term: 'You are hired without an interview.', text: 'Real employers want to meet you, in person or on a call.' },
          { term: 'The pay does not match the work.', text: '£200 a day for liking videos is not a job.' },
          { term: 'It came from a random number.', text: 'Look the company up on Companies House, then contact it yourself.' },
        ],
      },
    ],
    habit: { name: 'Ring the employer', text: 'Before you send ID or bank details for a job, ring the company on the number from its own website and ask if the job is real.' },
  },
  // ---------------------------------------------------------------- budgeting (13+ and 16+)
  'budgeting/planning': {
    opener: ['A budget is a plan for your money, made before it goes.', "It isn't about spending nothing. It's about choosing what you spend it on."],
    sections: [
      {
        heading: 'A budget in four lines',
        points: [
          { term: 'What comes in.', text: 'Pay after tax, benefits, a student loan, or money from family. Use the lowest month if it changes.' },
          { term: 'What has to go out.', text: 'Rent, bills, travel, food and anything you have to pay back.' },
          { term: 'What only comes up sometimes.', text: 'Birthdays, a haircut, a yearly bill. Add up a year of them and divide by twelve.' },
          { term: "What's left.", text: 'Split it between saving and fun. Give both of them something.' },
        ],
      },
      {
        heading: 'Make it look after itself',
        points: [
          { term: 'Move money on payday.', text: 'Bills and savings first, so what you can see is yours to spend.' },
          { term: 'Think in weeks.', text: "£200 for a month is about £46 a week. That's easier to feel." },
          { term: 'Look once a week.', text: 'Two minutes on the same day beats an hour of dread at the end of the month.' },
        ],
      },
    ],
    habit: { name: 'The two-minute look', text: "Pick one day a week. Open your bank app, see what's left, and divide it by the weeks until payday." },
  },
  'budgeting/borrowing': {
    opener: ['Every way of borrowing has a price. Good lenders show it to you first.', "Borrowing isn't bad. Not knowing what it costs is."],
    sections: [
      {
        heading: 'What the words mean',
        table: {
          head: ['You see', 'It means'],
          rows: [
            ['APR', 'What borrowing costs over a year, with interest and standard fees. Lower is cheaper.'],
            ['Representative', "At least 51% of the people who are accepted get this rate or better. You may not."],
            ['0% interest', 'No interest, often only until a certain date. Look for what happens after it.'],
            ['Minimum payment', 'The least you must pay on a card. Pay only that, and it can take years to clear.'],
          ],
        },
      },
      {
        heading: 'Before you borrow',
        ordered: true,
        items: ['I know the total I will pay back, not only the monthly amount.', 'I could still pay it in a bad month.', "I've checked that the firm is on the FCA's register.", 'I know what happens if I miss a payment.'],
      },
    ],
    habit: { name: 'Multiply it out', text: 'Before you agree to pay in parts, multiply the payment by how many there are. Decide on the total.' },
  },
  'budgeting/debt': {
    opener: ['Debt feels bigger when you face it alone.', 'Open it, list it and tell someone. Free help is there from the first day.'],
    sections: [
      {
        heading: 'What to pay first',
        table: {
          head: ['Pay first', 'Because you could'],
          rows: [
            ['Rent or mortgage', 'Lose your home.'],
            ['Council tax', 'Be taken to court, and have bailiffs visit.'],
            ['Gas and electricity', 'Be cut off, or moved to a prepayment meter.'],
            ['Court fines', 'Have bailiffs visit. In some cases, people go to prison.'],
          ],
        },
        after: 'Credit cards, catalogues and most loans come after these. Tell them what you can afford.',
      },
      {
        heading: 'Where to get help, for free',
        points: [
          { term: 'StepChange.', text: 'Free debt advice online or by phone, across the UK.' },
          { term: 'National Debtline.', text: 'Free advice by phone and chat in England, Wales and Scotland.' },
          { term: 'Breathing Space.', text: "In England and Wales, up to 60 days when interest stops and the companies can't chase you. A debt adviser applies for it." },
        ],
      },
    ],
    habit: { name: 'Open it the same day', text: 'When a letter about money comes, open it that day and write down the date you need to act by.' },
  },
  'budgeting/saving': {
    opener: ["The first saving to aim for isn't a house. It's one bad day.", 'A broken phone, a missed shift or a train home: a small pot turns a crisis into a nuisance.'],
    sections: [
      {
        heading: 'Three pots',
        points: [
          { term: 'The bad day pot.', text: 'Start with £50 or £100, then build towards a month of bills. Keep it where you can get at it quickly.' },
          { term: 'The soon pot.', text: 'Things you know are coming: a trip, a birthday, a new coat.' },
          { term: 'The later pot.', text: 'A deposit, a car or a course. This one can go in an account that pays more for being left alone.' },
        ],
      },
      {
        heading: 'Keeping it safe',
        points: [
          { term: 'Authorised.', text: "Look the firm up on the FCA's Firm Checker before you pay anything in." },
          { term: 'Protected.', text: 'Savings with a UK-authorised bank, building society or credit union are covered up to £120,000 for each person.' },
          { term: 'Believable.', text: 'If one account pays far more than all the others, ask why.' },
        ],
      },
    ],
    habit: { name: 'Pay yourself first', text: 'Set up an automatic payment to savings for the day after payday, even if it is £5.' },
  },
  // ---------------------------------------------------------------- renting (16+)
  'renting/finding': {
    opener: ['In England, there are limits on what a landlord can ask you for.', 'This is about renting from a private landlord in England. Lodgers, student halls and council homes have other rules, and so do Scotland, Wales and Northern Ireland.'],
    sections: [
      {
        heading: 'The most you can be asked for',
        table: {
          head: ['For', 'The most'],
          rows: [
            ['Holding it for you', 'One week of rent.'],
            ['Rent up front', 'One month, and only once you have signed.'],
            ['The deposit', 'Five weeks of rent, or six if the rent is £50,000 a year or more.'],
            ['Beating other offers', 'Nothing. The rent in the advert is the rent.'],
          ],
        },
      },
      {
        heading: 'At the viewing',
        ordered: true,
        items: ["I've been inside, or someone I trust has.", "I've run the taps, and asked about the heating.", "I've looked for damp and mould.", "I've seen a smoke alarm on each floor.", 'I know what the rent includes, and what it leaves out.'],
      },
    ],
    habit: { name: 'Go inside first', text: "Don't pay anything until you, or someone you trust, has been inside." },
  },
  'renting/living': {
    opener: ["It's their building, but it's your home.", 'It helps to know whose job is whose.'],
    sections: [
      {
        heading: 'Whose job is it?',
        table: {
          head: ['The job', 'Whose it is'],
          rows: [
            ['The roof, walls, pipes and heating', "Your landlord's."],
            ['A cooker that came with the flat', "Your landlord's, to keep it safe."],
            ['Something you or a guest broke', 'Yours.'],
            ['The rent, while you wait for a repair', 'Yours. Keep paying it.'],
          ],
        },
      },
      {
        heading: 'When something breaks',
        points: [
          { term: 'Send it in writing.', text: 'A photo, the date, and what you would like them to do.' },
          { term: 'Let them in.', text: 'They should give you at least 24 hours of notice, unless it is an emergency.' },
          { term: 'Go further.', text: 'If nothing happens, ask the environmental health team at your council to look.' },
        ],
      },
    ],
    habit: { name: 'Put it in a message', text: 'Whenever you ask your landlord for something, send it as a message, with a photo if you can.' },
  },
  'renting/leaving': {
    opener: ['Leaving well protects your deposit.', "And if you're told to go, you often have more time than it sounds."],
    sections: [
      {
        heading: 'Before you hand back the keys',
        ordered: true,
        items: ["I've given notice in writing.", 'The rent is paid up to the last day.', "It's as clean as it was when I came.", "I've taken photos of every room.", "I've read the meters."],
      },
      {
        heading: "If you're told to leave",
        points: [
          { term: 'Notice.', text: 'It has to be on the right form, with a reason the law accepts. It is usually four months, but it can be shorter, for example if you owe rent.' },
          { term: 'Court.', text: "If you're still there when it ends, your landlord has to go to court. Only court bailiffs can make you leave." },
          { term: 'Advice.', text: 'Shelter and Citizens Advice are free. Contact them the same day.' },
        ],
        after: 'Lodgers who live with their landlord have fewer rights, so they should ask for advice early.',
      },
    ],
    habit: { name: 'Photos on the way out', text: 'On your last day, take a photo of every room and every meter before you hand back the keys.' },
  },
  // ---------------------------------------------------------------- your rights at work (16+)
  'rights/pay': {
    opener: ['A payslip is a receipt for your time. Read it like one.', 'Your employer has to give you one on or before the day you are paid.'],
    sections: [
      {
        heading: 'The minimum wage, until April 2027',
        table: {
          head: ['You are', 'An hour, at least'],
          rows: [
            ['21 or over', '£12.71'],
            ['18 to 20', '£10.85'],
            ['Under 18', '£8.00'],
            ['An apprentice under 19, or in the first year', '£8.00'],
          ],
        },
        after: 'It changes every April. From April 2027 the four rates are £13.21, £11.27, £8.31 and £8.31.',
      },
      {
        heading: 'What to check on a payslip',
        ordered: true,
        items: ['The hours are the hours I worked.', 'The rate is right for my age.', 'I know what each deduction is for.', 'My tax code looks right. For most people in 2026 it is 1257L.'],
      },
    ],
    habit: { name: 'Note it down', text: 'After each shift, write the start, the finish and the break in your phone. Compare it with your payslip.' },
  },
  'rights/hours': {
    opener: ['Rest is part of the job, and the law says so.', "These apply to nearly everyone who works, including on a zero-hours contract."],
    sections: [
      {
        heading: 'How much rest you should get',
        table: {
          head: ['', '18 or over', 'Under 18'],
          rows: [
            ['A break in the shift', '20 minutes, if you work over 6 hours', '30 minutes, if you work over 4½ hours'],
            ['Between two days', '11 hours', '12 hours'],
            ['Every week', '24 hours', '48 hours'],
          ],
        },
        after: 'A few jobs have different rules. A break only has to be paid if your contract says so.',
      },
      {
        heading: 'Time off',
        points: [
          { term: 'Holiday.', text: 'At least 5.6 weeks a year, paid. For a five-day week that is 28 days, which can include bank holidays.' },
          { term: 'Sickness.', text: 'Employees can get Statutory Sick Pay from the first full day. After seven days you need a fit note.' },
          { term: 'Asking to work flexibly.', text: 'Employees can ask from their first day. Your employer has to consider it, and give a reason if it is a no.' },
        ],
      },
    ],
    habit: { name: 'Know the number', text: "Save the number to ring when you're ill, and write down how much notice they want for holiday." },
  },
  'rights/contracts': {
    opener: ['You have a contract as soon as you say yes to a job.', 'It counts even if nobody has written it down.'],
    sections: [
      {
        heading: 'In writing, by day one',
        ordered: true,
        items: ['How much I am paid, and how often.', 'My hours and days, and whether they can change.', 'How much holiday I get.', 'Where I will work, and what my job is.', 'How much notice each of us has to give.'],
        after: 'If something is missing, ask for it. They have two months to give you the rest, such as details of training and pensions.',
      },
      {
        heading: 'If something goes wrong',
        points: [
          { term: 'Talk first.', text: 'Most problems are fixed with one calm conversation.' },
          { term: 'Then write.', text: 'Say what happened, when, and what you would like. Keep a copy.' },
          { term: 'Then ask Acas.', text: 'Free advice on 0300 123 1100. There is a time limit for going to a tribunal, so ask early.' },
        ],
      },
    ],
    habit: { name: 'Get it in a message', text: 'When something is agreed out loud, send one line afterwards: "Just to check I have this right..."' },
  },
  // ---------------------------------------------------------------- study (13+)
  'study/revision': {
    opener: ['Reading your notes feels like learning. Testing yourself is learning.', "It isn't about working for longer. It's about using the time on what works."],
    sections: [
      {
        heading: 'Swap one for the other',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['Reading it again', 'Closing the book, and writing down what you remember.'],
            ['Highlighting', 'Turning it into questions, and answering them tomorrow.'],
            ['One long night', 'The same hours, spread over several days.'],
            ['One topic at a time', 'A mix, so you have to choose the method too.'],
          ],
        },
      },
      {
        heading: 'A week that works',
        points: [
          { term: 'Two short sessions.', text: 'For each subject, two short blocks a week can be enough to start with.' },
          { term: 'Old before new.', text: "Test yourself on last week's work first. Then go on to something new." },
          { term: 'Cards that come back.', text: 'If you miss one, put it at the back of the pile. If you get it right, try it again another day.' },
        ],
      },
    ],
    habit: { name: 'Book closed, five minutes', text: 'At the end of each session, close everything and write down what you remember. Check it, and start with the gaps next time.' },
  },
  'study/focus': {
    opener: ['Focus is easier when less is asking for your attention.', "Change what's around you, and you need less willpower."],
    sections: [
      {
        heading: 'Set it up once',
        points: [
          { term: 'Your phone.', text: 'In another room, or in a bag across the room. Anywhere you would have to stand up for it.' },
          { term: 'One thing open.', text: 'Close every tab and book you are not using right now.' },
          { term: 'A place that suits you.', text: 'Some people need silence. Others do better with quiet music, or a friend working beside them.' },
        ],
      },
      {
        heading: 'Before I start',
        ordered: true,
        items: ["I know the one thing I'm doing first.", 'My phone is out of reach.', "I know when my next break is.", 'I have water and everything I need.'],
        after: 'If this is hard nearly every day, whatever you try, tell someone at school or work. There may be support for you.',
      },
    ],
    habit: { name: 'Ten minutes, then choose', text: "When you don't feel like starting, set a timer for ten minutes. When it goes off, you can stop or carry on." },
  },
  'study/exams': {
    opener: ["It's normal to feel nervous before an exam. It doesn't mean you aren't ready.", 'A lot of what helps is done before the day: sleep, your bag, and a plan for the time.'],
    sections: [
      {
        heading: 'The night before',
        ordered: true,
        items: ['I know where it is, and when it starts.', 'My pens, calculator and water are packed.', "I'm stopping early enough to sleep.", "I know what I'm having for breakfast."],
      },
      {
        heading: 'If your mind goes blank',
        points: [
          { term: 'Breathe.', text: 'In through your nose for four, hold for two, out for seven. Do it a few times.' },
          { term: 'Find one you can do.', text: 'You can answer in any order, unless the paper says not to.' },
          { term: 'Ask.', text: "If the instructions aren't clear, put your hand up. The staff are there to help." },
        ],
      },
      {
        heading: "When it's more than nerves",
        text: "If worry is stopping you sleeping or eating, or you feel hopeless, you don't have to push through it. Tell someone you trust, your school or your GP. Childline is free on 0800 1111, day or night, for anyone under 19.",
      },
    ],
    habit: { name: 'Minutes for marks', text: 'When you open a paper, divide the minutes by the marks. That is how long each mark is worth.' },
  },
  'study/ai': {
    opener: ['AI can explain things, quiz you and give you a hint. It can also be wrong, and sound sure.', 'What matters most is who does the thinking.'],
    sections: [
      {
        heading: 'Ask it something better',
        table: {
          head: ['Instead of', 'Ask'],
          rows: [
            ['"Solve this for me."', '"Give me a hint for the next step."'],
            ['"Write my notes."', '"Ask me five questions on this."'],
            ['"Write my answer."', '"Here is my answer. What have I missed?"'],
          ],
        },
        after: 'For homework and practice, if your school allows it. Coursework has its own rules.',
      },
      {
        heading: 'Coursework is different',
        points: [
          { term: 'All of it is yours.', text: 'At GCSE and A level, that means the research, the structure and the words.' },
          { term: 'Any use has to be declared.', text: "But declaring it doesn't turn it into your own work." },
          { term: 'If you have already used it.', text: 'Tell your teacher before you hand it in. It is much easier then than after.' },
        ],
      },
      {
        heading: 'Before I use what it says',
        ordered: true,
        items: ["I've found the same thing somewhere I trust.", "I've opened any book or page it named.", 'I could explain it without the screen.', "I haven't typed in anything private."],
      },
    ],
    habit: { name: 'Hint first', text: 'Try for five minutes on your own. Then ask for one hint, not the whole answer.' },
  },
  // ---------------------------------------------------------------- disability (13+ and 16+)
  'disability/adjustments': {
    opener: ['A reasonable adjustment is a change that removes a barrier.', 'Schools, employers and services all have to make them.'],
    sections: [
      {
        heading: 'Small changes that make a big difference',
        table: {
          head: ['What gets in the way', 'What can help'],
          rows: [
            ['Reading quickly in a test', 'Extra time, or a reader'],
            ['Questions with no warning', 'Seeing them before the interview'],
            ['A noisy room', 'A quieter desk, or a different place to work'],
            ['Tiredness that comes and goes', 'Breaks spread out, or different hours'],
            ['Stairs', 'A room on the ground floor'],
          ],
        },
      },
      {
        heading: 'How to ask',
        points: [
          { term: 'Say what is hard.', text: '"When the office is noisy, I miss what people say."' },
          { term: 'Say what would help.', text: '"Could I sit by the wall, away from the phones?"' },
          { term: 'Leave out what you like.', text: "You don't have to share a diagnosis with everyone, or your whole history." },
        ],
      },
    ],
    habit: { name: 'One line, ready', text: 'Write one sentence that says what helps you, or someone you care for. Keep it on your phone.' },
  },
  'disability/access': {
    opener: ["Most barriers aren't in people. They're in steps, forms and habits.", 'That means that you can move some of them.'],
    sections: [
      {
        heading: 'Good manners, made clearer',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['Helping without asking', '"Would you like a hand?"'],
            ['Talking to the person with them', 'Talking to them'],
            ['Leaning on or moving a wheelchair', "Leaving it alone. It's part of their space."],
            ['Patting an assistance dog', 'Letting it work, and saying hello to its owner'],
            ['"What happened to you?"', 'Whatever you would ask anyone else'],
          ],
        },
      },
    ],
    habit: { name: 'Ask before you book', text: 'When you plan something for a group, ask everyone, "Is there anything you need for this to work for you?"' },
  },
  // ---------------------------------------------------------------- consent
  'consent/asking': {
    opener: [
      'The only reliable sign of what someone wants is what they tell you, clearly and freely.',
      'Research keeps finding the same thing: men often read sexual interest into friendliness, looks and clothing that were never meant that way, and most of all when they find the woman attractive.',
    ],
    sections: [
      {
        heading: 'What looks like a signal, and what it usually means',
        table: {
          head: ['What you notice', 'What it usually means'],
          rows: [
            ['Eye contact', "She's listening, being polite, or noticed you. That's all."],
            ['Smiling or laughing at your jokes', "She's friendly, being kind, or it's part of her job."],
            ['Being chatty at work, a shop or a bar', 'Customer service, good manners or a friendly personality.'],
            ['A short dress, tight top or make-up', 'Her style, the weather, the occasion, or how she likes to feel.'],
            ['Dancing near you or touching your arm', 'Enjoying the music or a friendly habit. Still not an invitation.'],
            ['Saying yes to a drink or a chat', 'Yes to a drink or a chat. Nothing more.'],
          ],
        },
      },
      {
        heading: 'Three things to know',
        points: [
          {
            term: 'Your brain is biased.',
            text: 'Men overestimate women\'s interest, and most of all when they find the woman attractive. Feeling sure is not the same as being right.',
          },
          {
            term: 'Clothes are about her, not you.',
            text: 'People dress for comfort, style, confidence, culture, friends or the weather. What someone wears never makes them available.',
          },
          {
            term: 'Notice the "no" signals.',
            text: 'Short answers, looking at their phone, turning away, a friend stepping in, or leaving. Silence, hesitation and "maybe" all mean no for now.',
          },
        ],
      },
      {
        heading: 'How to check, simply',
        items: [
          '"I\'ve enjoyed chatting. Would you like to swap numbers?"',
          '"Would you like to get a drink some time, or are you happy just chatting?"',
        ],
        after: 'Then accept any answer, including no answer, warmly and without pushing.',
      },
    ],
    habit: {
      name: 'Name it, check it',
      text: 'When you catch yourself thinking "they\'re into me", name your evidence. A look, a smile or an outfit isn\'t evidence. If you want to know, ask once, kindly, and respect the answer.',
    },
  },
  'consent/choice': {
    opener: [
      'In England and Wales, a person consents only if they agree by choice and have the freedom and capacity to make that choice (Sexual Offences Act 2003, section 74).',
      'Scotland and Northern Ireland have their own laws, which work in a similar way.',
    ],
    sections: [
      {
        heading: 'The three parts of consent',
        table: {
          head: ['Part', 'What it means', "When it's missing"],
          rows: [
            ['Choice', 'They actively want to, not just go along with it.', "They're silent, frozen, or saying yes to make it stop."],
            ['Freedom', 'Nothing is pushing them into it.', 'Pressure, threats, guilt, or a power gap such as a boss, someone much older, or money.'],
            ['Capacity', "They're able to decide.", 'Asleep, unconscious, very drunk or high, or under 16, the age of consent.'],
          ],
        },
      },
      {
        heading: 'Key points',
        points: [
          { term: 'Consent can stop at any moment.', text: 'If someone wants to stop, you stop.' },
          { term: "Yes to one thing isn't yes to everything.", text: "Kissing isn't agreement to more. Yes last week isn't yes tonight." },
          {
            term: 'Pressure cancels consent.',
            text: 'Asking again and again, sulking, guilt-tripping or "you owe me" are pressure, not persuasion.',
          },
          {
            term: '"She didn\'t say no" is not enough.',
            text: 'The law asks whether a belief in consent was reasonable, looking at the steps taken to check. Asking protects everyone.',
          },
          { term: "If you're unsure, stop and ask.", text: 'Uncertainty is your answer until they tell you otherwise.' },
        ],
      },
      {
        heading: 'Phrases that make checking normal',
        items: ['"Is this OK?"', '"Do you want to keep going?"', '"We can stop whenever. No problem."'],
      },
    ],
    habit: {
      name: 'The pause',
      text: 'Before any physical step, pause and check. Asking feels awkward only at first, and a confident, caring question is attractive, not a mood-killer.',
    },
  },
  'consent/health': {
    opener: [
      'Good sex starts with a clear yes and ends with everyone feeling OK. Protection, testing and the morning after are part of looking after each other, and in England they are free.',
    ],
    sections: [
      {
        heading: 'Free on the NHS in England',
        points: [
          { term: 'Condoms.', text: 'Free from sexual health clinics, and from C-Card schemes for young people in many areas.' },
          { term: 'STI tests.', text: 'Free and confidential at sexual health clinics. Many areas post free test kits to your home.' },
          {
            term: 'The morning-after pill.',
            text: 'Free at most pharmacies since October 2025, with no GP appointment. The sooner it is taken, the better it works.',
          },
          {
            term: 'Advice.',
            text: 'From your GP, a sexual health clinic or Brook. It is confidential for under-16s too, unless someone is at risk of serious harm.',
          },
        ],
      },
      {
        heading: 'Checking in, naturally',
        items: ['"Do you want to?"', '"Have you got a condom, or shall I grab one?"', '"Still good?"'],
        after: 'Then listen to the answer. A clear, happy yes is the only green light.',
      },
    ],
    habit: {
      name: 'Test as routine',
      text: 'Book a sexual health check with each new partner, or every few months if you are having sex. Treat it like the dentist.',
    },
  },
  // ---------------------------------------------------------------- dating
  'dating/dates': {
    opener: [
      'Dating apps are a normal way to meet people. A few habits keep them fun: take your time, check people are real, and keep your own way home.',
    ],
    sections: [
      {
        heading: 'Spotting a fake profile',
        table: {
          head: ['What you notice', 'What it might mean'],
          rows: [
            ['A few photos, all very polished', 'They may be someone else\'s. A reverse image search can show where they came from.'],
            ['Never able to video call', 'The most common sign of a catfish. A real person can manage a two-minute call.'],
            ['"I love you" within days', 'Love-bombing. Real feelings take time to grow.'],
            ['Asks for money, gift cards or crypto', 'A romance scam, every time. Stop, and report the profile.'],
            ['Wants to leave the app straight away', 'Apps can ban scammers; private chats cannot. Stay on the app until you have met.'],
          ],
        },
      },
      {
        heading: 'Before a first date',
        items: [
          'Video call first, so you know they are who they say they are.',
          'Meet somewhere public and busy, in the daytime if you can.',
          'Tell a friend who you are meeting, where, and when to expect a message.',
          'Get there and home under your own steam.',
          'Keep your drink with you, and leave whenever you want. You owe nobody the rest of the evening.',
        ],
      },
    ],
    habit: {
      name: 'The friend text',
      text: 'Before any first meet-up, text a friend who, where and when, and agree a time to check in.',
    },
  },
  // ---------------------------------------------------------------- online
  'online/location': {
    opener: [
      'Snapchat feels private because messages disappear. But screenshots, screen recordings and location sharing mean that what you send, and where you are, can last.',
    ],
    sections: [
      {
        heading: 'Myths and facts',
        table: {
          head: ['Myth', 'Fact'],
          rows: [
            ['Snaps disappear, so they are safe', 'Anyone can screenshot, save it in chat, or film it with another phone. Assume it can last.'],
            ['Only my friends can see me on the map', 'Check who your "friends" are. People you have never met could see where you live, study and sleep.'],
            ['Breaking a streak means I don\'t care', 'Streaks are designed to bring you back every day. A friendship is not a number.'],
            ['Quick Add only suggests people I know', 'It suggests people with friends in common, including strangers who have added lots of people your age.'],
          ],
        },
      },
      {
        heading: 'Your two-minute settings check',
        ordered: true,
        items: [
          'Map: who can see my location? Ghost Mode, or a few close friends only.',
          'Contact: only friends can message or call me.',
          'Friends: I have removed anyone I have never met in real life.',
          'Quick Add: I am not suggested to strangers.',
        ],
        after: 'Settings move around after updates, so look again every few months.',
      },
    ],
    habit: {
      name: 'Map check',
      text: 'Open your map settings and check exactly who can see where you are. Ghost Mode, or close friends only.',
    },
  },
  'online/nudes': {
    opener: [
      'You never owe anyone a picture. If one is shared or used against you, it is not your fault, and help works.',
    ],
    sections: [
      {
        maxAge: 15,
        heading: 'What the law says, under 18',
        points: [
          { term: 'Making or sending one.', text: 'Taking or sending a nude of anyone under 18 is illegal, even of yourself, and even if everyone agreed.' },
          { term: 'Keeping or forwarding one.', text: 'Saving or passing on a sexual image of someone under 18 is a crime, even if someone else made it, and even if it is fake.' },
          { term: 'Asking for help.', text: 'If an image of you has been shared, telling an adult, the school or the police will not get you into trouble. They will help.' },
        ],
      },
      {
        maxAge: 15,
        heading: 'If it happens',
        items: [
          "Don't forward, save or screenshot the image.",
          "Tell a trusted adult, or your school's designated safeguarding lead.",
          'Use Report Remove, from Childline and the Internet Watch Foundation, to get images of yourself taken down.',
          "If someone is threatening you, stop replying, keep the evidence and don't pay.",
        ],
      },
      {
        minAge: 16,
        heading: 'What the law says',
        text: 'In England and Wales:',
        points: [
          {
            term: 'Under 18.',
            text: 'Making, sending, asking for or keeping a sexual image of anyone under 18 is illegal, even of yourself, and even if everyone agreed. Between young people, the police usually focus on keeping everyone safe.',
          },
          {
            term: 'Sharing without consent.',
            text: 'Sharing, or threatening to share, an intimate image of anyone without their consent is a crime, at any age. That includes fake images made to look real.',
          },
          {
            term: 'Pictures nobody asked for.',
            text: 'Sending a picture of genitals to someone who did not ask for it can be cyberflashing, a crime since 2024.',
          },
        ],
      },
      {
        minAge: 16,
        heading: 'If someone threatens to share your images',
        points: [
          { term: "Don't pay.", text: 'Paying rarely ends it. Blackmailers usually come back for more.' },
          { term: 'Stop replying.', text: "Block them, but don't delete the chat yet." },
          { term: 'Keep the evidence.', text: 'Screenshot the messages, their profile and any payment details they gave.' },
          {
            term: 'Get it taken down.',
            text: 'Under 18: Report Remove, from Childline and the Internet Watch Foundation. 18 or over: StopNCII.org and the Revenge Porn Helpline.',
          },
          { term: 'Tell someone.', text: 'A trusted adult, the police, or CEOP if you are under 18. You will not be in trouble.' },
        ],
      },
    ],
    habit: { name: 'Your no, ready', text: 'Choose a line now for when someone asks, such as "Not my thing", so you never have to find one under pressure.' },
  },
  'online/feeds': {
    opener: [
      'Feeds are built to keep you scrolling, and anger and envy keep people scrolling longest. You can choose what you feed yourself.',
    ],
    sections: [
      {
        heading: 'What the feed shows you, and what you can do',
        table: {
          head: ['It shows you', 'Try this'],
          rows: [
            ['Bodies, money and lives that look effortless', 'It is edited and chosen. Unfollow accounts that leave you feeling worse.'],
            ['Influencers saying women are worth less, or men must dominate', 'Outrage is how they earn. Ask who profits, then mute or scroll past.'],
            ['A pile-on, everyone attacking one person', "Don't add to it. A report, or a private message of support, does more."],
            ['More of whatever you lingered on', 'Tap "Not interested", and reset your feed when it turns dark.'],
          ],
        },
      },
      {
        heading: 'Time for a break? A quick check',
        ordered: true,
        items: [
          'I reach for my phone without deciding to.',
          'I feel worse about my body, money or life after scrolling.',
          'I lose sleep to it.',
          'I feel angry or anxious most times I open the app.',
        ],
        after: 'If two or more are true, try one change this week, such as the phone out of the bedroom, or a time limit on one app.',
      },
    ],
    habit: {
      name: 'One unfollow a day',
      text: 'Each day, unfollow or mute one account that leaves you feeling worse, and notice how your feed changes.',
    },
  },
  // ---------------------------------------------------------------- respect
  'respect/harassment': {
    opener: [
      'Noticing that someone is attractive is normal. What you do next is a choice, and that choice is what this module trains.',
      'In a UK survey, over 70% of women said they had been sexually harassed in public. So a stare or comment that feels harmless to you can feel like a threat to her, because she can\'t know what you\'ll do next.',
    ],
    sections: [
      {
        heading: 'Behaviours that cross the line',
        items: [
          'Staring, or looking her up and down.',
          'Comments about her body, even "compliments" from a stranger.',
          'Whistling, beeping or calling out.',
          'Following, or not taking the hint when she moves away.',
          "Sending sexual images she didn't ask for, which is a criminal offence in England and Wales.",
          'Sexual jokes or comments at work, which can be unlawful harassment under the Equality Act 2010.',
        ],
      },
      {
        heading: 'What to do instead',
        points: [
          { term: 'The second-look rule.', text: "Notice, then look away. Don't keep looking, comment or follow." },
          {
            term: 'Talk to the person, not the body.',
            text: "If you're in a natural conversation, ask about her interests, work or opinions, and listen.",
          },
          { term: 'Give space.', text: 'On a quiet street at night, cross over or let her walk ahead.' },
        ],
      },
    ],
    habit: {
      name: 'The people check',
      text: "Each time you notice someone's body, deliberately notice one thing about them as a person instead, such as what they're doing, saying or carrying.",
    },
  },
  'respect/mates': {
    opener: [
      'Most people in the group are uncomfortable too. Someone just has to say it first.',
    ],
    sections: [
      {
        heading: 'Four ways to step in',
        points: [
          { term: 'Direct.', text: '"Not cool, mate."' },
          { term: 'Distract.', text: 'Change the subject, or interrupt the moment.' },
          { term: 'Delegate.', text: 'Get help from staff, security or a friend.' },
          { term: 'Delay.', text: 'Check in with the person affected afterwards.' },
        ],
      },
    ],
    habit: { name: 'One short line', text: 'Choose the line you would actually say, such as "Mate, leave it", and use it the next time a joke goes too far.' },
  },
  // ---------------------------------------------------------------- porn (16+)
  'porn/reality': {
    opener: [
      'For many people, porn was their first picture of sex, often from around age 13. It shows very little of how real sex and real consent work.',
    ],
    sections: [
      {
        heading: 'Porn and real life',
        table: {
          head: ['In porn', 'In real life'],
          rows: [
            ['Scripted, edited and performed for a camera.', 'Unscripted, between two people who both matter.'],
            ['Consent is agreed off camera, so you never see anyone asking.', 'Asking and checking in are part of it, all the way through.'],
            ['Everyone always wants everything, instantly.', 'People have moods, limits and the right to stop.'],
            [
              'Rough or degrading acts are shown as normal and welcome.',
              "Many people don't want them. Non-fatal strangulation, often called choking, is a specific crime in England and Wales, and it can kill.",
            ],
            ['Bodies, stamina and reactions are selected and exaggerated.', 'Real bodies vary, and real reactions are quieter and mixed.'],
          ],
        },
      },
      {
        heading: 'Points to remember',
        points: [
          { term: 'Porn is a performance, not a guide.', text: 'Like an action film: entertaining to some, but not how things work.' },
          {
            term: 'Watch for its scripts in your head.',
            text: "If you expect women to want what porn shows, ask. Don't assume.",
          },
          {
            term: 'Content involving anyone under 18, or anyone not consenting, is illegal and harmful.',
            text: "If you've seen or sought it out, stop, and contact Stop It Now (in the help list below). They're confidential and there to help you stop.",
          },
        ],
      },
    ],
    habit: {
      name: 'Notice the script',
      text: 'When a thought about sex comes from porn, label it "porn script" and ask what the real person in front of you might actually want.',
    },
  },
  'porn/habits': {
    opener: [
      'Habits change through small, repeated actions, not willpower or guilt. These steps draw on acceptance and commitment therapy (ACT), which showed promising results in a small trial, and on standard habit-change practice.',
    ],
    sections: [
      {
        heading: 'A self-check, not a diagnosis',
        ordered: true,
        items: [
          "Have I tried to cut down and found I couldn't?",
          'Am I spending more time on it than I mean to?',
          'Do I need more extreme content to feel the same?',
          'Do I use it mainly to cope with stress, boredom or loneliness?',
          'Is it hurting my sleep, work, money or relationships?',
          'Am I hiding it, or lying about it?',
        ],
        after: 'If several of these are true, or one is causing real harm, start with the steps on the next card, and use the help list.',
      },
      {
        heading: 'When it becomes a problem',
        text: 'The World Health Organization describes compulsive sexual behaviour disorder as a persistent failure to control intense, repetitive sexual urges over a long period, usually six months or more, causing marked distress or harm to daily life. Feeling guilty about porn is not, on its own, a sign of addiction.',
      },
      {
        heading: 'Eight steps',
        ordered: true,
        points: [
          {
            term: 'Write your reason.',
            text: 'In your own words, write why you want to change, such as the partner you want to be or how you want to feel. Read it when urges hit.',
          },
          {
            term: 'Know your triggers.',
            text: 'Track when urges come for a week. Common ones are being bored, stressed, lonely, tired, alone with your phone late at night, or after a bad day.',
          },
          {
            term: 'Make it harder.',
            text: 'Use content blockers, keep your phone out of the bedroom, and delete apps and accounts that lead you there.',
          },
          {
            term: 'Ride the urge.',
            text: 'Notice it, name it ("this is an urge"), and let it rise and fall without acting on it. Urges peak and pass, and each one you ride makes the next easier.',
          },
          {
            term: 'Have a swap ready.',
            text: 'Pick something you can do straight away: a walk, push-ups, a shower, calling a friend, or leaving the room.',
          },
          {
            term: 'Treat slips as information.',
            text: "A slip doesn't wipe out your progress. Ask what triggered it and adjust your plan, without beating yourself up.",
          },
          { term: 'Tell someone you trust.', text: 'A friend, partner, mentor or counsellor makes it easier to keep going.' },
          {
            term: 'Get professional help if you need it.',
            text: "If you've tried and can't cut down, if it's harming your life, or if it's tied to low mood, anxiety or loneliness. The help list below says where to start.",
          },
        ],
      },
    ],
    habit: {
      name: 'Your plan',
      text: 'Write down one trigger, one barrier, one swap and one person you will tell. Keep it somewhere private, such as a note on your phone.',
    },
  },
  'porn/sites': {
    opener: [
      'Since July 2025, UK sites and apps that allow porn must check that users are 18 or over. The checks exist because porn is not made for under-18s, and they have changed what is safe to click.',
    ],
    sections: [
      {
        heading: 'Real checks and fake ones',
        table: {
          head: ['What you see', 'What to know'],
          rows: [
            ['A face scan or ID check on a big, well-known site', 'This is how the law is meant to work. Read what the checking company keeps before you agree.'],
            ['A pop-up asking for card details to "prove your age"', 'Often a scam. A card number typed into an unknown site can be used to take money.'],
            ['A link promising "no checks"', 'Sites that skip the checks skip other rules too, on content, scams and malware.'],
            ['A warning that your device is infected, with a number to call', 'A scam. Close the tab. Never call the number or pay.'],
          ],
        },
      },
      {
        heading: 'Content that should never exist',
        points: [
          {
            term: 'Anyone who looks under 18.',
            text: "Close it, and report the link to the Internet Watch Foundation. You can do it anonymously. Don't download or share it, even to report it.",
          },
          {
            term: 'Anyone who did not agree.',
            text: 'Hidden cameras, leaked videos and revenge porn. Watching and sharing them adds to real harm. Report them to the site.',
          },
          {
            term: 'Fake nudes of real people.',
            text: 'Deepfakes made without consent hurt real people, and sharing them is a crime.',
          },
        ],
      },
    ],
    habit: {
      name: 'Close the tab',
      text: 'If a site asks for card details, says your device is infected, or shows anything that looks non-consensual or underage: close it, and report what should never exist.',
    },
  },
  // ---------------------------------------------------------------- career
  'work-tests/tests': {
    opener: [
      'Many employers now use online tests before an interview, and each kind looks for something different.',
      'Knowing which kind you face, and reading its instructions, matters more than any trick.',
    ],
    sections: [
      {
        heading: 'The common kinds',
        table: {
          head: ['Test', 'What it looks for'],
          rows: [
            ['Work style questionnaire', "How you like to work, compared with the job and the employer's values. There are no right answers."],
            ['Situational judgement test', 'What you would do in realistic situations at work. You pick, rank or rate the answers.'],
            ['Numerical reasoning', 'Reading tables and charts accurately, usually against the clock.'],
            ['Verbal reasoning', 'Reading a passage and judging what follows from it: true, false or cannot say.'],
            ['In-tray exercise', 'How you prioritise a busy inbox in a set time.'],
            ['Recorded video interview', 'How you answer questions on camera, without a live interviewer.'],
            ['Game-based assessment', 'How you respond in short games. Being rested and calm helps more than practice.'],
          ],
        },
      },
      {
        heading: 'Your rights, and playing fair',
        points: [
          { term: 'Adjustments.', text: 'If you are disabled, which can include dyslexia, ADHD or autism, you can ask for reasonable adjustments, such as extra time. Ask before you start.' },
          { term: 'Honest practice.', text: 'Practise with honest material. Leaked or bought questions break the test rules and can cost you the job.' },
          { term: 'Not a mark scheme.', text: "Every employer scores its tests in its own way. Good Call's questions are its own, and are not linked to any employer." },
        ],
      },
    ],
    habit: { name: 'Read the guide first', text: "Before your next test, find the employer's or test provider's own guide, and try its practice questions." },
  },
};

export const lessonOf = (set: string, topic: string): Lesson | undefined => lessons[`${set}/${topic}`];
