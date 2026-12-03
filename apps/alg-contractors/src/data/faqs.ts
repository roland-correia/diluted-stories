import { site } from './site';

// Answers use only what ALG has told us, plus general UK guidance.
export const faqs = [
  {
    q: 'What kind of work do you take on?',
    a: 'Interior and exterior design, building, refurbishment and renovation, plus roofing, for homes and commercial buildings.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'London and the surrounding areas. Send us your postcode and we will confirm.',
  },
  {
    q: 'When can I reach you?',
    a: `${site.hours[0].days}, ${site.hours[0].time}. For a roofing emergency, message the emergency line on WhatsApp: ${site.emergency.display}.`,
  },
  {
    q: 'How do I arrange a visit?',
    a: 'Call, WhatsApp, email or use the request form. Your postcode, a short description and a few photos help us prepare.',
  },
  {
    q: 'Do I need planning permission?',
    a: 'It depends on the property and the work. Some work falls under permitted development, while flats, listed buildings and conservation areas often need permission. Check with your local council before work starts.',
  },
  {
    q: 'Which roof is right for my building?',
    a: 'It depends on the slope, the structure underneath, access and how the roof is used. Our roofing guide compares the six systems, and an inspection settles it.',
  },
] as const;
