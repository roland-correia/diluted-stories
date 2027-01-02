// The garage on the website: every part of the car tapped, on the picture and by name, with its own
// picture moving, stopping and playing again, and every link out of it.
//   node test/screens/website-garage.mjs
import { launch, SHOTS } from './browser.mjs';
const W = new URL('../../../../', import.meta.url).pathname;
await import(W + 'platform/good-call/server/scripts/website-hooks.ts');
const { bays } = await import(W + 'apps/good-call/src/lib/driving/garage.ts');
const { partArt } = await import(W + 'apps/good-call/src/lib/driving/garage-art.ts');
let ok = 0;
const bad = [];
const check = (name, right, more = '') => {
  right ? ok++ : bad.push(`${name}${more !== '' ? ': ' + more : ''}`);
};
const wide = `(()=>{const w=window.WIDTH;return [...document.querySelectorAll('main *')].filter(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height||r.right<=w+1)return false;for(let q=e.parentElement;q;q=q.parentElement)if(/(auto|scroll|hidden)/.test(getComputedStyle(q).overflowX)&&q.getBoundingClientRect().right<=w+1)return false;return true}).slice(0,3).map(e=>(e.innerText||e.tagName).slice(0,40))})()`;
const small = `[...document.querySelectorAll('main button, main summary, main a.btn')].filter(e=>e.checkVisibility()).filter(e=>{const r=e.getBoundingClientRect();return r.height<43.5||r.width<43.5}).map(e=>(e.getAttribute('aria-label')||e.innerText).slice(0,30)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)).slice(0,3)`;
const b = await launch();

async function visit(width, height, dark, reduced) {
  const tag = `${width} ${dark ? 'dark' : 'light'}${reduced ? ' still' : ''}`;
  const p = await b.page({ width, height, dark, reduced });
  const fits = async (where) => {
    for (const [what, js] of [['wider than the screen', wide], ['too small to tap', small]]) {
      const found = await p.js(js);
      check(`${tag} ${where}: ${what}`, !found.length, JSON.stringify(found));
    }
  };
  const settle = () => p.sleep(reduced ? 60 : 720);
  /** True once it is, for up to three seconds: a busy computer can take longer than the zoom does. */
  const soon = async (js) => {
    for (let i = 0; i < 30; i++) {
      if (await p.js(js)) return true;
      await p.sleep(100);
    }
    return false;
  };
  await p.go('/spaces/driving/garage/');
  await fits('start');
  for (const bay of bays) {
    await p.tap(`[data-bay-chip="${bay.id}"]`);
    check(`${tag} ${bay.id} shows alone`, await p.js(`[...document.querySelectorAll('[data-bay]')].filter(e=>e.checkVisibility()).map(e=>e.dataset.bay).join()==='${bay.id}'`));
    await fits(bay.id);
    for (const [i, part] of bay.parts.entries()) {
      const at = `${tag} ${part.id}`;
      const panel = `[data-panel="${part.id}"]`;
      // Every other one by its name, and the rest on the picture.
      await p.tap(`[data-bay="${bay.id}"] ${i % 2 ? '.chip' : '.spot'}[data-part="${part.id}"]`);
      await settle();
      check(`${at} opens`, await p.js(`document.querySelector('${panel} h2').checkVisibility()&&document.activeElement===document.querySelector('${panel} h2')&&document.querySelector('[data-closer="${part.id}"]').checkVisibility()&&[...document.querySelectorAll('[data-panel]')].filter(e=>e.checkVisibility()).length===1`));
      check(`${at} says what it does`, await p.js(`document.querySelectorAll('${panel} dl dd').length>=3`));
      check(`${at} is in the address`, await p.js(`location.hash==='#${part.id}'`));
      const moves = partArt[part.id].some((layer) => layer.move);
      check(`${at} has a button only if it moves`, (await p.js(`Boolean(document.querySelector('${panel} [data-play]'))`)) === moves);
      if (moves) {
        const going = `document.querySelector('[data-closer="${part.id}"]').getAnimations({subtree:true}).filter(a=>a.effect.target.matches('[data-move]')&&a.playState==='running').length`;
        const label = `document.querySelector('${panel} [data-play]').getAttribute('aria-label')`;
        check(`${at} starts by itself unless things are still`, (await p.js(going)) > 0 === !reduced && (await p.js(label)) === (reduced ? 'Play' : 'Stop'), `${await p.js(going)} ${await p.js(label)}`);
        await p.tap(`${panel} [data-play]`);
        await p.sleep(50);
        check(`${at} changes when pressed`, (await p.js(going)) > 0 === reduced && (await p.js(label)) === (reduced ? 'Stop' : 'Play'));
      }
      await fits(part.id);
      for (let n = await p.js(`document.querySelectorAll('${panel} summary').length`); n-- > 0; ) await p.tap({ js: `document.querySelectorAll('${panel} summary')[${n}]` });
      await fits(`${part.id}, opened up`);
      if (SHOTS && i === 0) await p.shot(`${SHOTS}garage-${width}-${part.id}.png`);
      await p.tap(`${panel} [data-out]`);
      await settle();
      check(`${at} closes`, await soon(`![...document.querySelectorAll('[data-panel],[data-closer]')].some(e=>e.checkVisibility())&&!location.hash`));
    }
  }
  // Next goes round every part and back to the first one.
  const order = bays.flatMap((bay) => bay.parts.map((part) => part.id));
  await p.tap(`[data-bay-chip="${bays[0].id}"]`);
  await p.tap(`[data-bay="${bays[0].id}"] .chip[data-part="${order[0]}"]`);
  const met = [];
  for (const id of order) {
    met.push(await p.js(`location.hash.slice(1)`));
    await p.tap(`[data-panel="${id}"] [data-next]`).catch(async (e) => {
      const open = await p.js(`[location.hash,scrollY,[...document.querySelectorAll('[data-panel]')].filter(e=>e.checkVisibility()).map(e=>e.dataset.panel).join(),[...document.querySelectorAll('[data-bay]')].filter(e=>e.checkVisibility()).map(e=>e.dataset.bay).join()]`);
      throw new Error(`${tag} next, after ${met.slice(-2).join()}: ${e.message}; open: ${JSON.stringify(open)}`);
    });
    await p.sleep(reduced ? 40 : 500);
    // It glides back up to the picture, for longer on a busy computer. Nobody presses until it stops.
    for (let i = 0, was = NaN; i < 30; i++) {
      const now = await p.js('scrollY');
      if (now === was) break;
      was = now;
      await p.sleep(reduced ? 20 : 100);
    }
  }
  check(`${tag} next goes round them all`, met.join() === order.join() && (await p.js(`location.hash`)) === `#${order[0]}`, met.join());
  check(`${tag} no errors`, !p.errors.length, p.errors.slice(0, 2).join(' | '));
  await p.close();
}

