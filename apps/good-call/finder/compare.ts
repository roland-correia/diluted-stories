// One-off: does one search about several openings miss any that a search about each would find?
import { fairShare, keyIn, readApprenticeships } from './apprenticeships.ts';
import { BETWEEN, isAbout, keyOf, look, queryFor, searchFrom } from './linkedin.ts';

const now = Date.now();
const search = searchFrom(process.env)!;
const { drafts, note } = await readApprenticeships({ key: keyIn(process.env.APPRENTICESHIPS_API_KEY)!, now });
console.log(note);
const groups = fairShare(drafts, {}).filter((all) => all.length >= 3).filter((_, i) => i % 9 === 4).slice(0, 22);
const { looked, asked } = await look(groups.flat(), {}, search, 60, now, BETWEEN);
const no = groups.flat().filter((c) => looked[keyOf(c)]?.found === false);
console.log(`${groups.length} employers, ${groups.flat().length} openings, ${asked} searches: ${groups.flat().length - no.length} found, ${no.length} not`);
let missed = 0;
let single = 0;
for (const c of no.filter((_, i) => i % 2 === 0).slice(0, 45)) {
  await new Promise((r) => setTimeout(r, BETWEEN));
  const results = await search(queryFor(c));
  single += 1;
  const about = results.find((r) => isAbout(c, r, now));
  if (about) missed += 1;
  console.log(`${about ? 'MISSED' : 'no    '} ${c.title} | ${c.org} | ${queryFor(c)} | ${(about ?? results[0])?.title ?? 'nothing'} | ${(about ?? results[0])?.url ?? ''}`);
}
console.log(`Asked one at a time about ${single}: ${missed} more found.`);
