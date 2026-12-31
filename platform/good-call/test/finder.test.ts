// The opportunities finder (apps/good-call/finder). Every case here is a mistake a real page
// caused, or one that would send someone to the wrong place, on the wrong day.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { askedAs, employerOf, hintsAt, jobKind, jobName } from '../../../apps/good-call/finder/names.ts';
import { fairShare, fromAdvert, keyIn, readApprenticeships, wageOf, type Advert } from '../../../apps/good-call/finder/apprenticeships.ts';
import { deadlinesIn, inWords, readDate, ukMoment } from '../../../apps/good-call/finder/dates.ts';
import { readEmployer, shortPlace } from '../../../apps/good-call/finder/extract.ts';
import { kindOf, payIn, realPay, SEE, titleOf, whenOf, whoOf } from '../../../apps/good-call/finder/facts.ts';
import { find, idOf, shareOut } from '../../../apps/good-call/finder/find.ts';
import { allowance, brave, carried, count, isAbout, keyOf, look, queryForAll, searchFrom, tavily, type LookedList, type Search } from '../../../apps/good-call/finder/linkedin.ts';
import { allowedBy, reader, type Read } from '../../../apps/good-call/finder/read.ts';
import { plain, reasonToLeaveOut, same, wrongWith, type Candidate } from '../../../apps/good-call/finder/rules.ts';
import { fromSchool, isStarter, townOf } from '../../../apps/good-call/finder/schools.ts';
import live from '../../../apps/good-call/src/data/opportunities-live.json' with { type: 'json' };
import type { Employer } from '../../../apps/good-call/finder/employers.ts';
import { chosen, isOnGovUk, servicesIn, workOf, type Opportunity } from '../../../apps/good-call/src/lib/opportunities-list.ts';

const NOW = Date.parse('2026-12-31T12:00:00Z');
const day = (text: string) => {
  const [first] = deadlinesIn(text, NOW);
  return first ? ('closes' in first ? first.words : `doubt: ${first.doubt}`) : 'none';
};

// ---------------------------------------------------------------- dates

test('a closing date is read however it is written', () => {
  for (const text of ['Closing date: Sunday 17th January 2027', 'Deadline 17 Jan 2027', 'Apply by 17/01/2027', 'Applications close on January 17, 2027', 'Closes: 2027-01-17', 'Closing date 17.01.27', 'Closing date: 17 January']) {
    assert.equal(day(text), 'Sunday 17 January 2027', text);
  }
  assert.equal(day('Closing date: 5pm on Sunday 17 January 2027'), 'Sunday 17 January 2027, 5pm');
  assert.equal(day('Closing date Monday 18 January at 12 noon'), 'Monday 18 January 2027, 12 noon');
  assert.equal(day('Closing date: 9am, Monday 18 January 2027'), 'Monday 18 January 2027, 9am');
});

test('a date that does not add up is refused, not guessed', () => {
  assert.match(day('Closing date: Monday 17 January 2027'), /^doubt/);
  assert.match(day('Closing date: 31 June 2027'), /^doubt/);
  assert.equal(day('The festival is on 17 January 2027'), 'none');
  assert.equal(day('Closing date: to be confirmed. Interviews: 20 January 2027'), 'none');
});

test('midnight never makes anyone a day late', () => {
  assert.equal(day('Closing date: 31 January 2027 12:00am'), 'Saturday 30 January 2027, midnight');
  assert.equal(day('Closing date: midnight on Sunday 10 January 2027'), 'Sunday 10 January 2027');
  assert.equal(day('Closing date: Sunday 10 January 2027 at 11:59pm'), 'Sunday 10 January 2027');
});

test('times are UK times, in winter and in summer', () => {
  assert.equal(ukMoment(2027, 1, 17, 17, 0), '2027-01-17T17:00:00+00:00');
  assert.equal(ukMoment(2027, 7, 1, 17, 0), '2027-07-01T17:00:00+01:00');
  assert.equal(inWords('2027-07-01T09:30:00+01:00'), 'Thursday 1 July 2027, 9:30am');
  const read = readDate('28 March 2027 at 5pm', NOW);
  assert.ok(read && 'closes' in read && read.closes === '2027-03-28T17:00:00+01:00');
});

// ---------------------------------------------------------------- facts

test('pay is what someone would really be paid', () => {
  const pay = (text: string) => payIn(text)?.text;
  assert.equal(pay('Salary £23,190 (FTE), actual salary £7,421'), '£7,421 a year for these hours');
  assert.equal(pay('£15,434.33 - £24,521.29 Annually (FTE)\nActual salary will be pro rata'), '£15,434.33 to £24,521.29 a year, pro rata');
  assert.equal(pay('£12,303.00 Annually (Actual)'), '£12,303 a year for these hours');
  assert.equal(pay('£12.71 per hour'), '£12.71 an hour');
  assert.equal(pay('£25k - £27k per annum'), '£25,000 to £27,000 a year');
  // The wrong box ticked on a form.
  assert.equal(pay('£27,274.00 Monthly'), undefined);
  assert.equal(pay('£13.28 Monthly'), undefined);
  assert.equal(pay('£8.00 Monthly. National apprentice wage £8.00 per hour'), '£8 an hour');
  assert.equal(pay('We raised £2 million last year'), undefined);
});

test('a yearly amount too low for full time is for those hours, and full-time pay is not pro rata', () => {
  const real = (text: string, when: string) => realPay(payIn(text), when, 'job', NOW)?.text;
  assert.equal(real('£10,500.75 a year pro rata', 'Part-time, 14 hours a week'), '£10,500.75 a year for these hours');
  assert.equal(real('£37,563 a year pro rata', 'Full-time, 37 hours a week'), '£37,563 a year');
  assert.equal(real('£40,000 a year pro rata', 'Part-time'), '£40,000 a year, pro rata');
});

test('hours, kinds and who it is for', () => {
  assert.equal(whenOf('This is a part time role of 22.5 hours per week'), 'Part-time, 22.5 hours a week');
  assert.equal(whenOf('37 hours a week, term time only'), 'Full-time, 37 hours a week, in term time');
  assert.equal(whenOf('Casual dress is fine'), SEE);
  assert.equal(kindOf('Marketing Apprentice'), 'training');
  assert.equal(kindOf('Apprenticeships Officer'), 'job');
  assert.equal(kindOf('Volunteer Coordinator'), 'job');
  assert.equal(kindOf('Trustees'), 'volunteering');
  assert.equal(kindOf('Dales Young Rangers'), 'volunteering');
  assert.equal(kindOf('Junior Apprentice Week', 'https://example.org/jobs/work-experience/'), 'experience');
  assert.deepEqual(whoOf('Open to young people aged 13 (Year 9) to 17 years old', 'volunteering', false), { text: 'Ages 13 to 17', minAge: 13 });
  // The people someone would work with are not the people who can apply.
  assert.equal(whoOf('You will support children aged 5 to 11', 'job', false).minAge, 18);
  assert.equal(whoOf('For students in Years 10 to 12', 'experience', false).minAge, 13);
});

