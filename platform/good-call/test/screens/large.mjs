// The app with the largest text, roomy spacing and no movement, on the smallest phone and on a wide
// screen: every main page, with no word cut off or past the edge. Pictures go to SHOTS.
//   node test/screens/large.mjs [width] [d|l] [lg|md]
import { app } from './app.mjs';
import { SHOTS as out } from './browser.mjs';
const width = +(process.argv[2] || 320), dark = process.argv[3] === 'd', size = process.argv[4] || 'lg';
let ok = 0;
const bad = [];
// Any word whose box passes the screen's edge, or the edge of something that would cut it off.
const cut = `(()=>{const out=[];const w=window.WIDTH;const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(walk.nextNode()){const n=walk.currentNode;const e=n.parentElement;if(!n.data.trim()||!e||e.closest('[aria-hidden=true],script,style,noscript')||!e.checkVisibility())continue;const range=document.createRange();range.selectNodeContents(n);for(const r of range.getClientRects()){if(r.width<2)continue;let edge=w;let scrolls=false;for(let a=e;a&&a!==document.body;a=a.parentElement){const s=getComputedStyle(a);if(/auto|scroll/.test(s.overflowX)&&a.scrollWidth>a.clientWidth+1){scrolls=true;break}if(s.overflowX!=='visible')edge=Math.min(edge,a.getBoundingClientRect().right)}if(!scrolls&&r.right>edge+1){out.push(n.data.trim().slice(0,40)+' '+Math.round(r.right)+'>'+Math.round(edge));break}}}return [...new Set(out)].slice(0,4)})()`;
const a = await app();
const settings = { size, space: 'roomy', motion: 'still' };
const shot = (p, n) => p.shot(`${out}large-${n}-${width}-${size}.png`);
async function look(p, n) {
  await p.sleep(350);
  const c = await p.js(cut);
  c.length ? bad.push(n + ': ' + c.join(' | ')) : ok++;
  const o = await p.over();
  o.length ? bad.push(n + ' too wide: ' + o.join(' | ')) : ok++;
  await shot(p, n);
}
async function job(name, open, go) {
  const p = await a.open({ width, dark, settings, ...open });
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
    await p.click('Change');
    await look(p, 'age');
    await p.click('Cancel');
    await p.sleep(400);
    await p.click('Edit');
    await look(p, 'character');
  }),
  job('spaces', { store: some }, async (p) => {
    for (const [space, tabs] of [['Relationships', []], ['Money', ['Library']], ['Career', ['Games', 'Opportunities', 'Articles']], ['Parenting', []], ['Equality', []]]) {
      await p.click('Home');
      await p.click(space, true);
      await look(p, space);
      for (const tab of tabs) {
        await p.click(tab);
        await look(p, `${space}-${tab}`);
      }
    }
  }),
  job('start', { age: null, name: '' }, async (p) => {
    await look(p, 'start');
    await p.click('Start');
    await look(p, 'ask');
    await p.tap('input');
    await p.type('Jo');
    await p.born(11);
    await p.click('Start');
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
    await look(p, 'step');
  }),
]);
a.close();
console.log('passed', ok, 'failed', bad.length);
bad.forEach((line) => console.log(' -', line));
process.exitCode = bad.length ? 1 : 0;
