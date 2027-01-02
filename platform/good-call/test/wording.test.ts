// What is written, across everything Good Call says: the right phone numbers, one
// spelling for each word, and one voice. Mistakes found by reading it all through,
// kept here so that they can't come back.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { lib } from '../server/scripts/website-content.ts';

const site = join(import.meta.dirname, '../../../apps/good-call/src');
const files = (readdirSync(site, { recursive: true }) as string[]).filter((name) => /\.(ts|astro|yaml)$/.test(name)).map((name) => ({ name, text: readFileSync(join(site, name), 'utf8') }));
const { articles, draftArticles } = await lib('articles.ts');
const { movedArticles } = await lib('moved.ts');
const { categories } = await lib('site.ts');
const { teachingOf } = await lib('modules.ts');

/** Every phone number, as its own service gives it. Each was read on that service's page, or on GOV.UK or the NHS, on 2 January 2027. */
const checked: Record<string, string> = {
  '02070080151': 'Forced Marriage Unit', '02070085000': 'Foreign Office, from abroad', '08000283550': 'NSPCC, female genital mutilation', '08005999247': 'Karma Nirvana',
  '08004480737': 'Cry-sis', '03001000212': 'National Breastfeeding Helpline', '03006660006': 'Adoption UK',
  '116123': 'Samaritans', '08001111': 'Childline', '116000': 'Missing People', '08088081677': 'Cruse', '08088010677': 'Beat',
  '08082000247': 'National Domestic Abuse Helpline', '08000271234': 'Scotland, domestic abuse', '08088010100': 'Live Fear Free, Wales', '08088021414': 'Northern Ireland, domestic and sexual abuse', '08088010327': "Men's Advice Line", '08009995428': 'Galop', '08088024040': 'Respect Phoneline', '08088020300': 'National Stalking Helpline', '08085002222': 'Rape Crisis', '03456000459': 'Revenge Porn Helpline', '08000119100': 'Switchboard',
  '08081000900': 'Stop It Now', '08088005000': 'NSPCC', '08088002222': 'Family Lives', '08088000661': 'Centrepoint', '08088004444': 'Shelter', '08088000401': 'Brake',
  '105': 'Power cuts, Great Britain', '03459881188': 'Floodline', '03457643643': 'Power cuts, Northern Ireland', '08088082003': "Prisoners' Families Helpline", '08002540088': 'Families Outside, Scotland', '08009172222': 'PIP new claims',
  '03001236600': 'FRANK', '08088020133': 'National Gambling Helpline', '0800555111': 'Crimestoppers', '0800111999': 'National Gas Emergency Service',
  '03001231100': 'Acas', '03001231053': 'Carers Direct', '0800100900': 'National Careers Service', '08001381111': 'StepChange', '08001448848': 'Citizens Advice, England', '08007022020': 'Advicelink Cymru', '08081968660': 'Energyadvice.scot', '08082231133': 'Citizens Advice consumer helpline',
  '03001232040': 'Report Fraud', '08001116768': 'Financial Conduct Authority', '08000113466': 'Royal Mail, scam post', '03005552222': 'Stop Loan Sharks, England', '03001233311': 'Stop Loan Sharks, Wales', '08000740878': 'Stop Loan Sharks, Scotland', '03001236262': 'Northern Ireland, loan sharks', '03003307010': 'Healthy Start',
};

test('every phone number is one that was checked', () => {
  const wrong: string[] = [];
  for (const { name, text } of files.filter((f) => !/-art\.ts$|driving\/road\.ts$/.test(f.name))) {
    for (const [, number] of text.matchAll(/(?<![\d£,./=-])(0[3-9]\d{2}[ \d]{5,9}\d|0[12]\d{1,3} ?\d{3,4} ?\d{3,4}|116 ?\d{3})(?![\d%])/g)) {
      if (!(number!.replace(/ /g, '') in checked)) wrong.push(`${name}: ${number}`);
    }
  }
  assert.deepEqual(wrong, []);
});

test('a word is spelled one way', () => {
  const slips: [RegExp, string][] = [
    [/\b[Rr]ing(ing)? (?=999|111|101)/, 'call, for these numbers'],
    [/\bzig-zags?\b/i, 'zigzag'], [/\bhome-made\b/i, 'homemade'], [/\bSENCo\b/, 'SENCO'], [/\bback-ups?\b/i, 'backup'],
    [/\d year olds\b/, 'year-olds'], [/\bpay raise|\ba raise\b/i, 'pay rise'], [/\balot\b/i, 'a lot'], [/\b(organiz|[Rr]ealiz|[Rr]ecogniz|[Aa]pologiz)/, '-ise'], [/\b(behavior|favorite|neighbor|colors?\s(of|and)\b)/i, '-our'],
  ];
  const wrong = files.filter((f) => /^(content|lib)\//.test(f.name) && !/^lib\/also\.ts$/.test(f.name)).flatMap(({ name, text }) => slips.flatMap(([slip, right]) => {
    const found = text.replace(/https?:\S+/g, '').replace(/\/\/.*$/gm, '').match(slip);
    return found ? [`${name}: "${found[0]}" should be ${right}`] : [];
  }));
  assert.deepEqual(wrong, []);
});

test('articles talk the way people do: "don\'t", not "do not"', () => {
  const wrong: string[] = [];
  for (const a of [...articles, ...draftArticles]) {
    const lines = [a.title, a.summary, ...a.parts.flatMap((p: any) => [p.heading, p.after ?? '', ...(p.text ?? []), ...(p.list ?? []), ...(p.dos ?? []), ...(p.donts ?? [])])];
    for (const line of lines) {
      const found = line.match(/\b((do|does|did|is|are|was|were|has|have|had|will|would|should|could) not|cannot)\b(?! only)/i);
      if (found) wrong.push(`${a.id}: "${line.slice(Math.max(0, found.index! - 20), found.index! + 30)}"`);
    }
  }
  assert.deepEqual(wrong, []);
});

test('an article that became part of another leads to one that is there', () => {
  for (const [old, now] of Object.entries(movedArticles as Record<string, string>)) {
    assert.ok(!articles.some((a: any) => a.id === old), `${old} is still there`);
    assert.ok(articles.some((a: any) => a.id === now), `${old} leads to ${now}, which isn't there`);
  }
});

test('the website\'s folders hold only its own files, and no saved copies of other pages', () => {
  const known = /\.(ts|astro|css|json|yaml|svg|png|jpg|webp|mjs|js|md|mdx)$/;
  const found = readdirSync(site, { recursive: true, withFileTypes: true }).filter((f) => f.isFile() && f.name !== '.DS_Store' && !known.test(f.name)).map((f) => f.name);
  assert.deepEqual(found, []);
});

test('every module teaches before it asks: a lesson of two cards or more', () => {
  const all = Object.entries(categories as Record<string, object>).flatMap(([set, modules]) => Object.keys(modules).map((module) => [set, module]));
  const thin = all.filter(([set, module]) => teachingOf(set, module).sections.length < 2).map((m) => m.join('/'));
  assert.deepEqual(thin, []);
});
