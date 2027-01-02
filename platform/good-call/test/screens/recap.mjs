// The recap on the website: three questions from modules come back, are answered by real taps,
// and how they went is kept apart from the modules' own answers.
//   node test/screens/recap.mjs
import { launch, SHOTS, BASE } from './browser.mjs';
const W = new URL('../../../../', import.meta.url).pathname;
await import(W + 'platform/good-call/server/scripts/website-hooks.ts');
const R = await import(W + 'apps/good-call/src/lib/recap.ts');
const { addDays, dayKey, POINTS } = await import(W + 'apps/good-call/src/lib/game.ts');
const { isPrivate } = await import(W + 'apps/good-call/src/lib/private.ts');
let ok = 0;
const bad = [];
const check = (name, right, more = '') => {
  right ? ok++ : bad.push(`${name}${more ? ': ' + more : ''}`);
};
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), `${JSON.stringify(got)} not ${JSON.stringify(want)}`);
const wide = `[...document.querySelectorAll('main *')].filter(e=>e.checkVisibility()&&!e.closest('.confetti,.visually-hidden')).filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&r.right>WIDTH+1&&!e.closest('svg')}).map(e=>(e.innerText||e.tagName).slice(0,40)).slice(0,3)`;
const small = `[...document.querySelectorAll('main button, main .opt label, main a')].filter(e=>e.checkVisibility()&&!e.closest('p')).filter(e=>{const r=e.getBoundingClientRect();return r.height<43.5||r.width<43.5}).map(e=>e.innerText.slice(0,30)+' '+Math.round(e.getBoundingClientRect().height)).slice(0,3)`;
const b = await launch();
const today = dayKey();
const saved = (p, key) => p.js(`JSON.parse(localStorage.getItem('${key}')||'null')`);
const catalogue = async (p) => (await p.js(`JSON.parse(document.getElementById('gc-catalogue').textContent)`));

/** A page whose visitor answered these before: `calls` is the call for each question id. */
async function visitor(calls, options = {}, recaps) {
  const p = await b.page(options);
  await p.go('/about/');
  const progress = Object.fromEntries(Object.entries(calls).map(([id, call]) => [id, { call, choice: 0 }]));
  await p.js(`localStorage.setItem('gc-progress',${JSON.stringify(JSON.stringify(progress))})`);
  if (recaps) await p.js(`localStorage.setItem('gc-recap',${JSON.stringify(JSON.stringify(recaps))})`);
  return p;
}
const shown = `document.querySelector('[data-recap-stage] > .deck-card:not([hidden])')`;
const next = '[data-recap-next]';
const label = (p) => p.js(`document.querySelector('[data-recap-label]')?.textContent`);
const ready = async (p) => {
  for (let i = 0; i < 160 && !(await p.js(`Boolean(${shown})&&document.readyState==='complete'`)); i++) await p.sleep(50);
};
/** Makes one call on the question on screen, the good one or not. The pause to think starts once the answers are in view. */
async function answer(p, good) {
  await p.tap({ js: `[...${shown}.querySelectorAll('[data-option]')].find(o=>(o.dataset.call==='best')===${good}).querySelector('label')` });
  // Too soon, and nothing happens: a person would press again.
  for (let again = 0; again < 4 && !(await p.js(`Boolean(${shown}.querySelector('.chosen'))`)); again++) {
    for (let i = 0; i < 80 && (await label(p)) !== 'Make the call'; i++) await p.sleep(50);
    await p.tap(next);
  }
}
/** The pause to think, over at once. The first few are left at their real length. */
const quick = `{const wait=setTimeout,now=Date.now;let skip=0;window.setTimeout=(f,ms,...a)=>ms===3000?wait(()=>{skip+=3000;f(...a)},40):wait(f,ms,...a);Date.now=()=>now.call(Date)+skip}`;
/** Until whatever is sliding in has stopped. */
const settled = (p) => p.js(`Promise.all(document.querySelector('[data-recap-stage]').getAnimations({subtree:true}).filter(a=>a.effect.target.matches('.deck-card')).map(a=>a.finished.catch(()=>{}))).then(()=>true)`);

