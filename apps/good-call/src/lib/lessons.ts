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
  'earning/gurus': {
    opener: ['Nobody hides a secret by making adverts about it.', 'Some people who teach money online know a lot. Many earn more from teaching it than from doing it. You can find out which, before you pay.'],
    sections: [
      {
        heading: 'What you see, and what it does',
        table: {
          head: ['What you see', 'What it does'],
          rows: [
            ['Cars, hotels and watches', "Makes you want the life, so you don't ask about the business. All three can be rented by the hour."],
            ['"I was broke, just like you"', 'Makes them feel like a friend. Friends don\'t charge £1,997.'],
            ['"Only 12 places left"', 'Rushes you. A video can have any number of places.'],
            ['"It\'s not for everyone"', 'Makes you want to prove that it is for you.'],
            ['"If it didn\'t work, you didn\'t work"', 'Makes it your fault, so that nobody asks for a refund.'],
          ],
        },
      },
      {
        heading: 'Before you pay anyone to teach you',
        items: ['Can I find the business they made their money from?', 'Have I searched their name with "refund" and "complaint"?', 'Could I learn most of this for free?', 'Have I waited a week, and asked somebody who gains nothing?'],
        ordered: true,
        after: 'Good teachers pass this easily. They will still be there next week, too.',
      },
    ],
    habit: { name: 'The one-week wait', text: "When someone sells me a way to make money, I'll wait a week, and search for their name with the word refund." },
  },
  'earning/trading': {
    opener: ['Day trading is buying and selling within the same day, to make money from small changes in price.', 'You see the winners, because the losers don\'t post.'],
    sections: [
      {
        heading: 'What the research found',
        points: [
          { term: 'Taiwan.', text: 'Researchers looked at every day trader there over 15 years. Fewer than 1 in 100 could be relied on to make money after costs.' },
          { term: 'Brazil.', text: 'Of the people who kept at it for 300 days or more, 97% lost money. Fewer than 1 in 100 earned more than a bank clerk.' },
          { term: 'Practice.', text: "In Brazil, they didn't get better with time. That is the opposite of what people selling lessons tell you." },
        ],
      },
      {
        heading: 'Words that sound like a job',
        table: {
          head: ['They call it', 'What it often is'],
          rows: [
            ['Signals', 'Paying somebody to tell you what to buy. They earn, whether you do or not.'],
            ['Copy trading', 'Your money does what a stranger does. You lose when they do.'],
            ['A funded account', 'Paying a fee to take a test. If you fail, you pay again.'],
            ['Leverage', 'Betting with borrowed money. You can lose all of yours in minutes.'],
          ],
        },
        after: 'In the UK, firms that sell some of these have to say how many of their customers lose money. Look for the number on their website.',
      },
      {
        heading: "Isn't investing the same?",
        text: 'No. Investing is putting money into lots of companies, or a fund that does it for you, and leaving it for years. It can still go down. It suits money you won\'t need for a long time, after any expensive debt is paid and you have some savings. In the UK you need to be 18 to open an account of your own.',
      },
    ],
    habit: { name: 'Who is still ahead?', text: "When someone shows me a win, I'll ask how they've done over the last two years, losses too." },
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
  'respect/bullying': {
    opener: [
      'Bullying is hurting someone on purpose, usually again and again, when it is hard for them to make it stop.',
      'It is never the fault of the person it happens to, and nobody has to sort it out alone.',
    ],
    sections: [
      {
        heading: 'It can look like',
        points: [
          { term: 'Words.', text: 'Names, threats, or jokes about how someone looks or who they are.' },
          { term: 'Leaving out.', text: 'Moving away, going quiet, or a chat that is about them and doesn\'t have them in it.' },
          { term: 'Hands.', text: 'Pushing, hitting, or taking and breaking their things.' },
          { term: 'Online.', text: 'Messages, posts and pictures that follow them home.' },
        ],
      },
      {
        heading: 'How to tell someone',
        items: [
          'Say it plainly: "I\'m being bullied, and I need help to make it stop."',
          'Write down what happened, when, and who saw it.',
          'Keep the messages. Don\'t delete them.',
          'Ask what will happen next, and when you will talk again.',
        ],
        after: 'If you can\'t say it out loud, show them the list.',
      },
      {
        heading: 'When it is a crime',
        text: 'In the UK, some bullying is against the law: hitting, stealing, threats, harassment, and attacks on someone for their race, religion, disability or who they love. The police can help with those. If anyone is in danger now, call 999.',
      },
    ],
    habit: { name: 'One name', text: 'Decide which adult you would tell, now, while nothing is wrong. Then it is one thing less to work out on a bad day.' },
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
  // ---------------------------------------------------------------- media (13+)
  // How to check what you see, from Ofcom, Full Fact, Stanford, the ASA and the CMA.
  'facts/sources': {
    opener: ['The person telling you decides what you hear.', "So before you ask what a page says, find out whose it is. It takes a minute, and you don't need to be an expert."],
    sections: [
      {
        heading: 'Three questions fact-checkers ask',
        points: [
          { term: 'Who is behind it?', text: 'Search for their name, not the name of the story.' },
          { term: "What's the evidence?", text: 'A study, a document or a named person. "Experts say" is none of these.' },
          { term: 'What do others say?', text: 'If it is true and it matters, somebody else will have it too.' },
        ],
      },
      {
        heading: 'What proves nothing',
        table: {
          head: ['It has', "That doesn't mean"],
          rows: [
            ['An address ending in .org', "It's a charity. Anyone can buy one."],
            ['A smart design, or a famous logo', "It's official. Both can be copied in minutes."],
            ['The top spot in a search', "It's the best. It may be paid for."],
            ['A lot of followers', "It's right. Followers can be bought too."],
          ],
        },
      },
    ],
    habit: { name: 'Open a new tab', text: "When a page is new to me, I'll leave it and search for who runs it before I read on." },
  },
  'facts/sharing': {
    opener: ['Sharing is publishing. You are the newsroom now.', "Most people who pass on something false didn't mean to. They were quick, or angry, or trying to help."],
    sections: [
      {
        heading: 'Stop for a second if it',
        items: ['Makes you furious, or delighted.', 'Is happening right now, and nobody official has said so.', 'Asks you to share it.', 'Has no name, no date and no link.'],
      },
      {
        heading: 'If you got it wrong',
        points: [
          { term: 'Take it down.', text: 'So that it goes no further.' },
          { term: 'Say so.', text: "One line in the same place: \"This wasn't true. Sorry, I should have checked.\"" },
          { term: 'Leave it there.', text: 'Everyone does it sooner or later. Putting it right is what counts.' },
        ],
      },
    ],
    habit: { name: 'Is it true?', text: "When my thumb is on Share, I'll ask myself one thing first: is this true?" },
  },
  'facts/numbers': {
    opener: ['A number can be right, and still give you the wrong idea.', "You don't need to be good at maths. You need to know what to ask."],
    sections: [
      {
        heading: 'What to ask',
        table: {
          head: ['You see', 'Ask'],
          rows: [
            ['"Doubles your risk"', 'From what, to what?'],
            ['"9 out of 10 agree"', 'How many people, and who picked them?'],
            ['A bar twice as tall', 'Where do the numbers on the side start?'],
            ['"People who do this are happier"', 'Could something else be behind both?'],
            ['"The average is £35,000"', 'Is that the middle person, or has one rich one pulled it up?'],
          ],
        },
      },
      {
        heading: 'Make it into people',
        text: 'Picture 1,000 people in a hall. If 2 of them would get ill, and the risk doubles, now it is 4, and the other 996 are fine. If 200 of them would, and it doubles, it is 400. That is worth changing your plans for.',
      },
    ],
    habit: { name: 'Out of how many?', text: "When a number surprises me, I'll ask: out of how many?" },
  },
  'facts/theories': {
    opener: ['Some real plots have been uncovered. Most of the ones in your feed never will be, because there was no plot.', "Wanting to know the truth is a good thing. It's how you go about it that keeps you safe from bad ideas."],
    sections: [
      {
        heading: 'Healthy doubt, or a trap?',
        table: {
          head: ['Healthy doubt', 'A conspiracy theory'],
          rows: [
            ['Asks what the evidence is', 'Says the lack of evidence proves it was hidden'],
            ['Doubts its own side too', 'Doubts everyone except the video'],
            ['Changes its mind', 'Turns every fact into part of the plot'],
            ['Leaves room for mistakes and bad luck', 'Says nothing ever happens by accident'],
          ],
        },
      },
      {
        heading: 'If it is someone you love',
        points: [
          { term: 'Ask first.', text: 'How did you come across it? What worries you about it?' },
          { term: 'Look for what is real in it.', text: 'There is often a true worry underneath: money, health, not being listened to.' },
          { term: 'Do it in private.', text: 'Few people change their mind in front of a crowd.' },
          { term: 'Stay in touch.', text: 'It can take months. Keep the door open.' },
        ],
      },
    ],
    habit: { name: 'What would change my mind?', text: "When I'm sure of something, I'll ask what would prove me wrong. If there's nothing, I'll be careful with it." },
  },
  'machines/prompts': {
    opener: ["Asking AI for something is like asking a stranger who's keen to help and knows nothing about you.", 'What you leave out, it makes up.'],
    sections: [
      {
        heading: 'Four things to tell it',
        points: [
          { term: 'Who it is for.', text: '"My little brother, who is eight."' },
          { term: 'What it has to do.', text: '"Help him to understand why we have winter."' },
          { term: 'How long, and what kind.', text: '"Five short sentences, with no long words."' },
          { term: 'What it should be like.', text: 'Paste in one you liked, and say "like this".' },
        ],
      },
      {
        heading: 'If it still isn\'t right',
        table: {
          head: ["What's wrong", 'What to say'],
          rows: [
            ['Too long', '"Say that in three sentences."'],
            ['Too hard', '"Explain it to someone who has never heard of it."'],
            ['Too plain', '"Give me five very different ideas."'],
            ['It keeps guessing', '"Ask me five questions before you start."'],
            ['It always agrees', '"What would someone who disagrees say?"'],
          ],
        },
        after: 'The first answer is a first draft. Most of the good part comes from what you say next.',
      },
    ],
    habit: { name: 'Who and what for', text: "Before I ask AI for something, I'll say who it's for and what it has to do." },
  },
  'machines/everyday': {
    opener: ['AI is at its best on dull jobs that you can check in a minute.', "You don't need to be good with computers. You need to know which jobs to give it."],
    sections: [
      {
        heading: 'Jobs to give it',
        table: {
          head: ['You have', 'Ask for'],
          rows: [
            ['A long letter or a page of rules', 'The same thing in plain words, with every date and amount listed.'],
            ['Messy notes', 'A tidy list of who is doing what, and by when.'],
            ['Food to use up', 'Three meals, and what you would need to buy.'],
            ['A talk or an interview', 'Ten questions they might ask, one at a time.'],
            ['Something you have to learn', 'A quiz on it, that waits for your answer before it tells you.'],
            ['A big job', 'The first step, small enough for ten minutes.'],
          ],
        },
      },
      {
        heading: 'Is this one worth it?',
        items: ['Will I do this again next week?', 'Can I check the answer faster than I could do the job?', "Would a mistake be annoying, and not dangerous?"],
        ordered: true,
        after: 'Three yeses, and it will save you time. If not, do it yourself.',
      },
    ],
    habit: { name: 'One dull job', text: "This week, I'll give AI one dull job that I do every week, and check what it gives me." },
  },
  'machines/limits': {
    opener: ['The best people with AI know when to close it.', 'In one study, 758 business consultants used it at work. On the jobs it was good at, they were faster and better. On one that it was bad at, they got it wrong more often than people without it.'],
    sections: [
      {
        heading: 'Keep these for yourself',
        points: [
          { term: 'Words that should be yours.', text: 'Sorry, thank you, I miss you. They count because you found them.' },
          { term: 'Learning something.', text: 'If it does the hard part, it gets the practice, and you don\'t.' },
          { term: 'Deciding about a person.', text: 'Who gets a job, a place or a second chance needs someone who can say why.' },
          { term: 'Anything dangerous to get wrong.', text: 'Medicine, allergies, electrics, the law. Ask someone who answers for it.' },
          { term: 'Other people\'s secrets.', text: 'What you paste in may be kept. It isn\'t yours to give.' },
        ],
      },
      {
        heading: 'Three questions before you start',
        items: ["Do I want the result, or do I need to be able to do it?", 'Could I tell if it was wrong?', 'Who gets hurt if it is?'],
      },
    ],
    habit: { name: 'First, without it', text: "When I'm learning something, I'll try it on my own before I ask AI." },
  },

  'machines/answers': {
    opener: ['A chatbot always has an answer. That is not the same as knowing.', 'It writes what is likely to come next. It is often right, and it sounds the same when it isn\'t.'],
    sections: [
      {
        heading: 'When to check',
        table: {
          head: ["You're asking for", 'So'],
          rows: [
            ['Ideas, a quiz, a plan, plain words', 'Use it. Nothing much rides on it being perfect.'],
            ['A fact, a date, a quote', 'Find it in one other place before you use it.'],
            ['The news', 'Open the story itself.'],
            ['Health, money or the law', 'Get it from someone who has to be right.'],
          ],
        },
      },
      {
        heading: 'Better ways to ask',
        items: ['"What could be wrong with that answer?"', '"What would someone who disagrees say?"', '"Which part of that are you least sure of?"'],
        after: "These get you a better answer. They don't replace checking.",
      },
    ],
    habit: { name: 'One other place', text: "Before I use a fact from a chatbot, I'll find it in one other place." },
  },
  'machines/pictures': {
    opener: ['Seeing used to be believing. Now anyone can make a photo of something that never happened.', 'The good news: you don\'t have to be able to tell by looking.'],
    sections: [
      {
        heading: 'Ask about it, not at it',
        points: [
          { term: 'Who took it?', text: 'A real photo has a person behind it, with a name.' },
          { term: 'Where else is it?', text: 'Put it into an image search, such as Google Lens or TinEye. See when it first turned up.' },
          { term: 'Who else saw it?', text: 'If a shark swam down a high street, there would be a hundred videos.' },
        ],
      },
      {
        heading: 'If it is of someone you know',
        text: "It's their face, so it's their choice. Ask before you make one, ask again before you share it, and say it was made with AI.",
        after: "If someone has made one of you that upsets you, you don't have to put up with it. Tell an adult you trust, and report it to the app.",
      },
    ],
    habit: { name: 'Where is it from?', text: "When a picture amazes me, I'll look for where it came from before I show anyone." },
  },
  'machines/advice': {
    opener: ["It's awake at 3am, it never sighs, and it's free. No wonder people ask it about everything.", 'It can help you to think. It can\'t see you, know your country\'s rules, or answer for being wrong.'],
    sections: [
      {
        heading: 'Good for, not good for',
        table: {
          head: ['Good for', 'Not good for'],
          rows: [
            ['Working out what to ask a doctor', 'Being the doctor'],
            ['Putting a feeling into words', 'Being the only one who knows'],
            ['Finding out what a rule is called', 'Telling you if it covers you'],
            ['Practising a hard conversation', 'Having it for you'],
          ],
        },
      },
      {
        heading: 'Before you type it',
        items: ["Would I mind if a stranger read this?", 'Is it my secret, or somebody else\'s?', 'Can I ask without any names?'],
      },
    ],
    habit: { name: 'And one person', text: "When something is on my mind, I'll tell one person as well as the app." },
  },
  // ---------------------------------------------------------------- learning
  'learning/choosing': {
    opener: ["A skill is the one thing you can buy with time, and nobody can take it back.", 'The hard part is choosing one, and sticking with it for longer than a weekend.'],
    sections: [
      {
        heading: 'Is it worth your time?',
        points: [
          { term: 'Somebody needs it.', text: 'Look at ten jobs you would like. What do they all ask for?' },
          { term: 'You can start this week.', text: 'With what you have, for nothing or nearly nothing.' },
          { term: 'You like the boring part.', text: 'Every skill has one. If you can enjoy it, you will get good.' },
          { term: 'You can show it.', text: 'Something you made, fixed or wrote, that other people can see.' },
        ],
      },
      {
        heading: 'Start for free',
        table: {
          head: ['You want to learn', 'Somewhere to start'],
          rows: [
            ['Coding', 'CS50 from Harvard, or freeCodeCamp. Both are free.'],
            ['Using AI at work', "The UK government's AI Skills Boost. It is free for every adult."],
            ['Almost any subject', 'OpenLearn, from The Open University.'],
            ['A trade', 'An apprenticeship. They pay you to learn.'],
            ['English or maths', "Your local college. It is often free if you don't have a pass yet."],
          ],
        },
      },
    ],
    habit: { name: 'One month, one thing', text: "I'll pick one skill, do 20 minutes on most days for a month, and then decide." },
  },
  'learning/practice': {
    opener: ['Watching someone do it feels like learning. It is mostly watching.', "You get better at the edge of what you can do, where it's a bit uncomfortable."],
    sections: [
      {
        heading: 'What works',
        points: [
          { term: 'Short and often.', text: 'Twenty minutes on five days beats two hours on Sunday.' },
          { term: 'Without looking.', text: 'Close the video and try it. Getting it wrong shows you what to learn.' },
          { term: 'The hard bit only.', text: 'Find the part where you trip, and do that part ten times.' },
          { term: 'Someone else\'s eyes.', text: 'Ask for one thing to change. It is easier to say, and easier to hear.' },
        ],
      },
      {
        heading: 'When you are stuck',
        items: ['Say the problem out loud, as if to someone who has never seen it.', 'Make it smaller, until you find a part that works.', 'Leave it for an hour, or a night.', 'Ask someone. Say what you tried, and what happened.'],
        ordered: true,
      },
    ],
    habit: { name: 'Twenty minutes, no video', text: "On the days I practise, I'll try it first, and only look things up when I'm stuck." },
  },
  'learning/proof': {
    opener: ['If nobody gave you a certificate, show them what you made.', 'Some jobs need a qualification by law. Many others want to know that you can do it.'],
    sections: [
      {
        heading: 'Show one thing well',
        points: [
          { term: 'What was the problem?', text: '"My uncle kept losing bookings that came by text."' },
          { term: 'What did you do?', text: '"I made a page where people choose a time."' },
          { term: 'What changed?', text: '"He hasn\'t missed one since October."' },
        ],
      },
      {
        heading: 'What counts as proof',
        table: {
          head: ['It says', 'How much it tells them'],
          rows: [
            ['"Hard-working and creative"', 'Nothing. Everybody writes it.'],
            ['A badge for finishing', 'That you finished. Good to have, and a start.'],
            ['Something that you made', 'That you can do it. They can look at it.'],
            ['Something that somebody uses', 'That you can do it for other people. It is the best one.'],
          ],
        },
        after: 'Be honest about the limits. When big American companies stopped asking for a degree, a study found that very few more people without one got hired. Good work helps. Knowing someone who has seen it helps more.',
      },
    ],
    habit: { name: 'Keep the before and after', text: "When I make or fix something, I'll take a picture before and after, and write one line about it." },
  },

  // ---------------------------------------------------------------- building
  'building/planning': {
    opener: ['You can now make an app by describing it. So the skill is describing it.', 'Know who it is for, what they do first, and what you are leaving out.'],
    sections: [
      {
        heading: 'Before you type anything',
        items: ['Who is it for? One real person, with a name.', 'What do they want to get done?', 'What do they see first, and what do they press?', 'What am I leaving out of the first one?'],
        ordered: true,
        after: 'Draw it on paper. It takes five minutes, and it finds half of the problems.',
      },
      {
        heading: 'Say it so that it can be built',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['"Make a fitness app"', '"A page where I tap a button each day that I go for a run, and see how many days that makes."'],
            ['"Make it nice"', '"Big text, one button on each page, and it has to work on a small phone."'],
            ['"It\'s broken"', '"When I press Save, I expected a tick. Nothing happens."'],
            ['"Change the button"', '"Make the Save button blue. Don\'t change anything else."'],
          ],
        },
      },
    ],
    habit: { name: 'Draw it first', text: "Before I ask AI to build something, I'll draw the first screen on paper." },
  },
  'building/testing': {
    opener: ["AI will tell you it works. It can't see your screen.", 'Your job is to find out what breaks, before the people using it do.'],
    sections: [
      {
        heading: 'Try to break it',
        points: [
          { term: 'Type silly things.', text: 'Nothing at all, a minus number, a whole page of text, an emoji.' },
          { term: 'Do it in the wrong order.', text: 'Press Back. Press Save twice. Close it halfway through.' },
          { term: 'Use a bad phone.', text: 'Old, small, with slow internet and the text made bigger.' },
          { term: 'Watch somebody.', text: 'Say nothing. Write down where they stop.' },
        ],
      },
      {
        heading: 'Why AI can miss it',
        text: 'In 2025, a security company asked more than 100 AI models to write 80 pieces of code. In almost half of them, there was a security hole. The code usually ran, which is why nobody would notice.',
        after: "So don't make your own login, payments or password store. Use one made by people who do it for a living.",
      },
    ],
    habit: { name: 'Break it yourself', text: "Before I share anything I've made, I'll spend ten minutes trying to break it." },
  },
  'building/sharing': {
    opener: ['The moment you share a link, it belongs to people who will use it in ways you never thought of.', 'Ten minutes of checking first can save you a bad week.'],
    sections: [
      {
        heading: 'Before you share the link',
        items: ['Are there any keys or passwords in it?', "Am I asking for anything that I don't need?", 'Have I set a limit on what it can cost me?', 'Is every picture, song and logo mine, or free to use?', 'Can people tell me when something goes wrong?'],
        ordered: true,
      },
      {
        heading: 'Words you will meet',
        points: [
          { term: 'API key.', text: 'A password that lets your project use a paid service. Anyone who has it can spend your money.' },
          { term: 'Personal data.', text: 'Anything that points to a person: a name, an email, a photo. In the UK, the law says to take as little as you can and keep it safe.' },
          { term: 'Spending limit.', text: 'A setting that stops a service when it reaches the amount you chose.' },
        ],
      },
    ],
    habit: { name: 'Ask for less', text: "Every time I add a box for people to fill in, I'll ask if I really need it." },
  },

  // ---------------------------------------------------------------- driving
  'driving/learning': {
    opener: ['You can apply for a provisional licence at 15 years and 9 months, and drive a car from 17.', 'The rules here are for England, Scotland and Wales. Northern Ireland has its own.'],
    sections: [
      {
        heading: 'What it costs, and when',
        table: {
          head: ['Step', 'What to know'],
          rows: [
            ['Provisional licence', '£34 online at GOV.UK. From 15 years and 9 months.'],
            ['Theory test', '£23. From your 17th birthday, or 16 if you get the higher rate of PIP for getting around.'],
            ['Driving test', '£62 in the week. £75 in the evening or at the weekend.'],
          ],
        },
        after: 'Book each one on GOV.UK yourself. Other sites can charge more for the same thing.',
      },
      {
        heading: 'The theory test',
        points: [
          { term: 'Questions.', text: '50 of them, in 57 minutes. You need 43.' },
          { term: 'Hazard clips.', text: '14 short films of a road. Press when something starts to become a danger. You need 44 out of 75.' },
          { term: 'Both at once.', text: 'You have to pass the two together. Your pass lasts two years, so take your driving test before it runs out.' },
          { term: 'Extra help.', text: 'You can ask for more time, or to have it read to you, when you book.' },
        ],
      },
      {
        heading: 'What the free one is for',
        text: "GOV.UK has a free practice test, with real kinds of question. Our own games, Theory and Signs, are made from the Highway Code. We wrote the questions ourselves, so you won't meet the same ones in the test. That is the point: you have to know the rule, not the answer.",
      },
    ],
    habit: { name: 'Ten a day', text: "I'll do ten theory questions on the days I have a spare five minutes, and read up on the ones I miss." },
  },
  'driving/speed': {
    opener: ["You don't choose how long it takes to stop. You choose how fast you're going when you need to.", "It starts before you touch the brake. At 30 mph, you've gone two cars' lengths by the time you react."],
    sections: [
      {
        heading: 'How far it takes to stop',
        table: {
          head: ['At', 'On a dry road'],
          rows: [
            ['20 mph', '12 metres. Three cars.'],
            ['30 mph', '23 metres. Six cars.'],
            ['40 mph', '36 metres. Nine cars.'],
            ['60 mph', '73 metres. Eighteen cars.'],
            ['70 mph', '96 metres. Twenty-four cars.'],
          ],
        },
        after: "These are the Highway Code's typical distances. In the wet, at least double them. On ice, it can be ten times as far.",
      },
      {
        heading: 'Keep your gap',
        points: [
          { term: 'Dry.', text: 'Two seconds. Count from when the car in front passes a sign.' },
          { term: 'Wet.', text: 'Four seconds or more.' },
          { term: 'Ice.', text: 'Up to ten times as much. Better still, go another day.' },
        ],
      },
    ],
    habit: { name: 'Count to two', text: "When I'm in a car, I'll pick a sign and count the gap to the one in front." },
  },
  'driving/others': {
    opener: ['The person who can do the most harm has the most to look out for. It has been in the Highway Code since 2022.', 'A lorry looks out for a car, a car looks out for a bike, and a bike looks out for somebody walking.'],
    sections: [
      {
        heading: 'How much room?',
        table: {
          head: ['You are passing', 'Leave'],
          rows: [
            ['Someone on a bike', 'At least 1.5 metres, at up to 30 mph. More if you are going faster.'],
            ['A horse', 'At least 2 metres, at 10 mph or less. No horn.'],
            ['Someone walking in the road', 'At least 2 metres, and go slowly.'],
          ],
        },
      },
      {
        heading: 'If you are the one on foot or on a bike',
        points: [
          { term: 'Crossing a side road.', text: 'Drivers turning in should give way to you. Check that they have seen you.' },
          { term: 'In the dark.', text: 'A white light at the front of your bike, and a red one at the back. It is the law.' },
          { term: 'Near a lorry.', text: "If you can't see its mirrors, the driver can't see you. Don't go up the inside." },
          { term: 'Getting out of a car.', text: 'Open the door with your far hand, so that you turn and look.' },
        ],
      },
    ],
    habit: { name: 'The far hand', text: "Every time I get out of a car, I'll open the door with the hand that's furthest from it." },
  },
  'driving/focus': {
    opener: ["Most of driving is paying attention. Everything that takes it away counts, even if it's legal.", "You can help before you can drive. The person in the passenger seat changes how safe the car is."],
    sections: [
      {
        heading: 'What takes it away',
        points: [
          { term: 'A phone in your hand.', text: "Against the law, even at the lights. It's six points and a £200 fine." },
          { term: 'Hands-free.', text: 'Legal, and it still takes your mind off the road.' },
          { term: 'Drink.', text: 'Any amount makes you slower. Scotland has a lower limit than England and Wales.' },
          { term: 'Drugs, and some medicines.', text: 'Read the label, or ask a pharmacist.' },
          { term: 'Being tired.', text: "If you're sleepy, stop somewhere safe. On long drives, take 15 minutes every two hours." },
        ],
      },
      {
        heading: 'What to say from the passenger seat',
        items: ['"I\'ll read it to you."', '"Can we stop? I need the loo."', '"I feel sick. Could you slow down?"', '"I\'m going to get a lift with my dad."'],
        after: 'You don\'t have to win an argument. You only have to get home.',
      },
    ],
    habit: { name: 'Phone out of reach', text: "When I get in the front of a car, I'll offer to look after the driver's phone." },
  },
  'driving/breakdowns': {
    opener: ['When a car stops somewhere it shouldn\'t, the people matter and the car doesn\'t.', 'Know what to do before you need it, because you won\'t be able to think.'],
    sections: [
      {
        heading: 'If the car stops',
        items: ['Get as far left as you can, and put the hazard lights on.', 'Everyone gets out by the side that is furthest from the traffic.', 'Stand well back, behind a barrier if there is one.', 'Ring for help. On a motorway, the orange phones tell them where you are.'],
        ordered: true,
        after: "On a fast road, if you can't get out safely, stay in with your seat belts on, and ring 999.",
      },
      {
        heading: 'If someone is hurt',
        points: [
          { term: 'Keep it safe.', text: 'Hazard lights on. Ask people to turn off their engines, and not to smoke.' },
          { term: 'Ring 999.', text: 'Say where you are, and how many people are hurt.' },
          { term: 'Don\'t move them.', text: 'Only if they are in danger where they are. Leave a helmet on.' },
          { term: 'Stay.', text: 'Talk to them until help comes.' },
        ],
      },
    ],
    habit: { name: 'Where would we stand?', text: "Next time I'm on a motorway, I'll look for where we'd wait if the car stopped." },
  },
  'driving/solo': {
    opener: ['Passing means that you can drive safely. It doesn\'t mean that you\'re good at it yet.', 'As many as one new driver in five has some kind of crash in the first year. That gets better quickly, if you give it time.'],
    sections: [
      {
        heading: 'Your first two years',
        points: [
          { term: 'Six points, and it\'s gone.', text: 'You lose your licence, and have to pass both tests again.' },
          { term: 'A phone is six.', text: 'Once is enough.' },
          { term: 'No insurance is six to eight.', text: "Check that you're covered before you borrow anyone's car." },
        ],
      },
      {
        heading: 'Give yourself a softer start',
        table: {
          head: ['For a while', 'Because'],
          rows: [
            ['One friend, not four', 'More people in the car means less of your mind on the road.'],
            ['Home before midnight', 'The worst crashes with new drivers often happen between midnight and 6am.'],
            ['Everyone wears a belt', 'Nearly three in ten of the young drivers who die in crashes are not wearing one.'],
            ['One more lesson', 'Motorways, or the dark, with someone beside you who can teach.'],
          ],
        },
      },
    ],
    habit: { name: 'Belts first', text: "I won't start the engine until I've seen that everyone has a belt on." },
  },
  'influence/ads': {
    opener: ["Adverts used to have a jingle. Now they have your favourite creator's face.", "There's nothing wrong with being paid. You should be told, and told first."],
    sections: [
      {
        heading: 'What counts as an advert in the UK',
        table: {
          head: ['They got', 'So the post is'],
          rows: [
            ['Money', 'An advert'],
            ['The thing itself, free or on loan', 'An advert'],
            ['A trip, a meal or tickets', 'An advert'],
            ['A share of each sale from a code or a link', 'An advert'],
            ['Nothing. They bought it', 'A review'],
          ],
        },
        after: 'It should say "Ad" where you can see it straight away. "Gifted", "affiliate" or a thank you at the end isn\'t enough.',
      },
      {
        heading: 'If it isn\'t labelled',
        text: 'You can report it to the app. In the UK, you can also tell the Advertising Standards Authority, for free.',
      },
    ],
    habit: { name: 'What did they get?', text: "When someone I follow loves a product, I'll ask what they got for saying so." },
  },
  'influence/feeds': {
    opener: ['No two people have the same feed. Yours was made for you, by a machine, from what you did yesterday.', "That means you can change it, too."],
    sections: [
      {
        heading: 'What it learns from',
        items: ['What you watch, and how much of it.', 'What you watch twice.', 'What you like, save, share and comment on, even if the comment is angry.', 'What you skip, and what you say you\'re not interested in.'],
      },
      {
        heading: 'Teaching it something else',
        points: [
          { term: 'Turn things down.', text: 'Hold your finger on the video, or open its menu, and choose "Not interested".' },
          { term: 'Search for what you do like.', text: 'It notices that as well.' },
          { term: 'Start again.', text: 'Look in the settings for a way to reset what it recommends, or to clear your watch history.' },
        ],
      },
    ],
    habit: { name: 'Two a day', text: "Each day, I'll turn down two things in my feed that I don't want to see again." },
  },
  'influence/nudges': {
    opener: ['Apps and shops are designed. So are the parts that make you hurry, or forget, or feel bad.', 'Once you can name a trick, it loses most of its pull.'],
    sections: [
      {
        heading: 'Name the trick',
        table: {
          head: ['You see', "It's there to"],
          rows: [
            ['A clock counting down', 'Stop you thinking.'],
            ['"Only 2 left!" or "31 people are looking"', 'Make you scared of missing out.'],
            ['A box that is already ticked', 'Sell you something you didn\'t choose.'],
            ['A huge Yes and a tiny No', 'Make one answer easy, and the other one awkward.'],
            ['A free trial that wants your card', 'Count on you forgetting.'],
          ],
        },
      },
      {
        heading: 'Subscriptions in the UK',
        text: "For most that you start from 1 January 2027, the company has to remind you before a free trial turns into a payment. If you joined online, you must be able to leave online.",
        after: 'Older ones, and some kinds such as phone contracts, keep to the rules they had.',
      },
    ],
    habit: { name: 'Sleep on it', text: "If a shop tells me to hurry, I'll wait until tomorrow." },
  },
  'influence/reviews': {
    opener: ['Reviews are how strangers help each other. That is why people fake them.', 'You can still use them. Read them like a detective, not like a scoreboard.'],
    sections: [
      {
        heading: 'More likely to be real',
        items: ['It says what they used it for.', 'It has something good and something bad.', 'The dates are spread over months.', 'You find much the same on another site.'],
      },
      {
        heading: 'More likely to be fake',
        items: ['Lots of five stars in the same few days.', 'The same phrases, again and again.', 'All praise and no detail.', 'The review is about a different product.'],
        after: "In the UK, it's against the law to post fake reviews, or to hide that a review was paid for.",
      },
    ],
    habit: { name: 'Start in the middle', text: "Before I buy, I'll read three reviews with three stars." },
  },

  // ---------------------------------------------------------------- wellbeing (13+)
  // Everyday skills and where to get help, from NHS, WHO and St John Ambulance guidance.
  // Not treatment, and nothing here should be read as a diagnosis.
  'mind/stress': {
    opener: ['Stress is your body getting ready for something hard.', 'A little can help you. Too much, for too long, wears you out, and there are ways to turn it down.'],
    sections: [
      {
        heading: 'How it shows up',
        table: {
          head: ['Where', 'What you might notice'],
          rows: [
            ['Your body', 'Headaches, an upset stomach, a racing heart, or no appetite.'],
            ['Your mood', 'Snapping at people, feeling on edge or wanting to cry.'],
            ['Your head', 'Too many thoughts at once, and trouble concentrating.'],
            ['Your nights', 'Lying awake, or waking up tired.'],
          ],
        },
      },
      {
        heading: 'What takes the edge off',
        points: [
          { term: 'Control one thing.', text: 'Pick the part you can do something about, and do that.' },
          { term: 'Move.', text: "Being active won't make the problem go away. It clears your head enough to deal with it." },
          { term: 'Breathe slowly.', text: 'In for up to five, out for up to five, for five minutes. No need to force it.' },
          { term: 'Tell someone.', text: 'Saying it out loud often makes it smaller.' },
        ],
      },
    ],
    habit: { name: 'One small thing', text: 'When it all feels like too much, write it down, and do the smallest thing on the list first.' },
  },
  'mind/worry': {
    opener: ['A worry is your mind trying to keep you safe. Sometimes it won\'t stop.', "You can't always switch it off. You can choose what to do with it."],
    sections: [
      {
        heading: 'Ask one question',
        table: {
          head: ['Can I do something about it?', 'Then'],
          rows: [
            ['Yes, now', 'Do it, and let the worry go.'],
            ['Yes, but later', 'Write down what and when, then come back to today.'],
            ['No', "There's nothing to plan. Put your attention on something else, as many times as it takes."],
          ],
        },
      },
      {
        heading: 'If it turns into panic',
        items: ['Stay where you are, if you can.', 'Breathe slowly and deeply.', 'Remind yourself that it will pass. Most last between 5 and 20 minutes.'],
        after: "The first time, or if anything feels different, get it checked. For chest pain or trouble breathing that doesn't pass, call 999 or your country's emergency number.",
      },
    ],
    habit: { name: 'Worry time', text: 'Write worries down when they come, and give them ten minutes at the same time each day. Not in bed.' },
  },
  'mind/mood': {
    opener: ['Everyone has flat days. They say nothing bad about you.', "What matters is how long they last, and that you don't sit through them alone."],
    sections: [
      {
        heading: 'A low patch, or time for help?',
        table: {
          head: ['What you notice', 'What to do'],
          rows: [
            ['A few flat days', 'Keep to your meals, your sleep and one thing you enjoy. It often lifts.'],
            ['More than two weeks', 'See a GP, or ask someone to help you make an appointment.'],
            ["You can't cope, or can't keep up with your day", "Don't wait for two weeks. Get help now."],
            ["You don't feel safe", "Call 999 or go to A&E, or call your country's emergency number."],
          ],
        },
      },
      {
        heading: 'Small things that help',
        points: [
          { term: 'Start small.', text: "One thing today. Doing it often comes before feeling like it." },
          { term: 'Stay near people.', text: "You don't have to talk. Being in the same room counts." },
          { term: 'Leave out what makes it worse.', text: 'Alcohol, drugs and gambling can all pull a low mood lower.' },
        ],
      },
    ],
    habit: { name: 'One good thing', text: "Each evening, write down three things that went all right, or that you're glad of. Small ones count." },
  },
  'mind/thoughts': {
    opener: ['A thought can feel completely true, and still be wrong.', 'You can check it, the way you would check anything else.'],
    sections: [
      {
        heading: 'Catch it, check it, change it',
        items: ['Catch it: what exactly did I just think?', 'Check it: what is the evidence, for and against?', 'Change it: what would be fairer, and still true?'],
        ordered: true,
        after: 'It feels slow at first. With practice, it gets quicker.',
      },
      {
        heading: 'Four thoughts to look out for',
        table: {
          head: ['It sounds like', 'What it is doing'],
          rows: [
            ['"It\'s going to be a disaster"', 'Expecting the worst.'],
            ['"Yes, but that doesn\'t count"', 'Throwing away the good parts.'],
            ['"I always fail"', 'Turning one time into every time.'],
            ['"It\'s all my fault"', 'Blaming yourself for things you didn\'t control.'],
          ],
        },
      },
    ],
    habit: { name: 'The friend test', text: 'When you catch a harsh thought, ask what you would say to a friend who told you that. Then say it to yourself.' },
  },
  'body/sleep': {
    opener: ["You can't make yourself sleep. You can make it easy for sleep to come.", 'Most of what helps happens long before you get into bed.'],
    sections: [
      {
        heading: 'Through the day',
        points: [
          { term: 'Morning.', text: 'Get up at about the same time every day, weekends too.' },
          { term: 'Afternoon.', text: 'Move a bit, and leave out the coffee and energy drinks later on.' },
          { term: 'The hour before bed.', text: 'Put screens away, and do something quiet.' },
          { term: 'In bed.', text: "Dark, quiet and cool. If something is on your mind, write it down for tomorrow." },
        ],
      },
      {
        heading: "When you're lying awake",
        items: ["Don't fight it. Resting is still rest.", 'Still awake after about 20 minutes? Get up, and do something calm.', 'Go back to bed when you feel sleepy.'],
        after: "If bad sleep goes on for weeks, or makes your days hard, talk to a GP.",
      },
    ],
    habit: { name: 'The same alarm', text: 'Pick a time to get up, and keep within an hour of it every day, including Sunday.' },
  },
  'body/drugs': {
    opener: [
      'Fewer people do this than it seems.',
      'Here are the facts, what to say, and what to do if something goes wrong.',
    ],
    sections: [
      {
        heading: 'The facts',
        points: [
          { term: 'Vapes.', text: 'Less harmful than smoking, but not harmless. Nicotine is hard to stop, and the NHS says that nobody under 18 should vape.' },
          { term: 'Alcohol.', text: 'Drinking a lot, quickly, can poison you. It can also change what you agree to, and how safe you are.' },
          { term: 'Other drugs.', text: 'You can\'t know what is in them or how strong they are. Mixing them, or having them with alcohol, makes them more dangerous.' },
        ],
      },
      {
        heading: 'The law in the UK',
        items: ['It is illegal to sell vapes or alcohol to anyone under 18.', 'Having illegal drugs on you is a crime.', 'Giving or sharing them is a more serious one, even if no money changes hands.'],
      },
      {
        heading: 'If someone is in trouble',
        text: 'Call 999 if they won\'t wake up, can\'t breathe properly, have blue or grey lips, or are having a fit. Stay with them, and say what they took.',
      },
      {
        heading: 'If you want to stop',
        text: 'Talk to a GP, the school nurse, or FRANK on 0300 123 6600, day or night. You won\'t be the first person to ask.',
      },
    ],
    habit: { name: 'A line ready', text: 'Decide now what you would say if someone offered. "No thanks, I\'m good" is enough.' },
  },
  'body/moving': {
    opener: ["You don't have to be good at it for it to be good for you.", 'Moving helps your mood, your sleep and your concentration, whatever you look like doing it.'],
    sections: [
      {
        heading: 'It all counts',
        items: ['Walking somewhere instead of getting a lift', 'Dancing in your room', 'Carrying the shopping home', 'Stretching, or seated exercises', 'Kicking a ball about, badly'],
        after: 'If you have a condition or an injury, a doctor or physio can tell you what suits you.',
      },
      {
        heading: 'Making it stick',
        points: [
          { term: 'Too small to skip.', text: 'Five minutes that happen beat an hour that doesn\'t.' },
          { term: 'Join it to something.', text: 'After lunch, on the way home or while the kettle boils.' },
          { term: 'Take a friend.', text: "It's harder to cancel on someone else than on yourself." },
        ],
      },
    ],
    habit: { name: 'Ten minutes out', text: 'Go outside for ten minutes. If you want to carry on after that, carry on.' },
  },
  'talking/asking': {
    opener: ["Asking for help isn't giving up. It's how most people get through.", "You don't need to know what's wrong before you ask."],
    sections: [
      {
        heading: 'Words you can borrow',
        table: {
          head: ['If', 'You could say'],
          rows: [
            ["You don't know how to start", '"I haven\'t felt like myself lately. Can I talk to you?"'],
            ["Saying it is too hard", '"I\'ve written it down. Can you read it?"'],
            ['You only want them to listen', '"I don\'t need you to fix it. I just want to say it."'],
            ["You need them to do something", '"Can you help me make an appointment?"'],
          ],
        },
      },
      {
        heading: 'Who you can tell',
        points: [
          { term: 'Someone you know.', text: 'A parent, an aunt, a teacher, a coach or a friend\'s mum.' },
          { term: 'Someone trained.', text: 'A GP, a school nurse or a counsellor. You can bring a person with you.' },
          { term: 'Someone who never sees you.', text: "A helpline, by phone, text or chat. You don't have to give your name." },
        ],
      },
    ],
    habit: { name: 'Pick your person', text: "Choose one person you'd tell if things got hard, and save a helpline in your phone as well." },
  },
  'talking/friends': {
    opener: ["You don't have to fix a friend. You have to be there.", "And when you're worried that they're not safe, you have to tell someone."],
    sections: [
      {
        heading: 'What to look out for',
        items: ['They stop coming to things they used to like', "They seem very tired, sad or angry, and it doesn't lift", 'They stop answering, or only answer late at night', "They say things such as \"What's the point?\""],
        after: "None of these proves anything. They're a reason to ask.",
      },
      {
        heading: 'Three things to do',
        points: [
          { term: 'Say what you noticed.', text: '"You\'ve been quiet lately. How are you, really?"' },
          { term: 'Listen more than you talk.', text: "You don't need advice ready. \"That sounds really hard\" goes a long way." },
          { term: 'Help them to help.', text: '"Shall we tell someone together?" is easier than going alone.' },
        ],
        after: "If someone is in danger now, call 999 or your country's emergency number, and stay with them.",
      },
    ],
    habit: { name: 'Ask twice', text: 'When a friend says "I\'m fine" and you\'re not sure, ask once more: "How are you, really?"' },
  },
  'talking/loss': {
    opener: ["There's no right way to grieve, and no date to be finished by.", 'It might be a person, a pet, a home or a friendship. It can all hurt.'],
    sections: [
      {
        heading: 'All of this is normal',
        points: [
          { term: 'Feeling nothing.', text: 'Shock can make you numb, for days or longer.' },
          { term: 'Feeling angry.', text: 'At them, at doctors, at everyone who still has theirs.' },
          { term: 'Feeling fine.', text: 'Then not, ten minutes later. It comes in waves.' },
          { term: 'Feeling tired.', text: 'Grief is hard work, and it can wreck your sleep.' },
        ],
      },
      {
        heading: "If it's a friend",
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['"At least he had a long life"', '"I\'m so sorry. I liked him."'],
            ['"I know how you feel"', '"I can\'t imagine. I\'m here."'],
            ['"Let me know if you need anything"', '"I\'m bringing your homework round at five."'],
            ['Saying nothing', '"I don\'t know what to say."'],
          ],
        },
      },
    ],
    habit: { name: 'Say their name', text: 'If someone you know has lost a person, use that person\'s name when you talk about them. It\'s often what they miss hearing.' },
  },
  'aid/collapse': {
    opener: ["If someone's heart stops, what you do in the next few minutes matters more than anything else.", "You don't need to be trained. You need to start."],
    sections: [
      {
        heading: 'Look, then act',
        table: {
          head: ['What you see', 'What to do'],
          rows: [
            ["Won't wake, not breathing normally", 'Call 999 or 112 on speaker. Start chest compressions. Send someone for a defibrillator.'],
            ["Won't wake, but breathing normally", 'On their side, head tilted back. Call 999 or 112. Stay, and keep checking.'],
            ['Only gasping now and then', "Treat it as not breathing. It's common when a heart has just stopped."],
          ],
        },
      },
      {
        heading: 'Chest compressions',
        items: ['Put the heel of one hand on the centre of their chest, and your other hand on top.', 'Keep your arms straight, and push down 5 to 6 cm.', 'Let the chest come back up, then push again, about twice a second.', 'Keep going until help takes over, or the defibrillator tells you to stop.'],
        ordered: true,
        after: 'This is for adults. For a baby or a child, the method is different: the 999 call handler will tell you what to do. A first aid class is the best way to learn both.',
      },
    ],
    habit: { name: 'Find the box', text: 'Look for the nearest defibrillator to your school, your work and your home, so that you know where to send someone.' },
  },
  'aid/choking': {
    opener: ['If they can cough, let them cough.', "If they can't cough, speak or breathe, you have to help, and you can."],
    sections: [
      {
        heading: 'What to do, in order',
        items: ['Ask, "Are you choking?" If they can cough, tell them to keep going.', 'If not, lean them forward, and give up to five sharp blows between the shoulder blades.', 'Still stuck? Stand behind them, put your fist above their belly button, hold it with your other hand, and pull sharply in and up, up to five times.', "Still stuck? Call 999 or 112. Go back to five blows and five thrusts until help comes."],
        ordered: true,
        after: 'Check their mouth each time. If they pass out, start CPR.',
      },
      {
        heading: 'Good to know',
        points: [
          { term: 'Babies are different.', text: "Under one year old, use back blows and chest thrusts, never the belly. Learn it if you look after one." },
          { term: 'See a doctor afterwards.', text: 'Anyone who has had thrusts to the belly should be checked, even if they feel fine.' },
        ],
      },
    ],
    habit: { name: 'Say it out loud', text: 'Once a month, say the order to yourself: cough, five blows, five thrusts, call.' },
  },
  'aid/bleeding': {
    opener: ['With heavy bleeding, one thing matters most: press, and keep pressing.', "It's all right if you're scared. Your hands will still work."],
    sections: [
      {
        heading: 'What to do, in order',
        items: ['Press hard on the wound with a clean cloth. A T-shirt will do.', "If something is stuck in it, leave it there, and press on either side.", 'Get someone to call 999 or 112, or call on speaker.', 'If the cloth soaks through, change it for a new one, and press again.', 'Lay them down, raise their legs and keep them warm.'],
        ordered: true,
      },
      {
        heading: 'Signs of shock',
        table: {
          head: ['Look for', 'What it looks like'],
          rows: [
            ['Skin', 'Pale, cold and clammy. On darker skin, check inside the lips and the palms.'],
            ['Breathing', 'Fast and shallow.'],
            ['Behaviour', 'Restless, confused or very quiet.'],
          ],
        },
        after: "This kind of shock isn't about being surprised. It's an emergency: call 999 or 112.",
      },
    ],
    habit: { name: 'Know where it is', text: 'Find the first aid kit at home, at school or at work. If there isn\'t one, ask for one.' },
  },
  'aid/burns': {
    opener: ['Twenty minutes under cool running water. That is most of it.', "It feels far too long. It's the thing that makes the most difference."],
    sections: [
      {
        heading: 'What to do, in order',
        items: ['Move away from the heat.', 'Take off rings, watches and loose clothes near the burn. Leave anything that is stuck.', 'Hold it under cool running water for 20 minutes.', 'Lay cling film over it. Don\'t wrap it round.', 'Keep the rest of you warm.'],
        ordered: true,
      },
      {
        heading: 'Go to hospital, or call 999, if it is',
        items: ['Large or deep', 'On the face, or between the legs', 'From a chemical, or from electricity'],
        after: "Not sure? In the UK, call 111. No ice, no butter, no cream and no popping blisters.",
      },
    ],
    habit: { name: 'Handles in', text: 'When you cook, turn pan handles away from the edge. Hot drinks go in the middle of the table, too.' },
  },
  // ---------------------------------------------------------------- betting (13+)
  'earning/betting': {
    opener: ['Every bet, spin and mystery box is priced so that the company wins over time.', "That's not bad luck. It's how the sums are set up."],
    sections: [
      {
        heading: 'How it keeps you going',
        table: {
          head: ['What it does', 'Why it works'],
          rows: [
            ['A near miss', 'Almost winning feels like getting closer. It is still losing.'],
            ['Coins and gems', "Game money doesn't feel like real money, so it's easier to spend."],
            ['A small win', 'You remember the £5 you won, and forget the £20 before it.'],
            ['"Only two hours left"', 'It rushes you, the same way a scam does.'],
          ],
        },
        after: 'In 2026, about one in five 11 to 17 year olds in Great Britain said they had opened loot boxes with their own money.',
      },
      {
        heading: 'Signs it is taking over',
        items: ['Spending more than you can afford to lose', 'Betting more to win back what you lost', 'Borrowing or selling things to bet', 'Hiding it, or feeling guilty about it'],
        after: 'In the UK, you have to be 18 to bet. The National Gambling Helpline is free, day and night, for you or for anyone in your family: 0808 8020 133.',
      },
    ],
    habit: { name: 'Say it in pounds', text: 'Before you buy coins, gems or a box, say what it costs in real money, and what else that would buy.' },
  },
  // ---------------------------------------------------------------- routes (13+, 16+)
  'routes/choosing': {
    opener: ['There is no best route. There is one that suits you, for now.', 'You can change it later. Lots of people do.'],
    sections: [
      {
        heading: 'Four ways on',
        table: {
          head: ['Route', 'Good if you'],
          rows: [
            ['College or sixth form', 'Want to keep your options open, or need certain subjects.'],
            ['An apprenticeship', 'Want to learn by doing, and be paid while you do.'],
            ['University', 'Love a subject, or want a job that needs a degree.'],
            ['Work, or your own business', 'Want to start now, and learn as you go.'],
          ],
        },
        after: "In England, you have to stay in some kind of education or training until you're 18. Work counts if you study part-time too.",
      },
      {
        heading: 'Find out before you choose',
        items: ['Talk to one person who does it now.', 'Spend one day near it: a shift, a visit or an open day.', 'Look up what it pays, and what you need to get in.', 'Ask what people do two years afterwards.'],
        ordered: true,
      },
    ],
    habit: { name: 'One conversation', text: 'Ask someone what they do all day at work, and what they wish they had known at your age.' },
  },
  'routes/university': {
    opener: ["A degree is a lot of time and money. That's a reason to choose it well, not a reason to be scared of it.", 'This is about England. Fees and loans are different in Scotland, Wales, Northern Ireland and other countries.'],
    sections: [
      {
        heading: 'What to compare',
        points: [
          { term: 'The week.', text: 'How many hours are you taught, and by whom?' },
          { term: 'The marking.', text: 'Exams, essays or projects? Pick what you are good at.' },
          { term: 'The money.', text: 'Rent changes more from city to city than fees do.' },
          { term: 'Afterwards.', text: 'What are people from this degree doing 15 months later?' },
        ],
        after: 'Discover Uni, an official website, lets you compare degrees side by side.',
      },
      {
        heading: 'How the loan works',
        points: [
          { term: 'You pay when you earn enough.', text: '9% of what you earn above a set amount. Below it, you pay nothing.' },
          { term: 'It comes out of your pay.', text: "You don't have to send money, or worry about missing a payment." },
          { term: 'It ends.', text: "Whatever is left after a set number of years is written off." },
        ],
      },
    ],
    habit: { name: 'Three real questions', text: 'Before an open day, write down three things you can\'t find on the website. Ask a student, not a member of staff.' },
  },
  'routes/apprenticeships': {
    opener: ["An apprenticeship is a real job, with training built in and paid for.", 'This is about England. Scotland, Wales and Northern Ireland each run their own.'],
    sections: [
      {
        heading: 'The levels',
        table: {
          head: ['Level', 'About the same as'],
          rows: [
            ['2', 'GCSEs'],
            ['3', 'A levels'],
            ['4 and 5', 'The first part of a degree'],
            ['6 and 7', "A degree, or a master's degree"],
          ],
        },
      },
      {
        heading: 'What you should get',
        items: ['A contract, a wage and holiday pay', 'At least 20% of your normal working hours for training', 'Someone experienced to work beside', 'A training provider you can talk to if something goes wrong'],
        ordered: true,
        after: 'You need to be 16 or over, living in England and not in full-time education when you start.',
      },
    ],
    habit: { name: 'Set an alert', text: 'Search "Find an apprenticeship" on GOV.UK, and set up an alert for one job near you.' },
  },
  'routes/changing': {
    opener: ['Changing your mind means you found something out.', 'The first plan was a guess. This one is based on what you know now.'],
    sections: [
      {
        heading: 'Before you leave anything',
        items: ['Is it the subject, the place, or something else in my life?', 'Who can I tell, and what is the deadline to switch?', 'What would I do on Monday instead?', 'What does leaving cost, and what does staying cost?'],
        ordered: true,
      },
      {
        heading: 'What you take with you',
        points: [
          { term: 'What you can do.', text: 'Nobody takes back a skill because you stopped halfway.' },
          { term: 'What you finished.', text: 'Ask if the part you did counts for credits or a certificate.' },
          { term: 'Who you met.', text: 'A tutor or a boss who liked your work can still be a reference.' },
        ],
      },
    ],
    habit: { name: 'The Monday test', text: 'If you think about leaving something, write down what you would do on the first Monday after. If it\'s blank, fill it in before you go.' },
  },
  // ---------------------------------------------------------------- business (13+)
  'starting/ideas': {
    opener: ["You don't need a brilliant idea. You need a problem someone would pay to be rid of.", 'They are all around you, usually in the middle of a moan.'],
    sections: [
      {
        heading: 'Where ideas hide',
        table: {
          head: ['Listen for', 'It could become'],
          rows: [
            ['"I never have time to..."', 'Doing it for them: washing cars, walking dogs, sorting photos.'],
            ['"I can\'t find a decent..."', 'Making it, or finding it and selling it on.'],
            ['"How did you do that?"', 'Teaching it: guitar, football skills, spreadsheets.'],
            ['"I was going to throw that away"', 'Fixing it, and selling it again.'],
          ],
        },
      },
      {
        heading: 'Is it a good first one?',
        items: ['Can I name someone who has this problem?', 'Could I start with what I have now?', 'Would I still like doing it on a wet Tuesday?', 'Is it safe, and allowed at my age?'],
        ordered: true,
        after: 'Under 18? Talk it over with a parent or carer first. Some websites and bank accounts need an adult.',
      },
    ],
    habit: { name: 'The moan list', text: 'For a week, write down every time someone says something is annoying. That\'s your list of ideas.' },
  },
  'starting/testing': {
    opener: ["Every new idea is a guess. Testing is how you find out before it gets expensive.", "A test that says no has saved you money. That's a good test."],
    sections: [
      {
        heading: 'What counts as proof',
        table: {
          head: ['What they do', 'What it tells you'],
          rows: [
            ['Say it\'s great', 'They like you.'],
            ['Follow your page', 'They\'re curious.'],
            ['Ask when they can have it', 'They might want it.'],
            ['Pay you', 'They want it.'],
          ],
        },
      },
      {
        heading: 'A test in one weekend',
        items: ['Write down your guess: "Five people will pay £4 for this."', 'Make the smallest version you can sell.', 'Offer it to people who don\'t know you.', 'Count what happened, and ask why.', 'Change one thing, or drop it, and go again.'],
        ordered: true,
        after: 'In four studies of 759 new businesses, the ones taught to test their ideas this way were more likely to drop the weak ones.',
      },
    ],
    habit: { name: 'Write the guess first', text: 'Before you try anything, write down what you expect to happen. It stops you talking yourself into a result.' },
  },
  'starting/pricing': {
    opener: ["If the price doesn't cover what it costs you, you're paying people to take it.", 'Work out the cost first. Then choose the price.'],
    sections: [
      {
        heading: 'What one really costs',
        table: {
          head: ['Part', 'For one candle'],
          rows: [
            ['Materials', '£2.40'],
            ['Jar and label', '£0.90'],
            ['Fees for selling it', '£0.70'],
            ['Your time, 15 minutes', '£2.50'],
            ['In all', '£6.50'],
          ],
        },
        after: 'Sell it for £6 and you have worked for less than you meant to. Sell it for £9 and there is £2.50 left over for the business.',
      },
      {
        heading: 'Four words to know',
        points: [
          { term: 'Cost.', text: 'What you spend to make one, or to be there at all.' },
          { term: 'Sales.', text: 'All the money that comes in. It looks big, and it isn\'t yours yet.' },
          { term: 'Profit.', text: 'What is left once every cost is paid.' },
          { term: 'Break-even.', text: 'The number you have to sell before you make anything.' },
        ],
      },
    ],
    habit: { name: 'Cost one', text: 'Pick something you could sell, and write down everything one of them costs, down to the tape on the box.' },
  },
  'starting/funding': {
    opener: ['The cheapest money is the money your customers pay you.', 'Start with that, and borrow only when you know what it is for.'],
    sections: [
      {
        heading: 'Where it can come from',
        table: {
          head: ['From', 'What it costs you'],
          rows: [
            ['Your first sales', 'Time. It grows slowly, and you owe nobody.'],
            ['Your savings', 'Only what you could stand to lose.'],
            ['Family or friends', 'Nothing in interest. A lot, if it goes wrong and nobody wrote it down.'],
            ['A grant', 'Time to apply, and rules on how you spend it. You don\'t pay it back.'],
            ['A loan', 'Every pound back, with interest, even if the business closes.'],
            ['An investor', 'A share of the business, and a say in it.'],
          ],
        },
      },
      {
        heading: 'Before you borrow',
        items: ['What exactly will I buy with it?', 'How much more will that bring in each month?', 'Could I pay it back in my worst month?', "Who else have I asked about this?"],
        ordered: true,
        after: "In the UK, the government-backed Start Up Loan is for people aged 18 and over. It's a personal loan, so you would owe it yourself.",
      },
    ],
    habit: { name: 'The smallest start', text: 'Write down the least you would need to sell to one customer. Then find a way to halve it.' },
  },
  'running/selling': {
    opener: ["Selling isn't tricking people. It's helping the right person find you.", "If it's good for them, tell them. If it isn't, say that too."],
    sections: [
      {
        heading: 'What people want to know',
        items: ['What is it?', 'Is it for someone like me?', 'What does it cost, with delivery?', 'When will I get it?', "What happens if it's wrong?"],
        ordered: true,
        after: 'If your page answers all five, it\'s doing better than most.',
      },
      {
        heading: 'Say it, or leave it out?',
        table: {
          head: ['You could write', 'Is it all right?'],
          rows: [
            ['"Made by hand in Leeds"', 'Yes, if it is.'],
            ['"Only 3 left"', 'Only if there are 3 left.'],
            ['"Was £40, now £15"', 'Only if you really sold it at £40.'],
            ['"Loved by thousands"', "Not until you can show it."],
            ['A free sample to someone who posts about it', 'Yes, if the post says it was a gift.'],
          ],
        },
      },
    ],
    habit: { name: 'Ask how they found you', text: 'Ask every new customer how they heard about you, and write it down. Do more of whatever comes up most.' },
  },
  'running/service': {
    opener: ["Something will go wrong. People will remember what you did next.", 'The refund rules here are for the UK. Many other countries have similar ones.'],
    sections: [
      {
        heading: 'What the law says you owe them',
        table: {
          head: ['What happened', 'What they can have'],
          rows: [
            ["It's broken, or not what you said it was", 'Their money back.'],
            ['Bought online, changed their mind', 'Their money back, if they tell you within 14 days of getting it.'],
            ['Bought in person, changed their mind', "Nothing, by law. You can still be nice about it."],
            ['Made just for them, changed their mind', "Nothing, by law, unless there's something wrong with it."],
          ],
        },
        after: "When you sell online, you have to tell people about the 14 days before they buy.",
      },
      {
        heading: 'Putting it right',
        items: ['Say sorry, without a "but".', 'Ask what would help.', 'Do it the same day.', 'Fix whatever caused it.'],
        ordered: true,
      },
    ],
    habit: { name: 'Bad news first', text: 'When you know something will be late or wrong, tell the customer that day, before they ask.' },
  },
  'running/records': {
    opener: ["You can't tell if you're making money by how busy you feel.", 'Ten minutes a week with a notebook will tell you.'],
    sections: [
      {
        heading: 'What to write down',
        table: {
          head: ['What', 'In', 'Out'],
          rows: [
            ['3 May: sold 6 plants', '£24', '£0'],
            ['3 May: the stall', '£0', '£10'],
            ['5 May: compost and pots', '£0', '£8'],
            ['So far', '£24', '£18'],
          ],
        },
        after: 'Six pounds in front. Without the last line, it felt like £24.',
      },
      {
        heading: 'Telling the tax office, in the UK',
        points: [
          { term: 'Under £1,000 in a tax year.', text: "You don't usually need to tell HMRC. Keep your records anyway." },
          { term: 'Over £1,000.', text: 'Register for Self Assessment. You may not owe any tax, and they still need to know.' },
          { term: 'What counts.', text: 'Everything you take, before costs, from 6 April to 5 April.' },
        ],
        after: 'The government plans to raise the limit to £3,000 from 6 April 2027. Check GOV.UK for what it is now.',
      },
    ],
    habit: { name: 'Ten minutes on Sunday', text: 'Once a week, write down what came in, what went out and what is left. Put any tax money somewhere else.' },
  },
  'running/rules': {
    opener: ["You don't need a lawyer to sell a cake. You do need to know which rules are yours.", "These are the UK's. Your own country will have its own list, usually on one government page."],
    sections: [
      {
        heading: 'Which ones apply to you?',
        table: {
          head: ['If you', 'You need to'],
          rows: [
            ['Make or sell food', 'Register with your council 28 days before you start.'],
            ["Keep customers' details", 'Keep them safe, and use them only for what you said.'],
            ['Sell in the street', 'Ask your council about a licence.'],
            ['Use a picture, a song or a logo', 'Make it yourself, or get permission.'],
            ['Work for people, or with children', 'Look into insurance and checks first.'],
          ],
        },
      },
      {
        heading: 'Sole trader or company?',
        points: [
          { term: 'Sole trader.', text: "You and the business are the same thing. It's the simplest way to start, and its debts are yours." },
          { term: 'Limited company.', text: 'The business is separate from you. There is more paperwork, and your name goes on a public list. You have to be 16 to be a director.' },
        ],
        after: 'Lots of people who start small, and alone, start as sole traders.',
      },
    ],
    habit: { name: 'One page to check', text: 'Before you sell something new, read your government\'s page about it. In the UK, start with "Set up a business" on GOV.UK.' },
  },
  'lasting/partners': {
    opener: ['Going into business with a friend can be the best part of it.', 'Agree on the dull things first, and you get to keep the friend.'],
    sections: [
      {
        heading: 'Seven things to write down',
        items: ['Who does what?', 'Who puts in what, in money and in hours?', 'How do we split what we make?', 'Who decides, when we disagree?', 'What can one of us spend without asking?', 'What happens if one of us stops?', 'Who owns the name and the page?'],
        ordered: true,
        after: 'One side of paper is enough. Date it, both sign it, and look at it again in six months.',
      },
      {
        heading: 'When you disagree',
        table: {
          head: ['Instead of', 'Try'],
          rows: [
            ['"You never help"', '"Here\'s the list. Which do you want?"'],
            ['"That won\'t work"', '"How could we test it for £20?"'],
            ['Going quiet', '"Can we talk about it on Sunday?"'],
          ],
        },
      },
    ],
    habit: { name: 'The Sunday check', text: 'Once a week, ask each other two things: what went well, and what is annoying you?' },
  },
  'lasting/setbacks': {
    opener: ['In the UK, more than half of new businesses close within five years.', "Closing one isn't the same as failing. Hiding from the numbers is."],
    sections: [
      {
        heading: 'What a setback might be telling you',
        table: {
          head: ['What you see', 'Look at'],
          rows: [
            ['Nobody looks', 'Where you tell people about it.'],
            ['People look, and don\'t buy', 'The price, the photo, or who it\'s for.'],
            ['People buy once, and never again', 'What happened after they paid.'],
            ['Lots of sales, and no money', 'What one costs you.'],
          ],
        },
      },
      {
        heading: 'Carry on, change or stop',
        items: ['What have I learned since the last time I asked this?', 'What is the one thing I would change next?', 'What date, and what number, will tell me if it worked?', 'If I were starting today, would I start this?'],
        ordered: true,
      },
    ],
    habit: { name: 'A date and a number', text: 'When it gets hard, write down the date you will decide by, and the number that would make you carry on.' },
  },
  'lasting/time': {
    opener: ["Your business can wait an evening. Most of the time, nobody notices.", 'School, sleep and the people you like are what keep you able to do it.'],
    sections: [
      {
        heading: 'What moves, and what doesn\'t',
        table: {
          head: ["Doesn't move", 'Can move'],
          rows: [
            ['Exams and coursework', 'When you post'],
            ['Sleep', 'When you reply'],
            ['One day off a week', 'When orders go out, if you say so'],
          ],
        },
      },
      {
        heading: 'Getting your time back',
        points: [
          { term: 'Do it in batches.', text: 'Pack everything on one evening, not one parcel every evening.' },
          { term: 'Say when.', text: '"Orders go out on Saturdays" means nobody is waiting on a Tuesday.' },
          { term: 'Drop something.', text: 'If one thing takes the most time and makes the least money, stop doing it.' },
        ],
      },
    ],
    habit: { name: 'One day off', text: 'Pick a day of the week when you don\'t do any of it, and put that on your page.' },
  },
};

export const lessonOf = (set: string, topic: string): Lesson | undefined => lessons[`${set}/${topic}`];
