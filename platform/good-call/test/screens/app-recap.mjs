// The recap in the app: three questions from modules come back, are answered by real taps, and
// how they went is kept apart from the modules' own answers, as on the website (recap.mjs).
//   node test/screens/app-recap.mjs <width> <dark|light> [2: the phone's own text, twice as large]
import { readFileSync } from 'node:fs';
import { launch, SHOTS as out } from './browser.mjs';
const W = new URL('../../../../', import.meta.url).pathname;
await import(W + 'platform/good-call/server/scripts/website-hooks.ts');
const R = await import(W + 'apps/good-call/src/lib/recap.ts');
const { addDays, dayKey, POINTS } = await import(W + 'apps/good-call/src/lib/game.ts');
const { isPrivate } = await import(W + 'apps/good-call/src/lib/private.ts');
const content = W + 'platform/good-call/app/src/content/';
const cat = JSON.parse(readFileSync(content + 'catalogue.json', 'utf8'));
const files = {};
const fileOf = (group) => (files[group] ??= JSON.parse(readFileSync(`${content}groups/${group}.json`, 'utf8')));
const [width, mode, text = '1'] = process.argv.slice(2);
const view = { width: +width, height: +width === 320 ? 690 : 812, dark: mode === 'dark', text: +text, age: null };
let ok = 0;
const bad = [];
const check = (name, right, more = '') => (right ? ok++ : bad.push(`${name}${more ? ': ' + more : ''}`));
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), `${JSON.stringify(got)} not ${JSON.stringify(want)}`);
const wide = `(()=>{const w=window.WIDTH;const o=[];for(const e of document.querySelectorAll('body *')){const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;if(r.right>w+1||r.left<-1){let q=e.parentElement,s=false;while(q){const c=getComputedStyle(q);if(/(auto|scroll|hidden)/.test(c.overflowX)&&q.getBoundingClientRect().right<=w+1){s=true;break}q=q.parentElement}if(!s)o.push((e.innerText||e.tagName).slice(0,40))}}return [...new Set(o)].slice(0,4)})()`;
// Today's goal, on Home, is 40 tall with 4 more to tap above and below it.
const small = `[...document.querySelectorAll('[role=button],button,[role=radio]')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&(r.height<43.5||r.width<42)}).map(e=>(e.getAttribute('aria-label')||e.innerText).slice(0,40)).filter(l=>!/ today$/.test(l)).slice(0,3)`;
const clipped = `[...document.querySelectorAll('div[dir=auto]')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&getComputedStyle(e).display!=='inline').map(e=>e.innerText.slice(0,30)).slice(0,3)`;
const fits = async (p, where) => {
  for (const [name, js] of [['wider than the screen', wide], ['too small to tap', small], ['cut off', clipped]]) same(`${where}: ${name}`, await p.js(js), []);
};
const by = (label, starts) => ({ js: `[...document.querySelectorAll('[role=button],button,[role=radio],[role=link]')].filter(e=>e.getBoundingClientRect().width>0).findLast(e=>{const l=(e.getAttribute('aria-label')||e.innerText||'').trim();return ${starts ? `l.startsWith(${JSON.stringify(label)})` : `l===${JSON.stringify(label)}`}})` });
const there = (p, sel) => p.js(`Boolean(${sel.js})`);
const until = async (p, what, sel, tries = 100) => {
  for (let i = 0; i < tries; i++) {
    if (await there(p, sel)) return true;
    await p.sleep(60);
  }
  check(what, false);
  return false;
};
/** The pause to think, over at once. */
const quick = `{const wait=setTimeout,now=Date.now;let skip=0;window.setTimeout=(f,ms,...a)=>ms===3000?wait(()=>{skip+=3000;f(...a)},40):wait(f,ms,...a);Date.now=()=>now.call(Date)+skip}`;
const b = await launch();
const today = dayKey();
const AGES = { '13to15': 13, '16to17': 16, adult: 18 };
const mods = cat.modules;
const idsOf = (m, age) => m.questions.filter((q) => q.minAge <= AGES[age] && (!q.maxAge || q.maxAge >= AGES[age])).map((q) => q.id);

