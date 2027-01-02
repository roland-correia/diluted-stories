// One short fact for a module, shown on its last screen, always with a source
// a teacher could check. Only modules with a checked fact have one.
//
// Rules: one or two sentences, tied to the module, no fear statistics, no brand
// promotion, and checked against its source every September with the RSHE review.
// Last checked: 9 December 2026 (scams: 30 December 2026; friendship, dating and thinking: 2 January 2027).

export interface Fact {
  text: string;
  source: { name: string; url: string };
}

const RSHE = {
  name: 'Department for Education, RSHE statutory guidance (2025)',
  url: 'https://assets.publishing.service.gov.uk/media/6970e7e67e827090d02d42e0/Relationships_education_relationships_and_sex_education__RSE__and_health_education__for_intro_1_September_2026_.pdf',
};
const reportRemove: Fact = {
  text: 'Report Remove, from Childline and the Internet Watch Foundation, lets under-18s in the UK confidentially report sexual images or videos of themselves, so they can be removed from the internet.',
  source: { name: 'Internet Watch Foundation', url: 'https://www.iwf.org.uk/our-technology/report-remove/' },
};
const deepfakes: Fact = {
  text: 'Since 6 February 2026, creating fake intimate images of someone without their consent, or asking someone else to, has been a crime, not just sharing them.',
  source: { name: 'DLA Piper, How the law is catching up with AI deepfakes', url: 'https://www.dlapiper.com/en-gb/insights/topics/algorithm-to-advantage/how-the-law-is-catching-up-with-ai-deepfakes' },
};
const strangulation: Fact = {
  text: 'Strangulation, meaning pressure on the neck, is a criminal offence whether or not it causes an injury.',
  source: RSHE,
};

