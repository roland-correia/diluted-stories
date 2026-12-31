// Every page of the built website, at three sizes, in light and dark and with the largest text: no errors,
// nothing wider than the screen, nothing cut off and no words run together.
import { launch } from './browser.mjs';
import { readdirSync, statSync, readFileSync } from 'node:fs';
const dist = new URL('../../../../apps/good-call/dist', import.meta.url).pathname;
const pages = [];
const walk = (d, r) => {
  for (const f of readdirSync(d)) {
    const p = d + '/' + f;
    if (statSync(p).isDirectory())
      walk(p, r + f + '/');
    else if (f === 'index.html' && !/http-equiv="refresh"|data-moved/.test(readFileSync(p, 'utf8')))
      pages.push(r);
  }
};
walk(dist, '/');
const b = await launch();
let bad = 0;
const modes = [{ width: 320, dark: false, settings: { size: 'lg', space: 'roomy' } }, { width: 375, dark: true }, { width: 1100, height: 850, dark: false }];
// The words themselves, not the drawings: a banner's character runs past its edge on purpose.
const probe = `(()=>{const out=[];const words=e=>{const found=[];const walk=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);while(walk.nextNode()){const n=walk.currentNode;if(!n.data.trim()||n.parentElement.closest('.visually-hidden,[aria-hidden=true]')||n.parentElement.getBoundingClientRect().width<=1)continue;const range=document.createRange();range.selectNodeContents(n);found.push(...range.getClientRects())}return found};const w=window.WIDTH;if(document.documentElement.scrollWidth>w)out.push('page wider by '+(document.documentElement.scrollWidth-w));
for(const e of document.querySelectorAll('h1,h2,h3,a,button,b,small,label,p,li,section')){const r=e.getBoundingClientRect();if(!r.width||!r.height||!e.checkVisibility({checkOpacity:true}))continue;const s=getComputedStyle(e);if(s.position==='absolute'&&r.width<=1)continue;if(e.closest('.visually-hidden,.tabs,.wm,[aria-hidden=true]'))continue;
if(r.right>w+1&&!e.closest('.tabs,.scroll-x,table'))out.push('off right: '+e.tagName+' '+e.textContent.trim().slice(0,30));if(s.overflow!=='visible'&&s.display!=='inline'&&words(e).some(x=>x.left<r.left-1||x.right>r.right+1))out.push('clipped: '+e.tagName+' '+e.textContent.trim().slice(0,30))}
for(const e of document.querySelectorAll('main b,main a,main strong,main em')){const t=e.previousSibling;if(t&&t.nodeType===3&&/[\\w,;:]$/.test(t.data)&&/^\\w/.test(e.textContent)&&getComputedStyle(e).display==='inline')out.push('words run together: '+t.data.slice(-12)+e.textContent.slice(0,12))}
for(const e of document.querySelectorAll('main li,main p,main dd')){const s=getComputedStyle(e);if(!/flex/.test(s.display)||s.flexDirection!=='row')continue;const text=[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim());const inner=[...e.children].some(c=>c.textContent.trim()&&!c.matches('svg,[aria-hidden=true],.visually-hidden'));if(text&&inner)out.push('a sentence split into columns: '+e.textContent.trim().slice(0,40))}
return [...new Set(out)].slice(0,4)})()`;
await Promise.all(modes.map(async (m) => {
  const lanes = 2;
  await Promise.all([...Array(lanes)].map(async (_, k) => {
    const p = await b.page(m);
    p.sleep = ms => new Promise(r => setTimeout(r, Math.min(ms, 60)));
    for (let i = k; i < pages.length; i += lanes) {
      p.errors.length = 0;
      await p.go(pages[i]);
      const o = await p.js(probe);
      if (o.length || p.errors.length) {
        bad++;
        if (bad < 40)
          console.log(m.width, pages[i], o, p.errors.slice(0, 2));
      }
    }
  }));
}));
b.close();
console.log('passed', pages.length * modes.length - bad, 'failed', bad);
setTimeout(() => process.exit(), 300);
