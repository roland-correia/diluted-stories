// The app with the largest text, roomy spacing and no movement, on the smallest phone and on a wide
// screen: every main page, with no word cut off or past the edge. Pictures go to SHOTS.
//   node test/screens/large.mjs [width] [d|l] [lg|md] [1|2: the phone's own text size, twice as large]
import { app } from './app.mjs';
import { SHOTS as out } from './browser.mjs';
import { split } from './words.mjs';
const width = +(process.argv[2] || 320), dark = process.argv[3] === 'd', size = process.argv[4] || 'lg', text = +(process.argv[5] || 1);
let ok = 0;
const bad = [];
// Any word whose box passes the screen's edge, or the edge of something that would cut it off.
const cut = `(()=>{const out=[];const w=window.WIDTH;const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(walk.nextNode()){const n=walk.currentNode;const e=n.parentElement;if(!n.data.trim()||!e||e.closest('[aria-hidden=true],script,style,noscript')||!e.checkVisibility())continue;const range=document.createRange();range.selectNodeContents(n);for(const r of range.getClientRects()){if(r.width<2)continue;let edge=w;let scrolls=false;for(let a=e;a&&a!==document.body;a=a.parentElement){const s=getComputedStyle(a);if(/auto|scroll/.test(s.overflowX)&&a.scrollWidth>a.clientWidth+1){scrolls=true;break}if(s.overflowX!=='visible')edge=Math.min(edge,a.getBoundingClientRect().right)}if(!scrolls&&r.right>edge+1){out.push(n.data.trim().slice(0,40)+' '+Math.round(r.right)+'>'+Math.round(edge));break}}}return [...new Set(out)].slice(0,4)})()`;
const a = await app();
const settings = { size, space: 'roomy', motion: 'still' };
const shot = (p, n) => p.shot(`${out}large-${n}-${width}-${size}${text === 1 ? '' : '-x' + text}.png`);
async function look(p, n) {
  await p.sleep(350);
  const c = await p.js(cut);
  c.length ? bad.push(n + ': ' + c.join(' | ')) : ok++;
  const s = await p.js(split);
  s.length ? bad.push(n + ' splits: ' + s.slice(0, 8).join(' | ')) : ok++;
  const o = await p.over();
  o.length ? bad.push(n + ' too wide: ' + o.join(' | ')) : ok++;
  await shot(p, n);
}
async function job(name, open, go) {
  const p = await a.open({ width, dark, settings, text, me: { customised: false }, ...open });
  try {
    await go(p);
  }
  catch (e) {
    bad.push(name + ' stopped: ' + e.message.slice(0, 300));
  }
  p.errors.length ? bad.push(name + ' errors: ' + p.errors.slice(0, 2).join(' | ')) : ok++;
  await p.close();
}
const some = { 'gc-progress': { 'consent/hug-hello': { first: 'best', choice: 0, at: '2026-12-30T10:00:00Z' } } };
await Promise.all([
  job('home', { store: some }, async (p) => {
    await look(p, 'home');
    await p.click('Search');
    await look(p, 'search');
    await p.tap('input');
    await p.type('zzqx');
    await look(p, 'nothing');
    await p.click('Profile');
    await look(p, 'profile');
    // Drawings give way to words at the largest sizes, but this one has no words to give way to.
    (await p.js(`[...document.querySelectorAll('svg')].some(e=>e.getBoundingClientRect().width>150)`)) ? ok++ : bad.push('profile: their character is missing');
    await p.click('Change');
    await look(p, 'age');
    await p.click('Cancel');
    await p.sleep(400);
    await p.click('Edit');
    await look(p, 'character');
  }),
  job('spaces', { store: some }, async (p) => {
    for (const [space, tabs] of [['Relationships', []], ['Money', ['Library']], ['Career', ['Games', 'Opportunities', 'Articles']], ['Skills', ['Games', 'Articles']], ['Raising a child?', []], ['Equality', []]]) {
      await p.click('Home');
      await p.click(space, true);
      await look(p, space);
      for (const tab of tabs) {
        await p.click(tab);
        await look(p, `${space}-${tab}`);
      }
    }
  }),
  job('opened', { store: some }, async (p) => {
    await p.click('Settings');
    await look(p, 'settings');
    for (const name of await p.js(`[...document.querySelectorAll('[role=button][aria-expanded=false]')].filter(e=>e.getBoundingClientRect().width>0).map(e=>e.getAttribute('aria-label')||e.innerText.trim())`)) {
      if (!(await p.there(name))) continue;
      await p.click(name);
      await look(p, 'settings-' + name.split(/[ .,]/)[0]);
    }
    await p.click('Done');
    await p.sleep(400);
    await p.click('Money', true);
    await p.click('Library');
    const first = () => p.js(`[...document.querySelectorAll('[role=button][aria-expanded=false]')].filter(e=>e.getBoundingClientRect().width>0).map(e=>e.getAttribute('aria-label')||e.innerText.trim())[0]`);
    await p.click(await first());
    await p.click(await first());
    await look(p, 'scam');
    await p.click('Home');
    await p.click('Career', true);
    await p.click('Opportunities');
    await p.tap({ js: `[...document.querySelectorAll('[role=button][aria-expanded=false]')].filter(e=>!(e.getAttribute('aria-label')||'').startsWith('Where'))[0]` });
    await look(p, 'opening');
    await p.click('Articles');
    await p.tap({ js: `[...document.querySelectorAll('[role=button]')].find(e=>/ min read$/.test(e.getAttribute('aria-label')||''))` });
    await look(p, 'article');
  }),
  job('games', { store: some }, async (p) => {
    for (const game of ['Patterns', 'Numbers', 'Checking', 'Reading', 'Rota', 'Priorities', 'Complaints', 'Answers']) {
      await p.click('Home');
      await p.click('Career', true);
      await p.click('Games');
      await p.click(game + '.', true);
      await look(p, 'game-' + game);
      await p.click('Start');
      await look(p, 'play-' + game);
      await p.boot();
    }
  }),
  job('start', { age: null, name: '' }, async (p) => {
    await look(p, 'start');
    await p.click('Start');
    await look(p, 'ask');
    await p.tap('input');
    await p.type('Jo');
    await p.born(11);
    await p.click('Next');
    await look(p, 'young');
    await p.click('Back');
    await p.click('Join my class');
    await look(p, 'join');
  }),
  job('journey', {}, async (p) => {
    await p.click('Profile');
    await p.click('About');
    await look(p, 'about');
    await p.click('See how far', true);
    await look(p, 'journey');
    await p.click('Home');
    await p.click('Relationships', true);
    await p.click('Touch.', true);
    await look(p, 'module');
    await p.click("Let's go");
    // Each of the lesson's cards, and then again with everything on it turned over or opened.
    for (let i = 0; i < 12 && !(await p.js(`Boolean(document.querySelector('[role=radio]'))`)); i++) {
      await look(p, 'step-' + i);
      const shut = `[...document.querySelectorAll('[role=button][aria-expanded=false]')].filter(e=>e.getBoundingClientRect().width>0)`;
      for (let n = 0; n < 12 && (await p.js(shut + '.length')); n++) {
        await p.click({ js: shut + '[0]' });
        await p.sleep(80);
      }
      await look(p, 'step-' + i + '-open');
      await p.click((await p.there('Next')) ? 'Next' : 'Try it');
      await p.sleep(200);
    }
    await look(p, 'question');
    // A message never covers the button.
    await p.wait(() => p.js(`!document.body.innerText.includes('Achievement unlocked')`), 80);
    await p.tap('[role=radio]');
    await p.wait(() => p.there('Make the call'), 60);
    await p.click('Make the call');
    await p.wait(() => p.has('Achievement unlocked'), 30);
    await p.sleep(700);
    const gap = await p.js(`(()=>{const words=[...document.querySelectorAll('div[dir=auto]')].filter(e=>/^Achievement unlocked/.test(e.innerText)).pop();let box=words;while(box&&getComputedStyle(box).boxShadow==='none')box=box.parentElement;const button=[...document.querySelectorAll('[role=button]')].filter(e=>e.getAttribute('aria-label')==='Continue').pop();return box&&button?Math.round(button.getBoundingClientRect().top-box.getBoundingClientRect().bottom):null})()`);
    gap !== null && gap >= 0 ? ok++ : bad.push('step: a message is over the button: ' + gap);
    await look(p, 'verdict');
    // The rest of the questions, and the last screen, with its habit.
    for (let i = 0; i < 8 && (await p.there('Continue')); i++) {
      await p.click('Continue');
      await p.sleep(300);
      if (!(await p.js(`Boolean(document.querySelector('[role=radio][aria-checked]')) && !document.body.innerText.includes('Try this')`))) break;
      await p.tap('[role=radio]');
      await p.wait(() => p.there('Make the call'), 60);
      await p.click('Make the call');
      await p.wait(() => p.there('Continue'), 40);
    }
    await look(p, 'finish');
    (await p.has('Try this')) ? ok++ : bad.push('journey: the last screen did not come');
    await p.click("I'll try it");
    await look(p, 'planned');
  }),
]);
a.close();
console.log('passed', ok, 'failed', bad.length);
bad.forEach((line) => console.log(' -', line));
process.exitCode = bad.length ? 1 : 0;
