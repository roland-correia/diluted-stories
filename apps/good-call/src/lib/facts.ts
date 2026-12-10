// One short fact for a module, shown under "What you learned", always with a source
// a teacher could check. Only modules with a checked fact have one.
//
// Rules: one or two sentences, tied to the module, no fear statistics, no brand
// promotion, and checked against its source every September with the RSHE review.
// Last checked: 9 December 2026.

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
  'work-tests/tests': {
    text: 'Employers must make reasonable adjustments so disabled people are not put at a disadvantage, and can ask about them to adjust a selection process.',
    source: { name: 'GOV.UK, Disability rights: employment', url: 'https://www.gov.uk/rights-disabled-person/employment' },
  },
};

export const factFor = (set: string, topic: string): Fact | undefined => facts[`${set}/${topic}`];
