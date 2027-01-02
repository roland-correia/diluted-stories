// A school: an admin signs in, hides a group and makes a class; pupils join with its code, typed in
// different ways; a new code doesn't put anyone out; modules open in turn; a pupil comes back with a
// return code. It needs the API running with the made-up school (npm start), and tidies up after itself.
//   node test/screens/people.mjs <width> <d|l>
import { app } from './app.mjs';
import { SHOTS as out } from './browser.mjs';
import { readFileSync } from 'node:fs';
const pw = readFileSync(new URL('../../server/src/seed.ts', import.meta.url), 'utf8').match(/SEED_PASSWORD = '([^']*)'/)[1];
const width = +(process.argv[2] || 375), dark = process.argv[3] !== 'l';
let ok = 0;
const bad = [];
const check = (n, v, x = '') => {
  v ? ok++ : bad.push(n + (x !== '' ? ': ' + String(x).slice(0, 400) : ''));
};
const clipped = `[...document.querySelectorAll('div[dir=auto]')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&getComputedStyle(e).display!=='inline').map(e=>e.innerText.slice(0,40)).slice(0,3)`;
const a = await app();
const look = async (p, n) => {
  const o = await p.over();
  check(n + ' fits', !o.length, o.join(' | '));
  const c = await p.js(clipped);
  check(n + ' not cut off', !c.length, c.join('|'));
  const w = await p.js(`/\\bcourses?\\b|\\bepisodes?\\b|undefined|NaN|\\[object/i.exec(document.body.innerText)?.[0]||''`);
  check(n + ' words', !w, w);
};
const has = async (p, n, t) => check(n, await p.wait(() => p.has(t), 60), t + ' // ' + (await p.js('document.body.innerText')).slice(0, 250));
const field = async (p, label, v) => {
  await p.tap(`[aria-label=${JSON.stringify(label)}]`);
  await p.js(`document.querySelector('[aria-label=${JSON.stringify(label)}]').select?.()`);
  await p.type(v);
};
try {
  const t = await a.open({ width, dark, age: null, name: '' });
  await t.click('Staff');
  await t.sleep(300);
  await look(t, 'staff start');
  for (const x of ['I have an invitation', 'Register a school', 'I have a reset code', 'Sign in']) {
    await t.click(x);
    await t.sleep(150);
    await look(t, 'staff ' + x);
  }
  await field(t, 'Email', 'admin@example.org');
  await field(t, 'Password', pw);
  await t.click({ js: `[...document.querySelectorAll('[role=button]')].filter(e=>(e.innerText||'').trim()==='Sign in').at(-1)` });
  await has(t, 'staff home', 'New class');
  await t.sleep(400);
  await look(t, 'staff home');
  await t.shot(out + `staff-${width}.png`);
  await t.click('School', true);
  await has(t, 'school', 'Invite');
  await t.sleep(500);
  await look(t, 'school');
  await t.shot(out + `school-${width}.png`);
  const groups = await t.js(`[...document.querySelectorAll('[role=switch]')].map(e=>e.getAttribute('aria-label')||e.innerText)`);
  check('groups to switch', groups.length > 5, groups.length + ' ' + groups.slice(0, 4).join('|'));
  const g = groups.find(x => /Dating/.test(x));
  await t.click(g);
  await has(t, 'hides a group', 'Dating is hidden.');
  await t.click('‹ Classes');
  await has(t, 'back to classes', 'New class');
  const name = 'Test ' + Date.now().toString(36).slice(-5);
  await field(t, 'Class name', name);
  await t.click('Make the class');
  await has(t, 'class made', 'Pupils join in the app');
  await t.sleep(400);
  await look(t, 'class');
  const code = await t.js(`document.querySelector('[aria-label^="Class code"]').innerText.trim()`);
  check('a code', /^[A-Z0-9]{6}$/.test(code), code);
  const join = async (who, c, years = 14, d = dark) => {
    const p = await a.open({ width, dark: d, age: null, name: '' });
    await p.click('Join my class');
    await p.sleep(200);
    await field(p, 'Class code', c);
    await field(p, 'First name and initial', who);
    await p.born(years);
    await p.click('Join');
    return p;
  };
  // Everyone chooses a character once they are in.
  const choose = async (p, n) => {
    await has(p, n + ' chooses', 'Choose your character');
    await look(p, n + ' characters');
    await p.click({ js: `document.querySelectorAll('[role=radio]')[3]` });
    await p.click('Start');
  };
  const kids = await Promise.all([join('Ada K', code), join('Ben L', code.toLowerCase().replace(/^(...)/, '$1 ')), join('Cy M', code, 17)]);
  for (const [i, p] of kids.entries()) {
    await choose(p, 'pupil ' + i);
    await has(p, 'pupil ' + i + ' home', ['Ada', 'Ben', 'Cy'][i]);
    await p.sleep(500);
    await look(p, 'pupil home ' + i);
    check('pupil ' + i + ' sees no Parenting', !(await p.there('Raising a child?', true)));
    await p.click('Relationships', true);
    await p.sleep(300);
    check('pupil ' + i + ' dating hidden by school', !(await p.there('Dating')));
    await look(p, 'pupil space ' + i);
  }
  await t.click('Make a new code');
  await t.sleep(150);
  await t.click('Make a new code');
  await has(t, 'new code', 'New code made.');
  await t.sleep(300);
  const code2 = await t.js(`document.querySelector('[aria-label^="Class code"]').innerText.trim()`);
  check('code changed', code2 !== code);
  const late = await join('Dee N', code);
  await has(late, 'old code says so', 'Your teacher has made a new code');
  await field(late, 'Class code', code2);
  await late.click('Join');
  await choose(late, 'late pupil');
  await has(late, 'new code joins', 'Dee');
  const p = kids[0];
  await p.click('Touch.', true);
  await p.wait(() => p.there("Let's go"));
  await p.click("Let's go");
  let asked = 0;
  for (let i = 0; i < 30; i++) {
    await p.sleep(40);
    if (await p.there('Next') || await p.there('Try it')) {
      await p.click(await p.there('Next') ? 'Next' : 'Try it');
      continue;
    }
    if (await p.there('Make the call') || await p.there('Take a moment')) {
      await p.click({ js: `document.querySelectorAll('[role=radio]')[0]` });
      await p.wait(() => p.there('Make the call'), 120);
      await p.click('Make the call');
      await p.wait(() => p.there('Continue'), 40);
      asked++;
      await p.click('Continue');
      continue;
    }
    break;
  }
  check('old pupil still answers', asked === 4, asked);
  await p.sleep(1500);
  await t.click('‹ Classes');
  await t.click(name, true);
  await t.sleep(900);
  await has(t, 'teacher sees it', '1 of 4 finished');
  await look(t, 'class with pupils');
  await t.shot(out + `class-${width}.png`);
  // How questions went when they came back needs five pupils and two days (test/api.test.ts has the
  // sums), so the page is given a class where that has happened.
  check('nothing has come back yet', !(await t.has('When questions came back')));
  await t.js(`{const real=window.fetch;window.fetch=async(...a)=>{const r=await real(...a);if(!/\\/results$/.test(String(a[0]?.url??a[0])))return r;const body=await r.json();window.fetch=real;return new Response(JSON.stringify({...body,cameBack:{first:.4,now:.8}}),{status:r.status,headers:{'Content-Type':'application/json'}})}}`);
  await t.click('‹ Classes');
  await t.click(name, true);
  await has(t, 'what came back', 'When questions came back');
  check('now, and the first time', (await t.has('80% good calls')) && (await t.has('40% the first time')));
  await look(t, 'class with a recap');
  await t.shot(out + `class-recap-${width}.png`);
  await t.click({ js: `[...document.querySelectorAll('[role=button]')].find(e=>/^Open one at a time/.test((e.getAttribute('aria-label')||e.innerText).trim()))` });
  await has(t, 'one at a time', 'Opened.');
  await t.sleep(300);
  await look(t, 'releases');
  check('others held', await t.there('Open now'));
  await kids[1].boot();
  await kids[1].click('Relationships', true);
  await kids[1].sleep(400);
  // Only what can be read today is listed, and a line says more is coming.
  await has(kids[1], 'pupil is told more is coming', 'Your teacher will open more here.');
  const listed = (await kids[1].labels()).filter(l => /Not started|Done|%/.test(l));
  check('pupil sees only what is open', listed.length > 0 && !listed.some(l => /not open yet|locked/i.test(l)), listed.join('|'));
  await kids[1].shot(out + `locked-${width}.png`);
  await look(kids[1], 'locked');
  await t.click('Open every module');
  await has(t, 'all open', 'is open.');
  await t.click('Make a return code');
  await has(t, 'return code', 'It works once');
  const rc = await t.js(`document.querySelector('[aria-label^="Return code for"]').innerText.trim()`);
  const who = (await t.js(`document.querySelector('[aria-label^="Return code for"]').getAttribute('aria-label')`)).match(/for (\w+)/)[1];
  const back = await a.open({ width, dark, age: null, name: '' });
  await back.click('Join my class');
  await back.click("I've joined before");
  await field(back, 'Return code', rc);
  await back.click('Open my account');
  await choose(back, 'returning pupil');
  await has(back, 'comes back', who);
  await back.click('Profile');
  await back.click('Account');
  await back.sleep(300);
  await look(back, 'account');
  await back.click('Sign out');
  await has(back, 'warns', 'return code from your teacher');
  await back.click('Stay signed in');
  await back.close();
  await t.click('Delete the class');
  await t.sleep(200);
  await t.click('Delete the class');
  await t.sleep(900);
  check('class deleted', !(await t.has(name)));
  await t.click('School', true);
  await t.sleep(900);
  await t.click(g);
  await has(t, 'shows it again', 'Dating is shown.');
  await look(t, 'school again');
  await t.click('‹ Classes');
  await t.click('Open the modules');
  await t.sleep(500);
  await look(t, 'preview');
  check('preview has spaces', await t.has('Spaces'));
  check('preview way back', await t.there('Back to classes'));
  await t.click('Back to classes');
  await t.click('Safeguarding').catch(() => { });
  await t.sleep(300);
  await look(t, 'safeguarding');
  for (const q of [t, ...kids, late]) {
    const e = q.errors.filter(x => !/401|404|409|410|Failed to load/.test(x));
    check('no errors', !e.length, e.join(' | '));
  }
}
catch (e) {
  bad.push('stopped: ' + e.message.slice(0, 500));
}
console.log('passed', ok, 'failed', bad.length);
bad.slice(0, 30).forEach(x => console.log(' -', x));
a.close();