test('an age limit is found however it is said, and no other number is taken for one', () => {
  for (const said of ['You must be 18 or over.', 'You must be over 18 to apply.', 'Applicants must be at least 18.', 'You need to be 18 years old by the start date.', 'Applicants must be aged 18 or above.', 'You will need to be 18+.', 'Candidates should be a minimum of 18 years of age.', 'You have to be 18 and older.'])
    assert.deepEqual(whoOf(said, 'training', true), { text: 'Ages 18 and over', minAge: 18 }, said);
  for (const other of ['You must be at least 18 miles away.', 'You must be 15 minutes early.', 'Open for over 18 years.', 'We look after children aged 16 and over.', 'You must be able to lift 18 kg.', 'You should be available 16 hours a week.', 'You must be 18-hour shift ready.'])
    assert.equal(whoOf(other, 'training', true).minAge, 16, other);
});

test('a title is the name of the job and nothing else', () => {
  assert.equal(titleOf('Catering Assistant - permanent role - part-time - 12hpw'), 'Catering Assistant');
  assert.equal(titleOf('Conservation Officer x2'), 'Conservation Officer');
  assert.equal(titleOf('SEASONAL IT TECHNICIAN'), 'Seasonal IT Technician');
  assert.equal(titleOf('Cleaner (Ref: ABC123)'), 'Cleaner');
  // Codes that mean something only to the employer.
  for (const [advert, shown] of [
    ['26-0153 Apprentice Maintenance Technician', 'Apprentice Maintenance Technician'],
    ['Ref: CS01 Customer Service Apprentice', 'Customer Service Apprentice'],
    ['CC06 Early Years Apprentice', 'Early Years Apprentice'],
    ['Apprentice Warehouse Assistant - REF 14978', 'Apprentice Warehouse Assistant'],
    ['Apprentice Teaching Assistant J3519', 'Apprentice Teaching Assistant'],
    ['Apprentice Fenestration Installer (36507)', 'Apprentice Fenestration Installer'],
    ['Early Years Educator Level 3 Apprenticeship (ACG 27)', 'Early Years Educator Level 3 Apprenticeship'],
    ['Childcare Apprenticeship (E)', 'Childcare Apprenticeship'],
    ['Apprentice LEARNING SUPPORT ASSISTANT', 'Apprentice Learning Support Assistant'],
    ['lean Manufacturing Apprenticeship', 'Lean Manufacturing Apprenticeship'],
    ['Commis Chef - live in available', 'Commis Chef - Live in available'],
    // And what only looks like one.
    ['2027 Summer Internship', '2027 Summer Internship'],
    ['Engineering Placement (2027)', 'Engineering Placement (2027)'],
    ['HGV Driver (C)', 'HGV Driver (C)'],
    ['Marketing Manager Degree Apprentice (PSCBU)', 'Marketing Manager Degree Apprentice (PSCBU)'],
    ['iOS Developer', 'iOS Developer'],
    ['Exam Invigilators – March 2027', 'Exam Invigilators – March 2027'],
    ['Teaching Assistant KS2', 'Teaching Assistant KS2'],
  ])
    assert.equal(titleOf(advert), shown);
  assert.equal(titleOf('Instrumental Learning Team Tutor (Brass, 12 hours'), 'Instrumental Learning Team Tutor');
});

test('a place is short enough to read at a glance', () => {
  assert.equal(shortPlace('Eden Court Highlands, Bishops Road, Inverness, IV3 5SA', 'x'), 'Eden Court Highlands, Inverness');
  assert.equal(shortPlace('Hybrid', 'North Wales'), 'North Wales');
  assert.equal(shortPlace('Dartington/Hybrid', 'x'), 'Dartington');
  assert.equal(townOf('LOUTH'), 'Louth');
  assert.equal(townOf('STOKE-ON-TRENT'), 'Stoke-on-Trent');
  assert.equal(townOf('Nr Diss'), 'Near Diss');
});

// ---------------------------------------------------------------- rules

const good: Candidate = {
  kind: 'job', title: 'Gallery Assistant', org: 'Example Gallery', place: 'Leeds', area: 'yorkshire', when: 'Part-time', pay: '£12.71 an hour', who: 'Ages 18 and over',
  closes: '2027-01-20T23:59:00+00:00', deadline: 'Wednesday 20 January 2027', url: 'https://example.org/jobs/gallery-assistant', minAge: 18, words: 'Welcome visitors to the gallery.', payRead: { text: '£12.71 an hour', hourly: 12.71 },
};

test('anything closed, unsafe, senior, underpaid or unclear is left out', () => {
  assert.equal(reasonToLeaveOut(good, NOW), undefined);
  const bad: Partial<Candidate>[] = [
    { closes: '2026-12-31T13:00:00+00:00' }, { closes: '2028-06-01T00:00:00+00:00' }, { title: 'Head of Finance' }, { title: 'Senior Curator' }, { title: 'Main menu' }, { title: 'Apprentice' },
    { title: 'Enhance your skills with a placement assistant' }, { title: 'Exhibition Designer (tender)' }, { url: 'http://example.org/job' }, { words: 'This role is commission only.' },
    { words: 'Top performers earn £40 an hour with uncapped commission.' }, { words: 'Pay a deposit for your training pack before you start.' }, { words: 'Contact us on WhatsApp to apply.' },
    { payRead: { text: '£9 an hour', hourly: 9 } }, { payRead: { text: '£40 an hour', hourly: 40 } }, { payRead: { text: '£60,000 a year', yearly: 60_000 } },
  ];
  for (const change of bad) assert.ok(reasonToLeaveOut({ ...good, ...change }, NOW), JSON.stringify(change));
  assert.equal(reasonToLeaveOut({ ...good, words: 'The shop sells gift cards. Share on WhatsApp.' }, NOW), undefined);
});

test('the same opening found twice is one listing', () => {
  assert.ok(same(good, { ...good, title: 'Gallery Assistant (Leeds)' }));
  assert.ok(!same(good, { ...good, title: 'Kitchen Porter' }));
  assert.ok(!same(good, { ...good, org: 'Another Gallery' }));
  assert.ok(!same(good, { ...good, closes: '2027-02-20T23:59:00+00:00' }));
});

// ---------------------------------------------------------------- reading politely

test("a site's robots.txt is kept to", () => {
  const rules = 'User-agent: *\nDisallow: /jobs/apply\nAllow: /jobs\nDisallow: /*?page=';
  assert.ok(allowedBy(rules, '/jobs/cook'));
  assert.ok(!allowedBy(rules, '/jobs/apply/3'));
  assert.ok(!allowedBy(rules, '/list?page=2'));
  assert.ok(allowedBy('', '/anything'));
  assert.ok(!allowedBy('User-agent: *\nDisallow: /', '/anything'));
});

test('a page is only ever read over a secure connection, once, and not when robots.txt says no', async () => {
  const asked: string[] = [];
  const read = reader((async (url: string) => {
    asked.push(url);
    return new Response(url.endsWith('robots.txt') ? 'User-agent: *\nDisallow: /private' : '<h1>Hello</h1>', { headers: { 'content-type': url.endsWith('.txt') ? 'text/plain' : 'text/html' } });
  }) as unknown as typeof fetch);
  assert.equal((await read('http://example.org/')).status, 0);
  assert.equal((await read('https://example.org/private/a')).status, 0);
  assert.equal((await read('https://example.org/jobs')).status, 200);
  await read('https://example.org/jobs');
  assert.deepEqual(asked, ['https://example.org/robots.txt', 'https://example.org/jobs']);
});

