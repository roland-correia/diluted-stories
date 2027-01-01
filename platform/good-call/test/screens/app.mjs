// The app's web version, driven by real taps.
import { launch } from './browser.mjs';
const R = '[role=button],button,[role=radio],[role=checkbox],[role=tab],[role=switch],[role=link]';
export const by = (l, starts) => ({ js: `[...document.querySelectorAll('${R}')].filter(e=>e.getBoundingClientRect().width>0).findLast(e=>{const l=(e.getAttribute('aria-label')||e.innerText||'').trim();return ${starts ? `l.startsWith(${JSON.stringify(l)})` : `l===${JSON.stringify(l)}`}})` });
/** A space as Home says it: Parenting has a line of its own, under the others. */
export const door = (name) => (name === 'Parenting' ? 'Raising a child? Parenting' : name);
export async function app() {
  const b = await launch();
  return {
    close: () => {
      b.close();
      setTimeout(() => process.exit(), 300);
    },
    async open({ width = 375, height = width < 360 ? 690 : 812, dark = true, age = 'adult', name = 'Sam', settings = {}, me = {}, store = {}, reduced = false, text = 1, profile } = {}) {
      const p = await b.page({ width, height, dark, age: null, reduced, text });
      const items = { 'gc-settings': settings, ...store };
      if (age)
        items['gc-profile'] = profile ?? { mode: 'trial', ageBand: age };
      if (name)
        items['gc-me'] = { version: 1, character: { name, cast: 'braids', background: 0 }, customised: true, saved: [], plans: [], mixes: [], ...me };
      await p.c('Page.addScriptToEvaluateOnNewDocument', { source: `if(location.protocol!=='about:'&&!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');const s=${JSON.stringify(items)};for(const k in s)localStorage.setItem(k,JSON.stringify(s[k]))}` });
      p.click = async (l, starts) => {
        const s = typeof l === 'string' ? by(l, starts) : l;
        for (let i = 0; i < 50; i++) {
          try {
            return await p.tap(s);
          }
          catch (e) {
            if (i === 49)
              throw e;
            await p.sleep(100);
          }
        }
      };
      /** Types a date of birth that makes someone this old today. */
      p.born = async years => {
        const parts = { Day: '1', Month: '1', Year: String(new Date().getFullYear() - years) };
        for (const [part, value] of Object.entries(parts)) {
          await p.tap(`input[aria-label="${part} you were born"]`);
          await p.js('document.activeElement.select()');
          await p.type(value);
        }
      };
      p.there = (l, s) => p.js(`Boolean(${by(l, s).js})`);
      p.has = t => p.js(`document.body.innerText.includes(${JSON.stringify(t)})`);
      p.wait = async (f, n = 100) => {
        for (let i = 0; i < n; i++) {
          if (await f())
            return true;
          await p.sleep(100);
        }
        return false;
      };
      p.labels = () => p.js(`[...document.querySelectorAll('${R}')].filter(e=>e.getBoundingClientRect().width>0).map(e=>(e.getAttribute('aria-label')||e.innerText||'').trim())`);
      p.over = () => p.js(`(()=>{const w=window.WIDTH;const bad=[...document.querySelectorAll('div,span')].filter(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height||r.right<=w+1)return false;for(let a=e.parentElement;a;a=a.parentElement){const s=getComputedStyle(a);if(s.overflowX!=='visible'&&a.scrollWidth>=a.clientWidth&&a!==document.body&&a!==document.documentElement&&a.getBoundingClientRect().right<=w+1)return false}return true});return bad.slice(0,2).map(e=>e.innerText.slice(0,60)+' '+Math.round(e.getBoundingClientRect().right))})()`);
      p.boot = async (path = '') => {
        await p.go((process.env.APP || 'http://localhost:8081/') + path);
        await p.wait(() => p.js(`(()=>{const e=${age ? by('Settings').js : by('Start').js};if(!e)return false;const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!h&&(e===h||e.contains(h))})()`), 200);
      };
      await p.boot();
      return p;
    }
  };
}
