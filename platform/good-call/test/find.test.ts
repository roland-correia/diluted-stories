// Search has to understand the words people use, not only ours (lib/find.ts and lib/also.ts).

import '../server/scripts/website-hooks.ts';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { lib } from '../server/scripts/website-content.ts';

type Article = { id: string; title: string; summary: string; also?: string; minAge: number; spaces: string[]; parts: { heading: string }[] };
type Scam = { id: string; name: string; also?: string; group: string };
type Openings = { name: string; also: string };
const { also, OPENINGS }: { also: Record<string, string>; OPENINGS: Openings } = await lib('also.ts');
const { articles }: { articles: Article[] } = await lib('articles.ts');
const { asks, find, findable, helpCards, helpFor } = await lib('find.ts');
const needsHelp = (query: string) => Boolean(helpFor(query));
const { IDEAS, ROUND, round, typing } = await lib('ideas.ts');
const { pieces } = await lib('phones.ts');
const { SCAM_GROUPS, scams }: { SCAM_GROUPS: Record<string, string>; scams: Scam[] } = await lib('scam-library.ts');
const { spaceOf } = await lib('spaces.ts');

interface Question {
  words: string;
  minAge: number;
  maxAge?: number;
}
const catalogue = JSON.parse(readFileSync(new URL('../app/src/content/catalogue.json', import.meta.url), 'utf8')) as {
  groups: { id: string; name: string; full: string }[];
  modules: { key: string; group: string; space: string; name: string; full: string; blurb: string; questions: Question[] }[];
};
const groupOf = (id: string) => catalogue.groups.find((group) => group.id === id)!;
const suits = (q: Question, age: number) => q.minAge <= age && (q.maxAge ?? 99) >= age;

/** Everything Search holds for someone of this age, as the website and the app build it. */
const everything = (age: number) => [
  { id: 'openings', ...findable(OPENINGS.name, OPENINGS.also) },
  ...catalogue.modules
    .filter((m) => m.questions.some((q) => suits(q, age)))
    .map((m) => ({ id: m.key, ...findable(`${m.name} ${groupOf(m.group).name}`, m.full, m.blurb, groupOf(m.group).full, spaceOf(m.space).name, also[m.key] ?? '', ...m.questions.filter((q) => suits(q, age)).map((q) => q.words)) })),
  ...articles.filter((a) => a.minAge <= age).map((a) => ({ id: `article:${a.id}`, ...findable(a.title, a.summary, a.also ?? '', ...a.parts.map((part) => part.heading), ...a.spaces.map((id) => spaceOf(id).name)) })),
  ...scams.map((s) => ({ id: `scam:${s.id}`, ...findable(s.name, s.also ?? '', SCAM_GROUPS[s.group], 'scam') })),
];
const adult = everything(18);
const ids = (query: string, all = adult): string[] => find(query, all).items.map(({ id }: { id: string }) => id);

test('every module has other words to be found by, and no others do', () => {
  assert.deepEqual(Object.keys(also).sort(), catalogue.modules.map(({ key }) => key).sort());
  for (const [key, words] of Object.entries(also)) {
    const list = words.split(' ');
    assert.ok(list.length >= 3, `${key} has too few`);
    assert.equal(words, words.toLowerCase(), `${key} is in capitals`);
    assert.equal(new Set(list).size, list.length, `${key} says a word twice: ${list.filter((word, i) => list.indexOf(word) !== i)}`);
  }
});