test('once there is no time left, nothing more is asked', async () => {
  let asked = 0;
  const read = reader((async () => {
    asked += 1;
    return new Response('');
  }) as unknown as typeof fetch, -1);
  assert.equal((await read('https://example.org/jobs')).why, 'there was no time left');
  assert.equal(asked, 1, 'only robots.txt');
});

// ---------------------------------------------------------------- an employer's pages

const page = (body: string) => `<!doctype html><html><head><title>x</title></head><body><nav><a href="/shop">Shop</a></nav><main>${body}</main></body></html>`;
const site = (pages: Record<string, string>): Read => async (url) => (pages[url] ? { status: 200, url, text: pages[url] } : { status: 404, url, text: '' });
const employer: Employer = { org: 'Example Gallery', place: 'Leeds', area: 'yorkshire', pages: ['https://example.org/jobs'] };

test('a page for each job, linked from the list', async () => {
  const read = site({
    'https://example.org/jobs': page('<h1>Jobs</h1><ul><li><a href="/jobs/gallery-assistant">Gallery Assistant</a></li><li><a href="/jobs/cook">Cook</a></li></ul>'),
    'https://example.org/jobs/gallery-assistant': page('<h1>Gallery Assistant</h1><p>Location: Leeds Dock, LS10 1PZ</p><p>£12.71 per hour, 16 hours per week</p><p>Closing date: Wednesday 20 January 2027, 5pm</p>'),
    'https://example.org/jobs/cook': page('<h1>Cook</h1><p>Closing date: Monday 20 January 2027</p>'),
  });
  const { listings, notes, ok } = await readEmployer(employer, read, NOW);
  assert.ok(ok);
  assert.equal(listings.length, 1);
  const [{ title, place, when, pay, deadline, url, minAge }] = listings;
  assert.deepEqual({ title, place, when, pay, deadline, url, minAge }, { title: 'Gallery Assistant', place: 'Leeds Dock', when: 'Part-time, 16 hours a week', pay: '£12.71 an hour', deadline: 'Wednesday 20 January 2027, 5pm', url: 'https://example.org/jobs/gallery-assistant', minAge: 18 });
  assert.ok(notes.some((note) => /not a mon/i.test(note)), 'the wrong weekday is reported');
});

test('what a page tells search engines is used, and has to agree with its words', async () => {
  const posting = (until: string) => `<script type="application/ld+json">${JSON.stringify({ '@type': 'JobPosting', title: 'Box Office Assistant', validThrough: until, description: '<p>Closing date: Wednesday 20 January 2027. £13 per hour.</p>' })}</script>`;
  const right = await readEmployer(employer, site({ 'https://example.org/jobs': page(`<h1>Jobs</h1>${posting('2027-01-20')}`) }), NOW);
  assert.equal(right.listings[0]?.title, 'Box Office Assistant');
  const wrong = await readEmployer(employer, site({ 'https://example.org/jobs': page(`<h1>Jobs</h1>${posting('2027-02-01')}`) }), NOW);
  assert.equal(wrong.listings.length, 0);
});

test('a page that has gone is not mistaken for one with nothing on it', async () => {
  assert.equal((await readEmployer(employer, site({}), NOW)).ok, false);
});

// ---------------------------------------------------------------- schools

const school = {
  title: 'Apprentice TA', description: '&lt;p&gt;30 hours per week&lt;/p&gt;', validThrough: '2027-01-15T12:00:00+00:00', url: 'https://teaching-vacancies.service.gov.uk/jobs/apprentice-ta', employmentType: ['PART_TIME'],
  baseSalary: { value: { value: '£8.00 Hourly' } }, hiringOrganization: { name: 'Example Primary School' }, jobLocation: { address: { addressLocality: 'ST IVES', addressRegion: 'East of England' } },
};

test('school jobs: only ones to start in, said in full', () => {
  const made = fromSchool(school, NOW)!;
  assert.deepEqual([made.kind, made.title, made.place, made.pay, made.when, made.deadline, made.minAge], ['training', 'Apprentice Teaching Assistant', 'St Ives, East of England', '£8 an hour', 'Part-time, 30 hours a week', 'Friday 15 January 2027, 12 noon', 16]);
  assert.equal(reasonToLeaveOut(made, NOW), undefined);
  assert.equal(fromSchool({ ...school, url: 'https://elsewhere.example/jobs/1' }, NOW), undefined);
  assert.equal(fromSchool({ ...school, validThrough: undefined }, NOW), undefined);
  for (const title of ['Head of Maths', 'Teacher of French', 'Apprenticeship Skills Tutor', 'Apprenticeship Assessor', 'Apprenticeship Practitioner – Construction', 'Senior Site Assistant', 'HLTA']) assert.equal(isStarter(title), false, title);
  for (const title of ['Cleaner', 'Exam Invigilators', 'IT Apprentice', 'Midday Supervisor']) assert.equal(isStarter(title), true, title);
});

test('school jobs are shared out: one from each school, and no area crowds out the rest', () => {
  const many = Array.from({ length: 40 }, (_, i) => ({ ...fromSchool({ ...school, title: i % 2 ? 'Cleaner' : 'Teaching Assistant', url: `${school.url}-${i}`, hiringOrganization: { name: `School ${i % 30}` } }, NOW)! }));
  const picked = shareOut(many, {});
  assert.equal(picked.length, 14, 'seven of each kind of job in one area');
  assert.equal(new Set(picked.map((c) => c.org)).size, picked.length);
  const [first] = many;
  assert.ok(!shareOut(many, { [keyOf(first)]: { on: '2026-12-31', found: true } }).some((c) => c.org === first.org && c.title === first.title));
});

// ---------------------------------------------------------------- apprenticeships

const advert: Advert = {
  title: 'Dental Nurse', description: 'Join a friendly practice.', fullDescription: '<p>You must be 18 or over.</p>', closingDate: '2027-01-22T23:59:59Z', startDate: '2027-02-08T00:00:00Z',
  wage: { wageType: 'Custom', wageAmount: 18525, wageUnit: 'Annually' }, hoursPerWeek: 37.5, addresses: [{ postcode: 'ls1 4dy' }], employerName: 'Example Dental Care Ltd', course: { level: 3, route: 'Health and science' },
  isDisabilityConfident: true, isNationalVacancy: false, vacancyUrl: 'https://www.findapprenticeship.service.gov.uk/apprenticeship/VAC1000000001',
};
const adverts = (n: number, over: (i: number) => Partial<Advert> = () => ({})): Advert[] => Array.from({ length: n }, (_, i) => ({ ...advert, employerName: `Employer ${i}`, vacancyUrl: `${advert.vacancyUrl}${i}`, ...over(i) }));

