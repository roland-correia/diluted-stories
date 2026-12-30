// The scam library: every kind of scam named in the official UK lists we checked, in
// plain words. No list can hold every scam, because the story changes every week. The
// tricks underneath change far less, which is what the scams course teaches.
//
// Lists checked on 30 December 2026: the A to Z from Report Fraud (the UK's national
// reporting service), Stop! Think Fraud (the government's campaign), the Financial Conduct
// Authority's ScamSmart, Age UK, JobsAware and Which?. Frauds against companies and the
// state, such as benefit fraud or procurement fraud, are left out.
// A `draft` entry waits for a specialist to review it and is never shown.

export const SCAM_GROUPS = {
  messages: 'Messages and calls',
  money: 'Investments and quick money',
  shopping: 'Buying, selling and renting',
  jobs: 'Jobs and earning',
  people: 'Friends, dating and family',
  accounts: 'Accounts, devices and identity',
  after: 'At the door and after a scam',
} as const;
export type ScamGroup = keyof typeof SCAM_GROUPS;

/** For the "Good to know if you are…" filter. A guide to what to read first, not a claim about who gets caught. */
export const SCAM_READERS = {
  teen: 'a teenager',
  student: 'a student',
  jobseeker: 'looking for work',
  parent: 'a parent',
  later: 'retired, or close to it',
  dating: 'dating online',
} as const;
export type ScamReader = keyof typeof SCAM_READERS;

const SOURCES = {
  rf: { name: 'Report Fraud, A to Z', url: 'https://www.reportfraud.police.uk/collection/a-z-fraud/' },
  stf: { name: 'Stop! Think Fraud', url: 'https://stopthinkfraud.campaign.gov.uk/how-to-spot-fraud/' },
  fca: { name: 'FCA ScamSmart', url: 'https://www.fca.org.uk/scamsmart' },
  age: { name: 'Age UK', url: 'https://www.ageuk.org.uk/information-advice/money-legal/scams-fraud/' },
  jobs: { name: 'JobsAware', url: 'https://www.jobsaware.co.uk/' },
  which: { name: 'Which?', url: 'https://www.which.co.uk/consumer-rights/scams' },
  qr: { name: 'Which?, fake QR codes', url: 'https://www.which.co.uk/news/article/quishing-scams-warning-how-to-spot-and-avoid-dodgy-qr-codes-asYsH0h6jjP1' },
  whatsapp: { name: 'Which?, WhatsApp scams', url: 'https://www.which.co.uk/consumer-rights/advice/how-to-spot-a-whatsapp-scam-a7Lyx1W6HCVK' },
  ncsc: { name: 'National Cyber Security Centre', url: 'https://www.ncsc.gov.uk/blogs/sim-swap-fraud-how-criminals-use-phone-numbers-to-access-your-online-accounts' },
  im: { name: 'Internet Matters', url: 'https://www.internetmatters.org/issues/online-scams/learn-about-online-scams/' },
  pets: { name: 'GOV.UK, Get your pet safely', url: 'https://getyourpetsafely.campaign.gov.uk/' },
  hmrc: { name: 'GOV.UK, HMRC scams', url: 'https://www.gov.uk/topic/dealing-with-hmrc/phishing-scams' },
} as const;
export type ScamSource = keyof typeof SOURCES;
export const scamSources: Record<ScamSource, { name: string; url: string }> = SOURCES;

export interface Scam {
  id: string;
  name: string;
  /** Other names people search for. */
  also?: string;
  group: ScamGroup;
  readers: ScamReader[];
  /** How it goes, in a sentence or two. */
  how: string;
  signs: string[];
  /** What to do. */
  act: string;
  source: ScamSource;
  draft?: boolean;
}