test('everyday words find the right thing', () => {
  const expected: Record<string, string> = {
    refund: 'buying/returns', 'faulty goods': 'buying/returns', 'missing parcel': 'buying/parcels', 'parcel not arrived': 'buying/parcels', 'cancel subscription': 'buying/subscriptions', 'gym membership': 'buying/subscriptions',
    seizure: 'aid/fits', epilepsy: 'aid/fits', epipen: 'aid/allergy', 'nut allergy': 'aid/allergy', anaphylaxis: 'aid/allergy', fainting: 'aid/faints', fainted: 'aid/faints', nosebleed: 'aid/faints', 'low blood sugar': 'aid/faints',
    steroids: 'body/muscle', creatine: 'body/muscle', 'protein shakes': 'body/muscle', 'smear test': 'growing/checks', 'testicular cancer': 'growing/checks', 'hpv vaccine': 'growing/checks',
    'public speaking': 'study/talks', stammer: 'study/talks', 'flight delayed': 'article:late-flight-or-train', 'noisy neighbours': 'article:noisy-neighbours', 'donate blood': 'article:giving-blood', sunscreen: 'article:sun-and-skin',
    'results day': 'article:results-day', resits: 'article:results-day', p45: 'article:first-payslip', 'trade union': 'article:raising-a-problem-at-work', grievance: 'article:raising-a-problem-at-work', bursary: 'article:after-gcses',
    lonely: 'friendship/meeting', 'fell out': 'friendship/rows', 'left out': 'friendship/distance', dumped: 'dating/endings', 'broken heart': 'dating/endings', 'controlling boyfriend': 'dating/control', gaslighting: 'dating/control',
    puberty: 'growing/changes', 'voice breaking': 'growing/changes', tampon: 'growing/periods', 'period pain': 'growing/periods', acne: 'growing/skin', skincare: 'growing/skin',
    evisa: 'arriving/papers', 'student visa': 'arriving/papers', 'national insurance': 'arriving/papers', homesick: 'arriving/home', broadband: 'arriving/bills', habits: 'thinking/goals', overthinking: 'thinking/deciding', debate: 'thinking/reasons',
    landlord: 'renting/finding',
    dentist: 'health/teeth',
    toothache: 'health/teeth',
    braces: 'health/teeth',
    gp: 'health/doctor',
    chemist: 'health/pharmacy',
    ambulance: 'health/urgent',
    leftovers: 'kitchen/storing',
    'use by': 'kitchen/dates',
    'carbon monoxide': 'house/gas',
    'smoke alarm': 'house/fire',
    passport: 'travel/passport',
    cv: 'applying/cvs',
    'how to write a cv': 'applying/cvs',
    'cover letter': 'applying/letters',
    // Brains, and the newer modules in Online, Study, Health and House.
    divorce: 'talking/separation', 'parents splitting up': 'talking/separation', snoring: 'body/sleep', 'maternity leave': 'sexism/work', 'imposter syndrome': 'mind/thoughts',
    autism: 'brains/autism', 'sensory overload': 'brains/autism', dyslexic: 'brains/dyslexia', clumsy: 'brains/dyspraxia', 'am i autistic': 'brains/answers', senco: 'brains/support',
    'password manager': 'online/accounts', 'note taking': 'study/notes', plagiarism: 'study/essays', tinnitus: 'health/senses', 'eye test': 'health/senses', bleach: 'house/cleaning', 'bed bugs': 'house/pests', 'mice in flat': 'house/pests',
    reference: 'applying/references',
    networking: 'applying/contacts',
    'first day at work': 'progress/starting',
    leadership: 'progress/leading',
    feedback: 'progress/feedback',
    'pay rise': 'progress/raises',
    negotiation: 'progress/raises',
    redundancy: 'progress/leaving',
    'how to quit my job': 'progress/leaving',
    'credit score': 'budgeting/credit',
    'credit check': 'budgeting/credit',
    'smart meter': 'planet/energy',
    'energy bill': 'planet/energy',
    recycling: 'planet/waste',
    batteries: 'planet/waste',
    'climate change': 'planet/climate',
    drowning: 'article:cold-water',
    islamophobia: 'article:reporting-hate-crime',
    homophobic: 'article:reporting-hate-crime',
    'two factor': 'online/privacy',
    greenwashing: 'planet/climate',
    'travel insurance': 'travel/cover',
    'stop and search': 'law/stops',
    arrested: 'law/arrest',
    petition: 'law/voice',
    landlords: 'renting/living',
    mould: 'renting/living',
    evicted: 'renting/leaving',
    'deposit back': 'renting/leaving',
    'how to rent a flat': 'renting/finding',
    klarna: 'budgeting/borrowing',
    broke: 'budgeting/planning',
    'debt help': 'budgeting/debt',
    'emergency fund': 'budgeting/saving',
    vinted: 'scams/shopping',
    'hi mum': 'scams/messages',
    'i got scammed': 'scams/help',
    crypto: 'earning/riches',
    telegram: 'earning/jobs',
    'job interview': 'interview/opening',
    'interview tips': 'interview/opening',
    zoom: 'interview/video',
    psychometric: 'work-tests/tests',
    'my boss wont pay me': 'rights/pay',
    payslips: 'rights/pay',
    'sick pay': 'rights/hours',
    'how do i ask for a day off': 'rights/hours',
    'zero hours': 'rights/contracts',
    sacked: 'rights/contracts',
    gdpr: 'administrator/trust',
    'angry customer': 'customer-service/pressure',
    'saturday job': 'openings',
    'work experience': 'openings',
    volunteering: 'openings',
    apprenticeship: 'openings',
    revise: 'study/revision',
    'revision tips': 'study/revision',
    'exam stress': 'study/exams',
    procrastination: 'study/focus',
    'i cant concentrate': 'study/focus',
    chatgpt: 'study/ai',
    ghosted: 'dating/messages',
    sexting: 'online/nudes',
    'is it illegal to send nudes': 'online/nudes',
    snapchat: 'online/location',
    tiktok: 'online/feeds',
    deepfake: 'online/fakes',
    catcalling: 'respect/harassment',
    condoms: 'consent/health',
    spiking: 'consent/alcohol',
    dyslexia: 'disability/adjustments',
    wheelchair: 'disability/access',
    racist: 'racism/everyday',
    bullied: 'respect/bullying',
    vape: 'body/drugs',
    drugs: 'body/drugs',
    weed: 'body/drugs',
    cyberbullying: 'respect/bullying',
    propaganda: 'facts/sharing',
    doomscrolling: 'influence/feeds',
    cooking: 'running/rules',
    tantrum: 'parent-toddler/feelings',
    tantrums: 'parent-toddler/feelings',
    'potty training': 'parent-toddler/growing',
    weaning: 'parent-baby/growing',
    'baby wont stop crying': 'parent-newborn/safety',
    roblox: 'parent-school/safety',
    vaping: 'parent-teen/safety',
    adopted: 'parent-adoption/identity',
    'pre school': 'parent-preschool/safety',
    preschool: 'parent-preschool/safety',
    'co-parenting': 'parent-you/repair',
  };
  const wrong = Object.entries(expected).filter(([query, id]) => !ids(query).includes(id));
  assert.deepEqual(wrong, []);
});