test('an apprenticeship says what it is, what it pays and who it is for', () => {
  const { listing, postcode } = fromAdvert(advert, NOW)!;
  assert.deepEqual(
    [listing.kind, listing.title, listing.org, listing.when, listing.pay, listing.who, listing.deadline, listing.minAge, postcode],
    ['training', 'Dental Nurse Apprentice', 'Example Dental Care', 'Full-time, 37.5 hours a week', '£18,525 a year', 'Level 3, like A levels. Ages 18 and over. A Disability Confident employer', 'Friday 22 January 2027', 18, 'LS1 4DY'],
  );
  assert.equal(fromAdvert({ ...advert, title: 'Apprentice Chef' }, NOW)!.listing.title, 'Apprentice Chef');
  assert.equal(fromAdvert({ ...advert, fullDescription: null, isDisabilityConfident: false }, NOW)!.listing.minAge, 16);
  const out: [string, Partial<Advert>][] = [
    ['closed', { closingDate: '2026-12-30T23:59:59Z' }], ['no closing date', { closingDate: undefined }], ['for graduates', { course: { level: 7 } }], ['no place', { addresses: [] }], ['no one place', { isNationalVacancy: true }],
    ['another site', { vacancyUrl: 'https://www.findapprenticeship.service.gov.uk.example.org/1' }], ['no employer', { employerName: null }], ['unsafe', { description: 'Message us on WhatsApp to apply.' }], ['underpaid', { wage: { wageType: 'Custom', wageAmount: 9000, wageUnit: 'Annually' } }],
  ];
  for (const [why, over] of out) assert.equal(fromAdvert({ ...advert, ...over }, NOW), undefined, why);
});

test("an apprentice's pay is legal on the day they start, and never made up", () => {
  const pay = (wageType: string, over: Partial<Advert> = {}, amount?: number, wageUnit = 'Annually') => wageOf({ ...advert, wage: { wageType, wageAmount: amount, wageUnit }, ...over }, NOW);
  assert.deepEqual(pay('ApprenticeshipMinimum'), { text: 'At least £8 an hour' });
  assert.deepEqual(pay('ApprenticeshipMinimum', { startDate: '2027-04-05T00:00:00Z' }), { text: 'At least £8.31 an hour' });
  assert.deepEqual(pay('NationalMinimum'), { text: 'The minimum wage for your age' });
  assert.deepEqual(pay('Custom', {}, 1600.5, 'Monthly'), { text: '£1,600.50 a month', yearly: 19206 });
  assert.equal(pay('Custom', {}, 250, 'Weekly'), false, '£6.67 an hour');
  for (const unclear of [pay('CompetitiveSalary'), pay('Custom', {}, 18000, 'Unspecified'), pay('Custom'), pay('Custom', {}, 180_000), wageOf({ ...advert, wage: null }, NOW)]) assert.deepEqual(unclear, { text: SEE });
});

test('apprenticeships are shared out: a few from each employer, and every part of England', () => {
  const at = (area: 'london' | 'yorkshire', list: Advert[]) => list.map((a) => fromAdvert(a, NOW)!).map((d) => ({ ...d, listing: { ...d.listing, area } }));
  const jobs = ['Chef', 'Dental Nurse', 'Plumber', 'Joiner', 'Welder', 'Gardener', 'Cook', 'Driver'];
  const chain = at('london', adverts(30, (i) => ({ employerName: 'A Big Chain', title: jobs[i % 8], closingDate: `2027-01-${10 + (i % 15)}T23:59:59Z` })));
  const [share] = fairShare(chain, {});
  assert.equal(share.length, 12, 'no more than twelve from one employer');
  assert.ok(share.every((c) => share.filter((d) => d.title === c.title).length <= 2), 'and only two of a kind');
  const small = at('yorkshire', adverts(3, (i) => ({ isDisabilityConfident: i === 2 })));
  const shares = fairShare([...chain, ...small], {});
  assert.deepEqual(shares.map((all) => [all[0].area, all.length]), [['london', 12], ['yorkshire', 1], ['yorkshire', 1], ['yorkshire', 1]]);
  assert.equal(shares[1][0], small[2].listing, 'Disability Confident first');
  // One already looked for keeps its place, so the list doesn't change for no reason; one found on LinkedIn goes.
  assert.equal(fairShare(small, { [keyOf(small[0].listing)]: { on: '2026-12-31', found: false } })[0][0], small[0].listing);
  assert.equal(fairShare(small, { [keyOf(small[0].listing)]: { on: '2026-12-31', found: true } }).length, 2);
});

