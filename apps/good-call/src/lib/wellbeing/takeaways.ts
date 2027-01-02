// The key words of Growing, and of the newer modules in Body and Emergencies, and what to remember from each of its modules (src/lib/takeaways.ts).

import type { Takeaways } from '../takeaways';

const word = (term: string, meaning: string) => ({ term, meaning });
const from = (from: string, text: string) => ({ from, text });

export const wellbeingTakeaways: Record<string, Takeaways> = {
  'growing/changes': {
    words: [word('Puberty', 'The years when your body turns into an adult\'s.'), word('Hormones', 'Chemicals that your body makes to tell its parts what to do.'), word('Wet dream', 'When semen comes out while you\'re asleep. It\'s normal.')],
    learned: [from('everyone-but-you', 'It can start at any time from 8 to 14.'), from('halfway-through-your-talk', 'A voice that jumps is a voice that\'s changing. Carry on.'), from('is-this-normal', 'Ask somebody who knows, not everybody.')],
  },
  'growing/periods': {
    words: [word('Period', 'A few days each month when blood leaves the womb through the vagina.'), word('Endometriosis', 'When tissue like the lining of the womb grows in other places. It can make periods very painful.'), word('Toxic shock syndrome', 'A rare and dangerous infection that can come from using a tampon or a cup.')],
    learned: [from('in-the-middle-of-maths', 'Nothing with you? Ask. Staff expect it.'), from('two-days-every-month', 'If the pain stops your life, see a doctor.'), from('since-this-morning', 'Go by the hours on the leaflet, not by how full it is.')],
  },
  'growing/skin': {
    words: [word('Acne', 'Spots that keep coming back. Very common, and treatable.'), word('Pore', 'A tiny hole in your skin. Spots start when one gets blocked.'), word('Non-comedogenic', 'Made so that it doesn\'t block your pores.')],
    learned: [from('the-night-before-the-wedding', 'Squeezing can leave a scar.'), from('ten-bottles', 'Ask a pharmacist before you buy.'), from('you-say-no-to-everything', 'If spots change what you do, see a doctor.')],
  },
  'growing/checks': {
    words: [word('GP', 'A family doctor. The first person to ask about most things.'), word('HPV', 'A very common virus. Some types can lead to cancer, years later.')],
    learned: [from('something-new', 'A new lump? See a GP.'), from('not-a-pair', 'Learn what\'s normal for you.'), from('off-sick-that-day', 'Missed the vaccine? Ask. It may not be too late.')],
  },
  'body/muscle': {
    words: [word('Steroids', 'Drugs that copy a male hormone. Some people take them to build muscle. The ones in asthma inhalers are different.'), word('Supplement', 'A powder or a pill that you take as well as food.'), word('Body dysmorphia', 'When worry about a flaw that others can\'t see takes over your day.')],
    learned: [from('everyone-here-is-on-them', 'Breaks don\'t make steroids safe.'), from('a-tub-for-thirty-five', 'Food first. Most people don\'t need the tub.'), from('still-too-small', 'If the mirror\'s always wrong, talk to someone.')],
  },
  'aid/fits': {
    words: [word('Seizure', 'A burst of activity in the brain. It can make somebody fall and shake. Also called a fit.'), word('Epilepsy', 'A condition that causes seizures. Lots of people have it.')],
    learned: [from('her-usual-two-minutes', 'Cushion the head, and watch the clock.'), from('a-stranger-on-the-pavement', 'First fit, or over five minutes? Call 999.'), from('it-has-stopped', 'On their side. Nothing to eat or drink yet.')],
  },
  'aid/allergy': {
    words: [word('Anaphylaxis', 'A very bad allergic reaction. It comes on fast, and it can kill.'), word('Adrenaline pen', 'An injection for anaphylaxis, like an EpiPen. People carry two.')],
    learned: [from('one-bite-of-cake', 'Pen first. Then 999.'), from('i-am-fine-now', 'Keep them lying down, even if they feel better.'), from('no-better', 'No better after five minutes? Use the second pen.')],
  },
  'aid/faints': {
    words: [word('Faint', 'To pass out for a short time. Most people wake up within 30 seconds.'), word('Hypo', 'Low blood sugar. Mostly in people who take insulin for diabetes.')],
    learned: [from('the-hot-train', 'Feel faint? Get low before you fall.'), from('she-came-round', 'Keep them flat, with their legs up.'), from('shaky-and-snappy', 'Shaky, sweaty and cross? Think sugar.'), from('blood-on-the-shirt', 'Lean forward, and pinch.')],
  },
  'aid/sprains': {
    words: [word('Sprain', 'When you stretch or tear one of the bands that hold a joint together.'), word('Strain', 'When you stretch or tear a muscle. People call it a pulled muscle.'), word('Fracture', 'Another word for a broken bone. They mean the same thing.')],
    learned: [from('over-it-went', 'Rest, cold, wrap, raise.'), from('bent-the-wrong-way', 'Wrong shape, numb or tingling? Hospital.'), from('just-in-case', 'No food or drink until a doctor has looked.')],
  },
  'aid/weather': {
    words: [word('Heat exhaustion', 'When your body is struggling to cool down. You can treat it with shade and water.'), word('Heatstroke', 'When your body can\'t cool down any more. It\'s an emergency.'), word('Hypothermia', 'When your body gets colder than 35 degrees. It\'s an emergency too.')],
    learned: [from('front-row', 'Shade, water, and cool the skin.'), from('half-an-hour-later', 'No better in 30 minutes? Call 999.'), from('soaked-through', 'Dry, wrapped up, and no rubbing.'), from('a-nip-to-warm-up', 'Alcohol makes a cold body colder.')],
  },
  'aid/bites': {
    words: [word('Tick', 'A tiny creature that lives in long grass and holds on to your skin.'), word('Lyme disease', 'An illness from some ticks. Look for a rash like a target.'), word('Tetanus', 'A serious illness from germs in a dirty cut or bite. A jab protects you.')],
    learned: [from('the-bee', 'Scrape it out. Don\'t squeeze.'), from('he-has-never-done-that', 'Bitten on the hand or face? Wash it, then 111.'), from('zigzag', 'A snake bite: keep still, and call 999.'), from('a-tick', 'Ticks come out slow and straight.')],
  },
  'talking/separation': {
    words: [word('Family court', 'Where a judge helps a family to decide things, like where the children will live. It isn\'t for crimes.'), word('Cafcass', 'The people in England who ask children what they want, and tell the family court.'), word('Mediation', 'When somebody who doesn\'t take sides helps two people to agree.')],
    learned: [from('whose-side-are-you-on', 'You can love both of them.'), from('they-argued-about-you', 'It\'s never a child\'s fault.'), from('somebody-from-the-court', 'Say what you think. The judge decides.')],
  },
};
