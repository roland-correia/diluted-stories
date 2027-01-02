// Runs every check in this folder and writes what happened to reports/screens.md.
//   npm run screens
//   ONLY='garage|Website' npm run screens     only the sets with those words in their names, after a fix.
//                                            The others keep what the last full run found.
// Needs the API (npm start), the app's web version (npx expo start, in app/) and the built website
// (npm run build, then npm run preview, in apps/good-call; BASE says where it is).

import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const here = new URL('./', import.meta.url).pathname;
const everything = 'start,home,spaces,settings,off,search,articles,opps,scams,community,profile,habit';
const runs = [
  ['Website: every page, at three sizes', 'pages.mjs'],
  ['Website: a first visit, a teenager, old addresses', 'website.mjs'],
  ["Website: the reader's own text up to twice its size, on phones", 'website-large.mjs'],
  ['Website: every game, played to the end', 'website-games.mjs'],
  ['Website: the garage, every part, at three sizes and still', 'website-garage.mjs'],
  ['Website: the recap, from every module that can come back', 'recap.mjs'],
  ['App: the recap (375, dark)', 'app-recap.mjs', '375', 'dark'],
  ['App: the recap (320, light)', 'app-recap.mjs', '320', 'light'],
  ["App: the recap with the phone's own text at twice its size (320, light)", 'app-recap.mjs', '320', 'light', '2'],
  ['App: every space, tab, article, opportunity, scam and setting (375, dark)', 'spaces.mjs', '375', 'd', everything],
  ['App: every space, tab, article, opportunity, scam and setting (320, light)', 'spaces.mjs', '320', 'l', everything],
  ['App: the garage, every part, moving and still (375, dark)', 'spaces.mjs', '375', 'd', 'garage'],
  ['App: the garage, every part, moving and still (320, light)', 'spaces.mjs', '320', 'l', 'garage'],
  ...['0/3', '1/3', '2/3'].map((shard) => [`App: every module, start to finish (375, dark, part ${shard})`, 'spaces.mjs', '375', 'd', 'modules', shard]),
  ...['0/3', '1/3', '2/3'].map((shard) => [`App: every module, start to finish (320, light, part ${shard})`, 'spaces.mjs', '320', 'l', 'modules', shard]),
  ...['patterns,numbers', 'checking,reading,mix', 'rota,inbox', 'customers,interview', 'emails,budget,challenge', 'deals,payslip', 'detective,signals,safety', 'flags,flaws', 'odds,profit', 'founder,reframe,rescue', 'steps,clinic', 'fairness,words-relationships,words-money', 'words-work,words-parenting,words-equality', 'words-wellbeing,words-business,words-media', 'charts,labels,headlines', 'theory,signs', 'stopping,code', 'hazards', 'priority,repairs', 'upkeep,trades,pitch', 'handover,words-skills,words-driving', 'stories', 'fridge,watts,words-living', 'mock'].flatMap((games) => [
    [`App: games, every level, right and wrong: ${games} (375, dark)`, 'games.mjs', '375', 'dark', games],
    [`App: games, every level, right and wrong: ${games} (320, light)`, 'games.mjs', '320', 'light', games],
    [`App: games with the phone's own text at twice its size: ${games} (320, light)`, 'games.mjs', '320', 'light', games, '2'],
  ]),
  ['App: the largest text, roomy and still (320, light)', 'large.mjs', '320', 'l'],
  ["App: the phone's own text at twice its size (375, dark)", 'large.mjs', '375', 'd', 'md', '2'],
  ["App: the phone's own text at twice its size, and the largest here (320, light)", 'large.mjs', '320', 'l', 'lg', '2'],
  ['App: a wide screen (1100, dark)', 'large.mjs', '1100', 'd', 'md'],
  // One after the other: they change the same made-up school's settings.
  [
    ['App: a school, its classes, codes and pupils (375, dark)', 'people.mjs', '375', 'd'],
    ['App: a school, its classes, codes and pupils (320, light)', 'people.mjs', '320', 'l'],
  ],
];