async function visitor(age, progress, extra = {}) {
  const p = await b.page(view);
  const keep = { 'gc-profile': { mode: 'trial', ageBand: age }, 'gc-progress': progress, 'gc-me': { character: { name: 'Sam', cast: 'braids', background: 0 } }, ...extra };
  await p.c('Page.addScriptToEvaluateOnNewDocument', { source: `if(location.protocol!=='about:'&&!localStorage.getItem('gc-profile')){${Object.entries(keep).map(([k, v]) => `localStorage.setItem('${k}',${JSON.stringify(JSON.stringify(v))})`).join(';')}}` });
  return p;
}
const open = async (p) => {
  await p.go('http://localhost:8081/');
  // The first one can be slow, on a computer with a lot to do.
  await until(p, 'Home opens', by('Settings'), 500);
  // The opening screen goes by itself.
  for (let i = 0; i < 80 && !(await p.js(`(()=>{const e=${by('Settings').js};const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!h&&(e===h||e.contains(h))})()`)); i++) await p.sleep(100);
};
const saved = (p, key) => p.js(`JSON.parse(localStorage.getItem('${key}')||'null')`);
const card = by('Recap. Still got it?', true);
const body = (p, words) => p.js(`document.body.innerText.includes(${JSON.stringify(words)})`);

const fresh = await visitor('adult', {});
await open(fresh);
check('someone new sees no recap', !(await there(fresh, card)));
await fresh.close();
const quiet = await visitor('adult', Object.fromEntries(mods.filter((m) => isPrivate(m.key)).flatMap((m) => idsOf(m, 'adult')).map((id) => [id, { call: 'risky', choice: 0 }])));
await open(quiet);
check('private modules never bring one', !(await there(quiet, card)));
await quiet.close();