test('the closest comes first', () => {
  assert.equal(ids('exam')[0], 'study/exams');
  assert.equal(ids('debt')[0], 'budgeting/debt');
  assert.equal(ids('interview')[0].split('/')[0], 'interview');
  // The words together come before the same words apart: "fake texts" and "news".
  assert.equal(ids('fake news')[0], 'facts/sources');
  assert.equal(ids('bullying')[0], 'respect/bullying');
});

test('a word has to be the start of a word', () => {
  assert.ok(!ids('rent').some((id) => id.startsWith('parent-')), 'rent finds parenting');
  assert.ok(!ids('art').length || !ids('art').includes('study/focus'), 'art finds start');
  // Next to others, a short word is a whole one: "off" isn't "offers".
  assert.ok(!ids('how do i ask for a day off').includes('earning/jobs'));
});

test('many, accents, capitals and marks make no difference', () => {
  assert.deepEqual(ids('Landlords!'), ids('landlord'));
  assert.deepEqual(ids('  BABIES '), ids('baby'));
  assert.deepEqual(ids("don't"), ids('dont'));
  assert.deepEqual(ids('éxam'), ids('exam'));
});

test('a slip in the spelling is put right, and said', () => {
  for (const [typed, meant] of Object.entries({ interveiw: 'interview', anxeity: 'anxiety', dyslexa: 'dyslexia', buget: 'budget', harrasment: 'harassment', apprentiship: 'apprenticeship' })) {
    const { items, instead } = find(typed, adult);
    assert.equal(instead, meant);
    assert.deepEqual(
      items.map(({ id }: { id: string }) => id),
      ids(meant),
    );
  }
  // Nothing is made of a word that isn't close to anything, or of one that is right.
  assert.deepEqual(find('zzqx', adult), { items: [] });
  assert.equal(find('interview', adult).instead, undefined);
  assert.equal(find('astronomy', adult).items.length, 0);
});

