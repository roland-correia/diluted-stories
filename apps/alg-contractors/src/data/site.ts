// Every business fact on the site lives here. All of it was taken from
// alg-contractors.co.uk. Items marked CONFIRM are contradictory or unproven on
// that site and need ALG's answer before this goes live.

export const site = {
  // While true: every page shows a "redesign concept" bar and asks search engines
  // not to index it, so it can never be mistaken for ALG's official website.
  // Set to false only once ALG has approved the site and it is on their domain.
  concept: true,

  name: 'ALG Contractors',
  legalName: 'ALG Contractors Ltd',
  officialUrl: 'https://alg-contractors.co.uk/',
  description:
    'Family-run design, build, renovation and roofing contractors serving London and the surrounding areas.',
  area: 'London and the surrounding areas',
  founder: 'Mr Zaher Sayed',

  // Confirmed December 2026: use four decades (their old site also said "since 2004").
  experience: 'More than four decades of construction experience',

  phone: { display: '07575 767566', tel: 'tel:+447575767566' },
  // Both numbers come from the chat widget on their site, labelled "Reception" and "Emergency".
  whatsapp: { display: '07575 767566', number: '447575767566' },
  emergency: { display: '07828 810186', number: '447828810186' },
  email: 'info@alg-contractors.co.uk',

  // Their footer also gives a flat number; it is left off here on purpose.
  address: { line: '5 Golborne Road', city: 'London', postcode: 'W10 5PZ' },

  // Working hours confirmed December 2026: 8am to 7pm.
  // CONFIRM the days: Monday to Saturday follows the header of their old site.
  hours: [{ days: 'Monday to Saturday', time: '8:00am to 7:00pm' }],
} as const;

export const nav = [
  { label: 'Services', path: '/services/' },
  { label: 'Work', path: '/work/' },
  { label: 'Planning', path: '/planning/' },
  { label: 'About', path: '/about/' },
  { label: 'Contact', path: '/contact/' },
] as const;

export const waLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.line}, ${site.address.city} ${site.address.postcode}`,
)}`;