const rounds = [];
for (const [n, age] of ['adult', '16to17', '13to15', 'adult'].entries()) {
  const can = mods.filter((m) => !isPrivate(m.key) && idsOf(m, age).length);
  const step = Math.floor(can.length / 3);
  rounds.push({ n, age, picked: [0, 1, 2].map((i) => can[(i * step + n * 7 + +width) % can.length]) });
}
const label = { best: 'good call', okay: 'could be better', risky: 'not the best call' };
await Promise.all(
  rounds.map(async ({ n, age, picked }) => {
    const before = ['best', 'okay', 'risky'];
    const ids = picked.map((m, i) => idsOf(m, age)[i % idsOf(m, age).length]);
    const progress = Object.fromEntries(ids.map((id, i) => [id, { call: before[i], choice: 0 }]));
    const p = await visitor(age, progress);
    if (n) await p.c('Page.addScriptToEvaluateOnNewDocument', { source: quick });
    await open(p);
    const name = `${age} ${ids.join(' + ')}`;
    if (!(await until(p, `${name}: Home offers it`, card))) return p.close();
    await fits(p, `${name} Home`);
    if (out) await p.shot(`${out}app-recap-${width}-home-${n}.png`);
    await p.tap(card);
    const due = R.recapOf(mods.map((m) => ({ key: m.key, ids: idsOf(m, age) })), progress, R.emptyRecaps(), today);
    const results = [];
    for (const [i, one] of due.entries()) {
      const s = fileOf(one.module.split('/')[0]).scenarios[one.id];
      const where = `${name}: ${one.id}`;
      for (let k = 0; k < 60 && !(await body(p, s.title)); k++) await p.sleep(50);
      check(`${where} is asked`, await body(p, s.situation[0]));
      await p.sleep(330);
      const order = R.recapOrder(one.id, s.order, today);
      const radio = `[...document.querySelectorAll('[role=radio]')].filter(e=>e.getBoundingClientRect().width>0)`;
      same(`${where}: its answers, in today's order`, await p.js(`${radio}.map(e=>e.innerText.trim())`), order.map((k) => s.options[k].text));
      check(`${where}: can't be skipped`, !(await there(p, by('Skip for now'))));
      await fits(p, where);
      if (out && n < 2) await p.shot(`${out}app-recap-${width}-q-${n}-${i}.png`);
      const good = i < [3, 2, 1, 0][n];
      const at = order.findIndex((k) => (s.options[k].call === 'best') === good);
      await p.tap({ js: `${radio}[${at}]` });
      await until(p, `${where}: the pause ends`, by('Make the call'));
      await p.tap(by('Make the call'));
      await until(p, `${where}: it leads on`, by('Continue'));
      const call = s.options[order[at]].call;
      check(`${where}: says how it went last time`, await body(p, `Last time: ${label[one.last]}`));
      check(`${where}: gives the reason, and no points`, (await body(p, s.options[order[at]].why)) && !(await p.js(`/\\+(10|5|2)\\b/.test(document.body.innerText)`)));
      await fits(p, `${where} answered`);
      if (out && n < 2) await p.shot(`${out}app-recap-${width}-a-${n}-${i}.png`);
      results.push({ last: one.last, now: call });
      await p.tap(by('Continue'));
    }
    const { title, text: words } = R.recapEnd(results);
    await until(p, `${name}: the end`, by('Home'));
    await p.sleep(350);
    check(`${name}: says how it went`, (await body(p, title)) && (await body(p, words)), title);
    check(`${name}: says it is done`, await body(p, `${R.recapWords.done} ${R.recapWords.earned}`));
    await fits(p, `${name} end`);
    if (out) await p.shot(`${out}app-recap-${width}-end-${n}.png`);
    const over = [...new Set(due.filter((_, i) => results[i].now !== 'best').map((d) => d.module))];
    for (const key of over) {
      const m = mods.find((x) => x.key === key);
      const g = cat.groups.find((x) => x.id === m.group);
      check(`${name}: offers ${key}`, await there(p, by(m.name === g.name ? g.name : `${g.name}: ${m.name}`)));
    }
    same(`${name}: the modules' own answers are as they were`, await saved(p, 'gc-progress'), progress);
    let kept = R.emptyRecaps();
    due.forEach((d, i) => (kept = R.answeredAgain(kept, d.id, d.last, results[i].now, today)));
    const now = await saved(p, 'gc-recap');
    same(`${name}: when each comes back`, Object.entries(now.items).sort(), Object.entries(kept.items).sort());
    same(`${name}: the day is kept`, now.days, [today]);
    same(`${name}: it counts towards today`, (await saved(p, 'gc-stats')).counts[today], 3);
    await p.tap(by('Home'));
    await p.sleep(400);
    check(`${name}: no more today`, !(await there(p, card)));
    check(`${name}: its points are added`, await there(p, by(`${POINTS.best + POINTS.okay + POINTS.risky + POINTS.recap + picked.filter((m) => idsOf(m, age).length === 1).length * POINTS.moduleComplete} points`, true)), await p.js(`[...document.querySelectorAll('[aria-label]')].map(e=>e.getAttribute('aria-label')).filter(l=>/points/.test(l)).join()`));
    same(`${name}: nothing went wrong`, p.errors, []);
    await p.close();
  }).map((run) => run.catch((e) => bad.push('stopped: ' + e.message))),
);

// Opened with nothing ready, by a link kept from before.
const done = await visitor('adult', { [idsOf(mods[0], 'adult')[0]]: { call: 'best', choice: 0 } }, { 'gc-recap': { items: { [idsOf(mods[0], 'adult')[0]]: { due: addDays(today, 7), run: 1 } }, days: [] } });
await open(done);
check('nothing is offered before it is due', !(await there(done, card)));
await done.close();

console.log(`passed ${ok} failed ${bad.length}`);
for (const line of bad.slice(0, 30)) console.log('  ' + line);
b.close();
setTimeout(() => process.exit(bad.length ? 1 : 0), 400);