async function links() {
  const p = await b.page({});
  // A link straight to a part, and the game that goes with it, both ways.
  await p.go('/spaces/driving/garage/#alternator');
  check('a link opens its part', await p.js(`document.querySelector('[data-panel="alternator"]').checkVisibility()`));
  await p.tap({ js: `[...document.querySelectorAll('main a')].find(e=>e.innerText==='Play Repairs')` });
  await p.sleep(700);
  check('Play Repairs opens the game', await p.js(`location.pathname.endsWith('/games/repairs/')`));
  await p.tap({ js: `[...document.querySelectorAll('main a')].find(e=>e.innerText==='Open the garage')` });
  await p.sleep(700);
  check('and the game opens the garage', await p.js(`location.pathname.endsWith('/spaces/driving/garage/')`));
  check('links: no errors', !p.errors.length, p.errors.slice(0, 2).join(' | '));
  await p.close();
}

// With one of the two switched off, the other has no way in to it.
async function off() {
  for (const [section, page, link] of [['garage', '/games/repairs/', 'Open the garage'], ['games', '/spaces/driving/garage/', 'Play Repairs']]) {
    const p = await b.page({ settings: { off: section } });
    await p.go(page);
    const shown = (name) => p.js(`[...document.querySelectorAll('main a')].some(e=>e.textContent.trim()===${JSON.stringify(name)}&&e.checkVisibility())`);
    check(`${section} off: no "${link}"`, !(await shown(link)));
    check(`${section} off: the page still works`, await p.js(`document.querySelector('main h1').checkVisibility()`) && !p.errors.length);
    await p.close();
  }
}

await Promise.all([visit(375, 812, true, false), visit(320, 690, false, false), visit(375, 812, false, true), visit(1280, 900, true, false), links(), off()].map((one) => one.catch((e) => bad.push(e.message.slice(0, 400)))));
console.log('passed', ok, 'failed', bad.length);
bad.slice(0, 20).forEach((x) => console.log(' -', x));
b.close();
setTimeout(() => process.exit(), 300);