const facts: Record<string, Fact> = {
  'consent/pressure': strangulation,
  'porn/reality': strangulation,
  'consent/family': {
    text: 'Forced marriage is illegal in the UK. In England and Wales, so is arranging a marriage for anyone under 18, even if they agree to it.',
    source: { name: 'GOV.UK: Forced marriage', url: 'https://www.gov.uk/stop-forced-marriage' },
  },
  'online/nudes': reportRemove,
  'online/fakes': deepfakes,
  'earning/riches': {
    text: 'The name comes from Charles Ponzi, who promised people in 1920s America a 50% return. Most of the money went to pay earlier investors, until it ran out.',
    source: { name: 'Financial Conduct Authority', url: 'https://www.fca.org.uk/consumers/get-rich-quick-ponzi-and-pyramid-schemes' },
  },
  'budgeting/borrowing': {
    text: 'Since 15 July 2026, most interest-free buy now, pay later lenders have to check that you can afford it, and support you if you struggle to pay.',
    source: { name: 'Financial Conduct Authority', url: 'https://www.fca.org.uk/consumers/buy-now-pay-later' },
  },
  'budgeting/debt': {
    text: 'Someone in England or Wales can get up to 60 days of Breathing Space, when interest stops and the companies they owe can\'t contact them about it.',
    source: { name: 'GOV.UK, Options for dealing with your debts', url: 'https://www.gov.uk/options-for-dealing-with-your-debts/breathing-space' },
  },
  'budgeting/saving': {
    text: 'Since December 2025, savings are protected up to £120,000 for each person, for each authorised firm. Before that it was £85,000.',
    source: { name: 'Financial Services Compensation Scheme', url: 'https://www.fscs.org.uk/what-we-cover/banks-building-societies-credit-unions/' },
  },
  'renting/finding': {
    text: 'In England, once you have signed, the most rent you can be asked to pay before you move in is one month.',
    source: { name: "GOV.UK, Renters' Rights Act overview for tenants", url: 'https://www.gov.uk/guidance/renters-rights-act-overview-for-tenants' },
  },
  'renting/living': {
    text: 'Your landlord has to put a smoke alarm on every floor, and have the gas checked by a registered engineer each year.',
    source: { name: 'GOV.UK, Private renting', url: 'https://www.gov.uk/private-renting' },
  },
  'renting/leaving': {
    text: 'Since 1 May 2026, private landlords in England have to give a reason when they ask you to leave.',
    source: { name: "GOV.UK, Renters' Rights Act overview for tenants", url: 'https://www.gov.uk/guidance/renters-rights-act-overview-for-tenants' },
  },
  'rights/pay': {
    text: 'The government\'s view is that someone on an unpaid trial of more than a day is nearly always entitled to the minimum wage.',
    source: { name: 'GOV.UK, Calculating the minimum wage', url: 'https://www.gov.uk/guidance/calculating-the-minimum-wage/eligibility-for-the-minimum-wage' },
  },
  'rights/hours': {
    text: 'A 20-minute break has to come during the working day, not at the very start or the very end of it.',
    source: { name: 'Acas, Rest breaks', url: 'https://www.acas.org.uk/rest-breaks' },
  },
  'rights/contracts': {
    text: 'From 1 January 2027, employees can claim unfair dismissal after six months in a job. Before that it took two years.',
    source: { name: 'Acas, Dismissals: law changes', url: 'https://www.acas.org.uk/dismissals/law-changes' },
  },
  'study/revision': {
    text: 'A review of ten ways to study rated two of them highest: testing yourself, and spreading it out. Highlighting and rereading were among the lowest.',
    source: { name: 'Dunlosky (2013), Strengthening the Student Toolbox', url: 'https://www.aft.org/ae/fall2013/dunlosky' },
  },
  'study/focus': {
    text: 'In one study, a phone notification disturbed people about as much as using the phone did, even though they never picked it up.',
    source: { name: 'Stothart and others (2015)', url: 'https://pubmed.ncbi.nlm.nih.gov/26121498/' },
  },
  'study/exams': {
    text: 'Most teenagers need 8 to 10 hours of sleep a night.',
    source: { name: 'NHS, Help your child beat exam stress', url: 'https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/help-your-child-beat-exam-stress/' },
  },
  'study/ai': {
    text: 'If you have already used AI in your coursework, tell your teacher now. It is easier before you hand it in than after.',
    source: { name: 'Ofqual, AI and your coursework', url: 'https://www.gov.uk/government/publications/ai-in-coursework-resources-for-schools' },
  },
  'disability/adjustments': {
    text: 'Employers have to make reasonable adjustments for people applying for a job, as well as for the people who already work there.',
    source: { name: 'Acas, Reasonable adjustments at work', url: 'https://www.acas.org.uk/reasonable-adjustments' },
  },
  'disability/access': {
    text: 'When you guide someone into a seat, place their hand on the back of it first, so they can tell where it is.',
    source: { name: 'RNIB, Guiding a blind or partially sighted person', url: 'https://www.rnib.org.uk/living-with-sight-loss/supporting-others/guiding-a-blind-or-partially-sighted-person/' },
  },
  'scams/messages': {
    text: 'The number 159 connects customers of almost all UK banks to their own bank. Unlike an ordinary number, it can\'t be faked by a caller.',
    source: { name: 'Stop Scams UK', url: 'https://stopscamsuk.org.uk/159' },
  },
  'earning/jobs': {
    text: 'The Disclosure and Barring Service advises never sending money before starting a job, including for training, uniforms or a DBS check.',
    source: { name: 'GOV.UK, 7 signs of job scams', url: 'https://www.gov.uk/government/news/new-year-jobseekers-urged-to-watch-out-for-7-signs-of-job-scams' },
  },
  'scams/help': {
    text: 'Since October 2024, UK banks have had to refund many people who were tricked into making a bank transfer. Tell your bank as soon as you can, and within 13 months.',
    source: { name: 'Payment Systems Regulator', url: 'https://www.psr.org.uk/information-for-consumers/app-fraud-reimbursement-protections/' },
  },
  'work-tests/tests': {
    text: 'Employers must make reasonable adjustments so disabled people are not put at a disadvantage, and can ask about them to adjust a selection process.',
    source: { name: 'GOV.UK, Disability rights: employment', url: 'https://www.gov.uk/rights-disabled-person/employment' },
  },
  'friendship/distance': {
    text: 'In a set of experiments, a message just to say hello meant more to people than the sender had expected, and most of all when it was a surprise.',
    source: { name: 'Liu and others (2022), on getting in touch', url: 'https://pubmed.ncbi.nlm.nih.gov/35816566/' },
  },
  'dating/endings': {
    text: 'In a study of 464 people, those who kept looking at an ex\'s page were more upset about the break-up, and missed them more.',
    source: { name: 'Marshall (2012), on looking at an ex\'s page', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3472530/' },
  },
  'dating/control': {
    text: 'A law from 2015 made it a crime in England and Wales to control a partner or somebody in your family again and again. The longest sentence is five years.',
    source: { name: 'Crown Prosecution Service, Controlling or coercive behaviour', url: 'https://www.cps.gov.uk/prosecution-guidance/controlling-or-coercive-behaviour-intimate-or-family-relationship' },
  },
  'thinking/deciding': {
    text: 'In three experiments with 693 people, they were wiser about a friend\'s problem than about their own. The gap went away when they looked at their own from the outside.',
    source: { name: 'Grossmann and Kross (2014), on advice for a friend', url: 'https://pubmed.ncbi.nlm.nih.gov/24916084/' },
  },
  'thinking/goals': {
    text: 'A review of 138 studies, with almost 20,000 people, found that checking how you are getting on with a goal makes you more likely to reach it.',
    source: { name: 'Harkin and others (2016), on checking your progress', url: 'https://pubmed.ncbi.nlm.nih.gov/26479070/' },
  },
};

export const factFor = (set: string, topic: string): Fact | undefined => facts[`${set}/${topic}`];