test('employers and jobs are named as people know them, whatever the advert says', () => {
  const employers: [string, string, string][] = [
    ['WM MORRISON SUPERMARKETS P L C', 'Wm Morrison Supermarkets', '"Morrison"'],
    ['ROSEDENE NURSERIES LTD', 'Rosedene Nurseries', '"Rosedene Nurseries"'],
    ["LAING O'ROURKE SERVICES LIMITED", "Laing O'Rourke Services", '"Laing O\'Rourke"'],
    ['BAM NUTTALL LIMITED', 'BAM Nuttall', '"BAM Nuttall" "bam"'],
    ['MBDA UK LIMITED', 'MBDA UK', '"MBDA"'],
    ['N IS FOR NURSERY LTD', 'N is for Nursery', '"N is for Nursery"'],
    ["ST. MARY'S HOSPICE LIMITED", "St. Mary's Hospice", '"St. Mary\'s Hospice"'],
    ['STRATFORD SCHOOLS (UK) LTD', 'Stratford Schools (UK)', '"Stratford Schools"'],
    ['ABC CARE LTD T/A Sunny Days Nursery', 'Sunny Days Nursery', '"Sunny Days Nursery"'],
    ['CARE GROUP LTD', 'Care Group', '"Care Group"'],
    ['OVE ARUP & PARTNERS INTERNATIONAL LIMITED', 'Ove Arup & Partners International', '"Ove Arup & Partners"'],
    ['FP MCCANN LTD', 'FP McCann', '"FP McCann"'],
    ['Jacobs U.K. Limited', 'Jacobs UK', '"Jacobs"'],
    ["ST.JAMES'S PLACE PLC", "St. James's Place", '"St. James\'s Place"'],
    ['AtkinsRéalis', 'AtkinsRéalis', '"AtkinsRéalis"'],
    ['Tees Esk and Wear Valleys nhs Foundation Trust', 'Tees Esk and Wear Valleys NHS Foundation Trust', '"Tees Esk and Wear Valleys NHS Foundation Trust"'],
    ["James Hargreaves(Plumbers'Merchants)Limited", "James Hargreaves (Plumbers' Merchants)", '"James Hargreaves (Plumbers\' Merchants)"'],
  ];
  for (const [advert, shown, asked] of employers) assert.deepEqual([employerOf(advert), askedAs(employerOf(advert))], [shown, asked]);
  const jobs: [string, string, string, string, string | undefined][] = [
    ['Apprentice Early Years Educator- Easterside Day Nursery & Childcare,Middlesbrough, TS4 3QH', 'Rosedene Nurseries', 'Middlesbrough, North East', 'TS4 3QH', 'Apprentice Early Years Educator'],
    ['Warehouse Apprentice - Peterborough PE1 (LS)', 'An Agency', 'Peterborough, East of England', 'PE1 5UA', 'Warehouse Apprentice'],
    ['Apprenticeship Level 6 - Ecologist -Birmingham', 'Arup', 'Birmingham, West Midlands', 'B1 1AA', 'Apprenticeship Level 6 - Ecologist'],
    ['Dental Nurse Apprenticeship - Shipley', 'A Dentist', 'Bradford, Yorkshire', 'BD18 1AA', 'Dental Nurse Apprenticeship - Shipley'],
    ['Engineering Technical Apprenticeship 2027 - HS2', 'A Builder', 'Buckinghamshire, South East', 'HP18 0AA', 'Engineering Technical Apprenticeship 2027 - HS2'],
    ['Civil Engineering, Apprenticeship Level 3, Water, Leeds', 'A Builder', 'Leeds, Yorkshire', 'LS1 1AA', 'Civil Engineering, Apprenticeship Level 3, Water'],
    ['Trade Supplier apprentice, Chelmsford 06LL', 'A Shop', 'Chelmsford, East of England', 'CM1 1AA', 'Trade Supplier Apprentice'],
    ['Chef (LS1 1AA)', 'A Hotel', 'Leeds, Yorkshire', 'LS1 1AA', 'Chef Apprentice'],
    ['HR Apprentice (Sea Support Services)', 'Sea Support Services', 'Hull, Yorkshire', 'HU1 1AA', 'HR Apprentice'],
    ['Butcher Apprentice at Smith and Sons Ltd', 'Smith and Sons', 'Leeds, Yorkshire', 'LS1 1AA', 'Butcher Apprentice'],
    ['Catering Apprentice (Level 2)', 'A Hotel', 'Leeds, Yorkshire', 'LS1 1AA', 'Catering Apprentice (Level 2)'],
    ['Apprenticeship - Leeds', 'A Shop', 'Leeds, Yorkshire', 'LS1 1AA', undefined],
  ];
  for (const [advert, org, place, postcode, shown] of jobs) assert.equal(jobName(advert, org, place, postcode), shown);
  assert.equal(jobKind('Dental Nurse Apprenticeship - Shipley'), jobKind('Dental Nurse Apprenticeship - Halifax'));
  assert.notEqual(jobKind('Apprenticeship Level 6 - Ecologist'), jobKind('Apprenticeship Level 6 - Civil Engineer'));
  // LinkedIn has the name on the door, not the one on the company's papers.
  const there = (org: string, title: string) => isAbout({ org, title: 'Butcher Apprentice' }, result('/jobs/view/9', title), NOW);
  assert.ok(there('Wm Morrison Supermarkets', 'Morrisons hiring Butcher Apprentice in Leeds'));
  assert.ok(there("Laing O'Rourke Services", 'Laing O’Rourke hiring Butcher Apprentice'));
  assert.ok(there('BAM Construct UK', 'BAM UK & Ireland hiring Butcher Apprentice'));
  assert.ok(!there('BAM Construct UK', 'Bamboo hiring Butcher Apprentice'));
  // One of thousands is left out on a hint of the name. One of a few has to be named.
  const [org, title] = ['Ove Arup & Partners International', 'Apprenticeship Level 6 - Ecologist'];
  const page = result('/jobs/view/8', 'Apprenticeship Level 6 - Ecologist at Arup — London | LinkedIn Jobs');
  assert.ok(isAbout({ org, title, url: 'https://www.findapprenticeship.service.gov.uk/apprenticeship/reference/1' }, page, NOW));
  assert.ok(!isAbout({ org, title, url: 'https://example.org/jobs' }, page, NOW));
  assert.ok(!hintsAt('Bright Little Stars', plain('Bright Horizons hiring Nursery Apprentice')) && hintsAt('CMP Products', 'cmp products hiring'));
});

test('when some of an employer\'s apprenticeships are on LinkedIn, none are shown', async () => {
  const three = ['Welder', 'Fitter', 'Planner'].map((name, i) => ({ ...good, org: 'Example Yard', title: `${name} Apprentice`, url: `https://www.findapprenticeship.service.gov.uk/apprenticeship/reference/${i}` }));
  const search: Search = async (words) => (words.includes('Wildlife Trusts') ? [known] : [result('/jobs/view/7', 'Example Yard hiring Welder Apprentice')]);
  const found = async (list: typeof three) => Object.values((await look(list, {}, search, 9, NOW)).looked).map((l) => l.found);
  assert.deepEqual(await found(three), [true, true, true]);
  assert.deepEqual(await found(three.map((c) => ({ ...c, url: 'https://example.org/jobs' }))), [true, false, false], 'on its own pages, each is judged by itself');
  // However many it has, and whichever search finds the first: then no more are spent on it.
  const many = Array.from({ length: 14 }, (_, i) => ({ ...three[0], title: `${i === 8 ? 'Welder' : `Job${'abcdefghijklmn'[i]}`} Apprentice`, url: `https://www.findapprenticeship.service.gov.uk/apprenticeship/reference/${i}` }));
  let searches = 0;
  const all = await look(many, {}, async (words) => ((searches += 1), words.includes('Welder') ? [result('/jobs/view/7', 'Example Yard hiring Welder Apprentice')] : [known]), 9, NOW);
  assert.deepEqual([Object.values(all.looked).every((l) => l.found), Object.keys(all.looked).length, searches], [true, 14, 2]);
});

test('the key is found in whatever was saved, and never printed', async () => {
  const [one, two] = ['0123456789abcdef0123456789ABCDEF', 'f'.repeat(32)];
  for (const secret of [one, ` ${one}\n`, `${one}\n\n${two}`, `Primary key: ${one}\nSecondary key: ${two}`]) assert.equal(keyIn(secret), one);
  for (const nothing of [undefined, '', '  \n', 'to do']) assert.equal(keyIn(nothing), undefined);
  const broken = (async () => {
    throw new Error(`could not send ${one}`);
  }) as unknown as typeof fetch;
  assert.equal((await readApprenticeships({ key: one, now: NOW, fetcher: broken, pause: 0 })).note, 'stopped after 0 adverts: could not send the key');
});

test('the feed is read to the end, with the key going only to the Department', async () => {
  const calls: { url: string; init: RequestInit }[] = [];
  const service = (pages: number, fail = 0) => (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    if (url.startsWith('https://api.postcodes.io/')) {
      const { postcodes } = JSON.parse(String(init.body)) as { postcodes: string[] };
      return Response.json({ result: postcodes.map((query) => ({ query, result: query === 'LS1 4DY' ? { region: 'Yorkshire and The Humber', admin_district: 'Leeds' } : null })) });
    }
    const page = Number(new URL(url).searchParams.get('PageNumber'));
    if (page === fail) return new Response('', { status: 401 });
    return Response.json({ totalPages: pages, vacancies: adverts(2, (i) => ({ employerName: `Employer ${page} ${i}`, vacancyUrl: `${advert.vacancyUrl}${page}${i}`, addresses: [{ postcode: page === 2 && i ? 'CF10 1EP' : 'LS1 4DY' }], course: { level: 2, route: `Route ${page}${i}` } })) });
  }) as unknown as typeof fetch;
  const read = await readApprenticeships({ key: 'secret', now: NOW, fetcher: service(3), pause: 0 });
  assert.deepEqual([read.ok, read.drafts.length, read.drafts[0].listing.place, read.drafts[0].listing.area], [true, 5, 'Leeds, Yorkshire', 'yorkshire'], 'the postcode that is not known is left out');
  assert.equal(calls.filter(({ url }) => url.startsWith('https://api.postcodes.io/')).length, 1, 'each postcode is asked about once');
  for (const { url, init } of calls) assert.equal(JSON.stringify(init.headers).includes('secret'), url.startsWith('https://api.apprenticeships.education.gov.uk/'), url);
  assert.ok(calls.every(({ url }) => !url.includes('secret')));
  const refused = await readApprenticeships({ key: 'secret', now: NOW, fetcher: service(3, 2), pause: 0 });
  assert.deepEqual([refused.ok, refused.drafts.length], [false, 0]);
  assert.match(refused.note, /401/);
  assert.ok(!refused.note.includes('secret'));
});

