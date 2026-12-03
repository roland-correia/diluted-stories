// General UK guidance for people planning building work. It is not advice about a
// particular property, and the page says so. Links go to official sources.
export const factors = [
  { icon: 'size', title: 'Size of the job', text: 'Floor or roof area, and how many rooms or trades are involved.' },
  { icon: 'access', title: 'Access and scaffolding', text: 'Height, a narrow street, or no side entrance all change how the work is set up.' },
  { icon: 'condition', title: 'What is there now', text: 'Damp, rot or old layers often show only once work is opened up.' },
  { icon: 'materials', title: 'Materials and finishes', text: 'The covering, fittings and finishes you choose.' },
  { icon: 'approvals', title: 'Drawings and approvals', text: 'Design, calculations and applications needed before work starts.' },
  { icon: 'living', title: 'Living or trading on site', text: 'Keeping a home or business in use affects the order of work.' },
] as const;

export const approvals = [
  { title: 'Planning permission', when: 'Often for changes to the outside, extensions, flats, and homes in protected areas.', link: 'https://www.planningportal.co.uk/', source: 'Planning Portal' },
  { title: 'Building Regulations', when: 'Usual for structural work, new electrics or drainage, extensions, and larger re-roofing jobs.', link: 'https://www.gov.uk/building-regulations-approval', source: 'GOV.UK' },
  { title: 'Party wall notice', when: 'When work affects a wall shared with a neighbour, or you dig close to their building.', link: 'https://www.gov.uk/party-walls-building-works', source: 'GOV.UK' },
  { title: 'Listed buildings', when: 'Consent is needed for changes that affect the character of a listed building, inside or out.', link: 'https://www.gov.uk/guidance/conserving-and-enhancing-the-historic-environment', source: 'GOV.UK' },
] as const;