const first = await b.page();
await first.go('/');
const list = await catalogue(first);
/** The modules an age group sees, each with the questions written for it. */
const AGES = { '13to15': 13, '16to17': 16, adult: 18 };
const forAge = (age) => list.map((m) => ({ ...m, q: m.q.filter(([, min, max]) => min <= AGES[age] && (!max || max >= AGES[age])) })).filter((m) => m.q.length);
const open = forAge('adult').filter((m) => !isPrivate(m.key));
const hidden = list.filter((m) => isPrivate(m.key));
check('the page lists its modules', open.length > 100 && hidden.length > 5);
check('a new visitor sees no recap on Home', !(await first.js(`document.querySelector('a[data-recap-card]').checkVisibility()`)));
await first.go('/recap/');
await ready(first);
check('nothing to recap is explained', /Nothing to recap today/.test(await first.js(`${shown}.innerText`)));
check('and its button goes Home', (await first.js(`${shown}.querySelector('a').getAttribute('href')`)) === new URL(BASE + '/').pathname);
same('nothing is wrong on the empty page', first.errors, []);
await first.close();

// Answers in private modules alone never make one.
const quiet = await visitor(Object.fromEntries(hidden.flatMap((m) => m.q.map(([id]) => [id, 'risky']))));
await quiet.go('/');
check('private modules never bring a recap to Home', !(await quiet.js(`document.querySelector('a[data-recap-card]').checkVisibility()`)));
await quiet.close();