// ---------------------------------------------------------------- LinkedIn

const result = (path: string, title: string, text = '', at?: string) => ({ url: `https://uk.linkedin.com${path}`, title, text, at });

test('a result counts only if it is about this opening', () => {
  assert.ok(isAbout(good, result('/jobs/view/gallery-assistant-at-example-gallery-123', 'Example Gallery hiring Gallery Assistant in Leeds'), NOW));
  assert.ok(isAbout(good, result('/posts/example-gallery_1', 'Example Gallery on LinkedIn', "We're hiring a gallery assistant"), NOW));
  assert.ok(!isAbout(good, result('/in/someone', 'Someone, Gallery Assistant, Example Gallery'), NOW), "a person's page");
  assert.ok(!isAbout(good, result('/jobs/view/1', 'Example Gallery hiring Head of Finance'), NOW), 'another job');
  assert.ok(!isAbout(good, result('/jobs/view/1', 'Other Gallery hiring Gallery Assistant'), NOW), 'another employer');
  assert.ok(!isAbout(good, result('/jobs/view/1', 'Example Gallery hiring Gallery Assistant', '', '2024-01-01'), NOW), 'years old');
  assert.ok(!isAbout(good, { url: 'https://linkedin.com.example.org/jobs/1', title: 'Example Gallery Gallery Assistant', text: '' }, NOW), 'another site');
});

const known = result('/company/the-wildlife-trusts', 'The Wildlife Trusts');
test('an employer is looked for once a month, and an answer is only a no when the service works', async () => {
  const asked: string[] = [];
  const working: Search = async (words) => {
    asked.push(words);
    return words.includes('Wildlife Trusts') ? [known] : words.includes('Cook') ? [result('/jobs/view/1', 'Example Gallery hiring Cook')] : [];
  };
  const cook = { ...good, title: 'Cook' };
  const first = await look([good, cook], {}, working, 30, NOW);
  assert.deepEqual([first.looked[keyOf(good)].found, first.looked[keyOf(cook)].found, first.asked], [false, true, 1], 'one search for both of its jobs');
  assert.ok(['Example Gallery', 'Gallery Assistant', 'Cook'].every((words) => asked[0].includes(words)));
  const again = await look([good, cook], first.looked, working, 30, NOW + 86_400_000);
  assert.equal(again.asked, 0);
  assert.equal((await look([good, cook], first.looked, working, 30, NOW + 31 * 86_400_000)).asked, 2, 'only the one not found is due');

  // The same job in ten towns has one answer, so it takes one search.
  const towns = Array.from({ length: 10 }, (_, i) => ({ ...cook, closes: `2027-02-${10 + i}T23:59:00Z`, place: `Town ${i}` }));
  const everywhere = await look(towns, {}, working, 30, NOW);
  assert.deepEqual([everywhere.asked, Object.values(everywhere.looked).filter((l) => l.found).length], [1, 10]);
  // Nothing found is only believed once the service has shown that it knows LinkedIn: by any
  // result from there, or by finding a page that certainly is.
  asked.length = 0;
  const quiet = await look([good], {}, working, 30, NOW);
  assert.deepEqual([quiet.asked, asked[1].includes('Wildlife Trusts'), quiet.looked[keyOf(good)].found], [2, true, false]);
  // A service that finds nothing at all, or says no, proves nothing.
  for (const broken of [async () => [], async () => Promise.reject(new Error('the search service answered 401'))] as Search[]) {
    const none = await look([good], {}, broken, 30, NOW);
    assert.deepEqual(none.looked, {});
    assert.ok(none.problem);
  }
  const elsewhere = { ...good, org: 'Another Place' };
  const short = await look([good, elsewhere], {}, working, 2, NOW);
  assert.deepEqual([short.asked, short.looked[keyOf(elsewhere)]], [2, undefined], 'never more than it may, and what is left goes on waiting');
});

test('a job whose name we tidied is still known, and a different job never is', () => {
  const no = { on: '2026-12-31', found: false };
  const old = (title: string, org = good.org, url = good.url) => ({ ...good, title, org, url });
  const answer = (then: ReturnType<typeof old>, now: ReturnType<typeof old>, shown = [then], list = [now]) => carried({ [keyOf(then)]: no }, shown, list)[keyOf(now)];
  // The same page and closing day, whatever it is called now.
  assert.deepEqual(answer(old('Gallery Asst. (ACG 27)'), old('Gallery Assistant')), no);
  assert.deepEqual(answer(old('Cook', 'Example Gallery(Trading)Limited'), old('Cook', 'Example Gallery')), no);
  assert.equal(answer(old('Cook'), { ...old('Usher'), closes: '2027-03-01T23:59:00Z' }), undefined, 'the same page, for another day');
  // A page with several jobs says nothing about which is which.
  assert.equal(answer(old('Cook'), old('Usher'), [old('Cook'), old('Joiner')], [old('Usher')]), undefined);
  assert.equal(answer(old('Cook'), old('Usher'), [old('Cook')], [old('Usher'), old('Gardener')]), undefined);
  // No longer shown, but remembered: only a code or the employer's own name may be missing.
  const [then, now] = ['https://example.org/then', 'https://example.org/now'];
  const later = (before: string, after: string) => answer(old(before, good.org, then), old(after, good.org, now), []);
  for (const before of ['Cook - REF 83977', 'Cook J3519', 'Cook (E)', '26-0153 Cook', 'Cook (Example Gallery)']) assert.deepEqual(later(before, 'Cook'), no, before);
  for (const [before, after] of [['Head Cook', 'Cook'], ['Cook', 'Head Cook'], ['Teaching Assistant Level 2', 'Teaching Assistant Level 3'], ['Teaching Assistant Level 2', 'Teaching Assistant'], ['Cook Level 3', 'Cook']]) assert.equal(later(before, after), undefined, `${before}, ${after}`);
  // What has an answer of its own keeps it.
  const own = { [keyOf(good)]: { on: '2026-12-30', found: true } };
  assert.deepEqual(carried(own, [good], [good]), own);
});

