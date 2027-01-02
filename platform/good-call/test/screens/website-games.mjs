// Every game on the website, played from Start to the end by real taps, with the day's mix, the week's
// challenge and the full practice test. The app's own check (games.mjs) marks each answer against the
// game's code; this one makes sure the website's pages play, explain, save and fit.
//   node test/screens/website-games.mjs
import { launch, SHOTS } from './browser.mjs';
const W = new URL('../../../../', import.meta.url).pathname;
await import(W + 'platform/good-call/server/scripts/website-hooks.ts');
const X = await import(W + 'apps/good-call/src/lib/games/index.ts');
const { files } = await import(W + 'apps/good-call/src/lib/games/load.ts');
const P = await import(W + 'apps/good-call/src/lib/games/practice.ts');
/** The games whose questions a page fetched. `numbers` also holds the sums the made games share. */
const fetched = (p) => Object.keys(files).filter((id) => id !== 'numbers' && p.requests.some((url) => new RegExp(`/_astro/${id}\\.[\\w-]+\\.js`).test(url)));
let ok = 0;
const bad = [];
const check = (name, right, more = '') => {
  right ? ok++ : bad.push(`${name}${more ? ': ' + more : ''}`);
};
const wide = `(()=>{const w=window.WIDTH;const o=[];for(const e of document.querySelectorAll('main *')){const r=e.getBoundingClientRect();if(!r.width||!r.height||r.right<=w+1)continue;let q=e.parentElement,s=false;while(q){if(/(auto|scroll|hidden)/.test(getComputedStyle(q).overflowX)&&q.getBoundingClientRect().right<=w+1){s=true;break}q=q.parentElement}if(!s)o.push((e.innerText||e.tagName).slice(0,40))}return [...new Set(o)].slice(0,3)})()`;
const small = `[...document.querySelectorAll('main button, main .opt label, main summary')].filter(e=>e.checkVisibility()).filter(e=>{const r=e.getBoundingClientRect();return r.height<43.5||r.width<(e.matches('.rota-cell')?34:43.5)}).map(e=>e.innerText.slice(0,30)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)).slice(0,3)`;
const b = await launch();
const list = [...X.games.map((g) => [g.id, false]), ['mix', false], ['challenge', false], ['theory', true]];
let next = 0;

