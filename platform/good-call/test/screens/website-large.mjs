// The website with the reader's own text size, from their browser or phone, at a half and twice as large,
// on phones: the words really are larger, no page is wider than the screen, and only a word too long for a
// whole line is broken (styles/large-text.css).
//   node test/screens/website-large.mjs
import { launch } from './browser.mjs';
import { split } from './words.mjs';
const paths = ['/', '/search/', '/profile/', '/about/', '/journey/', '/parents/', '/schools/', '/privacy/', '/accessibility/', '/spaces/relationships/', '/spaces/money/', '/spaces/money/library/', '/spaces/work/', '/spaces/work/games/', '/spaces/work/opportunities/', '/spaces/work/articles/', '/spaces/parenting/', '/spaces/skills/', '/spaces/skills/driving/learning/', '/games/theory/', '/games/signs/', '/articles/theory-test-free/', '/spaces/equality/', '/articles/is-this-job-real/', '/spaces/relationships/consent/touch/', '/games/numbers/', '/games/mix/'];
// [width, Aa's own size, the reader's text, reading text at least this large, the shortest word that may be broken]
const sizes = [
  [320, 'md', 1, 18, 11],
  [375, 'md', 1.25, 21, 13],
  [375, 'md', 1.5, 25, 13],
  [375, 'md', 2, 34, 13],
  [320, 'md', 2, 30, 10],
  [320, 'lg', 2, 30, 10],
];
let ok = 0;
const bad = [];
const check = (name, right, more = '') => {
  right ? ok++ : bad.push(`${name}${more ? ': ' + more : ''}`);
};
const b = await launch();
const jobs = sizes.flatMap((size) => paths.map((path) => [size, path]));
let next = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (next < jobs.length) {
      const [[width, size, text, least, long], path] = jobs[next++];
      const name = `${path} at ${width}, ${size}, x${text}`;
      const p = await b.page({ width, height: 690, dark: next % 2 === 0, text, settings: { size, space: 'roomy', motion: 'still' } });
      await p.go(path);
      await p.js(`document.querySelectorAll('details').forEach((d) => (d.open = true))`);
      await p.sleep(150);
      const px = await p.js(`parseFloat(getComputedStyle(document.body).fontSize)`);
      check(`${name}: reading text`, px >= least, `${px}px`);
      const wide = await p.js(`document.documentElement.scrollWidth`);
      check(`${name}: too wide`, wide <= width + 1, `${wide}px`);
      const words = (await p.js(split)).filter((word) => word.replace(/\W/g, '').length < long);
      check(`${name}: splits`, !words.length, words.slice(0, 8).join(' | '));
      check(`${name}: errors`, !p.errors.length, p.errors.slice(0, 2).join(' | '));
      await p.c('Page.close').catch(() => undefined);
    }
  }),
);
b.close();
console.log('passed', ok, 'failed', bad.length);
bad.forEach((line) => console.log(' -', line));
process.exitCode = bad.length ? 1 : 0;
setTimeout(() => process.exit(), 400);