test('when an employer has more on LinkedIn than one search can show, it is asked about in smaller parts', async () => {
  const jobs = ['Cook', 'Usher', 'Joiner', 'Gardener'].map((title) => ({ ...good, title }));
  const asked: string[] = [];
  const busy: Search = async (words) => {
    asked.push(words);
    if (words.includes('Wildlife Trusts')) return [known];
    // Twenty results, all this employer's. Joiner is only found when asked for on its own.
    return Array.from({ length: 20 }, (_, i) => result(`/jobs/view/${i}`, words === queryForAll([jobs[2]]) && i === 0 ? 'Example Gallery hiring Joiner' : `Example Gallery hiring Head of Department ${i}`));
  };
  const { looked } = await look(jobs, {}, busy, 30, NOW);
  assert.deepEqual(jobs.map((c) => looked[keyOf(c)].found), [false, false, true, false]);
  assert.ok(queryForAll(Array.from({ length: 6 }, () => ({ org: 'Example', title: 'A very long name for a job '.repeat(4) }))).length <= 400, 'as long as a search may be');
});

test("the month's searches are spread out, and what is left over is used", async () => {
  const says = (body: unknown, status = 200) => (async (url: string) => (assert.equal(url, 'https://api.tavily.com/usage'), Response.json(body, { status }))) as unknown as typeof fetch;
  const used = (n: number) => says({ key: { usage: n, limit: null }, account: { plan_usage: n, plan_limit: 1000 } });
  const env = { TAVILY_API_KEY: 'k' };
  const on = (day: string) => Date.parse(`${day}T12:00:00Z`);
  assert.equal((await allowance(env, on('2026-12-31'), undefined, used(8))).searches, 450, 'the last day: whatever is left, as fast as a run can');
  assert.equal((await allowance(env, on('2026-12-31'), undefined, used(900))).searches, 100);
  assert.equal((await allowance(env, on('2027-01-01'), undefined, used(0))).searches, 400, 'twenty a day are kept for the other thirty');
  assert.equal((await allowance(env, on('2027-01-10'), undefined, used(700))).searches, 5, 'the least');
  assert.equal((await allowance(env, on('2027-01-10'), undefined, used(1000))).searches, 0, 'none left');
  assert.equal((await allowance({ ...env, FIND_SEARCHES: '40' }, on('2026-12-31'), undefined, used(8))).searches, 40, 'or as many as it is told');
  const quiet = await allowance(env, on('2027-01-10'), undefined, says({}, 500));
  assert.equal(quiet.searches, 5);
  assert.match(quiet.note, /500/);
  assert.equal((await allowance({}, NOW)).searches, 30);
  // Tavily's count can be behind, so the finder keeps its own, and starts again each month.
  const ours = count(count(undefined, 300, on('2027-01-01')), 100, on('2027-01-02'));
  assert.deepEqual(ours, { month: '2027-01', searches: 400 });
  assert.equal((await allowance(env, on('2027-01-02'), ours, used(0))).searches, 20);
  assert.equal(count(ours, 7, on('2027-02-01')).searches, 7);
});

test('both search services are asked for linkedin.com only, and their answers are read', async () => {
  const calls: { url: string; init: RequestInit }[] = [];
  const answer = (body: unknown) => (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return Response.json(body);
  }) as unknown as typeof fetch;
  assert.deepEqual(await tavily('k', answer({ results: [{ url: 'https://linkedin.com/jobs/1', title: 'T', content: 'C', published_date: null }] }))('"A" cook job'), [{ url: 'https://linkedin.com/jobs/1', title: 'T', text: 'C', at: undefined }]);
  assert.deepEqual(JSON.parse(String(calls[0].init.body)).include_domains, ['linkedin.com']);
  assert.deepEqual(await brave('k', answer({ web: { results: [{ url: 'https://linkedin.com/jobs/1', title: 'T', description: 'D', extra_snippets: ['E'], page_age: '2026-12-01T00:00:00' }] } }))('"A" cook job'), [{ url: 'https://linkedin.com/jobs/1', title: 'T', text: 'D E', at: '2026-12-01T00:00:00' }]);
  assert.match(calls[1].url, /q=site%3Alinkedin\.com/);
  await assert.rejects(tavily('k', (async () => new Response('', { status: 401 })) as unknown as typeof fetch)('x'), /401/);
  assert.equal(searchFrom({}), undefined);
  assert.equal(searchFrom({ TAVILY_API_KEY: '  ' }), undefined, 'a secret that is not set arrives as nothing');
  assert.ok(searchFrom({ BRAVE_SEARCH_KEY: 'k' }));
});

// ---------------------------------------------------------------- the whole run

const listed = (over: Partial<Opportunity> = {}): Opportunity => {
  const { words: _, payRead: __, ...rest } = good;
  return { ...rest, id: 'kept', checked: '2026-12-30', ...over };
};
const jobs = 'https://example.org/jobs';
const list = page('<h1>Jobs</h1><a href="/jobs/gallery-assistant">Gallery Assistant</a>');
const job = page('<h1>Gallery Assistant</h1><p>£12.71 per hour</p><p>Closing date: Wednesday 20 January 2027</p>');
const working: Search = async (words) => (words.includes('Wildlife Trusts') ? [known] : []);
const run = (over: Partial<Parameters<typeof find>[0]> = {}) =>
  find({ before: { opportunities: [], looked: {} }, read: site({ [jobs]: list, [`${jobs}/gallery-assistant`]: job }), now: NOW, register: [employer], picked: [], schools: false, ...over });

test('an opening is published only once it has been looked for on LinkedIn', async () => {
  const held = await run();
  assert.equal(held.opportunities.length, 0);
  assert.ok(held.report.join('\n').includes('Waiting for a LinkedIn check'));
  const shown = await run({ search: working });
  assert.equal(shown.opportunities.length, 1);
  assert.deepEqual([shown.opportunities[0].id, shown.opportunities[0].checked], [idOf(good), '2026-12-31']);
  assert.ok(!('words' in shown.opportunities[0]), "none of the page's own words are published");
  const there = await run({ search: async (words) => (words.includes('Wildlife Trusts') ? [known] : [result('/jobs/view/1', 'Example Gallery hiring Gallery Assistant')]) });
  assert.equal(there.opportunities.length, 0);
});

test('a better name for a job does not take it off the list', async () => {
  const shown = await run({ search: working });
  const renamed = { ...shown, opportunities: shown.opportunities.map((o) => ({ ...o, title: 'Gallery Assistant ref 83977' })), looked: Object.fromEntries(Object.entries(shown.looked).map(([key, value]) => [key.replace('gallery assistant', 'gallery assistant ref 83977'), value])) };
  assert.ok(!(keyOf(good) in renamed.looked));
  // No searches are left, so it can't be looked for again.
  const after = await run({ before: renamed });
  assert.deepEqual(after.opportunities.map((o) => o.title), [good.title]);
});

