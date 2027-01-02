// Articles for Money. Facts read from their sources on the day in `checked`.

import type { Article } from './types';

const day = '2026-12-31';

export const money: Article[] = [
  {
    id: 'day-trading-numbers',
    icon: 'bars',
    title: 'Day trading: the numbers that the videos leave out',
    summary: 'In one big study, 97% of the people who kept at it lost money. Only 4 in every 1,000 earned more than a bank clerk.',
    spaces: ['money'],
    minAge: 13,
    published: '2027-01-01',
    checked: '2027-01-01',
    parts: [
      {
        heading: 'What it is',
        text: ['Buying and selling within a day, to make money from small moves in a price. It isn\'t the same as investing, where you put money into something and leave it there for years.'],
      },
      {
        heading: 'What happened when somebody counted',
        text: ['Researchers looked at everybody who started day trading in one big market in Brazil, from 2013 to 2015. Of the ones who kept going for more than 300 days, 97% lost money. Only 0.4% earned more than a bank clerk.', 'They found no sign that people got better with practice.', 'In Taiwan, other researchers used 15 years of records. Fewer than 1 in 100 day traders could be counted on to make money, after costs.'],
      },
      {
        heading: 'Why it looks different online',
        list: ['People post their wins. You don\'t see the ones who stopped.', 'A screenshot is easy to fake, or to take from a practice account.', 'Some of them earn from you: a monthly fee, or a payment each time that someone signs up.'],
      },
      {
        heading: 'What copying them has cost',
        text: ['In 2025, the UK\'s money watchdog said that some people online promise big returns if you copy their trades or pay for tips. At just one firm, over 90,000 people had lost about £75 million in four years.'],
      },
      {
        heading: 'If you are curious',
        dos: ['Try it with pretend money for three months, and write down every trade.', 'Look up any firm on the FCA Firm Checker before you pay.', 'Ask to see a whole year, with the losses and the costs.'],
        donts: ['Use money that you need.', 'Borrow to trade, including from the app. It makes your losses bigger too.', 'Pay for tips, or let somebody trade for you.'],
      },
      {
        heading: 'If you have lost money',
        text: ['Stop, and tell somebody. Trying to win it back is how losses grow. If it is hard to stop, the National Gambling Helpline is free, day and night, on 0808 8020 133.'],
      },
    ],
    sources: [
      { name: 'Chague, De-Losso and Giovannetti: Day trading for a living?', url: 'https://ideas.repec.org/p/spa/wpaper/2019wpecon47.html' },
      { name: 'Barber and others: The cross-section of speculator skill', url: 'https://ideas.repec.org/a/eee/finmar/v18y2014icp1-24.html' },
      { name: 'FCA: Warning to people who invest in CFDs (2025)', url: 'https://www.fca.org.uk/news/press-releases/fca-warns-investors-cfds-risk-losing-out-protections' },
      { name: 'NHS: Help for problems with gambling', url: 'https://www.nhs.uk/live-well/addiction-support/gambling-addiction/' },
    ],
    module: 'earning/trading',
    game: 'trades',
  },
  {
    id: 'before-you-pay-a-guru',
    icon: 'star',
    title: 'Before you pay somebody who says they can make you rich',
    summary: 'Famous faces sell programmes on trading, online shops and AI. In 2026, the advertising watchdog looked into several, and found the same tricks.',
    spaces: ['money'],
    minAge: 13,
    published: '2027-01-01',
    checked: '2027-01-01',
    parts: [
      {
        heading: 'What the watchdog found',
        list: ['Big earnings, with no proof that most people get them.', 'Success stories that made it look quick and easy. Small print didn\'t put that right.', 'Things called free that weren\'t.', 'Offers that were "ending soon", and weren\'t.'],
      },
      {
        heading: 'Follow the money',
        text: ['Ask what they earn the most from: doing it, or teaching it. If 300 people pay £500 each, that is £150,000, and none of it came from trading.'],
      },
      {
        heading: 'What to ask them',
        list: ['How many people have paid, and how many of those made their money back?', 'What will I get that isn\'t free online?', 'What is the full price, with everything that you will offer me later?', 'What is your refund rule, in writing?', 'What is your company called?'],
        after: 'If they won\'t answer, that is your answer.',
      },
      {
        heading: 'You can like them and not pay',
        text: ['You may enjoy their videos, and they may be right about some things. A lot of followers shows that they are good at getting followers. It doesn\'t show that this will work for you.'],
      },
      {
        heading: 'Do this first',
        dos: ['Look for the same lesson free, for two weeks.', 'Search for their name with the word "refund".', 'Look up the company on Companies House. It is free.', 'Sleep on it, and ask somebody who has nothing to gain.'],
        donts: ['Borrow to pay for it.', 'Pay by bank transfer or in crypto. It is very hard to get back.', 'Pay to be given a job.'],
      },
      {
        heading: 'If a friend has joined one',
        text: ['Don\'t laugh at them. Ask what they have made so far, once you take away what they have paid. Then let them do the sum.'],
      },
    ],
    sources: [
      { name: 'Advertising Standards Authority: Making money, stick to the facts (2026)', url: 'https://www.asa.org.uk/news/money-making-courses-stick-to-the-facts.html' },
      { name: 'GOV.UK: Get information about a company', url: 'https://www.gov.uk/get-information-about-a-company' },
      { name: 'Citizens Advice: Getting your money back', url: 'https://www.citizensadvice.org.uk/consumer/somethings-gone-wrong-with-a-purchase/getting-your-money-back-if-you-paid-by-card-or-paypal/' },
    ],
    module: 'earning/gurus',
    game: 'pitch',
  },
  {
    id: 'get-your-money-back',
    icon: 'shield',
    title: 'It wasn\'t what they said it was. How to get your money back',
    summary: 'A seller saying no isn\'t always the end of it. What you can do depends on how you paid, and on how soon you act.',
    spaces: ['money'],
    minAge: 16,
    published: '2027-01-01',
    checked: '2027-01-01',
    parts: [
      {
        heading: 'Do these today',
        list: ['Save the advert, the messages and the receipt. Take screenshots, in case they vanish.', 'Cancel any payments still to come.', 'Write to the seller. Say what they promised, what you got, and what you want.'],
      },
      {
        heading: 'If it has been less than 14 days',
        text: ['If you booked a service online or by phone, you usually have 14 days to change your mind, for any reason. It starts the day after you agreed to it. Some things are left out, like tickets and trips, so check first.'],
      },
      {
        heading: 'If they say no, and you paid by card',
        list: ['Debit card: ask your bank for a "chargeback". The bank takes the money back from the seller.', 'Credit card, for one thing that cost more than £100 and up to £30,000: ask for "Section 75". The card company has to put it right too.', 'Credit card, for less than that: ask for a chargeback.'],
      },
      {
        heading: 'If you paid another way',
        text: ['A bank transfer is harder to get back. If you think that it was a scam, ring your bank now, on 159 or the number on your card.'],
      },
      {
        heading: 'What to write',
        text: ['"On 3 January, I paid £250. Your advert said that I would get a lesson every week. I have had one in six weeks. Please refund £250 within 14 days. If you don\'t, I will ask my bank to get it back."'],
      },
      {
        heading: 'Watch out for the next one',
        text: ['Somebody may offer to get your money back, for a fee. They may say that they are from the police, or a watchdog. It is another scam, aimed at people who have just lost money.'],
      },
      {
        heading: 'Who can help',
        text: ['In England, Citizens Advice is free on 0808 223 1133. It can tell you what to say next. If an advert misled you, you can tell the Advertising Standards Authority.'],
      },
    ],
    sources: [
      { name: 'Citizens Advice: Getting your money back', url: 'https://www.citizensadvice.org.uk/consumer/somethings-gone-wrong-with-a-purchase/getting-your-money-back-if-you-paid-by-card-or-paypal/' },
      { name: 'Citizens Advice: Cancelling a service', url: 'https://www.citizensadvice.org.uk/consumer/changed-your-mind/cancelling-a-service-youve-arranged/' },
      { name: 'FCA: Recovery room scams', url: 'https://www.fca.org.uk/consumers/recovery-room-scams' },
      { name: 'Stop Scams UK: 159', url: 'https://stopscamsuk.org.uk/159' },
    ],
    module: 'earning/gurus',
  },
  {
    id: 'mystery-boxes',
    icon: 'dice',
    title: 'Mystery boxes in games: what you are really paying for',
    summary: 'You pay, and find out afterwards what you got. In new research for the UK government, 45% of children had spent money on one.',
    spaces: ['money', 'parenting'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What they are',
        text: ['A chest, a pack, a spin or a crate, with something inside that you can\'t see. It might be a rare skin. Most often, it\'s something common. Many people call them loot boxes.', 'Some are won by playing. This is about the ones you pay for.'],
      },
      {
        heading: 'Why they are so hard to stop',
        list: ['Gems and coins hide the real price.', 'Nearly winning feels like winning.', 'The rare one feels due. It isn\'t. The chance is the same every time.', 'There is a timer, so you don\'t stop to think.'],
      },
      {
        heading: 'Do one sum first',
        text: ['Many games list the odds, often in small print. If something is in 1 box in 100, and a box is £2, it costs £200 on average. Would you pay that for it in a shop?'],
      },
      {
        heading: 'Is it gambling?',
        text: ['In UK law, no. A government review found that people who buy more of them are more likely to have a gambling problem as well. It couldn\'t show which one causes the other.', 'In December 2026, the government told the games industry to do more, and said that no child should be able to buy one without a parent\'s permission.'],
      },
      {
        heading: 'What works',
        dos: ['Take your card details off the account.', 'Set a limit for the month in the console\'s settings.', 'Wait a day before you buy anything with a timer on it.'],
        donts: ['Don\'t buy one more to make up for the last one.', 'Don\'t use somebody\'s card without asking. It is their money.', 'Don\'t hide it. Telling someone makes it easier to stop.'],
      },
      {
        heading: 'If it has gone too far',
        text: ['It happens to careful people. The National Gambling Helpline is free, day and night, on 0808 8020 133, and it is for family and friends as well.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Government steps up pressure on loot box protections', url: 'https://www.gov.uk/government/news/government-steps-up-industry-pressure-on-loot-box-protections' },
      { name: 'GOV.UK: Loot boxes in video games', url: 'https://www.gov.uk/guidance/loot-boxes-in-video-games-update-on-improvements-to-industry-led-protections' },
      { name: 'NHS: Help for problems with gambling', url: 'https://www.nhs.uk/live-well/addiction-support/gambling-addiction/' },
    ],
    module: 'earning/betting',
    game: 'odds',
  },
  {
    id: 'one-month-worked-out',
    icon: 'coins',
    title: 'A budget, worked out line by line',
    summary: 'A budget is one sum: what comes in, take away what goes out. Here is a whole month with real numbers, so you can swap in yours.',
    spaces: ['money'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What comes in',
        text: [
          'Ash is 19, lives with family and works part-time in a shop. Ash is made up, but the sums are the ones you would do.',
          'Take-home pay is £190 a week. To turn a weekly amount into a monthly one, multiply by 52 and divide by 12. That makes about £823 a month.',
          'It is more than four times £190, because most months are a little longer than four weeks.',
        ],
      },
      {
        heading: 'What goes out every month',
        list: ['Money to family for board: £200', 'Food and lunches: £140', 'Bus pass: £70', 'Phone: £15', 'Music and films: £22'],
        after: 'That comes to £447.',
      },
      {
        heading: 'What only comes up sometimes',
        text: [
          'These are the costs that break a budget, because nobody writes them down. Add up a year of them, then divide by 12.',
          'Ash counts £180 for birthdays and presents, £240 for clothes and £120 for a trip. That is £540 a year, or £45 a month.',
        ],
      },
      {
        heading: 'What is left',
        text: [
          '£823 take away £447 and £45 leaves £331. That is about £76 a week for going out, saving and everything else.',
          'If your answer is below zero, more is going out than coming in. Look first at what you could change this month. If you can\'t cover the basics, StepChange gives free debt advice on 0800 138 1111.',
        ],
      },
      {
        heading: 'Make it yours',
        dos: ['Look at last month in your bank app, not in your memory.', 'If your pay changes, use a low month.', 'Do it again when something changes, such as a new job or a new bill.'],
        donts: ['Don\'t aim for perfect. Close is good enough to start.', 'Don\'t leave out the fun. A budget with none in it rarely lasts.'],
      },
    ],
    sources: [
      { name: 'StepChange: How to make a budget', url: 'https://www.stepchange.org/debt-info/how-to-make-a-budget.aspx' },
    ],
    module: 'budgeting/planning',
    game: 'budget',
  },
  {
    id: 'first-payslip',
    icon: 'paper',
    title: 'Your first payslip, and where the money went',
    summary: 'Your pay before anything comes off is called gross. What reaches your bank is called net. The lines in between are mostly tax, National Insurance and a pension.',
    also: 'national insurance pension tax code p45 p60 wage slip deductions',
    spaces: ['money', 'work'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Income Tax',
        text: [
          'Most people can earn £12,570 in a tax year before they pay any. A tax year runs from 6 April to 5 April. After that, the first rate is 20% in England, Wales and Northern Ireland. Scotland sets its own rates.',
          'You only pay it on the part above £12,570, never on the whole lot.',
        ],
      },
      {
        heading: 'National Insurance',
        text: [
          'You pay this from the age of 16, and it goes by what you earn in each week or month. In 2026 to 2027 most employees pay nothing on the first £242 a week, then 8% on what is above it, up to £967.',
          'So on £300 in one week, you would pay 8% of £58. That is £4.64.',
          'It can come off even if you pay no Income Tax. That isn\'t a mistake.',
        ],
      },
      {
        heading: 'Your tax code',
        text: [
          'The code tells your employer how much you can earn before tax. In 2026 to 2027 most people with one job have 1257L.',
          'If yours ends in W1, M1, X or NONCUM, it is an emergency code. That often happens when you start a job and your new employer doesn\'t have your details. It is usually temporary, but you could pay too much until it is fixed.',
        ],
        list: ['Give your new employer the P45 from your last job.', 'If you never got one, ask your old employer for it.', 'Check your code in your personal tax account on GOV.UK.'],
      },
      {
        heading: 'Pension',
        text: [
          'If you are 22 or over and earn at least £10,000 a year, your employer has to put you in a pension and pay into it too. You can choose to leave, but you would give up what they pay in.',
          'Younger, or earning less? You can usually still ask to join.',
        ],
      },
      {
        heading: 'If a line looks wrong',
        text: ['Ask whoever runs payroll, in writing, and keep the reply. Most mistakes are simple ones, and they can be put right. Acas gives free advice about pay at work in England, Scotland and Wales on 0300 123 1100.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Income Tax rates and Personal Allowances', url: 'https://www.gov.uk/income-tax-rates' },
      { name: 'GOV.UK: National Insurance rates and categories', url: 'https://www.gov.uk/national-insurance-rates-letters' },
      { name: 'GOV.UK: Tax codes', url: 'https://www.gov.uk/tax-codes' },
      { name: 'GOV.UK: Workplace pensions', url: 'https://www.gov.uk/workplace-pensions' },
    ],
    module: 'rights/pay',
    game: 'payslip',
  },
  {
    id: 'student-loans',
    icon: 'rise',
    title: 'Student loans: what you really pay back',
    summary: 'What you repay depends on what you earn, not on how much you borrowed. If you earn less than the threshold, you repay nothing.',
    spaces: ['money'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'How it works',
        text: [
          'If you start your first degree now and get your loan from Student Finance England, you will be on Plan 5. You repay 9% of what you earn above £25,000 a year, before tax. It comes out of your pay, like tax does.',
          'The earliest you start is the April after you leave.',
        ],
      },
      {
        heading: 'With real numbers',
        list: [
          'Earn £25,000 or less: you repay nothing.',
          'Earn £28,000: you repay 9% of £3,000. That is £270 a year, or about £22 a month.',
          'Earn £33,300: you repay about £62 a month.',
        ],
        after: 'If your pay drops below the threshold, or you stop working, repayments stop by themselves.',
      },
      {
        heading: 'The part people find worrying',
        text: [
          'Interest is added even while you are earning too little to repay. It is 4.1% on Plan 5 at the moment. The total can look frightening, but it doesn\'t change what you pay each month.',
          'Whatever is left on Plan 5 is written off 40 years after the April you were first due to repay.',
          'A student loan doesn\'t appear on your credit report. A mortgage lender may still ask about it, because it affects what you can afford each month.',
        ],
      },
      {
        heading: 'Before you pay extra',
        text: ['You can pay more whenever you like, and nobody will charge you for it. You might not gain from it, though, if your loan would have been written off anyway. Look at when yours ends before you decide.'],
      },
      {
        heading: 'If you aren\'t from England',
        text: ['Loans from Scotland, Wales and Northern Ireland work in the same way, but on other plans with other thresholds. Your online account tells you which plan you are on. Thresholds change every April.'],
      },
    ],
    sources: [{ name: 'GOV.UK: Repaying your student loan', url: 'https://www.gov.uk/repaying-your-student-loan' }],
    module: 'budgeting/borrowing',
  },
  {
    id: 'buy-now-pay-later-rules',
    icon: 'card',
    title: 'Buy now, pay later: what the lender has to do for you',
    summary: 'Most interest-free pay-later lenders now have to follow rules. They must check that you can afford it, tell you the cost first, and help if you struggle.',
    spaces: ['money'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What changed',
        text: [
          'Since 15 July 2026, the Financial Conduct Authority (FCA) has regulated interest-free credit that you pay back within a year, in 12 payments or fewer.',
          'The rules apply when the lender is a different company from the shop. That is how most pay-later buttons at a checkout work.',
        ],
      },
      {
        heading: 'What the lender now has to do',
        list: [
          'Check that you can afford to pay it back before you agree.',
          'Tell you first how much you are borrowing, when you pay, how much each time, and what a late fee would be.',
          'Contact you if you miss a payment, and explain what it means.',
          'Support you if you are struggling.',
          'Look into a complaint. If you aren\'t happy with the answer, you can go to the Financial Ombudsman Service.',
        ],
      },
      {
        heading: 'If what you bought goes wrong',
        text: ['You may be able to get your money back from the lender. The same law that protects credit card shoppers, Section 75, now applies here too.'],
      },
      {
        heading: 'What isn\'t covered',
        list: ['Credit that comes from the shop itself.', 'Anything you agreed to before 15 July 2026.'],
      },
      {
        heading: 'Before you tap the button',
        dos: ['Look the lender up on the FCA Firm Checker. A few are still working under temporary permission, which the FCA also lists.', 'Add up everything you already owe this way. Three small plans can make one big month.', 'Set a reminder a day before each payment.'],
        donts: ['Don\'t use it because the shop offers it first. It is still borrowing.', 'Don\'t borrow somewhere else to keep up with it.'],
      },
    ],
    sources: [{ name: 'FCA: Buy Now Pay Later', url: 'https://www.fca.org.uk/consumers/buy-now-pay-later' }],
    module: 'budgeting/borrowing',
    game: 'deals',
  },
  {
    id: 'cannot-pay-a-bill',
    icon: 'help',
    title: 'Can\'t pay a bill? What to say, and who to ring',
    summary: 'Get in touch before the date, not after it. You can ask for a plan, a pause or a smaller payment, and free advice is there if there is more than one bill.',
    spaces: ['money'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Why early is easier',
        text: [
          'After one or two missed payments you mostly get reminders, though charges can be added. After three or four, it goes on your credit file. After that it can be passed to a debt collector or go to court.',
          'You can step in at any point. It is simply easier at the start.',
        ],
      },
      {
        heading: 'Words you can use',
        list: [
          'I can\'t pay this in full on the 1st. I can pay £10 now. Can we agree a plan for the rest?',
          'Can you pause my payments while I get advice?',
          'Do you have a hardship fund, and how do I apply?',
          'Could you send me what we agreed in writing?',
        ],
      },
      {
        heading: 'If it is gas or electricity',
        text: ['Ask your supplier for a payment plan, a payment break or lower payments, and ask about hardship funds. If you need help with that:'],
        list: ['England: Citizens Advice, 0800 144 8848', 'Scotland: Energyadvice.scot, 0808 196 8660', 'Wales: Advicelink Cymru, 0800 702 2020'],
      },
      {
        heading: 'If there is more than one',
        text: [
          'StepChange is a charity and its debt advice is free, online or on 0800 138 1111.',
          'In England and Wales, a debt adviser can apply for Breathing Space. For up to 60 days, companies can\'t contact you about the debts in it or add interest. You still need to make your repayments during that time. Scotland has something similar, called a debt moratorium.',
        ],
      },
      {
        heading: 'Who not to turn to',
        text: ['A loan shark lends money illegally, often at very high interest. If you have borrowed from one, you have done nothing wrong. You can report them without giving your name.'],
        list: ['England: 0300 555 2222', 'Wales: 0300 123 3311', 'Scotland: 0800 074 0878', 'Northern Ireland: 0300 123 6262'],
      },
    ],
    sources: [
      { name: 'StepChange: How companies collect debt', url: 'https://www.stepchange.org/debt-info/debt-collection/priority-debts.aspx' },
      { name: 'Ofgem: Get help with your energy bills', url: 'https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/get-help-your-home-or-business-energy-bills' },
      { name: 'GOV.UK: Options for dealing with your debts', url: 'https://www.gov.uk/options-for-dealing-with-your-debts' },
      { name: 'GOV.UK: Report a loan shark', url: 'https://www.gov.uk/report-loan-shark' },
    ],
    module: 'budgeting/debt',
  },
  {
    id: 'savings-accounts-and-isas',
    icon: 'jar',
    title: 'Savings accounts and ISAs, in plain words',
    summary: 'An ISA is a savings or investment account where you pay no tax on what you make. For small savings, an ordinary account may do the job just as well.',
    spaces: ['money'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Do you need an ISA?',
        text: [
          'Savings pay you interest. Depending on what you earn, you may be able to make up to £1,000 of interest a year without paying tax on it, even outside an ISA. You would need a lot of savings to reach that.',
          'So for a first pot of money, look at the interest rate and how quickly you can get your money out. The name on the account matters less.',
        ],
      },
      {
        heading: 'The kinds of ISA',
        list: [
          'Cash ISA: works like a savings account.',
          'Stocks and shares ISA: your money is invested, so it can go down as well as up.',
          'Innovative finance ISA: money lent out through certain firms. You could lose it.',
          'Lifetime ISA: for a first home, or for after 60.',
        ],
        after: 'You need to be 18 to open one, and you can put in up to £20,000 a tax year across them all. Under 18, a parent can open a Junior ISA for you.',
      },
      {
        heading: 'Read this before a Lifetime ISA',
        text: [
          'You can open one from 18 until you turn 40, and put in up to £4,000 a year. The government adds 25%, so £800 becomes £1,000.',
          'If you take it out for anything except a first home or life after 60, you usually pay a 25% charge on everything you take. On that £1,000 the charge is £250, which leaves you £750. That is less than you put in.',
          'For a first home, it has to cost £450,000 or less, and you need to have had the account for at least 12 months.',
        ],
      },
      {
        heading: 'Moving one',
        text: ['To change to a better ISA, ask the new provider to transfer it. If you take the money out yourself and pay it in again, it can lose its tax-free place.'],
      },
      {
        heading: 'Is it safe?',
        text: ['Savings with an authorised UK bank, building society or credit union are protected up to £120,000 for each person, for each firm. Investments can still lose value. That protection doesn\'t stop them going down.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Individual Savings Accounts', url: 'https://www.gov.uk/individual-savings-accounts' },
      { name: 'GOV.UK: Lifetime ISA', url: 'https://www.gov.uk/lifetime-isa' },
      { name: 'GOV.UK: Tax on savings interest', url: 'https://www.gov.uk/apply-tax-free-interest-on-savings' },
      { name: 'FSCS: Banks, building societies and credit unions', url: 'https://www.fscs.org.uk/what-we-cover/banks-building-societies-credit-unions/' },
    ],
    module: 'budgeting/saving',
  },
  {
    id: 'renting-your-first-home',
    icon: 'home',
    title: 'Renting your first home in England: the rules since May 2026',
    summary: 'Tenancies now roll on with no end date, and a landlord needs a valid reason to ask you to leave. There are limits on what you can be asked to pay up front.',
    spaces: ['money'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Before you sign',
        list: [
          'The advert has to give one exact rent. A landlord or agent can\'t ask for more, or accept a higher offer.',
          'They can ask for up to one week of rent to hold the place for you.',
          'They can\'t ask for rent before you have signed. After that, they can ask for one month at most before you move in.',
          'They can\'t turn you down because you get benefits or have children.',
          'They have to check that you have the right to rent in England. They must check everyone.',
        ],
      },
      {
        heading: 'Your deposit',
        text: ['It can be up to five weeks of rent, if the rent is under £50,000 a year. Your landlord has to put it in an approved scheme within 30 days. When you leave, you should get it back within 10 days of agreeing how much.'],
      },
      {
        heading: 'While you live there',
        list: [
          'Rent can go up once a year at most, and not in the first year. You should get two months of notice, on a form called 4A.',
          'Your landlord looks after the structure, the heating and the hot water. Report a problem in writing.',
          'They should give you at least 24 hours of notice before a visit.',
          'You can ask to keep a pet. They have 28 days to answer, and need a good reason to say no.',
          'Keep paying the rent, even if you are waiting for a repair. Stopping could put your home at risk.',
        ],
      },
      {
        heading: 'Leaving',
        text: [
          'To leave, give your notice in writing. Your agreement says how much, and it can\'t be more than two months. If it doesn\'t say, give two months. A landlord needs a reason the law accepts, and has to give notice too, usually two to four months. "No-fault" notices under section 21 have ended.',
          'If you are asked to leave, get advice before you go. Shelter and Citizens Advice both help for free.',
        ],
      },
      {
        heading: 'When it is different',
        text: ['These rules are for most people who rent from a private landlord in England. Lodgers, student halls and council homes have other rules, and so do Scotland, Wales and Northern Ireland.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Assured periodic tenancies, a guide for tenants', url: 'https://www.gov.uk/assured-periodic-tenancies-tenants' },
      { name: 'GOV.UK: Renters\' Rights Act, an overview for tenants', url: 'https://www.gov.uk/guidance/renters-rights-act-overview-for-tenants' },
      { name: 'GOV.UK: Private renting', url: 'https://www.gov.uk/private-renting' },
    ],
    module: 'renting/finding',
  },
  {
    id: 'why-anyone-can-be-scammed',
    icon: 'hook',
    title: 'Why anyone can be scammed',
    summary: 'Scams work on feelings, not on intelligence. Once you know the feeling they are pushing, the trick is easier to see.',
    spaces: ['money'],
    minAge: 13,
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'What scammers push on',
        list: [
          'Hurry. "Your account closes in ten minutes." There is no time to think, and that is the point.',
          'Fear. A fine, a crime, a child in trouble.',
          'Trust. A bank, the police, a famous face, or a friend whose account was taken over.',
          'Hope. A job, a partner, a win, a way out of debt.',
          'Secrecy. "Don\'t tell anyone, not even your bank."',
        ],
      },
      {
        heading: 'One habit that beats most of them',
        text: ['Stop, and check another way. Close the message or put the phone down. Then contact the bank, the company or the person yourself, using a number or website you already know. Anyone genuine will understand.'],
      },
      {
        heading: 'Why learning the tricks helps',
        text: ['Researchers have tested showing people common tricks before they meet them. A review of 42 studies found a small, steady gain: people got better at telling false information from true, and trusted true information a little more, not less. Those studies looked at false information in general, not only scams, but it is the same idea behind our Scams modules and the scam library.'],
      },
      {
        heading: 'If someone you know was caught',
        dos: ['Say "I am glad you told me."', 'Help them ring the bank straight away.'],
        donts: ['Don\'t ask how they could fall for it.', 'Don\'t take over their money or their phone without asking.'],
      },
    ],
    sources: [
      { name: 'Stop! Think Fraud: how to spot fraud', url: 'https://stopthinkfraud.campaign.gov.uk/how-to-spot-fraud/' },
      { name: 'Journal of Medical Internet Research, 2023: psychological inoculation, a meta-analysis', url: 'https://www.jmir.org/2023/1/e49255' },
    ],
    module: 'scams/tricks',
  },
  {
    id: 'first-hour-after-a-scam',
    icon: 'clock',
    title: 'If you have just been scammed: what to do first',
    summary: 'Call your bank now, on 159 or the number on your card. Then change your passwords, and then report it.',
    spaces: ['money'],
    minAge: 13,
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'Straight away',
        list: [
          'Call your bank. For most UK banks you can dial 159, which takes you to your bank safely.',
          'Stop talking to the person. Don\'t warn them.',
          'If they were on your computer or phone, turn off its internet connection.',
          'Change the password on your email first, then your bank and anything that shared the same password.',
        ],
      },
      {
        heading: 'Getting your money back',
        text: [
          'If you were tricked into sending a bank transfer from one UK account to another, your bank has to consider paying you back. The rule started on 7 October 2024. It covers up to £85,000, and you have 13 months from the last payment to claim.',
          'Most claims should be settled within five working days, though a bank can take up to 35 if it needs more information. A bank can keep back up to £100, but not if you are vulnerable. If you paid by card, ask the bank about getting the payment reversed.',
        ],
      },
      {
        heading: 'Report it',
        list: [
          'In England, Wales or Northern Ireland: Report Fraud, online or on 0300 123 2040.',
          'In Scotland: Police Scotland on 101.',
          'Forward a scam text to 7726, and a scam email to report@phishing.gov.uk.',
        ],
      },
      {
        heading: 'Watch for the second scam',
        text: ['People who have lost money are often contacted again by someone offering to get it back for a fee. That is the same scam with a new face. Nobody genuine calls out of the blue to do this.'],
      },
      {
        heading: 'Be kind to yourself',
        text: ['Feeling ashamed is common, and it isn\'t your fault. Victim Support is free on 08 08 16 89 111, day or night, whether or not you have told the police.'],
      },
    ],
    sources: [
      { name: 'Stop! Think Fraud: reporting fraud', url: 'https://stopthinkfraud.campaign.gov.uk/reporting-fraud/' },
      { name: 'Payment Systems Regulator: refunds for authorised push payment scams', url: 'https://www.psr.org.uk/our-work/app-scams/' },
      { name: 'Stop Scams UK: 159', url: 'https://stopscamsuk.org.uk/159' },
      { name: 'Age UK: AI scams', url: 'https://www.ageuk.org.uk/information-advice/money-legal/scams-fraud/ai-scams/' },
      { name: 'Victim Support', url: 'https://www.victimsupport.org.uk/' },
    ],
    module: 'scams/help',
  },
  {
    id: 'ai-voices-and-faces',
    icon: 'sparkle',
    title: 'AI voices and faces: check the request, not the picture',
    summary: 'Fakes can now look and sound perfect. So stop looking for mistakes, and look at what you are being asked to do.',
    spaces: ['money', 'relationships'],
    minAge: 13,
    published: '2026-12-30',
    checked: '2026-12-30',
    parts: [
      {
        heading: 'What has changed',
        text: [
          'It used to be good advice to ask someone on a video call to turn their head or wave a hand. Age UK now warns that fakes can pass those tests. Spelling mistakes have mostly gone from scam messages too.',
          'That means seeing or hearing someone no longer proves who they are.',
        ],
      },
      {
        heading: 'What still works',
        list: [
          'Look at the request. Money, codes, passwords and secrecy are the warning signs, however real the person seems.',
          'Hang up and ring back on a number you already have.',
          'Agree a family safe word, and ask for it if a call feels wrong.',
          'Be wary of any investment sold by a famous face online. Check the firm with the Financial Conduct Authority first.',
        ],
      },
      {
        heading: 'Protect your own voice and face',
        text: ['Scammers can copy people from what they post. Think about who can see your videos. If your bank uses your voice to log you in and that worries you, you can ask it to turn that off.'],
      },
    ],
    sources: [
      { name: 'Age UK: AI scams', url: 'https://www.ageuk.org.uk/information-advice/money-legal/scams-fraud/ai-scams/' },
      { name: 'Financial Conduct Authority: Protect yourself from scams', url: 'https://www.fca.org.uk/consumers/protect-yourself-scams' },
    ],
    module: 'scams/impostors',
  },
  {
    id: 'what-is-on-your-credit-file',
    icon: 'lens',
    title: 'What is on your credit file, and how to see it for free',
    summary: 'Three companies keep a record of how you borrow. Here is what is in it, what isn\'t, and how to put a mistake right.',
    spaces: ['money'],
    minAge: 16,
    published: '2027-01-01',
    checked: '2027-01-01',
    parts: [
      {
        heading: 'What it is',
        text: ['When you ask for a loan, a card or a phone contract, they want to know if you\'re likely to pay. So they look at a file about you. Three companies keep them in the UK: Experian, Equifax and TransUnion.'],
      },
      {
        heading: 'What is in it',
        list: ['Where you\'re registered to vote.', 'Your accounts, and if you\'ve paid on time.', 'Court judgments about money, and bankruptcy.', 'People you share an account or a loan with.', 'Who has looked at your file in the last 12 months.', 'A warning, if somebody has used your name for fraud.'],
        after: 'Most of it stays for six years.',
      },
      {
        heading: 'There isn\'t one score',
        text: ['Each lender gives you points in its own way, and won\'t tell you how many you got. The number in an app is that company\'s own guess. So one lender can say no, and the next can say yes.'],
      },
      {
        heading: 'See it for free',
        text: ['Ask each of the three for your "statutory credit report". By law, it\'s free. They may try to sell you something bigger, or offer a free trial. If you start one, put the day that it ends in your phone, or you could be charged.'],
      },
      {
        heading: 'If something is wrong',
        dos: ['Write to the company that keeps the file, and ask them to change it.', 'Add a note that explains what happened, if it\'s true but there\'s more to say.', 'Ask the lender that said no which company it used.'],
        donts: ['Pay somebody to "clean" it. You can do it all yourself, and nobody can take off what\'s true.', 'Apply to lots of places to see who says yes. Each one may leave a mark.'],
      },
      {
        heading: 'If you have no file yet',
        text: ['That\'s normal at 18, and it isn\'t a bad mark. Register to vote, pay your phone bill on time, and give it a year. Don\'t borrow money that you don\'t need just to build it up.'],
      },
      {
        heading: 'If you\'re behind',
        text: ['Talk to somebody before you borrow more. StepChange is free, on 0800 138 1111.'],
      },
    ],
    sources: [
      { name: 'Citizens Advice: How lenders decide whether to give you credit', url: 'https://www.citizensadvice.org.uk/debt-and-money/borrowing-money/how-lenders-decide-whether-to-give-you-credit/' },
      { name: 'GOV.UK: Register to vote', url: 'https://www.gov.uk/register-to-vote' },
      { name: 'StepChange: Free debt advice', url: 'https://www.stepchange.org/' },
    ],
    module: 'budgeting/credit',
  },
  {
    id: 'phone-contracts',
    icon: 'phone',
    title: 'Phone and broadband contracts: what to check before you sign',
    summary: 'A price rise now has to be shown in pounds and pence before you sign. Add up the whole contract, and you can leave by text when it ends.',
    also: 'mobile sim only pac code switch provider wifi internet exit fee',
    spaces: ['money', 'living'],
    minAge: 16,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Do one sum first',
        text: ['Multiply the monthly price by the number of months, and add the price rises and anything you pay at the start. A phone at £22 a month for two years is £528. If it goes up by £2.50 every April, it is more than £550.', 'Then look up what the same phone costs to buy, and add 24 months of a SIM-only deal. That is the real comparison.'],
      },
      {
        heading: 'The price rise',
        text: ['Since January 2025, a new contract has to show any rise in pounds and pence, and say when it comes. "Inflation plus 3.9%" isn\'t allowed any more.', 'If they put the price up by more than that, they have to tell you at least 30 days before. Then you have 30 days to leave without paying a fee.'],
      },
      {
        heading: 'Before you sign',
        list: ['How long are you tied in? It is usually 12, 18 or 24 months.', 'What does it cost to leave early?', 'Does the price jump when the contract ends?', 'Will you still be living there? It matters for broadband.', 'Does the phone signal work in your home? Ask a neighbour.'],
      },
      {
        heading: 'How to switch your phone',
        list: ['Text INFO to 85075 to find out whether you are still in a contract.', 'Text PAC to 65075 if you want to keep your number. You get a code within a minute.', 'Give the code to the new company. They have one working day to move you.'],
        after: 'You never have to ring the old one and be talked out of it.',
      },
      {
        heading: 'How to switch your broadband',
        text: ['Only speak to the company that you are moving to. They do the rest. The old one has to tell you about any fee before you move, and can\'t charge you for notice after the switch.'],
      },
      {
        heading: 'If money is tight',
        text: ['If you get Universal Credit, or some other benefits, ask for a social tariff. It is cheaper, and the price doesn\'t go up in the middle. If your own company has one, you can usually move to it without a fee, even in the middle of a contract.'],
      },
    ],
    sources: [
      { name: 'Ofcom: Price rises, and your rights', url: 'https://www.ofcom.org.uk/phones-and-broadband/saving-money/telecoms-price-rises-what-are-your-rights' },
      { name: 'Ofcom: Switching mobile provider', url: 'https://www.ofcom.org.uk/phones-and-broadband/switching-provider/switching-mobile-phone-provider' },
      { name: 'Ofcom: Switching broadband provider', url: 'https://www.ofcom.org.uk/phones-and-broadband/switching-provider/switching-broadband-provider' },
    ],
    module: 'arriving/bills',
    game: 'deals',
  },
  {
    id: 'scholarships-and-bursaries',
    icon: 'grow',
    title: 'Money for uni that you don\'t pay back',
    summary: 'Scholarships, bursaries, grants and hardship funds: who they\'re for, where to look, and what to check before you apply.',
    also: 'scholarship bursary grant hardship fund free money university college funding fees',
    spaces: ['money', 'work'],
    minAge: 16,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Four names for it',
        list: ['Scholarship: often for good grades, sport or music.', 'Bursary: often for people whose family doesn\'t have much, or who\'ve had a harder start.', 'Grant: often from a charity, for something in particular.', 'Hardship fund: for when you\'re already at uni, and the money runs out.'],
        after: 'People mix these words up, so read what each one is for. You don\'t usually pay any of them back. Check with a hardship fund, though: now and then it\'s a loan.',
      },
      {
        heading: 'Where to look',
        list: ['The uni\'s own website. Each one has its own money, and its own rules.', 'The search on the UCAS website.', 'The student support team. Ask them, "What could I apply for?"'],
      },
      {
        heading: 'It isn\'t only for top grades',
        text: ['There\'s money for students who\'ve been in care, who are disabled, who have children, or whose family doesn\'t have much. There\'s more for some subjects, such as nursing and social work. Many students never apply.'],
      },
      {
        heading: 'Before you spend an evening on it',
        list: ['Am I the kind of person it\'s for?', 'How much is it, and is it every year or only once?', 'When does it close?', 'What do they want: a form, an essay, an interview?', 'Would I have to do anything in return?'],
      },
      {
        heading: 'If somebody asks you for money',
        text: ['Be careful if you have to pay to apply. And if a message says that you\'ve won one that you never applied for, and asks for a fee or your bank details, it\'s a scam.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Extra money from your university or college', url: 'https://www.gov.uk/extra-money-pay-university' },
      { name: 'UCAS: Scholarships, grants and bursaries', url: 'https://www.ucas.com/money-and-student-life/money/scholarships-grants-and-bursaries' },
    ],
    module: 'routes/university',
  },
  {
    id: 'you-have-lost-your-wallet',
    icon: 'lock',
    title: 'You\'ve lost your wallet: what to do, in order',
    summary: 'Freeze first, and look for it second. Who to tell about your cards, licence and passport, and what each one costs.',
    also: 'lost wallet purse stolen bank card debit card licence passport id driving freeze cancel pickpocket bag',
    spaces: ['money', 'living'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'First: your bank cards',
        list: ['Freeze the card in your bank\'s app. You can undo it if it turns up in your coat.', 'No app? Call 159 and say the name of your bank. Most banks are on it.', 'If you think that it was stolen, tell them to cancel it, and look for payments that you didn\'t make.'],
      },
      {
        heading: 'Then: look for it',
        text: ['Go back over the last hour. Call the last place you paid, and the bus or train company\'s lost property.'],
      },
      {
        heading: 'If it isn\'t coming back',
        list: ['Driving licence or provisional: get a new one on GOV.UK. It costs £20, and it\'s usually there within a week. If it was stolen, tell the police first.', 'Passport: cancel it on GOV.UK as soon as you can, so that nobody else can use it.', 'Travel card, student card and work pass: tell whoever gave it to you.'],
        after: 'In Northern Ireland, licences come from nidirect.',
      },
      {
        heading: 'For the next few months',
        text: ['Somebody could use your name and address to borrow money. Open your post, read your bank statement, and look at your credit file if you\'re 18 or over. A bill for something you didn\'t buy is a sign. Tell the company, and then tell Report Fraud.'],
      },
      {
        heading: 'Five minutes now',
        text: ['Take out anything that you don\'t need to carry. Passports are safer at home. Write down which cards are in there, so that you know what to cancel.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Replace a driving licence', url: 'https://www.gov.uk/apply-online-to-replace-a-driving-licence' },
      { name: 'GOV.UK: Cancel a lost or stolen passport', url: 'https://www.gov.uk/report-a-lost-or-stolen-passport' },
      { name: 'ICO: Identity theft', url: 'https://ico.org.uk/for-the-public/identity-theft/' },
    ],
    module: 'scams/help',
  },
];
