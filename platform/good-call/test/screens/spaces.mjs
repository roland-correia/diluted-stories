// The whole app, by real taps, in its web version: the start, every space, tab, chip, module, article,
// opportunity and scam, search, the settings, the character and the profile.
//   node test/screens/spaces.mjs <width> <d|l> [jobs]     SHARD=0/3 plays a third of the modules
import { readFileSync } from 'node:fs';
const W = new URL('../../../../', import.meta.url).pathname;
await import(W + 'platform/good-call/server/scripts/website-hooks.ts');
const L = W + 'apps/good-call/src/lib/';
const S = await import(L + 'spaces.ts');
const I = await import(L + 'ideas.ts');
const A = await import(L + 'articles.ts');
const O = await import(L + 'opportunities.ts');
const Op = await import(L + 'openings.ts');
const Lib = await import(L + 'scam-library.ts');
const G = await import(L + 'games/index.ts');
const C = await import(L + 'characters.ts');
const Ages = await import(L + 'ages.ts');
const site = await import(L + 'site.ts');
const E = await import(L + 'explore.ts');
const Week = await import(L + 'week.ts');
const { bays } = await import(L + 'driving/garage.ts');
const { partArt } = await import(L + 'driving/garage-art.ts');
const cat = JSON.parse(readFileSync(W + 'platform/good-call/app/src/content/catalogue.json', 'utf8'));
const { app, by, door } = await import('./app.mjs');
const { SHOTS: out } = await import('./browser.mjs');
const width = +(process.argv[2] || 375), dark = process.argv[3] !== 'l', only = process.argv[4]?.split(',');
const tag = width + (dark ? ' dark' : ' light');
let ok = 0;
const bad = [];
const check = (n, v, x = '') => {
  v ? ok++ : bad.push(n + (x !== '' ? ': ' + String(x).slice(0, 300) : ''));
};
const a = await app();
const opt = { width, dark, store: { 'gc-progress': {} } };
const small = `[...document.querySelectorAll('[role=button],button,[role=radio],[role=checkbox],[role=switch],[role=tab]')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&(r.height<35.5||r.width<35.5)}).map(e=>(e.getAttribute('aria-label')||e.innerText).slice(0,40)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)).slice(0,3)`;
const clipped = `[...document.querySelectorAll('div[dir=auto]')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&getComputedStyle(e).display!=='inline').map(e=>e.innerText.slice(0,40)).slice(0,3)`;
const look = async (p, n) => {
  const o = await p.over();
  check(n + ' fits', !o.length, o.join(' | '));
  const s = await p.js(small);
  check(n + ' targets', !s.length, s.join(' | '));
  const c = await p.js(clipped);
  check(n + ' not cut off', !c.length, c.join(' | '));
  const w = await p.js(`/\\bepisodes?\\b|the course|undefined|NaN|\\[object/.exec(document.body.innerText)?.[0]||''`);
  check(n + ' words', !w, w);
};
const end = async (p, n) => {
  check(n + ' no errors', !p.errors.length, p.errors.join(' | '));
  await p.close();
};
const has = async (p, n, t) => check(n, await p.wait(() => p.has(t), 20), t);
const enter = (space) => S.spaces.find(s => s.id === space);
const modulesFor = age => cat.modules.map(m => ({ ...m, ids: m.questions.filter(q => Ages.suits(q, age)).map(q => q.id) })).filter(m => m.ids.length);
const toSpace = async (p, s) => {
  await p.click('Home');
  await p.click(`${s.name}. ${s.blurb}`, true).catch(() => p.click(door(s.name), true));
};
const jobs = {
  async start() {
    for (const [band, years] of [['13to15', 14], ['16to17', 17], ['adult', 30]]) {
      const p = await a.open({ ...opt, age: null, name: '' });
      const n = 'start ' + band;
      await look(p, n + ' first');
      if (band === 'adult')
        await p.shot(out + `start-${width}.png`);
      await p.click('Start');
      await p.sleep(200);
      await look(p, n + ' ask');
      await p.click('Next');
      await has(p, n + ' asks for a name', 'Type your first name or a nickname.');
      await p.tap('input');
      await p.type('Jo');
      await p.click('Next');
      await has(p, n + ' asks for a date', 'Fill in the day, month and year.');
      await p.born(200);
      await p.click('Next');
      await has(p, n + ' checks the date', "That date doesn't look right.");
      await look(p, n + ' wrong date');
      await p.born(years);
      await has(p, n + ' says the age', `You're ${years}`);
      if (band === 'adult')
        await p.shot(out + `ask-${width}.png`);
      await p.click('Next');
      await has(p, n + ' offers characters', 'Choose your character');
      check(n + ' every character, none chosen', await p.js(`(()=>{const r=[...document.querySelectorAll('[role=radio]')];return r.length===${C.characters.length}&&!r.some(e=>e.getAttribute('aria-checked')==='true')})()`));
      await look(p, n + ' characters');
      await p.click('Start');
      await has(p, n + ' asks for one', 'Tap the one you like.');
      await p.click(C.characters[7].label);
      if (band === 'adult')
        await p.shot(out + `choose-${width}.png`);
      await p.click('Start');
      await has(p, n + ' greets', 'Jo');
      await p.sleep(300);
      const age = Ages.ageOf(band);
      const want = S.spaces.filter(s => s.minAge <= age);
      for (const s of S.spaces) {
        check(`${n} ${s.name}`, (await p.there(door(s.name), true)) === want.includes(s));
      }
      await look(p, n + ' home');
      check(n + ' kept', await p.js(`(()=>{const g=JSON.parse(localStorage.getItem('gc-profile'));return g.ageBand===${JSON.stringify(band)}&&Boolean(g.until)===${band !== 'adult'}&&JSON.parse(localStorage.getItem('gc-me')).character.name==='Jo'&&JSON.parse(localStorage.getItem('gc-me')).character.cast===${JSON.stringify(C.characters[7].id)}})()`));
      await end(p, n);
    }
    // Under 13: told so, and another date can't be tried straight away.
    const p = await a.open({ ...opt, age: null, name: '' });
    await p.click('Start');
    await p.tap('input');
    await p.type('Lee');
    await p.born(11);
    await p.click('Next');
    await has(p, 'under 13 is told', 'You can start at 13');
    await look(p, 'under 13');
    check('under 13 has someone to talk to', await p.there('Childline: 0800 1111', true));
    await p.click('Back');
    await p.click('Start');
    await has(p, 'under 13 waits', 'You can try again tomorrow.');
    check('under 13 keeps nothing', await p.js(`!localStorage.getItem('gc-profile')`));
    await end(p, 'under 13');
  },
  /** Home: the greeting, the way back, what is on this week, and what is picked for you. */
  async home() {
    const p = await a.open(opt);
    await look(p, 'home');
    check('home has no way back yet', !(await p.there('Continue', true)));
    const people = await p.js(`document.querySelectorAll('svg').length`);
    check('home is drawn', people > 5, people);
    for (let i = 0; i < 4; i++) {
      await p.click('Surprise me', true);
      check('surprise opens a module', await p.wait(() => p.there("Let's go"), 40));
      await p.click('Close');
      await p.click('Home');
      await p.sleep(150);
    }
    await p.click('Mix', true);
    check('the mix opens', await p.wait(() => p.there('Start'), 40));
    await p.click('Back');
    await p.click('Home');
    await has(p, 'this week', 'This week');
    check("the week's challenge", await p.there('Challenge. ' + G.gameOf(Week.challengeGame()).name + '. Six questions, from easy to hard'));
    const [article, game, opening] = await p.js(`(()=>{const all=[...document.querySelectorAll('[role=button]')].map(e=>e.getAttribute('aria-label')||'');return [/^(New a|A)rticle\\. /,/^(New g|G)ame\\. /,/^Opportunity\\. /].map(k=>all.find(l=>k.test(l)))})()`);
    const title = label => label.slice(label.indexOf('. ') + 2);
    check("the week's article is one of ours", A.articles.some(x => title(article).startsWith(x.title)), article);
    check("the week's game is one of ours", G.games.some(x => title(game) === `${x.name}. ${x.blurb}`), game);
    // The app shows the website's live list once it has read it.
    const live = (await p.js(`JSON.parse(localStorage.getItem('gc-opportunities')||'null')?.items`)) ?? O.current();
    check("the week's opportunity is open", live.some(x => title(opening).startsWith(x.title) && Date.parse(x.closes) > Date.now()), opening);
    await p.click(game);
    check("the week's game opens", await p.wait(() => p.there('Start'), 40));
    await p.click('Back');
    await p.click(article);
    await p.sleep(400);
    check("the week's article opens", await p.has(A.articles.find(x => title(article).startsWith(x.title)).title) && !(await p.has('Surprise me')));
    await p.click('Back');
    await p.click(opening);
    await p.sleep(400);
    check("the week's opportunity opens the list", await p.js(`${by('Opportunities').js}?.getAttribute('aria-selected')==='true'`));
    // The one that was tapped comes first, already open. Choosing what to see puts the list back in order.
    const listed = () => p.js(`[...document.querySelectorAll('[role=button][aria-expanded]')].filter(e=>e.getBoundingClientRect().width>0).map(e=>[e.getAttribute('aria-label')||'',e.getAttribute('aria-expanded')]).filter(([l])=>!/^(Where|Work): /.test(l))`);
    const its = title(opening).split('. ')[0];
    const [top] = await listed();
    check('the one that was tapped is first and open', top[0].startsWith(its) && top[1] === 'true', top.join(' | '));
    check('and is there once', (await listed()).filter(([l]) => l === top[0]).length === 1);
    await p.click('Jobs');
    await p.sleep(150);
    await p.click('All');
    await p.sleep(150);
    // The app reads the live list, so this looks at the days left and not at which ones they are.
    const days = (await listed()).map(([l]) => /Closes today$/.test(l) ? 0 : /Closes tomorrow$/.test(l) ? 1 : +(/(\d+) days left$/.exec(l)?.[1] ?? NaN));
    check('then the list is in order again', days.length > 1 && days.every((d, i) => !i || days[i - 1] <= d), days.join(' '));
    await end(p, 'home');
    // One question in, the way back is there.
    const m = cat.modules.find(x => x.key === 'consent/asking');
    const q = await a.open({ ...opt, store: { 'gc-progress': { [m.questions[0].id]: { call: 'best', choice: 0 } } } });
    await has(q, 'a way back', 'Continue');
    await look(q, 'home, started');
    await q.click('Continue. ' + m.name, true);
    check('continue opens it', await q.wait(() => q.there('Close'), 40));
    await end(q, 'continue');
    // A private module is never offered on Home, even as the one opened last; anything else still is.
    const quiet = cat.modules.find(x => x.key === 'lgbt/you');
    const one = { [quiet.questions[0].id]: { call: 'best', choice: 0 } };
    for (const [store, shown] of [[one, null], [{ ...one, [m.questions[0].id]: { call: 'best', choice: 0 } }, m.name]]) {
      const r = await a.open({ ...opt, store: { 'gc-progress': store, 'gc-me': { lastModule: quiet.key } } });
      check('home keeps a private module to itself', !(await r.there('Continue. ' + quiet.name, true)));
      check(shown ? 'and offers the other one' : 'and offers nothing else', (await r.there('Continue', true)) === Boolean(shown));
      await end(r, 'home, private');
    }
  },
  async spaces() {
    await Promise.all([[13, '13to15'], [16, '16to17'], [18, 'adult']].map(async ([age, band]) => {
      const p = await a.open({ ...opt, age: band });
      const mods = modulesFor(age);
      for (const s of S.spaces.filter(s => s.minAge <= age)) {
        const n = `${s.id} ${age}`;
        await p.click('Home');
        await p.click(door(s.name), true);
        await p.sleep(250);
        const mine = mods.filter(m => m.space === s.id);
        const labels = await p.labels();
        for (const m of mine) {
          check(`${n} lists ${m.key}`, labels.some(l => l.startsWith(m.name)), labels.join('|'));
        }
        const shown = labels.filter(l => /^.+\. .+/.test(l) && mods.some(m => l.startsWith(m.name + '.')));
        check(n + ' only its own', shown.length === mine.length, shown.length + ' of ' + mine.length);
        await look(p, n);
        const groups = [...new Set(mine.map(m => m.group))];
        if (groups.length > 1)
          for (const g of groups) {
            const gr = cat.groups.find(x => x.id === g);
            await p.click(gr.name);
            await p.sleep(80);
            const l = await p.labels();
            const some = l.filter(x => mods.some(m => x.startsWith(m.name + '.')));
            check(`${n} chip ${gr.name}`, some.length === mine.filter(m => m.group === g).length, some.length);
          }
        if (groups.length > 1)
          await p.click('All');
        for (const ch of s.channels) {
          const c = S.channels[ch];
          const want = ch !== 'community' || age >= 18;
          check(`${n} tab ${c.name}`, (await p.there(c.name)) === want);
          if (!want)
            continue;
          await p.click(c.name);
          await p.sleep(250);
          await look(p, `${n} ${c.name}`);
          check(`${n} ${c.name} chosen`, await p.js(`${by(c.name).js}.getAttribute('aria-selected')==='true'`));
        }
        await p.click('Back');
        await p.sleep(150);
        check(n + ' back home', await p.has('Spaces'));
      }
      await end(p, 'spaces ' + age);
    }));
  },
  async settings() {
    const p = await a.open({
      ...opt, settings: {}, store: { ...opt.store, 'gc-progress': { 'consent/hug-hello': { first: 'best', choice: 0, at: '2026-12-30T10:00:00Z' } } }
    });
    await p.click('Settings');
    await p.sleep(300);
    await look(p, 'settings');
    const saved = () => p.js(`JSON.parse(localStorage.getItem('gc-settings')||'{}')`);
    const parts = { Display: ['Smaller', 'Larger', 'Roomy', 'Justified', 'Soft', 'Cream', 'Dark'], Focus: null, Voice: null, Sections: null };
    let before = JSON.stringify(await saved());
    for (const part of Object.keys(parts)) {
      if (part !== 'Display') {
        await p.click(part);
        await p.sleep(150);
      }
      check(part + ' opens', await p.js(`${by(part, true).js}?.getAttribute('aria-expanded')==='true'`));
      await look(p, 'settings ' + part);
      await p.shot(out + `set-${part}-${width}.png`);
      const radios = await p.js(`[...document.querySelectorAll('[role=dialog] [role=radio],[role=dialog] [role=switch],[role=dialog] [role=checkbox]')].filter(e=>e.getBoundingClientRect().width>0).map(e=>(e.getAttribute('aria-label')||e.innerText).trim())`);
      check(part + ' has options', radios.length > 1, radios.length);
      for (let i = 0; i < radios.length; i++) {
        await p.click({ js: `[...document.querySelectorAll('[role=dialog] [role=radio],[role=dialog] [role=switch],[role=dialog] [role=checkbox]')].filter(e=>e.getBoundingClientRect().width>0)[${i}]` });
        await p.sleep(60);
      }
      const now = JSON.stringify(await saved());
      check(part + ' saves', now !== before);
      before = now;
      await look(p, 'settings after ' + part);
    }
    check('sheet closes', await p.click('Done').then(() => p.sleep(500)).then(async () => !(await p.there('Done'))));
    await look(p, 'home after settings');
    await p.boot();
    check('settings remembered', JSON.stringify(await saved()) === before);
    await end(p, 'settings');
  },
  async off() {
    const p = await a.open({ ...opt, settings: { off: S.SECTIONS.map(s => s.id).join(' ') } });
    for (const s of S.spaces) {
      await p.click('Home');
      await p.click(door(s.name), true);
      await p.sleep(200);
      for (const ch of s.channels) {
        check(`${s.id} ${ch} hidden`, !(await p.there(S.channels[ch].name)));
      }
    }
    await p.click('Search');
    await p.sleep(200);
    for (const tile of ['Library', 'Games', 'Opportunities']) {
      check(`off: no ${tile} tile`, !(await p.there(tile)));
    }
    await p.tap('input');
    await p.type('parcel');
    await p.sleep(400);
    check('off: search hides scams', !(await p.has('Library')) && !(await p.has('Articles')));
    await end(p, 'off');
    // The game that goes with the garage has no way in to it, and the other way round.
    for (const [section, open, link] of [['garage', ['Driving', 'Games', 'Repairs'], 'Open the garage'], ['games', ['Driving', 'Garage'], 'Play Repairs']]) {
      const q = await a.open({ ...opt, settings: { off: section } });
      for (const name of open) {
        await q.click(name, true);
        await q.sleep(300);
      }
      check(`${section} off: no ${link}`, !(await q.there(link)));
      await end(q, `${section} off`);
    }
  },
  async search() {
    const p = await a.open(opt);
    await p.click('Search');
    await p.sleep(200);
    // Ideas are typed out in the empty box for one round, so this looks before anything else does.
    const says = () => p.js(`document.querySelector('input').placeholder`);
    const seen = new Set();
    // A finished idea rests for about two seconds, so look for longer than that.
    for (let i = 0; i < 40 && seen.size < 3; i++) {
      seen.add(await says());
      await p.sleep(150);
    }
    check('ideas are typed out', seen.size >= 3 && [...seen].every(x => x.startsWith('Try ')), [...seen].join('|'));
    await look(p, 'search');
    const wall = E.shelves(() => true).flatMap(shelf => shelf.tiles);
    // A tile is read out with the line under its name.
    const named = tile => `${tile.name}. ${tile.blurb}`;
    for (const tile of wall) {
      check('tile ' + tile.name, await p.there(named(tile)));
    }
    await p.shot(out + `search-${width}.png`);
    // A group's tile opens its space, and a section's opens the section.
    for (const tile of [wall.find(t => t.id === 'dating'), wall.find(t => t.channel === 'library'), wall.find(t => t.channel === 'games')]) {
      await p.click(named(tile));
      await p.sleep(400);
      check(`tile ${tile.name} opens`, await p.has(S.spaceOf(tile.space).name));
      check(`tile ${tile.name} lands`, tile.channel ? await p.js(`${by(tile.name).js}?.getAttribute('aria-selected')==='true'`) : (await p.there('Messages.', true)) || (await p.there('Dates.', true)));
      await p.click('Back');
      await p.click('Search');
      await p.sleep(200);
    }
    // Using it holds the idea that is there.
    await p.tap('input');
    const held = await says();
    await p.sleep(700);
    check('and stop when the box is used', I.IDEAS.includes(held.slice(4)) && held === (await says()), `${held}, ${await says()}`);
    for (const word of ['interview', 'scams', 'friends', 'consent', 'racism', 'toddler']) {
      await p.tap('input');
      await p.js(`document.querySelector('input').select()`);
      await p.type(word);
      await p.sleep(300);
      check('finds ' + word, !(await p.has('Nothing found')) && (await p.there('Clear')));
      await look(p, 'search ' + word);
    }
    await p.click('Clear');
    await p.sleep(300);
    check('cleared, and the topics are back', !(await p.there('Clear')) && await p.there(named(wall[0])) && await p.js(`document.activeElement?.tagName==='INPUT'`));
    for (const [t, want] of [['growing up online', 'Privacy'], ['hug', 'Touch'], ['zzqx', 'Nothing'], ['parcel', 'Parcel'], ['payslip', 'Numbers'], ['landlords', 'Leaving'], ['interveiw', 'Showing results for interview'], ['saturday job', 'Openings'], ['self harm', 'Talk to someone now'], ['my dad hits me', '0800']]) {
      await p.tap('input');
      await p.js(`document.querySelector('input').select()`);
      await p.type(t);
      await p.sleep(350);
      check(`search ${t}`, (await p.js(`document.body.innerText.toLowerCase()`)).includes(want.toLowerCase()), (await p.js(`document.body.innerText.slice(0,300)`)));
      await look(p, 'search ' + t);
    }
    // "Rent" isn't in the middle of "parenting", and someone in trouble isn't told "nothing found".
    check('trouble shows who to call', !(await p.has('Nothing found')));
    await p.js(`document.querySelector('input').select()`);
    await p.type('rent');
    await p.sleep(350);
    check('rent finds only renting', (await p.has('Renting')) && !(await p.has('Toddlers')));
    await p.js(`document.querySelector('input').select()`);
    await p.type('saturday job');
    await p.sleep(350);
    await p.click('Openings. Jobs, training and volunteering');
    await p.sleep(500);
    check('search opens the openings', await p.js(`${by('Opportunities').js}?.getAttribute('aria-selected')==='true'`));
    await p.click('Back');
    await p.click('Search');
    await p.sleep(300);
    await p.tap('input');
    await p.js(`document.querySelector('input').select()`);
    await p.type('hug');
    await p.sleep(300);
    await p.click('Touch', true);
    await p.sleep(500);
    await has(p, 'search opens a module', "Let's go");
    await end(p, 'search');
  },
  async articles() {
    const list = A.articles;
    await Promise.all([0, 1].map(async (k) => {
      const p = await a.open(opt);
      for (const [i, art] of list.entries()) {
        if (i % 2 !== k)
          continue;
        const s = enter(art.spaces[0]);
        await p.click('Home');
        await p.click(door(s.name), true);
        await p.click('Articles');
        await p.click(art.title, true);
        await p.sleep(250);
        const n = 'article ' + art.id;
        await has(p, n, art.summary.slice(0, 60));
        check(n + ' sources', await p.has('Sources') && art.sources.every(() => true));
        await look(p, n);
        if (art.module) {
          const m = cat.modules.find(m => m.key === art.module);
          check(n + ' practise', await p.there(m.name + '.', true), m.name);
        }
        if (art.games)
          check(n + ' games', await p.there('Games', true));
        if (art.game) {
          const g = G.games.find(g => g.id === art.game);
          check(n + ' game', await p.there(g.name + '.', true) || await p.there(g.name, true), g.name);
        }
        if (i < 2) {
          check(n + ' listen', await p.there('Listen'));
        }
        await p.click('Back');
        await p.sleep(150);
        check(n + ' back', await p.there(art.title, true));
      }
      await end(p, 'articles');
    }));
  },
  async opps() {
    const p = await a.open(opt);
    await p.click('Career', true);
    await p.click('Opportunities');
    await p.sleep(600);
    // The app shows the website's live list once it has read it, and there can be well over a thousand.
    const held = (await p.js(`JSON.parse(localStorage.getItem('gc-opportunities')||'null')?.items`)) ?? O.current();
    const open = held.filter((o) => Date.parse(o.closes) > Date.now());
    const cards = () => p.js(`[...document.querySelectorAll('[role=button][aria-expanded]')].filter(e=>e.getBoundingClientRect().width>0).map(e=>e.getAttribute('aria-label')).filter(l=>!/^(Where|Work): /.test(l))`);
    const said = async () => Number((await p.js(`/([\\d,]+) openings?/.exec(document.body.innerText)?.[1]??''`)).replace(',', ''));
    const pick = async (from, name) => {
      await p.click(from, true);
      await p.sleep(120);
      await p.click(name);
      await p.sleep(200);
    };
    const type = async (words) => {
      await p.tap('input[aria-label="Search openings"]');
      await p.js('document.activeElement.select()');
      await p.type(words);
    };
    const total = await said();
    check('opportunities, all of them', total === open.length, `${total} of ${open.length}`);
    const first = await cards();
    check('a few at a time', first.length === Math.min(Op.AT_ONCE, total), first.length);
    await p.click('Show more');
    await p.sleep(200);
    const all = await cards();
    check('show more', all.length === Math.min(2 * Op.AT_ONCE, total), all.length);
    for (const l of all) {
      await p.click(l);
      check('opens ' + l, (await p.there('See it on their site') || await p.there('See it on GOV.UK')) && await p.has('Apply by'));
      await p.click(l);
      check('closes ' + l, !(await p.there('See it on their site')) && !(await p.there('See it on GOV.UK')));
    }
    await p.click(all[0]);
    await look(p, 'opportunity');
    await p.click(all[0]);
    let sum = 0;
    for (const [id, name] of Object.entries(O.KINDS)) {
      if (!(await p.there(name))) continue;
      await p.click(name);
      await p.sleep(150);
      const n = await said();
      check('kind ' + name, n > 0 && n === open.filter((o) => o.kind === id).length, n);
      sum += n;
    }
    check('kinds add up', sum === total, sum + ' of ' + total);
    await p.click('All');
    // Each kind of work there is any of, and together they are everything.
    sum = 0;
    for (const id of Op.worksIn(open)) {
      await pick('Work: ', O.WORKS[id]);
      sum += await said();
      check('work ' + O.WORKS[id], (await said()) === Op.matching(open, { ...Op.ANYTHING, work: id }, 18).length, await said());
    }
    check('works add up', sum === total, sum + ' of ' + total);
    await pick('Work: ', 'Any kind');
    // Words: a job, an employer or a place, in any order.
    for (const words of [open[0].org, `${open[1].title} ${open[1].org.split(' ')[0]}`, open[2].place.split(',')[0].toUpperCase()]) {
      await type(words);
      await p.sleep(400);
      const there = Op.matching(open, { ...Op.ANYTHING, words }, 18).length;
      check('finds ' + words, there > 0 && (await said()) === there, `${await said()} of ${there}`);
    }
    await type('zzz');
    await p.sleep(400);
    await has(p, 'nothing found says so', 'Nothing like that is open today.');
    await look(p, 'opportunities, none');
    await p.click('Clear');
    await p.sleep(300);
    check('clearing brings all back', (await said()) === total);
    // Where: each part of the UK shows what is there, and it is remembered.
    for (const [id, name] of Object.entries(O.AREAS).filter(([id]) => id !== 'uk')) {
      const there = open.filter((o) => O.isIn(o, id)).length;
      await pick('Where: ', name);
      const n = await said();
      check('where ' + name, n === there, `${n} of ${there}`);
    }
    await look(p, 'opportunities, one place');
    await p.boot();
    await p.click('Career', true);
    await p.click('Opportunities');
    await p.sleep(300);
    check('where is remembered', !(await p.there('Where: Anywhere')), (await p.labels()).find(l => l.startsWith('Where')));
    await end(p, 'opps');
  },
  async garage() {
    for (const reduced of [false, true]) {
      const p = await a.open({ ...opt, reduced });
      const n = reduced ? 'garage, still' : 'garage';
      await p.click('Driving', true);
      await p.click('Garage');
      await has(p, n, 'Sources');
      await look(p, n);
      for (const bay of bays) {
        await p.click(bay.name);
        check(`${n}: ${bay.id} names its parts`, await p.wait(async () => (await Promise.all(bay.parts.map((part) => p.there(part.name)))).every(Boolean), 20));
        for (const [i, part] of bay.parts.entries()) {
          const at = `${n}: ${part.id}`;
          // A part rests after a few seconds, which a busy computer may take to get here. So the page
          // itself notes whether it ever offered to stop, from before the part is opened.
          await p.js(`(()=>{const stop=()=>{if(document.querySelector('[aria-label="Stop"]'))window.moved=true};window.moved=false;window.watching?.disconnect();window.watching=new MutationObserver(stop);window.watching.observe(document.body,{subtree:true,childList:true,attributes:true})})()`);
          // Every other one on the picture, and the rest by name.
          await p.click(i % 2 ? part.name : { js: `document.querySelector('[data-testid="spot-${part.id}"]')` });
          check(at + ' opens', await p.wait(() => p.js(`[...document.querySelectorAll('[role=heading],h1,h2,h3')].some(e=>(e.getAttribute('aria-label')||e.innerText)===${JSON.stringify(part.name)})&&[...document.querySelectorAll('[role=img]')].some(e=>e.getAttribute('aria-label')===${JSON.stringify(part.looks)})`), 30));
          await p.sleep(reduced ? 50 : 750);
          const moves = partArt[part.id].some((layer) => layer.move);
          check(at + ' has a button only if it moves', (await p.there('Stop')) || (await p.there('Play')) === moves);
          if (moves) {
            check(at + ' starts by itself unless things are still', (await p.js('window.moved')) === !reduced && (!reduced || (await p.there('Play'))));
            // If it's resting already, it is played again.
            if (!reduced && !(await p.there('Stop'))) await p.click('Play');
            await p.click(reduced ? 'Play' : 'Stop');
            check(at + ' changes when pressed', await p.wait(() => p.there(reduced ? 'Stop' : 'Play'), 20));
          }
          await look(p, at);
          if (i === 0 && !reduced) await p.shot(`${out}garage-${width}-${part.id}.png`);
          await p.click('Back to the whole car');
          check(at + ' closes', await p.wait(async () => !(await p.there('Back to the whole car')), 30));
          await p.sleep(reduced ? 30 : 700);
        }
      }
      const order = bays.flatMap((bay) => bay.parts);
      await p.click(bays[0].name);
      await p.click(order[0].name);
      for (let i = 1; i < order.length; i++) {
        await p.click('Next: ' + order[i].name);
        // It glides back up to the picture, so wait until that is where it is, and has stopped.
        let was = NaN;
        await p.wait(async () => {
          const y = await p.js(`document.querySelector('[role=img][aria-label=${JSON.stringify(order[i].looks).replaceAll("'", "\\'")}]')?.getBoundingClientRect().y ?? NaN`);
          const rests = y > 0 && y === was;
          was = y;
          return rests;
        }, 60);
      }
      check(n + ' next goes round them all', await p.wait(() => p.there('Next: ' + order[0].name), 20));
      await p.click('Play Repairs');
      await has(p, n + ' leads to its game', G.gameOf('repairs').why);
      await p.click('Open the garage');
      check(n + ' and back again', await p.wait(() => p.there(bays[0].name), 30));
      await end(p, n);
    }
  },
  async scams() {
    const p = await a.open(opt);
    await p.click('Money', true);
    await p.click('Library');
    await p.sleep(300);
    // The folded "For" list isn't a scam, so it is left out of the count.
    const cards = () => p.js(`[...document.querySelectorAll('[role=button][aria-expanded]')].filter(e=>e.getBoundingClientRect().width>0).map(e=>e.getAttribute('aria-label')||e.innerText).filter(l=>!l.startsWith('For: '))`);
    const groups = await cards();
    check('seven groups', groups.length === 7, groups.join('|'));
    let n = 0;
    for (const g of groups) {
      await p.click(g);
      await p.sleep(80);
      const l = (await cards()).filter(x => !groups.includes(x));
      n += l.length;
      if (l[0]) {
        await p.click(l[0]);
        await p.sleep(60);
        await look(p, 'scam ' + l[0]);
        await p.click(l[0]);
      }
      await p.click(g);
      await p.sleep(60);
    }
    check('every scam', n === Lib.scams.length, n + ' of ' + Lib.scams.length);
    let shown = 'Everyone';
    for (const r of ['Teenagers', 'Students', 'Jobseekers', 'Parents', 'Retirees', 'Daters']) {
      await p.click('For: ' + shown);
      await p.sleep(80);
      await p.click(r);
      shown = r;
      await p.sleep(100);
      check('for ' + r, (await cards()).length > 0);
      await look(p, 'scams for ' + r);
    }
    await p.click('For: ' + shown);
    await p.sleep(80);
    await p.click('Everyone');
    await p.tap('input');
    await p.type('parcel');
    await p.sleep(250);
    check('finds parcel', (await cards()).length > 0);
    await end(p, 'scams');
  },
  async community() {
    const p = await a.open(opt);
    for (const s of S.spaces.filter(s => s.channels.includes('community'))) {
      await p.click('Home');
      await p.click(door(s.name), true);
      await p.click('Community');
      await p.sleep(200);
      await look(p, s.id + ' community');
      await p.tap('textarea');
      await p.type('Call me on 07700 900123, you idiot');
      await p.click('Check my words');
      await p.sleep(200);
      check(s.id + ' filter stops a number', !(await p.has('found nothing to change')));
      await look(p, s.id + ' filtered');
      await p.js(`document.querySelector('textarea').select()`);
      await p.type('I felt silly at first, then I told a friend.');
      await p.click('Check my words');
      await has(p, s.id + ' filter passes', 'found nothing to change');
    }
    await end(p, 'community');
  },
  async profile() {
    const p = await a.open(opt);
    await p.click('Profile');
    await p.sleep(300);
    await look(p, 'profile');
    for (const l of ['time', 'streak', 'points', 'good calls', 'modules']) {
      await p.click('About ' + l);
      await p.sleep(350);
      check('about ' + l, await p.js(`Boolean(document.querySelector('[role=dialog],[aria-modal]'))`));
      await p.key('Escape');
      await p.sleep(350);
      if (await p.there('Close'))
        await p.click('Close');
      await p.sleep(200);
    }
    await p.click('Show all');
    await p.sleep(150);
    check('all achievements', !(await p.there('Show all')));
    await look(p, 'achievements');
    // Age only changes with a date of birth, and not up twice within 30 days.
    const change = async years => {
      await p.click('Change');
      await p.sleep(400);
      if (years === 14)
        await look(p, 'change age');
      await p.born(years);
      await p.click('Save');
      await p.sleep(400);
    };
    await change(14);
    await p.click('Home');
    await p.sleep(200);
    check('age changes the spaces', !(await p.there(door('Parenting'), true)));
    await p.click('Profile');
    await p.sleep(200);
    await change(30);
    await p.click('Home');
    await p.sleep(200);
    check('and back up', await p.there(door('Parenting'), true));
    await p.click('Profile');
    await p.sleep(200);
    await change(14);
    await change(30);
    await has(p, 'not up twice', 'You moved up an age group not long ago.');
    await look(p, 'too soon');
    await p.click('Cancel');
    await p.sleep(400);
    check('stays as it was', await p.js(`JSON.parse(localStorage.getItem('gc-profile')).ageBand==='13to15'`));
    await p.click('Edit');
    await p.sleep(300);
    await look(p, 'character');
    await p.shot(out + `char-${width}.png`);
    for (const c of C.characters) {
      await p.click(c.label);
      check('character ' + c.id, await p.js(`${by(c.label).js}.getAttribute('aria-checked')==='true'`));
    }
    for (const b of ['Mint', 'Sky', 'Peach', 'Lavender', 'Sand', 'Mist']) {
      await p.click(b);
    }
    await p.tap('input');
    await p.js(`document.querySelector('input').select()`);
    await p.type('Ash');
    await p.click('Save');
    await p.sleep(300);
    await has(p, 'new name', 'Ash');
    check('saved', await p.js(`(()=>{const c=JSON.parse(localStorage.getItem('gc-me')).character;return c.name==='Ash'&&c.cast===${JSON.stringify(C.characters.at(-1).id)}&&c.background===5})()`));
    await p.click('Edit');
    await p.click('Mint');
    await p.click('Cancel');
    await p.sleep(200);
    check('cancel keeps', await p.js(`JSON.parse(localStorage.getItem('gc-me')).character.background===5`));
    await p.click('About');
    await p.sleep(300);
    await look(p, 'about');
    await has(p, 'about', 'Practice for the moments that matter');
    await p.click('Back');
    await p.click('Join a class');
    await p.sleep(300);
    await look(p, 'join');
    await p.click('Join');
    await has(p, 'join asks', 'Fill in the code and your name.');
    await p.click("I've joined before");
    await p.sleep(200);
    await look(p, 'return');
    await p.click('Back');
    await p.click('Back');
    await p.sleep(200);
    await p.click('Delete my data');
    await p.sleep(400);
    await look(p, 'delete');
    await p.click('Keep');
    await p.sleep(500);
    check('kept', await p.has('Ash'));
    await p.click('Delete my data');
    await p.sleep(400);
    await p.click('Delete');
    await p.sleep(900);
    check('deleted', await p.js(`!localStorage.getItem('gc-profile')&&!localStorage.getItem('gc-progress')`));
    check('back at the start', await p.there('Join my class'));
    await end(p, 'profile');
  },
  async modules() {
    const [sh, of] = (process.env.SHARD || '0/1').split('/').map(Number);
    const list = modulesFor(18).filter((_, i) => i % of === sh);
    let next = 0;
    const age = 18;
    await Promise.all([...Array(of > 1 ? 4 : 7)].map(async (_, k) => {
      const p = await a.open({ ...opt, reduced: true });
      while (next < list.length) {
        const i = next++;
        const m = list[i];
        const n = 'module ' + m.key;
        try {
          const s = enter(m.space);
          await p.click('Home');
          await p.click(door(s.name), true);
          const g = cat.groups.find(x => x.id === m.group);
          if (await p.there(g.name))
            await p.click(g.name);
          await p.click(m.name + '.', true);
          await p.wait(() => p.there("Let's go"));
          await look(p, n + ' intro');
          await p.click("Let's go");
          let steps = 0, asked = 0;
          for (; steps < 40; steps++) {
            await p.sleep(40);
            if (await p.there('Next') || await p.there('Try it')) {
              if (steps < 2)
                await look(p, n + ' learn');
              await p.click(await p.there('Next') ? 'Next' : 'Try it');
              continue;
            }
            if (await p.there('Make the call') || await p.there('Take a moment')) {
              const c = await p.js(`document.querySelectorAll('[role=radio]').length`);
              const pick = (i + asked) % c;
              await p.click({ js: `document.querySelectorAll('[role=radio]')[${pick}]` });
              await p.wait(() => p.there('Make the call'), 120);
              await p.click('Make the call');
              await p.sleep(60);
              if (await p.there('Make the call'))
                await p.click('Make the call');
              check(n + ' answered', await p.wait(() => p.there('Continue'), 40));
              if (asked === 0)
                await look(p, n + ' answer');
              if (asked === 0 && await p.there('Compare the other answers')) {
                await p.click('Compare the other answers');
                await look(p, n + ' compare');
              }
              asked++;
              await p.click('Continue');
              continue;
            }
            break;
          }
          check(n + ' every question', asked === m.ids.length, asked + ' of ' + m.ids.length);
          await p.sleep(100);
          check(n + ' finishes', await p.there('Next: ', true) || await p.there('Back to ', true), (await p.labels()).slice(-6).join('|'));
          await look(p, n + ' finish');
          if (await p.there("I'll try it")) {
            await p.click("I'll try it");
            await p.sleep(80);
            check(n + ' picks a time', await p.there("I'll try it") || await p.there('Add to calendar'));
          }
          await p.click('Close');
          await p.sleep(80);
        }
        catch (e) {
          bad.push(n + ' stopped: ' + e.message.slice(0, 200) + ' / ' + (await p.labels()).slice(-8).join('|').slice(0, 300));
          await p.boot();
        }
      }
      await end(p, 'modules ' + k);
    }));
  },
  async habit() {
    const p = await a.open(opt);
    const m = modulesFor(18).find(m => m.key === 'consent/touch');
    const answers = Object.fromEntries(m.ids.map(id => [id, { first: 'best', call: 'best', choice: 0, at: new Date().toISOString() }]));
    await p.js(`localStorage.setItem('gc-progress',${JSON.stringify(JSON.stringify(answers))})`);
    await p.boot();
    await p.click('Relationships', true);
    await p.click('Touch.', true);
    await p.sleep(400);
    await look(p, 'finish');
    await p.shot(out + `finish-${width}.png`);
    const cues = await p.js(`[...document.querySelectorAll('[role=radio]')].map(e=>(e.getAttribute('aria-label')||e.innerText).trim())`);
    check('cues', cues.length >= 2, cues.length);
    await p.click(cues[0]);
    await p.click("I'll try it");
    await p.sleep(200);
    await look(p, 'planned');
    check('planned', await p.js(`JSON.parse(localStorage.getItem('gc-me')).plans.length===1`));
    await p.js(`(()=>{const me=JSON.parse(localStorage.getItem('gc-me'));me.plans[0].made='2026-12-20';localStorage.setItem('gc-me',JSON.stringify(me))})()`);
    await p.boot();
    await p.sleep(300);
    check('asks how it went', await p.there('I did it'));
    await look(p, 'habit card');
    await p.shot(out + `habit-${width}.png`);
    await p.click('I did it');
    await p.sleep(200);
    check('done', await p.js(`JSON.parse(localStorage.getItem('gc-me')).plans[0].status==='done'`));
    await p.click('Profile');
    await has(p, 'habit on profile', 'Tried it. +15 points');
    await p.click('Home');
    await p.click('Relationships', true);
    await p.click('Touch.', true);
    await p.sleep(300);
    await p.click('Start again');
    await p.sleep(400);
    check('starts again', await p.there("Let's go"));
    await end(p, 'habit');
  },
};
await Promise.all(Object.entries(jobs).filter(([n]) => !only || only.includes(n)).map(async ([n, j], i) => {
  await new Promise(r => setTimeout(r, i * 120));
  const t = Date.now();
  try {
    await j();
  }
  catch (e) {
    bad.push(n + ' stopped: ' + e.message.slice(0, 400));
  }
  if (process.env.V)
    console.log(n, ((Date.now() - t) / 1000).toFixed(1) + 's');
}));
console.log('passed', ok, 'failed', bad.length);
bad.slice(0, +(process.env.N || 40)).forEach(x => console.log(' -', x));
process.exitCode = bad.length ? 1 : 0;
a.close();
