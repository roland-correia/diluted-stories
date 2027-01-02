// "Clinic": something is wrong, and there are four places to take it. The four answers stay in
// one order, from the least urgent to the most, and each of them is right about as often, so
// that neither "it's nothing" nor "call 999" is the safe guess. Who sees what follows the NHS's
// own page for each problem (they are in the game's sources). It is practice, not a diagnosis.

import type { ChoiceQuestion, Level } from './types';

type Place = 'pharmacy' | 'gp' | '111' | '999';
const NAMES: Record<Place, string> = { pharmacy: 'A pharmacist', gp: 'A GP', '111': '111', '999': '999 or A&E' };
const ORDER: Place[] = ['pharmacy', 'gp', '111', '999'];

interface Problem {
  id: string;
  level: Level;
  skill: string;
  scene: string;
  is: Place;
  why: string;
  /** Why each of the others is not the best. */
  not: Partial<Record<Place, string>>;
  /** One that is close. */
  okay?: Place;
  tip: string;
}

const problems: Problem[] = [
  // ---------------------------------------------------------------- easy
  {
    id: 'every-summer', level: 1, skill: 'skin', is: 'pharmacy',
    scene: 'Your eyes itch, and you can\'t stop sneezing. It happens every summer.',
    why: 'It sounds like hay fever, and they can tell you which tablets, drops or sprays to try. You don\'t need an appointment.',
    not: { gp: 'Go if what you buy doesn\'t help. A pharmacist can see you today.', '111': '111 is for things that can\'t wait. This can, and a pharmacist knows all about it.', '999': '999 is for when somebody\'s life is at risk.' },
    tip: 'Start with a pharmacist for the small things. You can just walk in.',
  },
  {
    id: 'swelling-lips', level: 1, skill: 'skin', is: '999',
    scene: 'Your friend has just eaten a nut. Her lips are swelling, and she\'s wheezing.',
    why: 'Swelling lips and trouble breathing are signs of a serious allergic reaction. If she has an adrenaline pen, use it now, and call 999.',
    not: { pharmacy: 'They would call 999 too. This can get worse in minutes.', gp: 'You\'d still be waiting for somebody to answer the phone.', '111': 'They would send you to 999, and you\'ve lost time.' },
    tip: 'Swelling lips, mouth or tongue: call 999.',
  },
  {
    id: 'since-yesterday', level: 1, skill: 'head', is: 'pharmacy',
    scene: 'Since yesterday, it has hurt when you swallow. You feel all right apart from that.',
    why: 'They can help with a sore throat, and tell you if you need to see anybody else.',
    not: { gp: 'Go if it isn\'t better after a week, or if it keeps coming back.', '111': 'Ask them if you have a very high temperature too, or you\'re hardly peeing.', '999': 'That\'s for when you can\'t breathe or can\'t swallow.' },
    tip: 'A sore throat: a pharmacist first, and a GP after a week.',
  },
  {
    id: 'four-weeks', level: 1, skill: 'head', is: 'gp',
    scene: 'You feel well, but you\'ve had a cough for four weeks.',
    why: 'Three weeks is the line. Past that, a GP should find out why.',
    not: { pharmacy: 'They can make you cough less. They can\'t find out why it won\'t stop.', '111': 'You feel well, so it can wait for an appointment. Coughing up blood couldn\'t.', '999': 'Nothing here needs an ambulance.' },
    okay: 'pharmacy',
    tip: 'A cough for more than three weeks: see a GP.',
  },
  {
    id: 'three-days-sore', level: 1, skill: 'tummy', is: 'pharmacy',
    scene: 'You have a mouth ulcer. It came up three days ago, and it stings when you eat.',
    why: 'They sell gels and mouthwashes that take the pain away while it heals.',
    not: { gp: 'See a GP or a dentist if it\'s still there after three weeks.', '111': 'It\'s sore, and it isn\'t urgent.', '999': 'No. It will heal on its own.' },
    tip: 'A mouth ulcer that lasts more than three weeks needs looking at.',
  },
  {
    id: 'a-lump', level: 1, skill: 'tummy', is: 'gp',
    scene: 'Your brother says that he\'s found a lump in one of his testicles. It doesn\'t hurt.',
    why: 'A GP should check every new lump. If it does turn out to be cancer, it\'s easier to treat when it\'s found early.',
    not: { pharmacy: 'They would send him to his GP, so he should go there first.', '111': 'They can help if he can\'t get an appointment. A GP is who he needs to see.', '999': 'Without sudden pain, it isn\'t an emergency.' },
    okay: '111',
    tip: 'A new lump, anywhere: see a GP.',
  },
  {
    id: 'off-the-ladder', level: 1, skill: 'bones', is: '999',
    scene: 'Your brother has fallen off a ladder, from higher than he is tall. He\'s hit his head.',
    why: 'After a fall of more than a metre on to your head, you go to hospital, even if you feel fine.',
    not: { pharmacy: 'They can\'t see what has happened inside his head.', gp: 'It can\'t wait for an appointment.', '111': 'They would send him to A&E. From that height, go straight there.' },
    okay: '111',
    tip: 'A fall from more than a metre, or five stairs, on to the head: 999 or A&E.',
  },
  {
    id: 'cannot-stand', level: 1, skill: 'bones', is: '111',
    scene: 'You came down on your ankle an hour ago. It\'s the right shape, but you can\'t put any weight on it.',
    why: 'It may need an X-ray, and they\'ll tell you where to go. You can also go straight to an urgent treatment centre.',
    not: { pharmacy: 'They can help with a sprain that you can walk on. You can\'t walk on this one.', gp: 'Most don\'t have an X-ray machine.', '999': 'Go if it\'s bent the wrong way, numb, or you heard a crack.' },
    okay: '999',
    tip: 'Can you walk on it? If not, get it seen today.',
  },

  // ---------------------------------------------------------------- medium
  {
    id: 'darker-mole', level: 2, skill: 'skin', is: 'gp',
    scene: 'A mole on your arm has got bigger and darker this year. It doesn\'t hurt.',
    why: 'A mole that changes its size, shape or colour needs a GP, whether it hurts or not.',
    not: { pharmacy: 'They would tell you to see a GP. Don\'t put a cream on it, and wait.', '111': 'It needs to be soon, but it doesn\'t need to be tonight.', '999': 'It matters, and it isn\'t an emergency.' },
    tip: 'Take a photo of it with a coin next to it, so that you can see it change.',
  },
  {
    id: 'wasp-hand', level: 2, skill: 'skin', is: 'pharmacy',
    scene: 'A wasp stung your hand yesterday. It\'s red, hot and sore, and you feel well.',
    why: 'They can give you something for the swelling, and tell you if it\'s infected.',
    not: { gp: 'You don\'t need one yet. A pharmacist can see it today.', '111': 'Ask them if it gets worse, or if you feel dizzy or sick.', '999': 'That\'s for when your face or your throat swells, or you can\'t breathe.' },
    tip: 'How do you feel in yourself? If you\'re well, start with a pharmacist.',
  },
  {
    id: 'sick-after-football', level: 2, skill: 'head', is: '111',
    scene: 'You banged your head at football this morning. You\'re wide awake, but now you\'ve been sick.',
    why: 'Being sick after a bang on the head needs advice now. They\'ll ask you some questions, and may send you to A&E.',
    not: { pharmacy: 'They would tell you to call 111. This isn\'t a tummy bug.', gp: 'It can\'t wait for an appointment.', '999': 'Call if you can\'t stay awake, have a fit, or can\'t see, talk or walk properly.' },
    okay: '999',
    tip: 'A bang on the head, and then you\'re sick or dizzy: 111.',
  },
  {
    id: 'heavy-chest', level: 2, skill: 'head', is: '999',
    scene: 'Your uncle has a heavy feeling in his chest. It won\'t go away, and he\'s sweating. He says that it\'s only wind.',
    why: 'It could be a heart attack, and he needs to be in hospital. Call, even if he tells you not to.',
    not: { pharmacy: 'They would call 999. So can you, and it\'s quicker.', gp: 'A GP is for a pain that comes and goes. This one is staying.', '111': 'They would tell you to call 999. Every minute counts.' },
    tip: 'Chest pain that won\'t go away: call 999.',
  },
  {
    id: 'not-even-water', level: 2, skill: 'tummy', is: '111',
    scene: 'You\'ve been sick all day, and you can\'t even keep water down.',
    why: 'You\'re losing water, and you can\'t put it back. They can get a nurse or a doctor to call you.',
    not: { pharmacy: 'They have powders to mix with water, but you can\'t keep water down.', gp: 'You could ask for an urgent appointment. 111 can help you now.', '999': 'Call if there\'s blood in it, it\'s green, or somebody is confused.' },
    okay: 'gp',
    tip: 'Keep being sick, and can\'t keep a drink down? Call 111.',
  },
  {
    id: 'most-weeks', level: 2, skill: 'tummy', is: 'gp',
    scene: 'You get a burning feeling after you eat. You\'ve had it most weeks since the summer.',
    why: 'Once or twice is indigestion. When it keeps coming back, a GP should find out why.',
    not: { pharmacy: 'They can give you something for today. It doesn\'t tell you why it keeps happening.', '111': 'Ask them if it hurts to swallow, or if you see any blood.', '999': 'That\'s for a sudden, very bad pain.' },
    okay: 'pharmacy',
    tip: 'If it keeps coming back, it\'s a question for your GP.',
  },
  {
    id: 'puffy-knee', level: 2, skill: 'bones', is: 'pharmacy',
    scene: 'You twisted your knee yesterday. It\'s a bit puffy and sore, and you can walk on it.',
    why: 'You can walk, so it sounds like a sprain. They can tell you what to take, and what to rub on it.',
    not: { gp: 'See one if it\'s getting worse, or isn\'t better after you\'ve looked after it.', '111': 'Ask them if you can\'t put weight on it, or the swelling gets worse.', '999': 'It\'s the right shape, and you can walk on it.' },
    tip: 'Most sprains feel better after two weeks.',
  },
  {
    id: 'bent-wrist', level: 2, skill: 'bones', is: '999',
    scene: 'Your friend has come off her bike. Her wrist is pointing the wrong way.',
    why: 'It\'s likely to be broken, and it needs an X-ray now. Hold it still on the way, and don\'t let her eat or drink.',
    not: { pharmacy: 'They can\'t set a bone.', gp: 'They would send her to A&E.', '111': 'You don\'t need to ask about this one. Go.' },
    okay: '111',
    tip: 'Bent the wrong way, numb, or a crack when it happened: 999 or A&E.',
  },

  // ---------------------------------------------------------------- hard
  {
    id: 'a-round-rash', level: 3, skill: 'skin', is: 'gp',
    scene: 'You had a tick on your leg two weeks ago. Now there\'s a round rash there, with a ring around it.',
    why: 'It can be a sign of Lyme disease, which needs antibiotics. Tell them about the tick.',
    not: { pharmacy: 'A cream won\'t treat it, and they would send you to your GP.', '111': 'They can help if your GP is closed for days. It doesn\'t have to be tonight.', '999': 'You\'re well, apart from the rash.' },
    okay: '111',
    tip: 'A tick, and then a rash or feeling as if you have flu: see a GP.',
  },
  {
    id: 'in-the-mouth', level: 3, skill: 'skin', is: '111',
    scene: 'A bee has stung your cousin inside his mouth. He\'s breathing and talking as he always does.',
    why: 'A sting in the mouth or throat needs advice straight away, because of where it could swell.',
    not: { pharmacy: 'They\'re right for most stings. Not for one in the mouth.', gp: 'If they can see him in the next hour, good. If not, call 111.', '999': 'Call the moment his lips, tongue or throat swell, or he finds it hard to breathe.' },
    okay: 'gp',
    tip: 'In the mouth, in the throat, or near the eyes: 111.',
  },
  {
    id: 'light-hurts', level: 3, skill: 'head', is: '999',
    scene: 'Your flatmate has a very bad headache. His neck is stiff, and the light hurts his eyes. He wants to sleep it off.',
    why: 'It could be meningitis, which gets worse very quickly. Don\'t wait to see if there\'s a rash.',
    not: { pharmacy: 'He needs a hospital, and not a painkiller.', gp: 'It can\'t wait for one.', '111': 'They would send you to 999.' },
    tip: 'A stiff neck and light that hurts: 999, with or without a rash.',
  },
  {
    id: 'more-puffs', level: 3, skill: 'head', is: 'gp',
    scene: 'You have asthma. You\'re all right today, but you\'re using your inhaler more often than you did last month.',
    why: 'It means that your asthma isn\'t under control. Your GP or nurse can change your treatment before it turns into an attack.',
    not: { pharmacy: 'They can check how you use it, which helps. You still need your treatment looked at.', '111': 'You\'re all right today, so book with your GP.', '999': 'Call in an attack, if your inhaler isn\'t helping or you don\'t have one.' },
    okay: 'pharmacy',
    tip: 'Needing it more often is a sign, even if it still works.',
  },
  {
    id: 'sudden-pain', level: 3, skill: 'tummy', is: '999',
    scene: 'Your friend has a very bad pain in one testicle. It came on suddenly, half an hour ago.',
    why: 'It may have twisted, which cuts off the blood. He can lose it if he waits. Go with him now, and tell him not to be shy about it.',
    not: { pharmacy: 'Painkillers won\'t untwist it.', gp: 'There isn\'t time for an appointment.', '111': 'They would send him to A&E, so go straight there.' },
    tip: 'Sudden, very bad pain in a testicle: A&E, straight away.',
  },
  {
    id: 'moved-to-the-right', level: 3, skill: 'tummy', is: '111',
    scene: 'Your tummy has ached since last night. It began in the middle. Now it\'s low down on the right, and slowly getting worse.',
    why: 'It could be your appendix. You need somebody to look at it today, and 111 can find out who.',
    not: { pharmacy: 'They would tell you to call 111. This isn\'t something you ate.', gp: 'Good, if you can have an urgent appointment today. Don\'t book one for next week.', '999': 'Go if it gets so bad that you can\'t think or talk.' },
    okay: 'gp',
    tip: 'A pain that moves to the lower right, and gets worse: today, not tomorrow.',
  },
  {
    id: 'foggy', level: 3, skill: 'bones', is: 'gp',
    scene: 'You had a bang on the head three weeks ago. You still feel tired and foggy, and there\'s a match on Saturday.',
    why: 'If it lasts more than two weeks, see a GP. Ask them when it will be safe to play, too.',
    not: { pharmacy: 'They can\'t tell you if it\'s safe to play.', '111': 'That\'s for the first few days, if you\'re dizzy or sick.', '999': 'Go if you get a headache that\'s sudden and very bad, or you\'re confused.' },
    okay: '111',
    tip: 'Not sure if it\'s safe to play? Then you don\'t play, until a GP says so.',
  },
  {
    id: 'better-each-day', level: 3, skill: 'bones', is: 'pharmacy',
    scene: 'You pulled a muscle in your leg on Monday. It\'s a bit better every day, but it keeps you awake.',
    why: 'It\'s healing, and that\'s the main thing. They can find something for the pain that is safe with anything else you take.',
    not: { gp: 'See one if it stops getting better.', '111': 'It\'s getting better, not worse.', '999': 'Nothing here is an emergency.' },
    tip: 'Is it getting better or worse? It\'s the first thing that anybody will ask.',
  },
];

export const clinicBank: ChoiceQuestion[] = problems.map((q) => ({
  kind: 'choice',
  id: `clinic-${q.id}`,
  game: 'clinic',
  skill: q.skill,
  level: q.level,
  scene: [q.scene],
  ask: 'Who do you go to first?',
  options: ORDER.map((place) => ({ text: NAMES[place], why: place === q.is ? q.why : q.not[place]!, call: place === q.is ? ('best' as const) : place === q.okay ? ('okay' as const) : ('risky' as const) })),
  method: [q.tip],
}));
