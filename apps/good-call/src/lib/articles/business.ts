// Articles for Business. Facts read from their sources on the day in `checked`. Where they
// are about the law, they are about the UK, and say so.

import type { Article } from './types';

const day = '2026-12-31';

export const business: Article[] = [
  {
    id: 'from-idea-to-first-sale',
    icon: 'stall',
    title: 'From an idea to your first sale',
    summary: 'You don\'t need a logo, an office or a loan. You need one person who will pay for what you make. Here is how to find out if they will.',
    spaces: ['business'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Start with a problem',
        text: ['The best ideas fix something that annoys people. Listen for "I wish someone would" and "I can never find". Then ask who has that problem, and what they do about it now.'],
      },
      {
        heading: 'Ask about their life, not your idea',
        text: ['If you say "Would you buy this?", people will say yes to be kind. Ask "When did you last need one?" and "What did you pay?" What people have done tells you more than what they say they will do.'],
      },
      {
        heading: 'Make the smallest version',
        text: ['Ten cards, not a thousand. One garden, not a gardening company. If nobody wants it, you have lost a weekend, and not your savings.', 'In four studies with 759 new firms, some founders were taught to test their ideas the way a scientist would. They were more likely to drop the ones that weren\'t working.'],
      },
      {
        heading: 'Work out the price',
        text: ['Add up what one costs you, and include the bag, the postage and the website\'s share. Your price has to beat that. Then count your time as well: £3 of profit for two hours\' work is a hobby.'],
      },
      {
        heading: 'Ask for the sale',
        text: ['Tell ten people what it is, who it is for and what it costs. Some will say no. Ask them why, and thank them, because that is the most useful thing you will hear all week.'],
      },
      {
        heading: 'Then do the paperwork',
        text: ['In the UK, you can start selling as yourself without registering first. Keep a note of every sale and every cost from day one. If you sell more than £1,000 in a tax year, you have to register for Self Assessment.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Set up a business', url: 'https://www.gov.uk/set-up-business' },
      { name: 'Camuffo and others: A scientific approach to entrepreneurial decision-making', url: 'https://openaccess.city.ac.uk/id/eprint/32437' },
    ],
    module: 'starting/testing',
    game: 'founder',
  },
  {
    id: 'business-instead-of-university',
    icon: 'sign',
    title: 'Starting a business instead of going to university',
    summary: 'It can be a good choice, and it isn\'t the easy one. Here are the real numbers, and some ways to try it without closing any doors.',
    spaces: ['business', 'work'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'You need no qualification',
        text: ['Nobody checks your grades before you sell something. Some work does have rules, such as anything with gas, food, children or money, so look those up first.', 'In England, you have to stay in some kind of education or training until you are 18. You can run a business alongside it.'],
      },
      {
        heading: 'What the numbers say',
        text: ['About 38% of the UK businesses that started in 2020 were still going five years later. That means more than 6 in 10 had closed.', 'Closing isn\'t always failing. Some people sold up, found a job they liked more, or started something better. Still, plan for it not to work the first time.'],
      },
      {
        heading: 'It doesn\'t have to be either, or',
        list: ['Start in the evenings, while you study or work.', 'Do an apprenticeship in the trade you want to run one day. You are paid to learn it.', 'Give it one year, with a date to look at how it is going.', 'Study later. Universities take people of every age.'],
      },
      {
        heading: 'Before you leave anything',
        dos: ['Make some sales first.', 'Save enough for a few months of bills.', 'Know what would make you stop, and write it down.'],
        donts: ['Don\'t borrow to pay for everyday living.', 'Don\'t leave because of a video about somebody\'s car.', 'Don\'t burn bridges. You may want that reference.'],
      },
      {
        heading: 'Help that is free',
        text: ['From 18 to 30, the King\'s Trust Enterprise programme gives you workshops and a mentor in the UK, and you can apply for a grant or a loan. At school, ask if they run Young Enterprise, where a team sets up a real company. In over 100 countries, look for Junior Achievement.'],
      },
    ],
    sources: [
      { name: 'Office for National Statistics: Business demography', url: 'https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/bulletins/businessdemography/latest' },
      { name: 'GOV.UK: Enterprise programme for young people', url: 'https://www.gov.uk/business-finance-support/enterprise-programme-for-young-people-uk' },
      { name: 'GOV.UK: When you can leave school', url: 'https://www.gov.uk/know-when-you-can-leave-school' },
      { name: 'Young Enterprise: Our programmes', url: 'https://www.young-enterprise.org.uk/what-we-do/our-programmes' },
      { name: 'JA Worldwide', url: 'https://www.jaworldwide.org/' },
    ],
    module: 'routes/choosing',
    game: 'founder',
  },
  {
    id: 'starting-before-18',
    icon: 'cap',
    title: 'Can you run a business before you\'re 18?',
    summary: 'In the UK, yes. A few parts have an age on them, so here is what they are, and how to stay safe while you do it.',
    spaces: ['business'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What you can do now',
        text: ['You can sell what you make, or be paid to walk dogs, cut grass or teach someone guitar. Tell an adult at home what you are doing, and where. They may spot something you haven\'t.', 'If you go to people\'s homes, take someone with you the first time.'],
      },
      {
        heading: 'What has an age on it',
        list: ['About 16: you are sent a National Insurance number. You need one to register for Self Assessment.', '16: you can be a director of a limited company.', '17: you can ask for a licence to sell in the street, in England and Wales.', '18: you can sign most contracts on your own, and apply for a Start Up Loan.'],
        after: 'Many selling websites and payment apps want you to be 18 as well. Read their rules first, and ask an adult if they will run the account with you.',
      },
      {
        heading: 'Tax doesn\'t care how old you are',
        text: ['The same rules cover you and your grandad. If you sell more than £1,000 in a tax year, tell HMRC. That is everything you took, before your costs come off. Below it, you usually don\'t have to, though you should still keep your records.'],
      },
      {
        heading: 'School comes too',
        text: ['Pick something that can stop for exams. Tell customers when you are free, and don\'t promise a date you can\'t keep.'],
      },
      {
        heading: 'Stay safe online',
        dos: ['Use a separate email, with a name that isn\'t your own.', 'Meet buyers with an adult, somewhere busy.', 'Ask to be paid before you post anything.'],
        donts: ['Don\'t put your school, address or birthday on your page.', 'Don\'t accept a payment for more than the price. It is a scam.', 'Don\'t let anyone use your bank account.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Appoint directors', url: 'https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretaries' },
      { name: 'GOV.UK: National Insurance numbers', url: 'https://www.gov.uk/apply-national-insurance-number' },
      { name: 'GOV.UK: Tax-free allowances on trading income', url: 'https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income' },
      { name: 'GOV.UK: Apply for a Start Up Loan', url: 'https://www.gov.uk/apply-start-up-loan' },
      { name: 'GOV.UK: Patents, if you\'re under 18', url: 'https://www.gov.uk/patent-your-invention' },
      { name: 'UK law: Street trading licences', url: 'https://www.legislation.gov.uk/ukpga/1982/30/schedule/4' },
    ],
    module: 'starting/ideas',
    game: 'profit',
  },
  {
    id: 'selling-and-tax',
    icon: 'ledger',
    title: 'Selling online: when do you have to pay tax?',
    summary: 'Clearing out your wardrobe isn\'t a business. Buying things to sell on is. In the UK, £1,000 a year is the number to remember.',
    also: 'vat value added tax',
    spaces: ['business', 'money'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Is it trading?',
        text: ['Selling your old clothes now and then usually isn\'t. You are probably trading if you make things to sell, buy things to sell for more, sell regularly, or are paid to do something for people.'],
      },
      {
        heading: 'The £1,000 rule',
        text: [
          'If all your trading brings in £1,000 or less in a tax year, you usually don\'t have to tell HMRC. Keep a record anyway. A tax year runs from 6 April to 5 April.',
          'It is what you take, before any costs. If you sell £1,200 of candles and spent £900 making them, you are over it.',
          'Over £1,000? Register for Self Assessment by 5 October after the tax year ends. The government plans to change the limit to £3,000 from April 2027. It isn\'t law yet, so check before you rely on it.',
        ],
      },
      {
        heading: 'Telling them isn\'t the same as paying',
        text: ['You only pay tax on your profit, and most people can earn £12,570 in a year before Income Tax starts. That is everything added together, so a job counts too.', 'VAT is a different tax. You don\'t have to think about it until you have sold more than £90,000 in 12 months.'],
      },
      {
        heading: 'What the websites report',
        text: ['Selling sites have to tell HMRC about people who make 30 or more sales in a year, or take more than about £1,700. They send you a copy.', 'It doesn\'t mean that you owe anything. It isn\'t a new tax, whatever you may have seen online.'],
      },
      {
        heading: 'A record that takes one minute',
        list: ['The date', 'What you sold, or bought', 'How much it was', 'Who it was from, with a photo of the receipt'],
        after: 'Do it on the day. Nobody remembers in January.',
      },
    ],
    sources: [
      { name: 'GOV.UK: Tax-free allowances on trading income', url: 'https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income' },
      { name: 'GOV.UK: Working for yourself', url: 'https://www.gov.uk/working-for-yourself' },
      { name: 'GOV.UK: Selling on a digital platform', url: 'https://www.gov.uk/guidance/selling-goods-or-services-on-a-digital-platform' },
      { name: 'GOV.UK: Income Tax rates', url: 'https://www.gov.uk/income-tax-rates' },
      { name: 'GOV.UK: Register as a sole trader', url: 'https://www.gov.uk/become-sole-trader/register-sole-trader' },
      { name: 'GOV.UK: When to register for VAT', url: 'https://www.gov.uk/register-for-vat' },
      { name: 'GOV.UK: Increasing the trading allowance', url: 'https://www.gov.uk/government/publications/income-tax-increasing-the-trading-allowance/increasing-the-trading-allowance' },
    ],
    module: 'running/records',
    game: 'profit',
  },
  {
    id: 'sole-trader-or-company',
    icon: 'hall',
    title: 'Sole trader or limited company?',
    summary: 'Most people in the UK start as a sole trader, because it is simple. A company is more work, and keeps your own money apart from its debts.',
    spaces: ['business'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Sole trader',
        text: ['You and the business are the same thing. You can start today, keep all of the profit after tax, and fill in one tax return a year.', 'The catch is that its debts are your debts. If it owes £5,000 and can\'t pay, you do.'],
      },
      {
        heading: 'Limited company',
        text: ['The company is separate from you. It has its own money, its own tax and its own debts. If it goes wrong, you usually lose only what you put in.', 'You have to register it first, send in accounts every year, and follow rules about taking money out. Your name, and an address, go on a public list.'],
      },
      {
        heading: 'How to choose',
        dos: ['Start as a sole trader if you are trying something out.', 'Think about a company if you could end up owing a lot, or are starting with other people.', 'Ask an accountant once you are making real money.'],
        donts: ['Don\'t set up a company to look bigger.', 'Don\'t use your home address if you want it kept private. You can use another one.', 'Don\'t mix the company\'s money with yours. It isn\'t yours until it pays you.'],
      },
      {
        heading: 'You can change your mind',
        text: ['It is usually easier to go from sole trader to company than the other way round. So starting simple rarely costs you anything.'],
      },
      {
        heading: 'Whichever you pick',
        text: ['Keep records from day one. Check if your work needs a licence or insurance. If your customers would lose money when you make a mistake, insurance is worth pricing early.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Set up a business', url: 'https://www.gov.uk/set-up-business' },
      { name: 'GOV.UK: Become a sole trader', url: 'https://www.gov.uk/become-sole-trader' },
      { name: 'GOV.UK: Set up a private limited company', url: 'https://www.gov.uk/limited-company-formation' },
    ],
    module: 'running/rules',
  },
  {
    id: 'money-to-start',
    icon: 'coins',
    title: 'Where to find money to start with',
    summary: 'The cheapest money is what your first customers pay you. After that come savings, grants and loans, in that order.',
    spaces: ['business'],
    minAge: 16,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'First, need less',
        text: ['Borrow the drill. Use the free version. Make to order, so that customers pay before you buy anything. Many businesses need far less than people think to make their first sale.'],
      },
      {
        heading: 'Grants',
        text: ['You don\'t pay a grant back. In the UK, people aged 18 to 30 on the King\'s Trust Enterprise programme can apply for up to £500 to test an idea, and up to £5,000 to start. Nobody is promised one.', 'Your council or local growth hub may have others. A real grant never asks you for a fee first.'],
      },
      {
        heading: 'Loans',
        text: ['A government Start Up Loan is £500 to £25,000, from 18. You pay it back over one to five years, at 7.5% interest a year, and they check your credit. It comes with a year of free mentoring.', 'It is a personal loan. If the business closes, you still owe it. So borrow what you could pay back from a job.'],
      },
      {
        heading: 'Family and friends',
        text: ['It can be kind, and it can end a friendship. Write down if it is a gift, a loan or a share, when it will be paid back, and what happens if it all goes wrong.'],
      },
      {
        heading: 'What to stay away from',
        list: ['Anyone who wants a payment to "release" your loan', 'Credit cards for things that might not sell', 'Lenders who aren\'t on the Financial Conduct Authority\'s register', 'Investors who won\'t put it in writing'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Apply for a Start Up Loan', url: 'https://www.gov.uk/apply-start-up-loan' },
      { name: 'GOV.UK: Enterprise programme for young people', url: 'https://www.gov.uk/business-finance-support/enterprise-programme-for-young-people-uk' },
      { name: 'GOV.UK: Get help and support for your business', url: 'https://www.gov.uk/get-business-support' },
    ],
    module: 'starting/funding',
    game: 'founder',
  },
  {
    id: 'selling-rules',
    icon: 'tag',
    title: 'Selling online in the UK: what you owe your customers',
    summary: 'Say who you are, show the full price, and give refunds when the law says so. It is less work than an argument.',
    spaces: ['business'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Before they buy',
        text: ['Your page needs to tell people:'],
        list: ['Your business name, and how to reach you', 'What it is, honestly described', 'The full price, with delivery', 'How long it will take', 'How to cancel'],
      },
      {
        heading: 'If they change their mind',
        text: ['People who buy online can usually cancel up to 14 days after it arrives, without a reason. They have another 14 days to send it back. You then have 14 days to refund them, with the standard delivery they paid.', 'If you never told them that they could cancel, they may have up to a year longer.'],
      },
      {
        heading: 'What they can\'t send back',
        text: ['Something made specially for them, food that goes off, and sealed things that aren\'t clean once opened, unless there is a fault.'],
      },
      {
        heading: 'If it is faulty',
        text: ['You owe them a full refund if it is broken, or isn\'t what you said it was. That is true in a sale too. A sign that says "no refunds" is against the law.'],
      },
      {
        heading: 'Reviews',
        dos: ['Ask real customers for a review.', 'Say so, if you gave them something for it.', 'Reply to bad ones kindly.'],
        donts: ['Don\'t write your own.', 'Don\'t ask friends who never bought anything.', 'Don\'t hide the bad ones. Fake reviews have been banned since April 2025.'],
      },
      {
        heading: 'Food and other extras',
        text: ['If you sell food, register with your council at least 28 days before you start. Toys, make-up and electrical things have safety rules of their own, so look those up before you make a batch.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Online and distance selling', url: 'https://www.gov.uk/online-and-distance-selling-for-businesses' },
      { name: 'GOV.UK: Accepting returns and giving refunds', url: 'https://www.gov.uk/accepting-returns-and-giving-refunds' },
      { name: 'GOV.UK: Fake reviews', url: 'https://www.gov.uk/government/publications/fake-reviews' },
      { name: 'GOV.UK: Food business registration', url: 'https://www.gov.uk/guidance/food-business-registration' },
    ],
    module: 'running/rules',
    game: 'founder',
  },
  {
    id: 'names-and-ideas',
    icon: 'shield',
    title: 'Your name, your logo, your idea: what is protected?',
    summary: 'In the UK, what you draw, write or record is yours the moment you make it. A name needs more care, and a bare idea can\'t be owned.',
    also: 'trademark trademarks',
    spaces: ['business'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'What you make is yours',
        text: ['Drawings, photos, words, music and code are covered by copyright as soon as they exist. You don\'t apply, and you don\'t pay. Keep the dated files, so that you can show when you made them.', 'It works both ways. A picture you found online belongs to someone else, so ask first, or take your own.'],
      },
      {
        heading: 'Pick a name nobody has',
        list: ['Search for it online.', 'Look on Companies House, and in the trade mark register.', 'Say it out loud on the phone. Can people spell it?', 'Check that the web address is free.'],
        after: 'If your name is too close to a trade mark, you may have to change it, after you have printed the bags.',
      },
      {
        heading: 'Trade marks',
        text: ['A trade mark stops other people from using your name or logo for the same kind of thing. In the UK it costs at least £205, and lasts ten years. Most people don\'t need one on day one. It makes sense once strangers know your name.'],
      },
      {
        heading: 'Ideas on their own',
        text: ['Nobody can own "a dog-walking app". What counts is how well you do it. So don\'t be too scared to tell people about it, because you need to hear what they think.', 'If you have invented a new way for something to work, that is different. Get advice before you show it to the public, because after that you may not be able to get a patent.'],
      },
      {
        heading: 'If someone copies you',
        text: ['Save a picture of the page. Write to them first, politely, with your proof. Most selling sites have a form for reporting copies. The Intellectual Property Office has free guides.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: How copyright protects your work', url: 'https://www.gov.uk/copyright' },
      { name: 'GOV.UK: Register a trade mark', url: 'https://www.gov.uk/how-to-register-a-trade-mark' },
      { name: 'GOV.UK: Choose your business name', url: 'https://www.gov.uk/become-sole-trader/choose-your-business-name' },
      { name: 'GOV.UK: Apply for a patent', url: 'https://www.gov.uk/patent-your-invention' },
    ],
    module: 'running/rules',
  },
  {
    id: 'what-research-says',
    icon: 'flask',
    title: 'What research says about people who start well',
    summary: 'You aren\'t born with it. In three big studies, small habits made the difference, and all of them can be learned.',
    spaces: ['business'],
    minAge: 13,
    published: day,
    checked: day,
    parts: [
      {
        heading: 'Start things yourself',
        text: [
          'In Togo, 1,500 people who ran small businesses were split into three groups. One had normal business training. One was taught to spot chances, act before being asked, and keep going after a setback. One had nothing.',
          'Over two years, the second group\'s profits went up by 30%. The normal training made too small a difference to be sure of.',
        ],
      },
      {
        heading: 'Treat your idea as a guess',
        text: ['Researchers worked with 759 new firms, and taught some of them to test ideas like a scientist: say what you think is true, find out, then decide.', 'Those founders dropped weak ideas more often. When they did change direction, they did it once or twice, not over and over.'],
      },
      {
        heading: 'Keep the money simple',
        text: ['In the Dominican Republic, some small business owners were taught full bookkeeping, and others a few rules of thumb, such as keeping the business\'s money apart from their own. The simple rules worked better.'],
      },
      {
        heading: 'What you can try this week',
        list: ['Do one useful thing that nobody asked you to do.', 'Write down one thing you are assuming, and check it with three people.', 'Put the money you make in its own jar or account.'],
      },
      {
        heading: 'What it can\'t tell you',
        text: ['These were real tests, in particular places, with people who already had a business. They show what helps on average. They can\'t promise that yours will work, and neither can anyone selling you a secret.'],
      },
    ],
    sources: [
      { name: 'Campos and others: Teaching personal initiative beats traditional training', url: 'https://hdl.handle.net/10986/28386' },
      { name: 'Camuffo and others: A scientific approach to entrepreneurial decision-making', url: 'https://openaccess.city.ac.uk/id/eprint/32437' },
      { name: 'Drexler, Fischer and Schoar: Keeping it simple', url: 'https://www.aeaweb.org/articles?id=10.1257/app.6.2.1' },
    ],
    module: 'lasting/setbacks',
    game: 'founder',
  },
  {
    id: 'your-first-client',
    icon: 'hand',
    title: 'Your first paid job for a client',
    summary: 'Somebody wants to pay you for a logo, a video or a website. What to agree first, what goes on the bill, and what to do if they pay late.',
    also: 'freelance freelancer freelancing client gig commission self employed invoice late payment youtuber streamer designer editor',
    spaces: ['business', 'work'],
    minAge: 16,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Before you start',
        text: ['Write it down, even for a friend. An email is enough:'],
        list: ['What you\'ll make, and when it\'ll be ready.', 'How many changes they can ask for.', 'The price, and the day that they\'ll pay.', 'What happens if they change their mind.'],
        after: 'On a bigger job, ask for some of the money before you start.',
      },
      {
        heading: 'The bill',
        text: ['It\'s called an invoice. Put these on it:'],
        list: ['The word "invoice", and a number of its own.', 'Your name and address, and theirs.', 'What you did, and when.', 'The date, and the total.'],
        after: 'Add how to pay you, and by when. Keep a copy of every one.',
      },
      {
        heading: 'If they pay late',
        text: ['Send a friendly reminder first. Most late bills are just forgotten.', 'If the client is a business, and you didn\'t agree a date, the payment is late after 30 days. In the UK you can then add interest: 8%, plus the Bank of England\'s rate.'],
      },
      {
        heading: 'Tell the tax office?',
        text: ['You can start straight away. But if you earn more than £1,000 from your own work in a tax year, you have to register with HMRC. The year runs from 6 April to 5 April. That\'s what comes in, before you take off any costs.'],
      },
    ],
    sources: [
      { name: 'GOV.UK: Become a sole trader', url: 'https://www.gov.uk/become-sole-trader' },
      { name: 'GOV.UK: What an invoice must include', url: 'https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include' },
      { name: 'GOV.UK: Late payments between businesses', url: 'https://www.gov.uk/late-commercial-payments-interest-debt-recovery' },
    ],
    module: 'starting/pricing',
  },
  {
    id: 'paid-to-make-videos',
    icon: 'video',
    title: 'Can you get paid to make videos?',
    summary: 'You can, but it takes a while. What YouTube asks for before it pays, when you have to say "ad", and when to tell the tax office.',
    also: 'youtuber youtube become tiktok streamer twitch influencer creator content monetise sponsor sponsorship brand deal famous',
    spaces: ['business', 'money'],
    minAge: 13,
    published: '2027-01-02',
    checked: '2027-01-02',
    parts: [
      {
        heading: 'Before YouTube shares its advert money',
        list: ['1,000 subscribers, and', '4,000 hours watched in a year, or 10 million views of Shorts in 90 days.', 'Then somebody checks your channel. That usually takes about a month.', 'Under 18? The money has to go to a parent or guardian\'s account.'],
        after: 'Plan as if it will pay nothing, and treat anything else as a bonus.',
      },
      {
        heading: 'What you get either way',
        text: ['You learn to film, edit, write and explain something clearly. Those are real skills. Small businesses pay people for them, and you don\'t need a single subscriber.'],
      },
      {
        heading: 'If a company gives you something',
        text: ['Money, a free hoodie and a discount code that pays you all count, even if you never asked for them. People have to be able to tell straight away that it\'s an advert. Put "Ad" at the start, where nobody can miss it.'],
      },
      {
        heading: 'If you earn from it',
        list: ['Up to £1,000 a year, before costs, you don\'t usually have to tell HMRC.', 'Over that, register for Self Assessment.', 'Keep a list of what came in, and what you spent.'],
      },
      {
        heading: 'Look after yourself',
        list: ['Don\'t show your school, your street or where you are right now.', 'Ask your friends before you put them in it.', 'Turn comments off when you need to.', 'Don\'t pay anybody who says that they\'ll make you famous.'],
      },
    ],
    sources: [
      { name: 'YouTube: Partner Programme rules', url: 'https://support.google.com/youtube/answer/72851?hl=en-GB' },
      { name: 'YouTube: If you\'re under 18', url: 'https://support.google.com/adsense/answer/2533300?hl=en-GB' },
      { name: 'ASA: Recognising ads from influencers', url: 'https://www.asa.org.uk/advice-online/recognising-ads-social-media.html' },
      { name: 'GOV.UK: Tax-free allowances on trading income', url: 'https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income' },
    ],
    module: 'starting/ideas',
  },
];