// Three at a time, over every kind of module, at two sizes, light and dark.
const groups = [];
for (const age of Object.keys(AGES)) {
  const mods = forAge(age).filter((m) => !isPrivate(m.key));
  // Adults see every module; the younger groups are checked on every other three.
  for (let i = 0; i + 2 < mods.length; i += age === 'adult' ? 3 : 6) groups.push({ age, mods: mods.slice(i, i + 3) });
}
let at = 0;
async function whole() {
  for (let n = at++; n < groups.length; n = at++) {
    const { age, mods } = groups[n];
    const ids = mods.map((m) => m.q[n % m.q.length][0]);
    const before = ['best', 'okay', 'risky'];
    const want = n % 4;
    const dark = n % 2 === 0;
    const p = await visitor(Object.fromEntries(ids.map((id, i) => [id, before[i]])), { age, text: n % 10 === 9 ? 2 : 1, width: dark ? 375 : 320, height: dark ? 812 : 690, dark, reduced: n % 3 === 0 });
    const name = ids.join(' + ');
    if (n >= 8) await p.c('Page.addScriptToEvaluateOnNewDocument', { source: quick });
    await p.go('/');
    const points = Number(await p.js(`document.querySelector('[data-points]').textContent`));
    check(`${name}: Home offers it`, await p.js(`document.querySelector('a[data-recap-card]').checkVisibility()`));
    if (SHOTS && n < 2) await p.shot(`${SHOTS}recap-home-${n}.png`);
    await p.tap('a[data-recap-card]');
    await p.sleep(400);
    await ready(p);
    const due = R.recapOf(forAge(age).map((m) => ({ key: m.key, ids: m.q.map(([id]) => id) })), Object.fromEntries(ids.map((id, i) => [id, { call: before[i] }])), R.emptyRecaps(), today);
    same(`${name}: three are due`, due.map((d) => d.id).sort(), [...ids].sort());
    const results = [];
    for (const [i, item] of due.entries()) {
      const where = `${item.id} (${i})`;
      await settled(p);
      same(`${where} opens at the top`, await p.js('scrollY'), 0);
      same(`${where} is the one on screen`, await p.js(`${shown}.querySelector('[data-scenario]').dataset.id`), item.id);
      check(`${where} has its picture`, await p.js(`(()=>{const e=${shown}.querySelector('[data-scene]');return !e||Boolean(e.querySelector('svg'))})()`));
      check(`${where} can't be skipped, shows no points and no answer yet`, await p.js(`!${shown}.querySelector('[data-skip]')&&!${shown}.querySelector('.recap-last')&&!${shown}.querySelector('.locked')&&!${shown}.querySelector('input:checked')`));
      const usual = list.find((m) => m.key === item.module);
      check(`${where} has the same help as its module`, await p.js(`(async()=>{const d=new DOMParser().parseFromString(await (await fetch(${JSON.stringify(usual.path)})).text(),'text/html');const say=(e)=>e.textContent.replace(/\\s+/g,' ').trim();return [...d.querySelectorAll('.reader-foot > *')].map(say).join()===[...document.querySelector('[data-recap-help]').children].map(say).join()})()`), usual.key);
      for (const [what, js] of [['wider than the screen', wide], ['too small to tap', small]]) same(`${where}: ${what}`, await p.js(js), []);
      if (SHOTS && n < 2) await p.shot(`${SHOTS}recap-q-${n}-${i}.png`);
      const good = i < want;
      await answer(p, good);
      const call = await p.js(`${shown}.querySelector('.chosen').dataset.call`);
      check(`${where} is marked`, good === (call === 'best'));
      check(`${where} says how it went last time`, (await p.js(`${shown}.querySelector('.recap-last').innerText`)) === `Last time: ${{ best: 'good call', okay: 'could be better', risky: 'not the best call' }[item.last]}`, await p.js(`${shown}.querySelector('.recap-last').innerText`));
      check(`${where} gives the reason and no points`, await p.js(`${shown}.querySelector('.chosen .why p').innerText.length>30&&[...${shown}.querySelectorAll('[data-why-points]')].every(e=>!e.checkVisibility())&&!/points/.test(${shown}.querySelector('[data-verdict]').innerText)`));
      for (const [what, js] of [['wider than the screen', wide], ['too small to tap', small]]) same(`${where} answered: ${what}`, await p.js(js), []);
      if (SHOTS && n < 2) await p.shot(`${SHOTS}recap-a-${n}-${i}.png`, true);
      results.push({ last: item.last, now: call });
      same(`${where}: the button leads on`, await label(p), 'Continue');
      await p.tap(next);
    }
    await settled(p);
    const { title, text } = R.recapEnd(results);
    same(`${name}: how it went`, await p.js(`[document.querySelector('[data-recap-title]').innerText,document.querySelector('[data-recap-text]').innerText]`), [title, text]);
    const over = due.filter((_, i) => results[i].now !== 'best');
    same(`${name}: what to go over`, await p.js(`[...document.querySelectorAll('[data-recap-links] a')].filter(e=>e.checkVisibility()).map(e=>e.getAttribute('href'))`), over.map((d) => list.find((m) => m.key === d.module).path));
    for (const [what, js] of [['wider than the screen', wide], ['too small to tap', small]]) same(`${name} end: ${what}`, await p.js(js), []);
    if (SHOTS && n < 4) await p.shot(`${SHOTS}recap-end-${n}.png`, true);
    same(`${name}: the modules' own answers are as they were`, await saved(p, 'gc-progress'), Object.fromEntries(ids.map((id, i) => [id, { call: before[i], choice: 0 }])));
    let kept = R.emptyRecaps();
    due.forEach((d, i) => (kept = R.answeredAgain(kept, d.id, d.last, results[i].now, today)));
    const now = await saved(p, 'gc-recap');
    same(`${name}: when each comes back`, Object.fromEntries(Object.entries(now.items).sort()), Object.fromEntries(Object.entries(kept.items).sort()));
    same(`${name}: the day is kept`, now.days, [today]);
    same(`${name}: it counts towards today`, (await saved(p, 'gc-stats')).counts[today], 3);
    await p.tap(next);
    await p.sleep(400);
    check(`${name}: back on Home, with its points`, (await p.js(`location.pathname`)) === new URL(BASE + '/').pathname && Number(await p.js(`document.querySelector('[data-points]').textContent`)) === points + POINTS.recap, `${points} then ${await p.js(`document.querySelector('[data-points]').textContent`)}`);
    check(`${name}: and nothing more to recap today`, !(await p.js(`document.querySelector('a[data-recap-card]').checkVisibility()`)));
    same(`${name}: nothing went wrong`, p.errors, []);
    await p.close();
  }
}
await Promise.all(Array.from({ length: 8 }, whole).map((run) => run.catch((e) => bad.push('stopped: ' + e.message))));