test('small words alone ask for nothing', () => {
  for (const query of ['', '  ', 'the', 'how do i', '?!']) {
    assert.equal(asks(query), false, query);
    assert.deepEqual(find(query, adult), { items: [] });
  }
  assert.ok(asks('tips') && asks('hug'));
});

test('nobody is led to something for older people', () => {
  const young = everything(13);
  const allowed = new Set(young.map(({ id }) => id));
  for (const query of ['porn', 'rent', 'landlord', 'sex', 'condoms', 'nudes', 'loan', 'strangulation', 'onlyfans', 'vape', 'escort']) {
    for (const id of ids(query, young)) assert.ok(allowed.has(id), `${query} finds ${id}`);
  }
  assert.deepEqual(ids('porn', young), []);
  // The other words of a module for several ages are seen by the youngest, so they stay mild.
  const mixed = catalogue.modules.filter((m) => m.questions.some((q) => suits(q, 13))).map(({ key }) => key);
  for (const key of mixed) assert.doesNotMatch(also[key], /\b(?:porn\w*|sex|rape\w*|suicide|strangl\w*|chok\w*|escort|onlyfans)\b/, key);
});

test('someone in trouble is shown who to call', () => {
  for (const query of ['suicide', 'suicidal thoughts', 'Self-harm', 'self harm', 'selfharm', 'i want to die', "I don't want to be here", 'kill myself', 'my dad hits me', 'he hit me', 'scared to go home', 'raped', 'abuse', 'hurting myself', 'overdose', 'end my life']) assert.ok(needsHelp(query), query);
  for (const query of ['interview', 'grape', 'hug', 'cut costs', 'the end', 'hurt feelings', 'biting and hitting', 'harmless', 'die cutting job', 'assessment', 'scared of dogs', 'therapist']) assert.ok(!needsHelp(query), query);
  // Only what fits all of it is listed under the numbers, and the spelling is left alone.
  assert.deepEqual(ids('my dad hits me'), []);
  assert.equal(find('suicidl', adult).items.length, 0);
  const say: Record<string, string[]> = {
    medical: ["can't breathe", 'chest pain', 'chest pains', 'heart attack', "she won't wake up", 'not breathing', "he's choking", 'having a seizure', 'throat is swelling'],
    home: ['domestic abuse', 'domestic violence', 'coercive control', 'controlling boyfriend', 'my husband controls me', 'abusive relationship'],
    marriage: ['forced marriage', 'forced to marry', 'honour based abuse'],
    stalking: ['stalking', 'stalker', 'my ex keeps following me', "he won't leave me alone"],
    eating: ['eating disorder', 'anorexia', 'bulimia', 'scared to eat'],
    gangs: ['county lines', 'gang', 'they make me sell drugs', 'grooming', 'being groomed'],
    nowhere: ['nowhere to live', 'kicked out', 'homeless', 'running away'],
    gambling: ['gambling addiction', "can't stop betting"],
    now: ['suicide', 'self harm', 'my dad hits me', 'abuse'],
  };
  assert.deepEqual(Object.keys(say), helpCards.map(({ id }: { id: string }) => id));
  for (const [id, queries] of Object.entries(say)) for (const query of queries) assert.equal(helpFor(query)?.id, id, query);
  for (const query of ['breathing exercises', 'choking', 'seizure', 'first aid', 'breaststroke', 'chest of drawers', 'wake up early']) assert.equal(helpFor(query), undefined, query);
  for (const query of ['dog grooming', 'gambling', 'betting', 'marriage', 'self control', 'controlled assessment', 'eating well', 'followers', 'honours degree', 'kicking a ball', 'engagement']) assert.equal(helpFor(query), undefined, query);
  // Every number can be rung with a tap, and is one of the helplines' own.
  const known = ['08082000247', '08000271234', '08088010100', '08088021414', '08088010327', '08009995428', '08001111', '02070080151', '02070085000', '+442070080151', '08088020300', '08088010677', '116000', '08088004444', '08088000661', '08088020133', '116123'];
  const rung = new Set<string>();
  for (const { id, title, text } of helpCards) {
    assert.ok(title.length <= 40 && text.length <= 4, id);
    const parts = text.flatMap((line: string) => pieces(line)) as { text: string; phone?: string; web?: string }[];
    for (const part of parts) {
      if (part.phone) rung.add(part.phone);
      else assert.doesNotMatch(part.text.replace('85258', ''), /\d{4,}|\d \d{3}/, `${id}: ${part.text}`);
    }
    assert.ok(parts.some((part) => part.web === 'https://findahelpline.com/') || id === 'marriage' || id === 'medical', `${id}: somewhere to turn outside the UK`);
    // 999 and 111 are said, not linked: one wrong tap would ring them.
    assert.ok(parts.some((part) => part.phone) || id === 'medical', id);
  }
  // SHOUT's number is for texts, so it isn't one to ring.
  assert.deepEqual([...rung].sort(), known.sort());
});

