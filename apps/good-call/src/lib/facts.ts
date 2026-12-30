// One short fact for a module, shown under "What you learned", always with a source
// a teacher could check. Only modules with a checked fact have one.
//
// Rules: one or two sentences, tied to the module, no fear statistics, no brand
// promotion, and checked against its source every September with the RSHE review.
// Last checked: 9 December 2026 (scams: 30 December 2026).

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
  'respect-first/porn': strangulation,
  'consent/family': {
    text: 'Forced marriage, and marrying before the age of 18, are both illegal in England.',
    source: RSHE,
  },
  'online/nudes': reportRemove,
  'online-teen/nudes': reportRemove,
  'online-teen/ai': deepfakes,
  'scams/rich': {
    text: 'The name comes from Charles Ponzi, who promised people in 1920s America a 50% return. Most of the money went to pay earlier investors, until it ran out.',
    source: { name: 'Financial Conduct Authority', url: 'https://www.fca.org.uk/consumers/get-rich-quick-ponzi-and-pyramid-schemes' },
  },
  'scams/messages': {
    text: 'The number 159 connects customers of almost all UK banks to their own bank. Unlike an ordinary number, it can\'t be faked by a caller.',
    source: { name: 'Stop Scams UK', url: 'https://stopscamsuk.org.uk/159' },
  },
  'scams/jobs': {
    text: 'The Disclosure and Barring Service advises never sending money before starting a job, including for training, uniforms or a DBS check.',
    source: { name: 'GOV.UK, 7 signs of job scams', url: 'https://www.gov.uk/government/news/new-year-jobseekers-urged-to-watch-out-for-7-signs-of-job-scams' },
  },
  'scams/after': {
    text: 'Since October 2024, UK banks have had to refund many people who were tricked into making a bank transfer. Tell your bank as soon as you can, and within 13 months.',
    source: { name: 'Payment Systems Regulator', url: 'https://www.psr.org.uk/information-for-consumers/app-fraud-reimbursement-protections/' },
  },
  'work-tests/tests': {
    text: 'Employers must make reasonable adjustments so disabled people are not put at a disadvantage, and can ask about them to adjust a selection process.',
    source: { name: 'GOV.UK, Disability rights: employment', url: 'https://www.gov.uk/rights-disabled-person/employment' },
  },
};

export const factFor = (set: string, topic: string): Fact | undefined => facts[`${set}/${topic}`];