const all: Scam[] = [
  // ---------------------------------------------------------- messages and calls
  { id: 'phishing', name: 'Fake emails', also: 'phishing', group: 'messages', readers: ['student', 'later'], how: 'An email that looks like a bank, shop or service sends you to a copy of its website to collect your password or card details.', signs: ['A link to sign in or pay', 'A problem that must be fixed today'], act: "Do not use the link. Open the company's own app or website. Forward the email to report@phishing.gov.uk.", source: 'rf' },
  { id: 'smishing', name: 'Fake texts and delivery fees', also: 'smishing, parcel text', group: 'messages', readers: ['teen', 'student', 'parent', 'later'], how: 'A text says a parcel is waiting for a small fee. The fee is not the point: the page collects your card details for a bigger theft later.', signs: ['A small fee and a link', 'You are not sure what the parcel is'], act: 'Forward it to 7726 and delete it. Check a real parcel in the app or website you ordered from.', source: 'rf' },
  { id: 'vishing', name: 'Fake phone calls', also: 'vishing, number spoofing', group: 'messages', readers: ['later'], how: 'A caller says they are from your bank, a phone company or the police. The number on your screen can be faked to look real.', signs: ['They called you', 'They ask for a code, a PIN or remote access'], act: 'Hang up. Ring back on 159 for your bank, or a number you already have.', source: 'rf' },
  { id: 'safe-account', name: 'The "safe account" call', also: 'bank impersonation, police impersonation', group: 'messages', readers: ['parent', 'later'], how: 'Someone from "your bank" or "the police" says your money is in danger and must be moved to a safe account. The account is theirs.', signs: ['You are told to move your own money', 'You are told not to tell the bank why'], act: 'No bank or police officer will ever ask you to do this. Hang up and dial 159.', source: 'stf' },
  { id: 'hi-mum', name: '"Hi Mum" messages', also: 'WhatsApp family scam', group: 'messages', readers: ['parent', 'later'], how: 'A message from a new number says it is your child with a broken phone, and soon asks for money.', signs: ['A new number', 'An urgent bill they cannot pay'], act: 'Ring your child on the old number, or ask something only they would know.', source: 'whatsapp' },
  { id: 'hmrc', name: 'Tax refunds and tax threats', also: 'HMRC scam', group: 'messages', readers: ['student', 'jobseeker'], how: 'A message offers a tax refund, or threatens arrest over unpaid tax, and asks for bank details.', signs: ['A refund you did not ask for', 'A threat of arrest'], act: 'Sign in to your tax account through GOV.UK yourself. Forward fake texts to 60599 and emails to phishing@hmrc.gov.uk.', source: 'hmrc' },
  { id: 'tv-licence', name: 'TV Licence messages', group: 'messages', readers: ['student', 'later'], how: 'An email or text says your TV Licence payment failed and sends you to a fake page.', signs: ['A payment problem you did not expect', 'It does not use your name'], act: 'Check on the TV Licensing website, typed in yourself.', source: 'age' },
  { id: 'ai-voice', name: 'Copied voices', also: 'AI voice cloning, deepfake call', group: 'messages', readers: ['parent', 'later'], how: 'AI copies the voice of someone you love. They sound upset and need money now.', signs: ['An emergency and a request for money', 'They ask you to keep it secret'], act: 'Hang up and call them back. Agree a family safe word before you ever need it.', source: 'age' },
  { id: 'qr', name: 'Fake QR codes', also: 'quishing', group: 'messages', readers: ['student', 'parent'], how: 'A sticker over a real QR code, for example on a parking machine, leads to a fake payment page.', signs: ['A sticker on top of another', 'A web address that looks wrong'], act: "Pay through the company's own app, or type its address yourself.", source: 'qr' },
  { id: 'postal', name: 'Prize and lottery letters', also: 'postal scam, lottery fraud', group: 'messages', readers: ['later'], how: 'A letter says you have won a prize or an inheritance, and asks for a fee to release it.', signs: ['You did not enter', 'You pay before you receive'], act: 'You never pay to collect a real prize. Report scam post to Royal Mail on 0800 011 3466.', source: 'rf' },

  // ---------------------------------------------------------- investments and quick money
  { id: 'crypto', name: 'Crypto investment scams', group: 'money', readers: ['teen', 'student'], how: 'A website or app shows your money growing. When you try to take it out, there is always one more fee.', signs: ['Profits that only go up', 'A fee to withdraw your own money'], act: 'Check the firm with the FCA before you pay anything. If you have paid, call your bank.', source: 'fca' },
  { id: 'celebrity', name: 'Fake celebrity adverts', also: 'deepfake advert', group: 'money', readers: ['later', 'student'], how: 'A video of a famous person recommends an investment. They never said it.', signs: ['A famous face selling an investment', 'A form that leads to a phone call'], act: 'Ignore it, however real it looks. Report the advert to the Advertising Standards Authority.', source: 'age' },
  { id: 'ponzi', name: 'Ponzi schemes', group: 'money', readers: ['student', 'parent', 'later'], how: 'Early investors are paid with money from new ones, so it looks as if it works. It falls apart when new money runs out.', signs: ['Steady high returns with no bad months', 'Nobody can explain where the profit comes from'], act: 'Being paid once does not prove it is real. Check the FCA register and stop paying in.', source: 'rf' },
  { id: 'pyramid', name: 'Pyramid schemes', group: 'money', readers: ['student', 'parent', 'jobseeker'], how: 'You pay to join and earn by bringing in others, not by selling something people want. Most people lose money.', signs: ['You pay to join', 'You are told to recruit friends'], act: 'Walk away, and do not bring anyone else in. Pyramid schemes are illegal.', source: 'rf' },
  { id: 'get-rich-quick', name: 'Get-rich-quick courses and gurus', group: 'money', readers: ['teen', 'student', 'jobseeker'], how: 'Someone shows off cars and cash, then sells the secret: a course, a group or trading signals.', signs: ['Screenshots as proof', 'The price goes up tonight'], act: 'Ask how they really earn: usually by selling the course. Real advisers are on the FCA register.', source: 'fca' },
  { id: 'forex', name: 'Forex and online trading scams', also: 'foreign exchange, binary options, copy trading', group: 'money', readers: ['student', 'jobseeker'], how: 'A trading site or social media group promises easy profits. The site may be fake, or the results made up.', signs: ['Guaranteed profits', 'A "manager" who trades for you'], act: 'Check the firm on the FCA register. Selling binary options to the public is banned in the UK.', source: 'fca' },
  { id: 'clone-firm', name: 'Clone firms', group: 'money', readers: ['later'], how: 'Scammers copy the name, address and registration number of a real investment firm.', signs: ['Contact details that differ from the FCA register', 'They contacted you first'], act: 'Ring the firm on the number in the FCA register, not the one you were given.', source: 'fca' },
  { id: 'boiler-room', name: 'Share and bond scams', also: 'boiler room, land banking, carbon credits', group: 'money', readers: ['later'], how: 'A confident caller sells shares, bonds, plots of land or carbon credits that are worthless or do not exist.', signs: ['A cold call about an investment', 'Pressure to decide on the phone'], act: 'Hang up on cold calls about investments. Check with the FCA.', source: 'rf' },
  { id: 'pension', name: 'Pension scams', also: 'early pension release', group: 'money', readers: ['later'], how: 'An offer to move your pension, review it for free, or open it early. You can lose the pension and get a large tax bill.', signs: ['A free pension review you did not ask for', 'Money before the age of 55'], act: 'Cold calls about pensions are illegal. Hang up, and get free help from MoneyHelper.', source: 'fca' },
  { id: 'loan-fee', name: 'Loan fee fraud', also: 'advance fee loan', group: 'money', readers: ['jobseeker', 'parent'], how: 'You are offered a loan, but have to pay a fee first. The loan never comes.', signs: ['A fee before you get the loan', 'Payment by gift card or to a person'], act: 'Do not pay. Check the lender on the FCA register. StepChange gives free debt advice.', source: 'fca' },
  { id: 'insurance', name: 'Fake insurance and warranties', also: 'ghost broking', group: 'money', readers: ['student', 'later'], how: 'Cheap car cover is sold through social media, or a caller renews a warranty you never had. The policy is false or worth nothing.', signs: ['Sold through social media or a chat app', 'Far cheaper than anyone else'], act: 'Check the seller on the FCA register before you pay. Driving without real insurance is an offence.', source: 'fca' },
  { id: 'property-guru', name: 'Property millionaire courses', group: 'money', readers: ['jobseeker', 'parent', 'later'], how: 'A free event about making money from property ends with an expensive course, or a deal on homes that are not worth it.', signs: ['A free event, then a hard sell', 'You are told to borrow to join'], act: 'Leave without signing. Take the paperwork to someone who does not work for them.', source: 'rf' },
  { id: 'gambling-tips', name: 'Betting tips and fixed matches', group: 'money', readers: ['teen', 'student'], how: 'Someone sells tips or a "fixed" result. They tell different people different results, so some always win.', signs: ['A guaranteed win', 'Proof from strangers'], act: 'Nobody sells a sure thing. If gambling is a worry, GamCare is free on 0808 8020 133.', source: 'rf' },

  // ---------------------------------------------------------- buying, selling and renting
  { id: 'fake-shop', name: 'Fake shops', group: 'shopping', readers: ['teen', 'student', 'parent'], how: 'A new website or social media shop has huge discounts. The goods are fake, or never arrive.', signs: ['Prices far below everyone else', 'Bank transfer only'], act: 'Search for reviews elsewhere. Pay by card, never by bank transfer.', source: 'rf' },
  { id: 'marketplace', name: 'Marketplace deposits', group: 'shopping', readers: ['student', 'parent'], how: 'A seller asks for a deposit to hold an item other people want. The item does not exist.', signs: ['You have not seen it', 'Lots of others are interested'], act: 'See it before you pay. Use the payment system inside the app.', source: 'rf' },
  { id: 'overpaid', name: 'Paid too much', also: 'overpayment, fake payment screenshot', group: 'shopping', readers: ['student', 'parent'], how: 'A buyer "accidentally" pays too much and asks for the difference back. Their payment was never real.', signs: ['A screenshot in place of money', 'A request for a refund today'], act: 'Check your own bank account. Do not refund anything until your bank says the payment is safe.', source: 'rf' },
  { id: 'tickets', name: 'Ticket scams', group: 'shopping', readers: ['teen', 'student'], how: 'Someone sells tickets to a sold-out event. They are copies, or there are none.', signs: ['Bank transfer to a stranger', 'A reason they cannot use an official resale site'], act: "Buy from the venue or its official resale site. Look for members of STAR, the ticket sellers' body.", source: 'rf' },
  { id: 'rental', name: 'Rental scams', group: 'shopping', readers: ['student', 'jobseeker'], how: 'A flat is advertised with stolen photos. You pay a deposit to hold it and the landlord disappears.', signs: ['You cannot view it', 'The rent is low for the area'], act: 'Never pay before you or someone you trust has been inside.', source: 'rf' },
  { id: 'holiday', name: 'Holiday scams', group: 'shopping', readers: ['parent', 'later'], how: 'A villa, flight or package is sold through a copied website. You find out at the airport.', signs: ['Paying outside the booking site', 'No ATOL or ABTA number you can check'], act: 'Check ATOL and ABTA numbers on their own websites, and pay by credit card if you can.', source: 'rf' },
  { id: 'pets', name: 'Pet scams', group: 'shopping', readers: ['parent'], how: 'A puppy or kitten is advertised with borrowed photos. You pay for transport, then vaccines, then nothing comes.', signs: ['You cannot see it with its mother', 'New costs keep appearing'], act: 'Visit in person before paying anything.', source: 'pets' },
  { id: 'miracle', name: 'Miracle cures', also: 'health product scam, subscription trap', group: 'shopping', readers: ['later', 'teen'], how: 'An advert with a copied TV doctor sells pills or gadgets. They do not work, or a free trial becomes a payment every month.', signs: ['One product that fixes everything', 'A free trial that needs your card'], act: 'Speak to a pharmacist. Ask your bank to cancel repeat payments.', source: 'rf' },
  { id: 'counterfeit', name: 'Fake goods', also: 'counterfeits, fake gift cards', group: 'shopping', readers: ['teen', 'student', 'parent'], how: 'Designer clothes, cosmetics, chargers or gift cards that look real and are not. Some can be dangerous.', signs: ['A big brand at a tiny price', 'No address or returns policy'], act: 'Do not use electrical goods or cosmetics you think are fake. Tell Trading Standards through Citizens Advice.', source: 'rf' },
  { id: 'payment-diversion', name: 'Changed bank details', also: 'invoice scam, payment diversion, mandate fraud', group: 'shopping', readers: ['parent', 'later'], how: 'Someone gets into an email account and sends you "new" bank details for a real bill, such as a builder or a house deposit.', signs: ['New bank details by email', 'A large payment is due'], act: 'Ring the company on a number you already have before you pay. Send a small amount first and check it arrived.', source: 'rf' },
  { id: 'timeshare', name: 'Timeshare and holiday clubs', group: 'shopping', readers: ['later'], how: 'You are offered a holiday club, or help to sell a timeshare you own, for a fee paid first.', signs: ['A free gift for going to a talk', 'A buyer is waiting, if you pay'], act: 'Do not sign on the day. Never pay a fee up front to sell a timeshare.', source: 'rf' },

  // ---------------------------------------------------------- jobs and earning
  { id: 'job-fee', name: 'Pay-to-work jobs', also: 'fake DBS check, training fee', group: 'jobs', readers: ['jobseeker', 'student', 'teen'], how: 'You are offered a job, then asked to pay for a background check, uniform or training.', signs: ['A fee before you start', 'No proper interview'], act: "Do not pay. Find the job on the employer's own website, and report it to JobsAware.", source: 'jobs' },
  { id: 'task', name: 'Task scams', also: 'like and earn', group: 'jobs', readers: ['jobseeker', 'student', 'teen', 'parent'], how: 'You are paid small amounts for liking or rating things. Then you have to put in your own money to unlock more.', signs: ['Work inside a chat app', 'You pay to get your earnings'], act: 'Stop as soon as you are asked to pay in. Call your bank if you have.', source: 'which' },
  { id: 'fake-recruiter', name: 'Fake recruiters', also: 'identity theft job scam', group: 'jobs', readers: ['jobseeker', 'student'], how: 'A "recruiter" wants your passport, bank details or National Insurance number for a job that does not exist.', signs: ['They ask before any contract', 'A personal email address'], act: 'Ring the company and ask. Share documents only once you have a contract.', source: 'jobs' },
  { id: 'money-mule', name: 'Money mules', also: 'squaring, account sharing', group: 'jobs', readers: ['teen', 'student', 'jobseeker'], how: 'Someone offers you money to let a payment pass through your bank account. The money is stolen, and the law can treat you as part of it.', signs: ['Easy money for using your account', 'You are asked to pass money on'], act: 'Say no, and never share your bank login. If it has happened, tell your bank. You can report it to Crimestoppers without giving your name on 0800 555 111.', source: 'rf' },

  // ---------------------------------------------------------- friends, dating and family
  { id: 'romance', name: 'Romance scams', also: 'catfish', group: 'people', readers: ['dating', 'later'], how: 'Someone builds a close relationship online over weeks or months. Then there is an emergency only your money can fix.', signs: ['They can never meet', 'They ask for money or gift cards'], act: 'Never send money to someone you have not met. Talk to someone you trust about it.', source: 'rf' },
  { id: 'romance-invest', name: 'Dating, then investing', group: 'people', readers: ['dating'], how: 'A new match never asks for money. They show you an investment that is making them rich, and help you to join.', signs: ['Talk moves from dating to trading', 'They teach you to use a new app'], act: 'Do not invest through someone you met online. Check the firm with the FCA.', source: 'rf' },
  { id: 'friend-hacked', name: "A friend's stolen account", group: 'people', readers: ['teen', 'student', 'parent'], how: 'A message from a friend asks for a code that was sent to you, a vote or a loan. Someone else has their account.', signs: ['They ask for a six-digit code', 'It does not sound like them'], act: 'Never share a code. Ring your friend and tell them.', source: 'whatsapp' },
  { id: 'fake-charity', name: 'Fake charities', group: 'people', readers: ['parent', 'later'], how: 'A collector or a page asks for donations after a disaster. The money goes to them.', signs: ['Pressure to give now', 'No registered charity number'], act: "Look up the charity on the regulator's website, and give through the charity's own site.", source: 'rf' },
  { id: 'inheritance', name: 'Inheritance and stranded-friend emails', also: 'advance fee fraud, 419', group: 'people', readers: ['later'], how: 'A stranger needs your help to move a fortune, or a friend is stuck abroad. You pay a small cost first, then another.', signs: ['A large sum for a small favour', 'Costs that keep coming'], act: 'Do not reply. If it seems to be a friend, ring them.', source: 'rf' },
  { id: 'psychic', name: 'Psychic scams', group: 'people', readers: ['later'], how: 'Someone says they can see something wonderful or terrible in your future, and will tell you more for a fee.', signs: ['A warning only they can fix', 'Payments that keep growing'], act: 'Stop replying and do not pay. Talk to someone you trust about what worried you.', source: 'rf' },
  { id: 'sextortion', name: 'Threats to share intimate images', also: 'sextortion', group: 'people', readers: ['teen', 'dating'], how: 'Someone gets or fakes an intimate image and threatens to share it unless you pay.', signs: ['A new contact who moves quickly', 'A threat with a countdown'], act: 'It is not your fault. Do not pay, stop replying, keep the messages and tell someone. Under 18: Childline on 0800 1111, and Report Remove. Adults: the Revenge Porn Helpline on 0345 6000 459.', source: 'rf', draft: true },

  // ---------------------------------------------------------- accounts, devices and identity
  { id: 'remote-access', name: 'Tech support and screen sharing', also: 'remote access', group: 'accounts', readers: ['later', 'parent'], how: 'A caller or pop-up says your computer has a virus and asks you to install an app so they can help. They can then see your bank.', signs: ['You are asked to install an app or share your screen', 'A pop-up with a phone number'], act: 'Hang up and disconnect from the internet. Call your bank from another phone.', source: 'fca' },
  { id: 'identity', name: 'Identity theft', group: 'accounts', readers: ['student', 'parent', 'later'], how: 'Someone uses your details to open accounts or borrow money in your name.', signs: ['Letters about accounts you did not open', 'Strange entries on your credit report'], act: 'Check your credit report for free, tell the companies, and ask Cifas about Protective Registration.', source: 'rf' },
  { id: 'sim-swap', name: 'SIM swap', group: 'accounts', readers: ['student', 'parent'], how: 'A scammer persuades your phone company to move your number to their SIM, then collects your security codes.', signs: ['Your phone suddenly has no signal', 'A text about a change you did not ask for'], act: 'Call your phone company and your bank at once. Use an authenticator app instead of text codes where you can.', source: 'ncsc' },
  { id: 'malware', name: 'Viruses that lock or watch', also: 'malware, ransomware', group: 'accounts', readers: ['student', 'parent', 'later'], how: 'An attachment or download puts software on your device that steals passwords, or locks your files until you pay.', signs: ['An attachment you did not expect', 'An app from outside the app store'], act: 'Disconnect from the internet. Keep your devices updated, and keep a copy of your photos and files somewhere else.', source: 'rf' },
  { id: 'premium-rate', name: 'Premium numbers and hidden subscriptions', also: 'mobile phone fraud, missed call scam', group: 'accounts', readers: ['teen', 'later'], how: 'A missed call or a quiz leads to an expensive number, or signs you up to texts you pay for.', signs: ['A missed call from a number you do not know', 'Small charges on your phone bill'], act: 'Do not ring back. Ask your phone company to stop the charges.', source: 'rf' },
  { id: 'fake-fca', name: 'Fake FCA contact', group: 'accounts', readers: ['later'], how: 'Someone claims to be from the financial regulator and asks for money or bank details.', signs: ['A regulator asking you to pay', 'A letter or call you did not expect'], act: 'The FCA never asks you to send money. Ring it yourself on 0800 111 6768.', source: 'fca' },
  { id: 'free-game-money', name: 'Free game currency and skins', group: 'accounts', readers: ['teen', 'parent'], how: 'A site or a player offers free coins or rare items. You sign in, and lose the account.', signs: ['You have to log in on another site', 'It asks you to share a code'], act: "Change your password and turn on two-step sign-in. Only buy inside the game's own shop.", source: 'im' },

  // ---------------------------------------------------------- at the door and after a scam
  { id: 'doorstep', name: 'Doorstep scams', also: 'rogue traders', group: 'after', readers: ['later'], how: 'Someone at the door says your roof needs work, or that they are from the water company.', signs: ['They found a problem you had not noticed', 'Cash today'], act: 'Keep the door closed and check who they are on a number you find yourself. Get other quotes. If you feel in danger, call 999.', source: 'rf' },
  { id: 'courier', name: 'Courier fraud', group: 'after', readers: ['later'], how: 'A caller says they are the police and sends a courier for your card, cash or valuables.', signs: ['Someone is coming to collect', 'You are helping a secret investigation'], act: 'The police and banks never do this. Hang up and call 101, or 999 if someone is on the way.', source: 'rf' },
  { id: 'recovery', name: 'Recovery scams', also: 'money recovery, recovery room', group: 'after', readers: ['later', 'student', 'dating'], how: 'After a loss, someone offers to get your money back for a fee. They bought your details from the first scammer, or are the same people.', signs: ['They contacted you', 'A fee before any refund'], act: 'Do not pay. Go through your bank and Report Fraud, which are both free.', source: 'rf' },
];

export const scams: Scam[] = all.filter((scam) => !scam.draft);
export const draftScams: Scam[] = all.filter((scam) => scam.draft);
export const SCAMS_CHECKED = '2026-12-30';
