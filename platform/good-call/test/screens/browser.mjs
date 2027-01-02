// Drives Chrome with real taps and typing, through its own debugging protocol, so the checks in
// this folder need no packages. CHROME says where Chrome is, if it isn't in the usual place on a Mac.
// Pictures are only taken when SHOTS names a folder for them.

import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export const SHOTS = process.env.SHOTS ? process.env.SHOTS.replace(/\/?$/, '/') : '';
/** The built website, served. */
export const BASE = process.env.BASE || 'http://localhost:4342/projects/good-call';
export async function launch() {
  const dir = mkdtempSync(join(tmpdir(), 'good-call-'));
  const p = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  // However this ends, the browser it opened goes too.
  process.on('exit', () => p.kill());
  for (const signal of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.once(signal, () => process.exit(1));
  const ws = await new Promise(r => {
    let b = '';
    p.stderr.on('data', d => {
      b += d;
      const m = /ws:\/\/\S+/.exec(b);
      m && r(m[0]);
    });
  });
  const s = new WebSocket(ws);
  await new Promise(r => s.onopen = r);
  let id = 0;
  const wait = new Map(), subs = [];
  s.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id) {
      const w = wait.get(m.id);
      wait.delete(m.id);
      m.error ? w[1](new Error(m.error.message)) : w[0](m.result);
    }
    else
      subs.forEach(f => f(m));
  };
  const send = (method, params = {}, sessionId) => new Promise((a, b) => {
    wait.set(++id, [a, b]);
    s.send(JSON.stringify({ id, method, params, sessionId }));
  });
  return {
    close() {
      s.close();
      p.kill();
      setTimeout(() => {
        try {
          rmSync(dir, { recursive: true, force: true });
        }
        catch { }
      }, 300);
    },
    async page({ width = 375, height = 812, dark = true, age = 'adult', name = 'Sam', settings = {}, reduced = false, text = 1 } = {}) {
      const { browserContextId } = await send('Target.createBrowserContext');
      const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      const c = (m, p) => send(m, p, sessionId);
      const errors = [], requests = [];
      subs.push(m => {
        if (m.sessionId !== sessionId)
          return;
        if (m.method === 'Runtime.exceptionThrown')
          errors.push(m.params.exceptionDetails.exception?.description?.slice(0, 200) || m.params.exceptionDetails.text);
        if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error')
          errors.push(m.params.args.map(a => a.value || a.description).join(' '));
        if (m.method === 'Network.requestWillBeSent')
          requests.push(m.params.request.url);
        if (m.method === 'Network.responseReceived' && m.params.response.status >= 400)
          errors.push(m.params.response.status + ' ' + m.params.response.url);
      });
      await c('Page.enable');
      await c('Runtime.enable');
      await c('Network.enable');
      await c('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: width < 700 });
      await c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }, { name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] });
      // The reader's own text size, from the browser's settings.
      if (text !== 1)
        await c('Page.setFontSizes', { fontSizes: { standard: Math.round(16 * text), fixed: Math.round(13 * text) } });
      // A phone's page grows its own window when something is too wide, so checks compare with the size asked for.
      await c('Page.addScriptToEvaluateOnNewDocument', { source: `window.WIDTH=${width}` });
      if (age !== null)
        await c('Page.addScriptToEvaluateOnNewDocument', { source: `if(location.protocol!=='about:'&&!localStorage.getItem('gc-profile')){localStorage.setItem('gc-profile',${JSON.stringify(JSON.stringify({ character: { name, cast: 'braids', background: 0 }, age }))});${Object.keys(settings).length ? `localStorage.setItem('gc-settings',${JSON.stringify(JSON.stringify(settings))})` : ''}}` });
      const P = {
        c, errors, requests, sleep: ms => new Promise(r => setTimeout(r, ms)),
        async go(path) {
          const load = new Promise(r => {
            const f = m => {
              if (m.sessionId === sessionId && m.method === 'Page.loadEventFired') {
                subs.splice(subs.indexOf(f), 1);
                r();
              }
            };
            subs.push(f);
          });
          await c('Page.navigate', { url: /^(http|file)/.test(path) ? path : BASE + path, referrer: BASE + '/' });
          let tm;
          await Promise.race([load, new Promise(r => tm = setTimeout(() => {
              console.log('no load event', path);
              r();
            }, 8000))]);
          clearTimeout(tm);
          await P.sleep(400);
        },
        async js(e) {
          const r = await c('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true });
          if (r.exceptionDetails)
            throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
          return r.result.value;
        },
        async tap(sel) {
          const q = typeof sel === 'string' ? `document.querySelector(${JSON.stringify(sel)})` : sel.js;
          const look = () => P.js(`(()=>{const e=${q};if(!e)return null;e.scrollIntoView({block:'center',behavior:'instant'});const r=e.getBoundingClientRect();const x=r.x+r.width/2,y=r.y+r.height/2;const h=document.elementFromPoint(x,y);return{x,y,w:r.width,h:r.height,hit:!!h&&(e===h||e.contains(h)||h.contains(e))}})()`);
          // On a busy computer a page can still be drawing, or gliding to where it is going, or have
          // something closing on top of it: give it two seconds to be there, in the clear and standing
          // still, as a person would.
          let b = await look();
          for (let i = 0, was = null; i < 20 && !(b && b.w && b.hit && was && Math.abs(b.x - was.x) < 1 && Math.abs(b.y - was.y) < 1); i++) {
            was = b;
            await P.sleep(b && b.w && b.hit ? 30 : 100);
            b = await look();
          }
          if (!b || !b.w)
            throw new Error('cannot tap ' + (sel.js || sel));
          if (!b.hit)
            throw new Error('covered ' + (sel.js || sel));
          for (const type of ['mousePressed', 'mouseReleased']) {
            await c('Input.dispatchMouseEvent', { type, x: b.x, y: b.y, button: 'left', clickCount: 1 });
          }
          await P.sleep(180);
          return b;
        },
        async type(t) {
          await c('Input.insertText', { text: t });
          await P.sleep(80);
        },
        async key(k) {
          for (const type of ['keyDown', 'keyUp']) {
            await c('Input.dispatchKeyEvent', { type, key: k, code: k, windowsVirtualKeyCode: { Tab: 9, Enter: 13, Escape: 27 }[k] });
          }
          await P.sleep(80);
        },
        async shot(file, full) {
          if (!SHOTS) return;
          const o = { format: 'png' };
          if (full) {
            const h = await P.js('document.documentElement.scrollHeight');
            o.captureBeyondViewport = true;
            o.clip = { x: 0, y: 0, width, height: Math.min(h, full === true ? 4000 : full), scale: 1 };
          }
          const r = await c('Page.captureScreenshot', o);
          writeFileSync(file, Buffer.from(r.data, 'base64'));
        },
        close: () => send('Target.closeTarget', { targetId })
      };
      return P;
    }
  };
}