// A new game has to be added above, or nobody would notice that it is never played here.
await import(here + '../../server/scripts/website-hooks.ts');
const { GAME_IDS } = await import(here + '../../../../apps/good-call/src/lib/games/record.ts');
const played = new Set(runs.filter(([, file]) => file === 'games.mjs').flatMap(([, , , , games]) => games.split(',')));
const missed = GAME_IDS.filter((id) => !played.has(id));
if (missed.length) throw new Error(`No check plays ${missed.join(', ')}.`);

// Stopping this stops everything that it started.
const running = new Set();
for (const signal of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.once(signal, () => {
  for (const child of running) child.kill();
  process.exit(1);
});

function run([name, file, ...given]) {
  // "1/3" is the part to run. The rest goes to the check as it is.
  const shard = given.find((x) => x.includes('/'));
  const args = given.filter((x) => x !== shard);
  return new Promise((done) => {
    const started = Date.now();
    const child = spawn(process.execPath, [here + file, ...args], { env: { ...process.env, ...(shard ? { SHARD: shard } : {}) }, stdio: ['ignore', 'pipe', 'inherit'] });
    running.add(child);
    let out = '';
    child.stdout.on('data', (data) => (out += data));
    child.on('close', () => {
      running.delete(child);
      const [, passed, failed] = /passed (\d+) failed (\d+)/.exec(out) ?? [null, 0, 1];
      const result = { name, passed: Number(passed), failed: Number(failed), seconds: Math.round((Date.now() - started) / 1000), out };
      console.log(`${result.failed ? '✗' : '✓'} ${name}: ${result.passed} passed, ${result.failed} failed (${result.seconds} s)`);
      if (result.failed) console.log(out);
      done(result);
    });
  });
}

const report = new URL('../../reports/screens.md', import.meta.url);
const only = process.env.ONLY?.split('|');
const chosen = ([name]) => !only || only.some((words) => name.includes(words));
// What the last run found, for the sets that are not run now.
const before = new Map(only ? [...readFileSync(report, 'utf8').matchAll(/^\| (.+) \| ([\d,]+) \| (\d+) \|$/gm)].map(([, name, passed, failed]) => [name, { name, passed: Number(passed.replaceAll(',', '')), failed: Number(failed), out: 'Not run again yet.' }]) : []);
const again = async (one) => {
  if (chosen(one)) return run(one);
  if (!before.has(one[0])) throw new Error(`"${one[0]}" has never been run: start with a full run.`);
  return before.get(one[0]);
};

// A few at a time: each one is its own browser.
const finished = [];
let next = 0;
await Promise.all(
  Array.from({ length: Number(process.env.AT_ONCE ?? 4) }, async () => {
    while (next < runs.length) {
      const i = next++;
      const inTurn = Array.isArray(runs[i][0]) ? runs[i] : [runs[i]];
      finished[i] = [];
      for (const one of inTurn) finished[i].push(await again(one));
    }
  }),
);

const results = finished.flat();
const sum = (key) => results.reduce((total, r) => total + r[key], 0);
writeFileSync(
  report,
  `# Every screen, by real taps

Made by \`npm run screens\` (\`test/screens/\`), which opens the website and the app's web version in Chrome and
uses them as a person would: it taps every space, tab, module, answer, game, article, opportunity, scam and
setting, and checks what shows, what is saved, that nothing is cut off or wider than the screen, that nothing
is too small to tap, and that there are no errors.

**${sum('passed').toLocaleString('en-GB')} checks passed, ${sum('failed').toLocaleString('en-GB')} failed.**

| What | Passed | Failed |
| --- | --- | --- |
${results.map((r) => `| ${r.name} | ${r.passed.toLocaleString('en-GB')} | ${r.failed} |`).join('\n')}
${only ? `\nRun again after the last change: ${results.filter((r) => chosen([r.name])).length} of the ${results.length}, the ones it touches.\n` : ''}${results.some((r) => r.failed) ? `\n## Failed\n\n${results.filter((r) => r.failed).map((r) => `**${r.name}**\n\n\`\`\`\n${r.out.trim()}\n\`\`\``).join('\n\n')}\n` : ''}
It does not cover phones: real taps in Expo Go are listed in the README, under "Not tested".
`,
);
console.log(`${sum('passed')} passed, ${sum('failed')} failed. Written to reports/screens.md.`);
process.exitCode = sum('failed') ? 1 : 0;
