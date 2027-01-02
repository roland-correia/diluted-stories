// Every game, at every level, with right and wrong answers, the day's mix, the week's challenge, and
// the full practice test for the theory test ("mock").
// The same round is worked out here from the game's own code, so the check knows what the app should
// show and save.
//   node test/screens/games.mjs <width> <dark|light> <game,game,mix,challenge,mock> [2: the phone's own text, twice as large]
import { readFileSync } from 'node:fs';
const W = new URL('../../../../', import.meta.url).pathname;
await import(W + 'platform/good-call/server/scripts/website-hooks.ts');
const L = W + 'apps/good-call/src/lib/';
const G = await import(L + 'games/practice.ts');
const D = await import(L + 'game.ts');
const X = await import(L + 'games/index.ts');
const { spaceOf, spaces } = await import(L + 'spaces.ts');
const { takeaways } = await import(L + 'takeaways.ts');
const { finished, sittings } = await import(L + 'games/sittings.ts');
// The word games are given an adult's words, as the app does.
const cat = JSON.parse(readFileSync(W + 'platform/good-call/app/src/content/catalogue.json', 'utf8'));
for (const { id } of spaces)
  X.setWords('words-' + id, cat.modules.filter(m => m.space === id).flatMap(m => (takeaways[m.key]?.words ?? []).map(word => ({ ...word, group: m.group, ages: [18] }))));
