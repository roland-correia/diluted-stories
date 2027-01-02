// The website, by real taps: a first visit from the opening screen to a finished module, a teenager, and
// old addresses. It needs the built site served (npm run preview in apps/good-call); BASE says where.
import { launch, SHOTS as SP } from './browser.mjs';
await import('../../server/scripts/website-hooks.ts');
const I = await import('../../../../apps/good-call/src/lib/ideas.ts');
const { categories } = await import('../../../../apps/good-call/src/lib/site.ts');
const b = await launch();
let bad = 0, good = 0;
const ok = (c, m) => {
  if (!c) {
    bad++;
    console.log('FAIL', m);
  }
  else {
    good++;
    if (process.env.V)
      console.log('ok', m);
  }
};
const run = async (label, fn) => {
  try {
    await fn();
  }
  catch (e) {
    bad++;
    console.log('FAIL', label, e.message.split('\n')[0]);
  }
};
/** Types a date of birth that makes someone this old today. */
const born = async (p, root, years) => {
  for (const [part, value] of [['day', '1'], ['month', '1'], ['year', String(new Date().getFullYear() - years)]]) {
    await p.tap(`${root} [data-birth-part=${part}]`);
    await p.js('document.activeElement.select()');
    await p.type(value);
  }
};
const sizes = [[375, 812, true], [320, 640, false]];
await Promise.all([
  ...sizes.map(([width, height, dark]) => run('first visit ' + width, async () => {
    const p = await b.page({ width, height, dark, age: null });
    await p.go('/');
    await p.sleep(2200);
    ok(await p.js(`document.documentElement.classList.contains('splash-ask')`), 'asks');
    await p.shot(SP + `splash-${width}.png`);
    const f = await p.js(`[...document.querySelectorAll('.splash input,.splash button,[data-splash] input')].map(e=>e.type+':'+e.name+':'+e.value+':'+e.textContent.trim())`);
    if (process.env.V)
      console.log(f);
    await p.tap({ js: `document.querySelector('.splash input[type=text],[data-splash] input[type=text]')` });
    await p.type('Priya');
    await p.tap({ js: `document.querySelector('.splash button[type=submit]')` });
    ok(await p.js(`!document.querySelector('[data-splash-error]').hidden`), 'asks for a date of birth');
    await born(p, '.splash', 30);
    ok(await p.js(`document.querySelector('.splash [data-birth-note]').textContent==="You're 30"`), 'says the age');
    await p.tap({ js: `document.querySelector('.splash button[type=submit]')` });
    await p.sleep(500);
    ok(await p.js(`(()=>{const r=[...document.querySelectorAll('[data-splash-choose] input[type=radio]')];return r.length===24&&!r.some(e=>e.checked)})()`), 'every character, none chosen');
    await p.tap('[data-splash-choose] button[type=submit]');
    ok(await p.js(`!document.querySelector('[data-splash-choose-error]').hidden`), 'asks for a character');
    await p.tap({ js: `document.querySelectorAll('[data-splash-choose] label')[6]` });
    const chosen = await p.js(`document.querySelector('[data-splash-choose] input:checked').value`);
    await p.tap('[data-splash-choose] button[type=submit]');
    await p.sleep(1500);
    ok(/Priya/.test(await p.js(`document.querySelector('.hello').textContent`)), 'greets');
    ok(await p.js(`document.documentElement.dataset.age==='18'`), 'age set');
    ok(await p.js(`document.querySelector('.hello-me').src.endsWith(${JSON.stringify(`/characters/${chosen}.svg`)})&&document.querySelectorAll('main img').length===1`), 'their character, and nobody else, on Home');
    // Home -> Relationships -> Consent chip -> Touch
    await p.tap('a.stage[href$="/spaces/relationships/"]');
    await p.sleep(700);
    ok(await p.js(`location.pathname.endsWith('/spaces/relationships/')`), 'space');
    await p.tap({ js: `[...document.querySelectorAll('.chips .chip')].find(c=>c.textContent.trim()==='Dating')` });
    const shown = await p.js(`[...document.querySelectorAll('.module-card')].filter(e=>e.offsetParent).length`);
    const dating = Object.keys(categories.dating).length;
    ok(shown === dating, `the chip leaves ${dating} modules, got ${shown}`);
    await p.tap({ js: `[...document.querySelectorAll('.chips .chip')].find(c=>c.textContent.trim()==='All')` });
    await p.tap('a[data-module="consent/touch"]');
    await p.sleep(900);
    ok(await p.js(`location.pathname.endsWith('/consent/touch/')`), 'module opens');
    let steps = 0, answered = 0;
    const st = () => p.js(`(()=>{const c=document.querySelector('[data-slide]:not([hidden])');return c.dataset.kind+'|'+document.querySelector('[data-next-label]').textContent})()`);
    while (steps++ < 30) {
      const s = await st();
      if (s.startsWith('finish'))
        break;
      if (s.startsWith('question') && !s.endsWith('Continue') && !s.endsWith('again')) {
        await p.tap({ js: `document.querySelector('[data-slide]:not([hidden]) label:has(input[type=radio])')` });
        for (let i = 0; i < 60 && await p.js(`document.querySelector('[data-next]').getAttribute('aria-disabled')==='true'`); i++) {
          await p.sleep(150);
        }
      }
      if (s.endsWith('Continue')) {
        answered++;
        ok(await p.js(`!!document.querySelector('[data-slide]:not([hidden]) .verdict-mark,[data-slide]:not([hidden]) .why')`), 'verdict');
        if (answered === 1)
          await p.shot(SP + `why-${width}.png`, 1500);
      }
      await p.tap('[data-next]');
      await p.sleep(400);
    }
    ok(answered === 4, 'answered ' + answered);
    await p.shot(SP + `done-${width}.png`, 1600);
    ok(/Next/.test(await p.js(`document.querySelector('[data-next-label]').textContent`)), 'onward: ' + await p.js(`document.querySelector('[data-next-label]').textContent`));
    await p.tap('[data-habit] button[type=submit],[data-habit] .btn');
    await p.sleep(500);
    await p.shot(SP + `habit-${width}.png`, 1600);
    await p.tap('[data-next]');
    await p.sleep(1200);
    ok(await p.js(`/\\/consent\\/asking\\/$/.test(location.pathname)`), 'next module ' + await p.js('location.pathname'));
    await p.tap('[data-next]');
    await p.sleep(400);
    // answer one, then close
    for (let i = 0; i < 8 && await p.js(`document.querySelector('[data-slide]:not([hidden])').dataset.kind`) !== 'question'; i++) {
      await p.tap('[data-next]');
      await p.sleep(400);
    }
    await p.tap({ js: `document.querySelector('[data-slide]:not([hidden]) label:has(input[type=radio])')` });
    await p.sleep(6000);
    await p.tap('[data-next]');
    await p.sleep(400);
    await p.tap('.reader-bar a');
    await p.sleep(800);
    await p.go('/');
    await p.sleep(500);
    await p.shot(SP + `home2-${width}.png`, 1400);
    ok(await p.js(`!document.querySelector('[data-continue]').hidden`), 'continue shows');
    await p.tap('[data-continue]');
    await p.sleep(900);
    ok(await p.js(`/consent\\/asking/.test(location.pathname)`), 'continue goes to ' + await p.js('location.pathname'));
    // A private module is never offered on Home, even as the one opened last.
    const kept = await p.js(`[localStorage.getItem('gc-progress'),localStorage.getItem('gc-profile')]`);
    await p.js(`localStorage.setItem('gc-progress',JSON.stringify({'lgbt/if-they-found-out':{call:'best',choice:0}}));localStorage.setItem('gc-profile',JSON.stringify({...JSON.parse(localStorage.getItem('gc-profile')),lastModule:'lgbt/you'}))`);
    await p.go('/');
    ok(await p.js(`document.querySelector('[data-continue]').hidden`), 'home keeps a private module to itself');
    await p.js(`localStorage.setItem('gc-progress',${JSON.stringify(kept[0])});localStorage.setItem('gc-profile',${JSON.stringify(kept[1])})`);
    await p.go('/');
    ok(await p.js(`!document.querySelector('[data-continue]').hidden`), 'and still offers the others');
    await p.go('/spaces/relationships/');
    ok(await p.js(`document.querySelector('a[data-module="consent/touch"] .ring').classList.contains('done')`), 'ring done');
    // character
    await p.go('/profile/');
    await p.tap('.me a.btn');
    await p.sleep(700);
    await p.tap({ js: `document.querySelectorAll('.face')[5]` });
    await p.tap({ js: `document.querySelectorAll('.swatch')[2]` });
    await p.tap('[data-builder] button[type=submit]');
    await p.sleep(800);
    ok(await p.js(`JSON.parse(localStorage.getItem('gc-profile')).character.background===2`), 'character saved');
    await p.shot(SP + `profile2-${width}.png`, 2600);
    // settings
    await p.tap('[data-open-settings]');
    await p.sleep(300);
    const g = await p.js(`document.querySelectorAll('.set-group').length`);
    for (let i = 0; i < g; i++) {
      const open = await p.js(`document.querySelectorAll('.set-group')[${i}].open`);
      if (!open)
        await p.tap({ js: `document.querySelectorAll('.set-group')[${i}].querySelector('summary')` });
      await p.sleep(300);
      await p.shot(SP + `set${i}-${width}.png`);
    }
    ok(g === 4, 'four groups');
    // Age: only with a date of birth.
    await p.go('/profile/');
    await p.tap('[data-age-change]');
    await p.sleep(250);
    await born(p, '#age-dialog', 14);
    await p.tap('#age-dialog button[value=save]');
    await p.sleep(300);
    ok(await p.js(`document.documentElement.dataset.age==='13'&&document.querySelector('[data-age-label]').textContent==='13 to 15'`), 'age changes');
    await p.tap('[data-wipe]');
    await p.sleep(300);
    await p.tap('#wipe-dialog button.danger');
    await p.sleep(1200);
    ok(await p.js(`!localStorage.getItem('gc-progress')`), 'wiped');
    if (p.errors.length) {
      bad++;
      console.log(width, p.errors);
    }
  })),
  run('teen', async () => {
    const p = await b.page({ age: '13to15', dark: false });
    await p.go('/spaces/relationships/');
    ok(await p.js(`![...document.querySelectorAll('.chip,.module-card b,h2')].some(e=>e.offsetParent&&/Porn|^Sex$|Alcohol/.test(e.textContent))`), 'teen sees no adult modules');
    await p.shot(SP + 'teen.png', 2600);
    await p.go('/spaces/relationships/porn/habits/');
    await p.shot(SP + 'gate.png');
    ok(await p.js(`!!document.querySelector('.age-gate')?.offsetParent&&!document.querySelector('.reader').offsetParent`), 'gate');
    await p.go('/');
    await p.shot(SP + 'teen-home.png', 1500);
    await p.go('/search/');
    await p.tap('.search input');
    await p.type('porn');
    await p.sleep(400);
    await p.shot(SP + 'teen-search.png');
    if (p.errors.length) {
      bad++;
      console.log(p.errors);
    }
  }),
  run('under 13', async () => {
    const p = await b.page({ age: null });
    await p.go('/');
    await p.sleep(2200);
    await p.tap('#splash-name');
    await p.type('Lee');
    await born(p, '.splash', 11);
    await p.tap('.splash button[type=submit]');
    await p.sleep(300);
    const told = `(document.querySelector('[data-splash-young]').checkVisibility()&&!document.querySelector('[data-splash-form]').checkVisibility())`;
    ok(await p.js(told), 'under 13 is told');
    ok(await p.js(`!JSON.parse(localStorage.getItem('gc-profile')||'{}').age`), 'under 13 keeps no age');
    await p.go('/search/');
    await p.sleep(2200);
    ok(await p.js(told), 'under 13 waits until tomorrow');
    if (p.errors.length) {
      bad++;
      console.log(p.errors);
    }
  }),
  run('opening', async () => {
    // The opening under This week: first in the list and open, until they choose what to see.
    const p = await b.page({ width: 320, age: 'adult', dark: true });
    await p.go('/');
    const title = await p.js(`document.querySelector('.week-card[href*="/opportunities/#"] b')?.textContent`);
    ok(Boolean(title), 'an opening on Home');
    await p.tap('.week-card[href*="/opportunities/#"]');
    await p.sleep(700);
    const list = () => p.js(`[...document.querySelectorAll('[data-opp-list] > li:not([hidden]) [data-opp]')].map(e=>[e.id,e.querySelector('.opp-title').textContent,e.open])`);
    const [first, ...rest] = await list();
    ok(first[1] === title && first[2] === true, 'it is first and open: ' + first.join(' | '));
    ok(rest.length === 11 && rest.every(([id, , open]) => id !== first[0] && !open), 'the rest are closed, twelve in all: ' + (rest.length + 1));
    ok(await p.js(`(()=>{const r=document.getElementById(${JSON.stringify(first[0])}).getBoundingClientRect();return r.top>=0&&r.top<innerHeight*0.8})()`), 'and on screen');
    const closes = `[...document.querySelectorAll('[data-opp-list] [data-opp]')].map(e=>Date.parse(e.dataset.closes))`;
    await p.tap('[data-kind="job"]');
    await p.sleep(100);
    ok(await p.js(`(${closes}).every((t,i,all)=>!i||all[i-1]<=t)`), 'then the list is in order again');
    // An address for one that has gone is just the list.
    await p.go('/about/');
    await p.go('/spaces/work/opportunities/#gone-long-ago');
    ok((await list()).length === 12 && !(await list()).some(([, , open]) => open), 'one that has gone opens nothing');
  }),
  run('openings', async () => {
    // The whole list, by words, kind, place and work; and what is on the page when the list can't be read.
    for (const [width, dark] of [[320, true], [375, false], [1100, true]]) {
      const p = await b.page({ width, dark, age: 'adult' });
      await p.go('/spaces/work/opportunities/');
      await p.sleep(400);
      const shown = `[...document.querySelectorAll('[data-opp-list] > li:not([hidden])')]`;
      const count = () => p.js(`Number(document.querySelector('[data-opp-count]').textContent.replace(/\\D/g,''))`);
      const set = async (selector, value, event) => {
        await p.js(`(()=>{const e=document.querySelector('${selector}');e.value=${JSON.stringify(value)};e.dispatchEvent(new Event('${event}',{bubbles:true}))})()`);
        await p.sleep(60);
      };
      const list = (await p.js(`fetch(document.querySelector('[data-opp-list]').dataset.src).then(r=>r.json()).then(d=>d.opportunities)`)).filter((o) => Date.parse(o.closes) > Date.now());
      ok((await count()) === list.length && (await p.js(`${shown}.length`)) === Math.min(12, list.length), `openings ${width}: a few of ${list.length}`);
      ok(await p.js(`document.documentElement.scrollWidth<=WIDTH`), 'and it fits');
      const [one] = list.slice(-1);
      await set('#opp-words', `${one.org} ${one.title}`, 'input');
      ok(await p.js(`${shown}.some(e=>e.textContent.includes(${JSON.stringify(one.title)}))`), 'finds ' + one.title);
      await p.tap(`[data-opp-list] > li:not([hidden]) summary`);
      ok((await p.js(`document.querySelector('[data-opp-list] details[open] [data-link]').href`)) === one.url, 'its link is its own');
      await set('#opp-words', 'zzz', 'input');
      ok(await p.js(`!document.querySelector('[data-opp-none]').hidden&&${shown}.length===0`), 'nothing found says so');
      await set('#opp-words', '', 'input');
      let sum = 0;
      for (const work of await p.js(`[...document.querySelector('[data-opp-work]').options].map(o=>o.value).filter(Boolean)`)) {
        await set('[data-opp-work]', work, 'change');
        sum += await count();
      }
      ok(sum === list.length, `the kinds of work add up: ${sum}`);
      await set('[data-opp-work]', '', 'change');
      await p.tap('[data-opp-more]');
      ok((await p.js(`${shown}.length`)) === Math.min(24, list.length) && await p.js(`document.activeElement===${shown}[12].querySelector('summary')`), 'more, and the keyboard goes on from the first of them');
      ok(p.errors.length === 0, 'no errors ' + p.errors.join(' | '));
    }
    const off = await b.page({ width: 375, age: '13to15' });
    await off.c('Network.setBlockedURLs', { urls: ['*opportunities.json*'] });
    await off.go('/spaces/work/opportunities/');
    await off.sleep(300);
    ok(await off.js(`document.querySelectorAll('[data-opp-list] > li:not([hidden])').length>0&&document.querySelector('.search').hidden&&[...document.querySelectorAll('[data-opp-list] > li:not([hidden]) [data-opp]')].every(e=>Number(e.dataset.minAge)<=13)`), 'without the list, the few on the page, for their age');
  }),
  run('search', async () => {
    const p = await b.page({ width: 320, height: 640, dark: false });
    await p.go('/search/');
    const tiles = await p.js(`[...document.querySelectorAll('.tile')].filter(e=>e.checkVisibility()).map(e=>e.getAttribute('href'))`);
    ok(tiles.length >= 20 && new Set(tiles).size === tiles.length, 'a tile for everything, once: ' + tiles.length);
    ok(await p.js(`[...document.querySelectorAll('.tile')].filter(e=>e.checkVisibility()).every(e=>e.querySelector('svg')&&!e.querySelector('img')&&e.querySelector('small').textContent.length>9)`), 'a drawing and a line on each, and no faces');
    ok(await p.js(`[...document.querySelectorAll('.shelves')].filter(e=>e.checkVisibility()).length===1`), 'one list of topics, for their age');
    ok(tiles.some(x => x.includes('/spaces/skills/')) && !tiles.some(x => x.includes('/spaces/parenting/')), 'Skills is there, and Parenting has its own door');
    const says = () => p.js(`document.querySelector('[data-search]').placeholder`);
    const seen = new Set();
    // A finished idea rests for about two seconds, so look for longer than that.
    for (let i = 0; i < 40 && seen.size < 3; i++) {
      seen.add(await says());
      await p.sleep(150);
    }
    ok(seen.size >= 3 && [...seen].every(x => x.startsWith('Try ')), 'ideas are typed out: ' + [...seen].join('|'));
    await p.tap('[data-search]');
    const held = await says();
    await p.sleep(700);
    ok(I.IDEAS.includes(held.slice(4)) && held === (await says()), 'and stop when the box is used: ' + held);
    await p.type('payslip');
    ok(await p.js(`[...document.querySelectorAll('[data-words]')].some(e=>e.checkVisibility())&&location.search==='?q=payslip'`), 'typing still searches');
    const calm = await b.page({ width: 320, height: 640, settings: { motion: 'still' } });
    await calm.go('/search/');
    const first = await calm.js(`document.querySelector('[data-search]').placeholder`);
    await calm.sleep(900);
    ok(I.IDEAS.includes(first.slice(4)) && first === (await calm.js(`document.querySelector('[data-search]').placeholder`)), 'one idea, and it stays still, for anyone who asked for that');
    await p.go('/');
    await p.tap('[data-surprise]');
    await p.sleep(700);
    ok(await p.js(`Boolean(document.querySelector('[data-deck]'))`), 'surprise opens a module: ' + await p.js('location.pathname'));
    for (const word of ['interview', 'scams', 'friends', 'consent', 'racism', 'toddler', 'hug', 'payslip', 'landlords', 'tantrum', 'saturday job']) {
      await p.go('/search/?q=' + word);
      ok(await p.js(`[...document.querySelectorAll('[data-words]')].some(e=>e.checkVisibility())&&![...document.querySelectorAll('.tile')].some(e=>e.checkVisibility())`), 'finds ' + word);
    }
    await p.go('/search/?q=zzqx');
    ok(await p.js(`document.querySelector('[data-no-results]').checkVisibility()&&[...document.querySelectorAll('.wall')].some(e=>e.checkVisibility())`), 'nothing found, and the topics');
    ok(await p.js(`[...document.querySelectorAll('[data-help-now]')].every(e=>e.hidden)`), 'no help card for an ordinary word');
    await p.go('/search/?q=interveiw');
    ok(await p.js(`document.querySelector('[data-search-instead]').innerText==='Showing results for interview'&&[...document.querySelectorAll('.module-card')].some(e=>e.checkVisibility())`), 'puts the spelling right, and says so');
    await p.go('/search/?q=rent');
    ok(await p.js(`[...document.querySelectorAll('.module-card')].filter(e=>e.checkVisibility()).every(e=>!e.classList.contains('hue-parenting'))`), 'rent is not in parenting');
    await p.go('/search/?q=my+dad+hits+me');
    ok(await p.js(`(()=>{const seen=[...document.querySelectorAll('[data-help-now]')].filter(e=>e.checkVisibility());const h=seen[0];return seen.length===1&&h.dataset.helpNow==='now'&&h.querySelectorAll('a[href^="tel:"]').length===2&&!document.querySelector('[data-no-results]').checkVisibility()&&![...document.querySelectorAll('.wall')].some(e=>e.checkVisibility())})()`), 'someone in trouble sees who to call');
    for (const [query, card, calls] of [['domestic+abuse', 'home', 7], ['forced+marriage', 'marriage', 4], ['eating+disorder', 'eating', 1], ['nowhere+to+live', 'nowhere', 3]]) {
      await p.go('/search/?q=' + query);
      ok(await p.js(`(()=>{const seen=[...document.querySelectorAll('[data-help-now]')].filter(e=>e.checkVisibility());return seen.length===1&&seen[0].dataset.helpNow==='${card}'&&seen[0].querySelectorAll('a[href^="tel:"]').length===${calls}&&seen[0].scrollWidth<=seen[0].clientWidth+1})()`), 'the right numbers for ' + query);
    }
    if (p.errors.length) {
      bad++;
      console.log(p.errors);
    }
  }),
  run('journey and about', async () => {
    const p = await b.page({ age: null });
    for (const page of ['about', 'parents', 'schools', 'privacy', 'accessibility', 'disclaimer', 'journey']) {
      await p.go(`/${page}/`);
      ok(await p.js(`!document.documentElement.classList.contains('splash-ask')`), page + ' asks nothing');
    }
    await p.tap('[data-shot]');
    await p.sleep(200);
    ok(await p.js(`document.querySelector('[data-picture]').open`), 'a picture opens');
    await p.tap('[data-picture] button');
    ok(await p.js(`!document.querySelector('[data-picture]').open`), 'and closes');
  }),
  run('old links', async () => {
    const p = await b.page({});
    for (const [a, z] of [['/practice/consent/#step=hug-hello', '/spaces/relationships/consent/touch/#step=hug-hello'], ['/practice/scams/topics/rich/', '/spaces/money/'], ['/courses/parent-teen/', '/spaces/parenting/'], ['/explore/', '/'], ['/seasons/', '/'], ['/spaces/media/machines/answers/', '/spaces/skills/machines/answers/'], ['/work/', '/spaces/work/'], ['/practice/consent/hug-hello/', '/consent/touch/']]) {
      await p.go(a);
      await p.sleep(600);
      const u = await p.js('location.pathname+location.hash');
      ok(u.includes(z), a + ' -> ' + u);
    }
  }),
]);
b.close();
console.log('passed', good, 'failed', bad);
setTimeout(() => process.exit(), 300);
