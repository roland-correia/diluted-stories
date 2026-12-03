// Every fact about the café lives here. All of it was taken from the café's own
// website (caféoporto.com) in December 2026. Items marked CONFIRM need the
// owners' answer before this goes live.

export const site = {
  // While true: every page shows a "website concept" bar and asks search engines
  // not to index it, so it can never be mistaken for the café's official website.
  // Set to false only once the owners have approved the site and it is on their domain.
  concept: true,

  name: 'Café O’Porto',
  officialUrl: 'https://www.xn--cafoporto-d4a.com/home',
  officialLabel: 'caféoporto.com',
  description:
    'A family-run café on Golborne Road, Notting Hill: coffee, pastéis de nata, breakfast, toasties and fresh juices.',

  phone: { display: '020 8968 8839', tel: 'tel:+442089688839' },
  email: 'oportopatisserie@gmail.com',

  address: { line: '62A Golborne Road', area: 'Notting Hill', city: 'London', postcode: 'W10 5PS' },

  links: {
    directions: 'https://maps.app.goo.gl/AKsZn4bT2EcCHWQe7',
    review: 'https://g.page/r/CT9B47m2iXgkEBM/review',
    instagram: 'https://www.instagram.com/cafe_oporto/',
    facebook: 'https://www.facebook.com/people/Cafe-OPorto/100069353204710/',
    tripadvisor:
      'https://www.tripadvisor.co.uk/Restaurant_Review-g186338-d5501459-Reviews-O_Porto_Cafe-London_England.html',
    timeout: 'https://www.timeout.com/london/restaurants/cafe-oporto',
    hygiene: 'https://ratings.food.gov.uk/business/1045491',
  },

  // Checked on the Food Standards Agency's ratings service, December 2026.
  hygiene: { rating: 5, inspected: '17 March 2025' },
} as const;

/** Opening hours as minutes after midnight, Sunday first (as in Date#getDay). */
export const week = [
  { day: 'Sunday', open: 8 * 60, close: 17 * 60 },
  { day: 'Monday', open: 7 * 60 + 30, close: 17 * 60 + 30 },
  { day: 'Tuesday', open: 7 * 60 + 30, close: 17 * 60 + 30 },
  { day: 'Wednesday', open: 7 * 60 + 30, close: 17 * 60 + 30 },
  { day: 'Thursday', open: 7 * 60 + 30, close: 17 * 60 + 30 },
  { day: 'Friday', open: 7 * 60 + 30, close: 18 * 60 },
  { day: 'Saturday', open: 7 * 60 + 30, close: 18 * 60 },
] as const;

export function clock(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''}${h < 12 ? 'am' : 'pm'}`;
}

export const nav = [
  { label: 'Menu', path: '/menu/' },
  { label: 'Our café', path: '/our-cafe/' },
  { label: 'Visit', path: '/visit/' },
] as const;