test('a search is quick', () => {
  // The time spent working, not the time that went by, so a busy computer doesn't make it fail.
  const start = process.cpuUsage();
  for (let i = 0; i < 40; i++) for (const query of ['i', 'in', 'interveiw', 'how do i ask for a day off', 'zzzzzzzzzzzz']) find(query, adult);
  const { user, system } = process.cpuUsage(start);
  const each = (user + system) / 1000 / 200;
  assert.ok(each < 12, `${each.toFixed(1)} ms each`);
});

test('every idea in the search box finds what it says, and there are enough for every age', () => {
  const finds: Record<string, string> = {
    'day trading': 'earning/trading', 'theory test': 'learner/theory', 'exam stress': 'mind/stress', 'first payslip': 'article:first-payslip', 'start a business': 'starting/', 'saturday job': 'openings',
    'is this a scam': 'scams/', 'build an app': 'building/planning', "can't sleep": 'body/sleep', 'road signs': 'signs/', 'warning lights': 'car/warnings', 'driving test': 'learner/test', 'asking someone out': 'dating/messages', budgeting: 'budget', 'interview nerves': 'interview/',
    'fake photos': 'online/fakes', 'get rich quick': 'earning/riches', 'learn to code': 'building/', 'peer pressure': 'body/drugs', apprenticeship: 'openings', 'renting a flat': 'renting/finding', 'using AI well': 'machines/prompts',
    'seeing a doctor': 'health/doctor', passport: 'travel/passport', 'stop and search': 'law/stops', toothache: 'health/teeth', 'cover letter': 'applying/letters', 'credit score': 'budgeting/credit', 'climate change': 'planet/climate',
    'missing parcel': 'buying/parcels', 'public speaking': 'study/talks', 'first aid': 'aid/',
    adhd: 'brains/adhd', 'writing an essay': 'study/essays', 'hacked account': 'online/accounts',
    'making friends': 'friendship/meeting', 'getting over an ex': 'dating/endings', 'council tax': 'arriving/bills', 'missing home': 'arriving/home', 'making a decision': 'thinking/deciding', spots: 'growing/skin', periods: 'growing/periods',
  };
  assert.deepEqual(Object.keys(finds).sort(), [...IDEAS].sort());
  for (const [idea, id] of Object.entries(finds)) {
    assert.ok(ids(idea).slice(0, 4).some((found) => found.startsWith(id)), `${idea}: ${ids(idea).slice(0, 5)}`);
    assert.ok(!needsHelp(idea) && idea.length <= 20, idea);
  }
  for (const age of [13, 16, 18]) assert.ok(IDEAS.filter((idea: string) => find(idea, everything(age)).items.length > 0).length >= ROUND + 4, `too few at ${age}`);
});

test('the ideas are typed out a letter at a time, for one round, and rest on the last', () => {
  const steps = [...typing(['cv', 'rent'])];
  assert.deepEqual(steps.map((step: any) => step.text), ['c', 'cv', '', 'r', 're', 'ren', 'rent']);
  for (const at of [0, 0.5, 0.999]) {
    const ideas = round(IDEAS, at);
    assert.equal(new Set(ideas).size, ROUND);
    assert.ok([...typing(ideas)].reduce((sum: number, step: any) => sum + step.ms, 0) < 30_000, 'it goes on too long');
  }
  assert.deepEqual(round(['a', 'b'], 0.6), ['b', 'a']);
});