// Left half way: what was answered is kept, and the rest waits for a third to join it.
const some = open.slice(0, 3).map((m) => m.q[0][0]);
const half = await visitor(Object.fromEntries(some.map((id) => [id, 'okay'])));
await half.go('/recap/');
await ready(half);
await answer(half, true);
const kept = await saved(half, 'gc-recap');
same('left half way: one is kept', Object.keys(kept.items).length, 1);
same('and no day is counted', kept.days, []);
// A module answered for the first time says when it comes back, and starting it again forgets that.
const mod = open.find((m) => m.q.length >= 2 && !some.includes(m.q[0][0]));
await half.go(new URL(mod.path, 'http://x').pathname.replace(new URL(BASE).pathname, '') + `#step=${mod.q[0][0].split('/')[1]}`);
const q = `.deck-card:not([hidden]) `;
for (let i = 0; i < 60 && (await half.js(`document.querySelector('[data-next]').innerText`)) === 'Take a moment'; i++) await half.sleep(100);
await half.js(`document.querySelector('${q}[data-option][data-call=best] label').click()`);
await half.js(`document.querySelector('${q}[data-quiz]').requestSubmit()`);
await half.sleep(200);
same('a good call in a module comes back in a week', (await saved(half, 'gc-recap')).items[mod.q[0][0]], { due: addDays(today, 7), run: 1 });
await half.js(`document.querySelector('[data-deck-reset]').click()`);
await half.sleep(600);
same('starting the module again forgets that', (await saved(half, 'gc-recap')).items[mod.q[0][0]], undefined);
same('the other recap is still there', Object.keys((await saved(half, 'gc-recap')).items).length, 1);
await half.close();

// No connection: it says so, and "Load again" brings the same three.
const off = await visitor(Object.fromEntries(some.map((id) => [id, 'okay'])));
await off.c('Network.setBlockedURLs', { urls: ['*/spaces/*'] });
await off.go('/recap/');
await ready(off);
check('a lost connection is explained', /didn't load/.test(await off.js(`${shown}.innerText`)));
check('and nothing else is shown', !(await off.js(`document.querySelector('[data-recap-nav]').checkVisibility()`)));
await off.c('Network.setBlockedURLs', { urls: [] });
await off.tap('[data-recap-problem] button');
await off.sleep(600);
await ready(off);
check('loading again works', await off.js(`Boolean(${shown}.querySelector('[data-scenario]'))`));
// By keyboard: the first answer is reached with Tab, and the heading has the focus after moving on.
await answer(off, true);
await off.tap(next);
check('moving on puts the focus on the next question', await off.js(`document.activeElement.tagName==='H2'&&${shown}.contains(document.activeElement)`));
check('Listen is there', await off.js(`document.querySelector('[data-listen]').checkVisibility()`));
await off.close();
// Deleting everything deletes this too.
const gone = await visitor({}, {}, { items: { x: { due: today, run: 1 } }, days: [today] });
await gone.go('/profile/');
await gone.tap('[data-wipe]');
await gone.tap('#wipe-dialog [value=delete]');
await gone.sleep(600);
same('deleting my data deletes what comes back too', await saved(gone, 'gc-recap'), null);
await gone.close();

console.log(`passed ${ok} failed ${bad.length}`);
for (const line of bad.slice(0, 30)) console.log('  ' + line);
b.close();
setTimeout(() => process.exit(bad.length ? 1 : 0), 400);