async function play([id, mock], i) {
  const name = mock ? 'mock test' : id;
  const dark = i % 2 === 0;
  const p = await b.page({ width: dark ? 375 : 320, height: dark ? 812 : 690, dark });
  const fits = async (where) => {
    for (const [what, js] of [['wider than the screen', wide], ['too small to tap', small]]) {
      const found = await p.js(js);
      check(`${name} ${where}: ${what}`, !found.length, JSON.stringify(found));
    }
  };
  await p.go(`/games/${id}/`);
  await fits('start');
  await p.tap(mock ? '[data-mock]' : '[data-game-form] .btn, .game-setup .btn');
  const answered = { any: 0, pictures: 0 };
  for (let n = 0; n < 60; n++) {
    await p.sleep(mock ? 20 : 60);
    if (await p.js(`Boolean(document.querySelector('.game-end'))`)) break;
    if (mock && n === 0) check('the mock test has its clock', await p.js(`/5[67]:\\d\\d/.test(document.querySelector('.game-time').innerText)`));
    if (!mock || n < 6) await fits('question');
    answered.pictures += await p.js(`(()=>{const e=document.querySelector('.game-q .game-picture');return e&&e.getBoundingClientRect().width>80&&e.getAttribute('aria-label').length>15&&e.querySelector('svg')?1:0})()`);
    if (id === 'code') check('code shows its program', await p.js(`document.querySelectorAll('.game-program li').length>0`));
    if (SHOTS && n === 0) await p.shot(`${SHOTS}website-${name.replace(' ', '-')}.png`);
    const kind = await p.js(`document.querySelector('.film')?'film':document.querySelector('.rota')?'rota':document.querySelector('.game-q .order-item')?'order':document.querySelector('.game-q input[type=checkbox]')?'check':'choice'`);
    if (kind === 'choice') await p.tap(`.game-q .opt:nth-of-type(${1 + (n % 2)}) label`).catch(() => p.tap('.game-q input[type=radio]'));
    if (kind === 'check') await p.tap('.game-q .opt label');
    if (kind === 'order') for (let k = 0; k < (await p.js(`document.querySelectorAll('.game-q .order-item').length`)); k++) await p.tap({ js: `document.querySelectorAll('.game-q .order-item')[${k}]` });
    if (kind === 'rota') while (await p.js(`[...document.querySelectorAll('.game-actions .btn')].find(e=>e.innerText==='Check').disabled`)) await p.tap('.game-actions .btn.ghost');
    if (kind === 'film') {
      // The first road is watched to its end, with two presses. The others ask for the answer.
      const button = (say) => ({ js: `[...document.querySelectorAll('.game-q .btn')].find(e=>e.checkVisibility()&&e.innerText===${JSON.stringify(say)})` });
      if (!answered.film) {
        await p.tap(button('Play'));
        await p.sleep(2500);
        await p.tap(button('Danger'));
        await p.sleep(1000);
        await p.tap('.film');
        check(`${name} leaves a flag for each press`, (await p.js(`document.querySelectorAll('.film-flag').length`)) === 2);
        check(`${name} moves`, await p.js(`document.querySelector('.film [data-move]').getAnimations().length>0`));
        for (let i = 0; i < 120 && !(await p.js(`Boolean(document.querySelector('.game-verdict'))`)); i++) await p.sleep(100);
        // The page moves to the answer first.
        await p.sleep(400);
        await p.tap(button('Watch it again'));
        await p.sleep(300);
        check(`${name} plays again`, await p.js(`document.querySelectorAll('.film .layer').length>20`));
      } else await p.tap(button('Show me the answer'));
      answered.film = true;
      check(`${name} shows the first sign`, await p.js(`Boolean(document.querySelector('.film-window'))`));
    } else await p.tap({ js: `[...document.querySelectorAll('.game-q .btn')].find(e=>e.checkVisibility()&&/^(Check|It all matches)$/.test(e.innerText))` });
    check(`${name} explains`, await p.js(`document.querySelector('.game-verdict')?.innerText.length>5&&document.querySelectorAll('.game-why p, .game-why li').length>0`), 'question ' + n);
    if (!mock || n < 6) await fits('answer');
    answered.any++;
    await p.tap('.game-after > .btn');
  }
  const length = mock ? 50 : id === 'mix' ? 5 : id === 'challenge' ? 6 : X.gameOf(id).round;
  check(`${name} ends`, await p.js(`Boolean(document.querySelector('.game-end h2')?.innerText)`));
  check(`${name} is as long as it should be`, mock ? answered.any === length : answered.any >= length && answered.any <= length + 2, `${answered.any}, not ${length}`);
  if (id === 'stories') check('a story says how it came out', await p.js(`document.querySelector('.game-end p')?.innerText.length>40&&document.querySelector('.game-end').innerText.includes('Another story')`));
  if (id === 'signs' || mock) check(`${name} shows its signs`, answered.pictures >= (mock ? 14 : length), answered.pictures);
  if (mock) check('the mock test says what would pass', await p.js(`/You need 43|That would be a pass/.test(document.querySelector('.game-end').innerText)`));
  check(`${name} is kept`, await p.js(`Object.keys(JSON.parse(localStorage.getItem('gc-games')||'{}')).length>0`));
  await fits('end');
  if (id !== 'mix') {
    const need = new Set(P.gamesFor(id, P.emptyGames(), ''));
    const more = fetched(p).filter((game) => !need.has(game) && !(game === 'signs' && id === 'priority'));
    check(`${name} fetches only its own questions`, !more.length, more.join(', '));
  }
  check(`${name} errors`, !p.errors.length, p.errors.slice(0, 2).join(' | '));
  await p.close();
}
await Promise.all(
  Array.from({ length: 5 }, async () => {
    while (next < list.length) {
      const i = next++;
      await play(list[i], i).catch((e) => bad.push(`${list[i][0]}: ${e.message.slice(0, 160)}`));
    }
  }),
);
// The connection drops before the questions arrive: the page says so, and loading again works.
{
  const p = await b.page({ width: 320, height: 690 });
  await p.c('Network.setBlockedURLs', { urls: ['*/_astro/emails.*'] });
  await p.go('/games/emails/');
  check('nothing is said before Start', await p.js(`document.querySelector('[data-game-problem]').hidden`));
  await p.tap('.game-setup .btn');
  check('a lost connection is explained', await p.js(`document.querySelector('[data-game-problem]').checkVisibility()&&document.querySelector('[data-game-play]').hidden`));
  check('the notice fits', !(await p.js(wide)).length && !(await p.js(small)).length);
  if (SHOTS) await p.shot(`${SHOTS}website-no-connection.png`);
  await p.c('Network.setBlockedURLs', { urls: [] });
  await p.tap('[data-game-problem] button');
  await p.sleep(900);
  await p.tap('.game-setup .btn');
  check('loading again works', await p.js(`Boolean(document.querySelector('.game-q'))`));
  // Two quick presses are one start.
  await p.go('/games/emails/');
  await p.js(`(()=>{const e=document.querySelector('.game-setup .btn');e.click();e.click()})()`);
  await p.sleep(300);
  check('two quick presses start one round', (await p.js(`document.querySelectorAll('.game-q').length`)) === 1);
  await p.close();
}
console.log('passed', ok, 'failed', bad.length);
bad.slice(0, 20).forEach((line) => console.log(' -', line));
b.close();
setTimeout(() => process.exit(), 300);