const isGame = g => g !== 'mix' && g !== 'challenge';
const { launch, SHOTS: out } = await import('./browser.mjs');
const { door } = await import('./app.mjs');
const [width, mode0, list, text = '1'] = process.argv.slice(2);
const v = { width: +width, height: +width === 320 ? 690 : 812, dark: mode0 === 'dark', text: +text };
let ok = 0, bad = [];
const check = (n, c, x = '') => {
  c ? ok++ : bad.push(n + (x ? ': ' + x : ''));
};
const b = await launch();
const NOW = 1767000000000;
const wide = `(()=>{const w=window.WIDTH;const o=[];for(const e of document.querySelectorAll('body *')){const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;if(r.right>w+1||r.left<-1){let q=e.parentElement,s=false;while(q){const c=getComputedStyle(q);if(/(auto|scroll|hidden)/.test(c.overflowX)&&q.getBoundingClientRect().right<=w+1){s=true;break}q=q.parentElement}if(!s)o.push((e.innerText||e.tagName).slice(0,40))}}return [...new Set(o)].slice(0,4)})()`;
const small = `[...document.querySelectorAll('[role=button],button,[role=radio],[role=checkbox],[role=switch]')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&(r.height<43.5||r.width<42)}).map(e=>(e.getAttribute('aria-label')||e.innerText).slice(0,40)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)).slice(0,3)`;
const clipped = `[...document.querySelectorAll('div[dir=auto]')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&getComputedStyle(e).display!=='inline').map(e=>e.innerText.slice(0,30)).slice(0,3)`;
const by = (label, starts) => ({ js: `[...document.querySelectorAll('[role=button],button,[role=radio],[role=checkbox],[role=tab],[role=link]')].filter(e=>e.getBoundingClientRect().width>0).findLast(e=>{const l=(e.getAttribute('aria-label')||e.innerText||'').trim();return ${starts ? `l.startsWith(${JSON.stringify(label)})` : `l===${JSON.stringify(label)}`}})` });
for (const given of list.split(',')) {
  const mock = given === 'mock';
  const g = mock ? 'theory' : given;
  for (const level of isGame(given) && !mock ? [1, 2, 3] : [1]) {
    for (const mode of ['right', 'wrong']) {
      const tag = `${given}-${level}-${mode}-${width}`;
      const p = await b.page({ ...v, age: null });
      await p.c('Page.addScriptToEvaluateOnNewDocument', { source: `if(location.protocol!=='about:'){if(!localStorage.getItem('gc-profile')){localStorage.setItem('gc-profile',JSON.stringify({mode:'trial',ageBand:'adult'}));${level > 1 ? `localStorage.setItem('gc-games',${JSON.stringify(JSON.stringify(G.setLevel(G.emptyGames(), g, level)))});` : ''}}}` });
      p.tapSleep = 60;
      await p.go('http://localhost:8081/');
      const click = async (s) => {
        for (let i = 0; i < 40; i++) {
          try {
            return await p.tap(s);
          }
          catch (e) {
            if (i === 39)
              throw e;
            await p.sleep(100);
          }
        }
      };
      for (let i = 0; i < 120; i++) {
        if (await p.js(`(()=>{const e=${by('Settings').js};if(!e)return false;const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!h&&(e===h||e.contains(h))})()`))
          break;
        await p.sleep(150);
      }
      if (g !== 'challenge') {
        await click(by(isGame(g) ? door(spaceOf(X.gameOf(g).space).name) : 'Money', true));
        await click(by('Games'));
      }
      if (given === list.split(',')[0] && level === 1 && mode === 'right') {
        await p.sleep(300);
        await p.shot(out + `list-${width}.png`);
      }
      await click(by(isGame(g) ? X.gameOf(g).name + '. ' : sittings[g].name + '. ', true));
      await p.sleep(250);
      check(tag + ' says what it is', await p.js(`document.body.innerText.includes(${JSON.stringify((isGame(g) ? X.gameOf(g) : sittings[g]).why)})`));
      if (!isGame(g)) {
        const inside = g === 'mix' ? G.mixGames(G.emptyGames(), D.dayKey()) : [G.challengeOf().game];
        for (const item of inside)
          check(tag + ' says what is in it: ' + item, await p.js(`document.body.innerText.includes(${JSON.stringify(X.gameOf(item).blurb)})`));
      }
      if (level === 1 && mode === 'right') {
        await p.shot(out + `${given}-${width}-intro.png`);
        const w = await p.js(wide);
        check(tag + ' intro fits', !w.length, JSON.stringify(w));
      }
      await p.js(`window.__now=Date.now;Date.now=()=>${NOW + level}`);
      if (isGame(g) && X.gameOf(g).mock)
        check(tag + ' offers a full practice test', await p.js(`document.body.innerText.includes(${JSON.stringify(X.mockText(X.gameOf(g)))})`));
      await click(by(mock ? 'Mock test' : 'Start'));
      await p.sleep(150);
      let rec = G.emptyGames();
      if (level > 1)
        rec = G.setLevel(rec, g, level);
      const round = new G.Round(g, rec, D.dayKey(), String(NOW + level), new Date(), mock);
      await p.js(`Date.now=window.__now`);
      if (mock)
        check(tag + ' has a clock', await p.js(`/5[67]:\\d\\d/.test(document.body.innerText)`));
      let n = 0;
      // One road is let past without a press, and the other wrong ones ask for the answer.
      let missed = false;
      for (; n < 60; n++) {
        const q = round.next(rec);
        if (!q)
          break;
        const shows = await p.js(`document.body.innerText.includes(${JSON.stringify(q.ask)})`);
        check(tag + ' same question', shows, q.id + ' ' + q.ask);
        if (!shows)
          break;
        for (const [name, js] of [['fits', wide], ['targets', small], ['not cut off', clipped]]) {
          const r = await p.js(js);
          check(`${tag} ${q.kind} ${name}`, !r.length, q.id + JSON.stringify(r));
        }
        if (q.program)
          check(tag + ' program', await p.js(`[...document.querySelectorAll('[aria-label]')].some(e=>e.getAttribute('aria-label')===${JSON.stringify('Line 1: ' + q.program.lines[0])})`), q.id);
        if (q.picture)
          check(tag + ' picture', await p.js(`[...document.querySelectorAll('[role=img][aria-label]')].some(e=>e.getAttribute('aria-label')===${JSON.stringify(q.picture.says)}&&e.getBoundingClientRect().width>80&&e.querySelector('svg'))`), q.id);
        if (n === 0 && level !== 2)
          await p.shot(out + `${given}-${width}-${level}-ask.png`);
        const right = mode === 'right';
        if (q.kind === 'choice') {
          const best = q.options.findIndex(o => o.call === 'best');
          const i = right ? best : (best + 1) % q.options.length;
          await click({ js: `[...document.querySelectorAll('[role=radio]')].filter(e=>e.getBoundingClientRect().width>0)[${i}]` });
        }
        if (q.kind === 'check')
          for (let i = 0; i < q.rows.length; i++) {
            if (Boolean(q.rows[i].why) === right)
              await click({ js: `[...document.querySelectorAll('[role=checkbox]')][${i}]` });
          }
        if (q.kind === 'order') {
          const order = q.shown.map((_, i) => i);
          if (!right)
            order.reverse();
          for (const o of order) {
            await click(by(q.items[o].text));
          }
        }
        if (q.kind === 'rota') {
          const sol = right ? q.solution : [...q.solution].reverse();
          for (let i = 0; i < sol.length; i++) {
            for (let k = 0; k < 2; k++) {
              await click(by(`${q.people[i]}, ${q.days[sol[i]]}:`, true));
            }
          }
        }
        let film;
        if (q.kind === 'hazard') {
          const skip = !right && missed;
          if (!skip) {
            await click(by('Play'));
            const began = Date.now();
            if (right) {
              await p.sleep((q.from + 0.3) * 1000 - (Date.now() - began));
              await click(by('Danger'));
              if (level === 1) await p.shot(out + `${given}-${width}-moving.png`);
            }
            missed = true;
            for (let i = 0; i < 140 && !(await p.js(`Boolean(${by('Watch it again').js})`)); i++) await p.sleep(100);
          } else await click(by('Show me the answer'));
          film = { presses: right ? [q.from + 0.3] : [], skipped: skip };
          await p.sleep(250);
          check(tag + ' shows the first sign', await p.js(`[...document.querySelectorAll('[role=img][aria-label]')].some(e=>e.getAttribute('aria-label')===${JSON.stringify(q.reveal.says)}&&e.getBoundingClientRect().width>200&&e.querySelector('svg'))`), q.id);
        }
        const none = q.kind === 'check' && q.level === 3 && q.rows.every(r => Boolean(r.why) !== right);
        if (!film) await click(by(none ? 'It all matches' : 'Check'));
        await p.sleep(200);
        const f = G.explain(q, film ? film : q.kind === 'choice' ? { choice: right ? q.options.findIndex(o => o.call === 'best') : (q.options.findIndex(o => o.call === 'best') + 1) % q.options.length } : q.kind === 'check' ? { rows: q.rows.flatMap((r, i) => Boolean(r.why) === right ? [i] : []) } : q.kind === 'order' ? { order: right ? q.items.map((_, i) => i) : q.items.map((_, i) => i).reverse() } : { days: right ? q.solution : [...q.solution].reverse() });
        check(`${tag} verdict`, await p.js(`document.body.innerText.includes(${JSON.stringify(f.title)})`), f.title);
        check(`${tag} right`, f.right === right, q.id);
        if (f.reveal)
          check(tag + ' shows the part', await p.js(`[...document.querySelectorAll('[role=img][aria-label]')].some(e=>e.getAttribute('aria-label')===${JSON.stringify(f.reveal.says)}&&e.getBoundingClientRect().width>200)`), q.id);
        check(`${tag} says why`, await p.js(`document.body.innerText.includes(${JSON.stringify([...f.notes, ...f.method][0])})`), [...f.notes, ...f.method][0]);
        for (const [name, js] of [['fits', wide], ['targets', small], ['not cut off', clipped]]) {
          const r = await p.js(js);
          check(`${tag} ${q.kind} answer ${name}`, !r.length, q.id + JSON.stringify(r));
        }
        if (n === 0 && level !== 2)
          await p.shot(out + `${given}-${width}-${level}-${mode}.png`);
        const m = round.answer(rec, right, f.call);
        rec = m.record;
        const last = round.results.length >= round.length;
        await click(by(last ? 'Finish' : 'Next'));
        await p.sleep(150);
      }
      const end = round.ending ?? G.roundUp(round.results, g, mock);
      check(tag + ' ends', await p.js(`document.body.innerText.includes(${JSON.stringify(end.title)})`), end.title);
      if (round.ending)
        check(tag + ' says how it came out', await p.js(`document.body.innerText.includes(${JSON.stringify(end.text)})&&document.body.innerText.includes('Another story')`), end.text);
      if (mock)
        check(tag + ' says what would pass', await p.js(`document.body.innerText.includes(${JSON.stringify(G.roundUp(round.results, g, true).text)})`));
      if (!isGame(g))
        check(tag + ' says it is done', await p.js(`document.body.innerText.includes(${JSON.stringify(finished[g].text)})`));
      await p.sleep(100);
      const saved = await p.js(`localStorage.getItem('gc-games')`);
      check(tag + ' saved the same', JSON.stringify(G.cleanGames(JSON.parse(saved || 'null'))) === JSON.stringify(rec), `${saved} / ${JSON.stringify(rec)}`.slice(0, 300));
      // Every day's together: a game can start before midnight and end after it.
      check(tag + ' counted', await p.js(`Object.values(JSON.parse(localStorage.getItem('gc-stats')||'{}').counts||{}).reduce((sum,day)=>sum+day,0)`) === n);
      if (level === 1 && mode === 'wrong')
        await p.shot(out + `${given}-${width}-end.png`);
      check(tag + ' errors', p.errors.length === 0, p.errors.slice(0, 2).join(' || '));
      await p.close();
    }
  }
}
console.log('passed', ok, 'failed', bad.length);
bad.slice(0, 14).forEach(x => console.log(' -', x));
b.close();
setTimeout(() => process.exit(), 300);