test('apprenticeships are looked for like everything else, and stay a while if their feed is down', async () => {
  const draft = fromAdvert(advert, NOW)!;
  const training = { ...draft, listing: { ...draft.listing, place: 'Leeds, Yorkshire', area: 'yorkshire' as const } };
  const feed = async () => ({ drafts: [training], ok: true, note: '' });
  assert.equal((await run({ apprenticeships: feed })).opportunities.length, 0, 'not before it is looked for');
  const shown = await run({ apprenticeships: feed, search: working });
  assert.deepEqual(shown.opportunities.map((o) => o.org).sort(), ['Example Dental Care', 'Example Gallery']);
  assert.ok(!('words' in shown.opportunities[0]));
  assert.deepEqual(shown.opportunities.filter((o) => o.work).map((o) => [o.id, o.work]), [['apprenticeship-1000000001', 'health']]);
  const down = async () => ({ drafts: [], ok: false, note: 'stopped' });
  assert.ok((await run({ before: shown, apprenticeships: down })).opportunities.some((o) => o.org === 'Example Dental Care'));
  assert.ok(!(await run({ before: shown, apprenticeships: async () => ({ drafts: [], ok: true, note: '' }) })).opportunities.some((o) => o.org === 'Example Dental Care'), 'gone from the feed, gone the same day');
});

test('a page that does not open keeps its listings for three days, then they go', async () => {
  const before = { opportunities: [listed({ org: 'Example Gallery' })], looked: {} };
  const other: Employer = { ...employer, org: 'Other Place', pages: ['https://other.example/jobs'] };
  const read = site({ 'https://other.example/jobs': page('<h1>Jobs</h1>') });
  assert.equal((await run({ before, read, register: [employer, other] })).opportunities.length, 1);
  assert.equal((await run({ before, read, register: [employer, other], now: NOW + 4 * 86_400_000 })).opportunities.length, 0);
  // The page opened and it isn't there any more: gone the same day.
  assert.equal((await run({ before, read: site({ [jobs]: page('<h1>Jobs</h1><p>Nothing now.</p>') }) })).opportunities.length, 0);
});

test('when hardly anything can be read, the list stays as it was, without what has closed', async () => {
  const before = { opportunities: [listed(), listed({ id: 'closed', closes: '2026-12-30T23:59:00+00:00' })], looked: { x: { on: '2026-12-30', found: false } } as LookedList };
  const out = await run({ before, read: site({}) });
  assert.equal(out.trusted, false);
  assert.deepEqual(out.opportunities.map((o) => o.id), ['kept']);
  assert.deepEqual(out.looked, before.looked);
});

test('one a person chose is read again each day', async () => {
  const picked = [listed({ url: `${jobs}/gallery-assistant` })];
  const kept = await run({ picked });
  assert.deepEqual(kept.opportunities.map((o) => [o.id, o.checked]), [['kept', '2026-12-31']]);
  const moved = await run({ picked, read: site({ [jobs]: list, [`${jobs}/gallery-assistant`]: page('<h1>Gallery Assistant</h1><p>Closing date: Friday 15 January 2027</p>') }) });
  assert.equal(moved.opportunities.length, 0, 'its deadline changed');
  const midnight = await run({ picked: [listed({ url: `${jobs}/gallery-assistant`, closes: '2027-01-30T23:59:00+00:00', deadline: 'Saturday 30 January 2027' })], read: site({ [jobs]: list, [`${jobs}/gallery-assistant`]: page('<h1>Gallery Assistant</h1><p>Closing date Sun 31st Jan 2027 12:00am</p>') }) });
  assert.equal(midnight.opportunities.length, 1, 'midnight at the start of the 31st is the end of the 30th');
  const gone = await run({ picked, read: site({ [jobs]: list }) });
  assert.equal(gone.opportunities.length, 0, 'its page has gone');
  // Some official sites turn programs away; a person read it, so it stays.
  const shut = await run({ picked: [listed({ url: 'https://shut.example/job' })], read: async (url) => (url.startsWith('https://shut') ? { status: 403, url, text: '' } : site({ [jobs]: list })(url)) });
  assert.equal(shut.opportunities.length, 1);
  assert.equal(shut.opportunities[0].checked, '2026-12-30', 'and still says when it was last read');
});

test('the list in the repository is sound, line by line', () => {
  const made = Date.parse(live.made);
  for (const o of live.opportunities as Opportunity[]) assert.equal(wrongWith(o, made), undefined, o.id);
  assert.equal(new Set(live.opportunities.map((o) => o.id)).size, live.opportunities.length, 'no id twice');
});

test("the government's services are named only when something of theirs is listed", () => {
  const [school, training, other] = ['https://teaching-vacancies.service.gov.uk/jobs/a', 'https://www.findapprenticeship.service.gov.uk/apprenticeship/VAC1', 'https://example.org/jobs'].map((url) => ({ url }));
  assert.deepEqual(servicesIn([other]).map((s) => s.name), []);
  assert.deepEqual(servicesIn([other, training, training]).map((s) => s.name), ['Find an apprenticeship']);
  assert.deepEqual(servicesIn([training, school]).map((s) => s.name), ['Teaching Vacancies', 'Find an apprenticeship']);
  assert.deepEqual([school, training, other].map(isOnGovUk), [true, true, false]);
});

test('every opening has a kind of work, by its name and then by who it is with', () => {
  const kinds: [string, string, string][] = [['Accounts Assistant', 'Derby Theatre', 'office'], ['Usher', 'Derby Theatre', 'creative'], ['Reserves Officer', 'Avon Wildlife Trust', 'nature'], ['Catering Assistant', 'Staffordshire Wildlife Trust', 'food'], ['Exam Invigilators', 'Example College', 'children'], ['Data Analyst', 'Example Council', 'digital']];
  for (const [title, org, work] of kinds) assert.equal(workOf({ title, org }), work, title);
  assert.equal(workOf({ title: 'Usher', org: 'Derby Theatre', work: 'health' }), 'health');
});

test('every one a person chose is sound, and no id is used twice', () => {
  for (const o of chosen) assert.equal(wrongWith(o, Date.parse(`${o.checked}T00:00:00Z`)), undefined, o.id);
  assert.equal(new Set(chosen.map((o) => o.id)).size, chosen.length);
});

test('a bad line is left out, so it can never stop the website being built', async () => {
  const fine = listed();
  assert.equal(wrongWith(fine, NOW), undefined);
  const bad: [Partial<Record<keyof Opportunity, unknown>>, RegExp][] = [
    [{ title: '' }, /no title/],
    [{ pay: undefined }, /no pay/],
    [{ id: '../x' }, /id/],
    [{ kind: 'gig' }, /kind/],
    [{ area: 'mars' }, /part of the UK/],
    [{ minAge: 12 }, /age group/],
    [{ url: 'http://example.org/job' }, /secure/],
    [{ url: 'https://uk.linkedin.com/jobs/view/1' }, /LinkedIn/],
    [{ closes: '2026-12-30T23:59:00+00:00' }, /closed/],
    [{ closes: 'soon' }, /deadline/],
    [{ checked: 'today' }, /checked/],
    [{ title: 'Cook &amp; Cleaner' }, /code/],
    [{ place: '<b>Leeds</b>' }, /code/],
  ];
  for (const [over, why] of bad) assert.match(wrongWith({ ...fine, ...over } as Opportunity, NOW) ?? 'nothing', why, JSON.stringify(over));
  // The same through a whole run: the good one is published, and the report says why the other isn't.
  const out = await run({ search: working, picked: [listed({ id: 'kept', url: `${jobs}/gallery-assistant`, area: 'mars' as never })] });
  assert.ok(out.opportunities.every((o) => o.area !== ('mars' as never)));
  assert.match(out.report.join('\n'), /not a part of the UK/);
});
