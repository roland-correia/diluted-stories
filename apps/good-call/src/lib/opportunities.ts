// Opportunities: jobs, training, volunteering and work experience in the UK, each read on
// the organisation's own page and linked straight to it.
//
// The list comes from the finder (finder/find.ts), which runs four times a day before the website is
// published (.github/workflows/deploy.yml), so new openings appear without a new version of
// anything. The file it writes is not committed by those runs; the one in the repository is
// what a build on its own starts from. The app reads the same list from the website.
//
// Nothing is shown after its deadline (src/pages/spaces/, src/scripts/spaces.ts).

import live from '../data/opportunities-live.json';
import type { Opportunity } from './opportunities-list';

export { AREAS, factsOf, isIn, isOnGovUk, KINDS, servicesIn, WORKS, workOf, type Area, type Kind, type Opportunity, type Work } from './opportunities-list';

export const opportunities = live.opportunities as Opportunity[];

/** Still open to apply for, or opening soon; the nearest deadline first. */
export const current = (now = new Date()): Opportunity[] =>
  opportunities.filter((o) => new Date(o.closes).getTime() > now.getTime()).sort((a, b) => a.closes.localeCompare(b.closes));

/** Official places to keep looking, which any employer can use. */
export const finders: { name: string; text: string; url: string }[] = [
  { name: 'Find an apprenticeship', text: 'Apprenticeships in England, on GOV.UK.', url: 'https://www.gov.uk/apply-apprenticeship' },
  { name: 'Apprenticeships in Scotland', text: 'Find one through apprenticeships.scot.', url: 'https://www.apprenticeships.scot/' },
  { name: 'NHS Jobs', text: 'Jobs in the NHS in England and Wales.', url: 'https://www.jobs.nhs.uk/' },
  { name: 'Civil Service Jobs', text: 'Jobs in government departments and agencies.', url: 'https://www.civilservicejobs.service.gov.uk/' },
  { name: 'Volunteering', text: 'How to find a role near you, on GOV.UK.', url: 'https://www.gov.uk/volunteering' },
];
