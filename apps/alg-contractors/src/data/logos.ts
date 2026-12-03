// The three logo directions presented to ALG. Files live in public/brand/<id>/.
// Sizes are the viewBox of each SVG, so pages can reserve the right space.
export type LogoName = 'roofline' | 'hexagon' | 'frame';

export const logos: {
  id: LogoName;
  letter: 'A' | 'B' | 'C';
  title: string;
  recommended?: true;
  idea: string;
  why: string[];
}[] = [
  {
    id: 'roofline',
    letter: 'A',
    title: 'Roofline',
    recommended: true,
    idea: 'The A is a gable roof with a window, so the first letter is also a house.',
    why: ['Says building and roofing at a glance', 'The A alone works as the app and profile icon', 'Bold shapes stay clear on a van, a site board or a tiny browser tab'],
  },
  {
    id: 'hexagon',
    letter: 'B',
    title: 'Hexagon, rebuilt',
    idea: 'Your current badge, made solid and simpler, with a roof line above the letters.',
    why: ['Existing customers will still recognise it', 'The thin double lines that vanish at small sizes are gone', 'The safest change if familiarity matters most'],
  },
  {
    id: 'frame',
    letter: 'C',
    title: 'Open doorway',
    idea: 'A room seen in plan: four walls and a doorway left open.',
    why: ['Leans towards interiors, design and renovation', 'Light and architectural next to photography', 'Less obviously about roofing than the other two'],
  },
];
