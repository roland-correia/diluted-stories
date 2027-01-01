// Draws the picture that shows when a Good Call link is shared in a message or a post: one for
// each space, and one for everything else. Its colours, drawings and words come from the site's own files.
//   node tools/share/make.mjs [folder]   (from apps/good-call)
// CHROME says where Chrome is, if it isn't in the usual place on a Mac.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { BUBBLE, MARK_BOX, MARK_STROKE, TICK } from '../../src/lib/logo.ts';
import { spaceArt } from '../../src/lib/space-art.ts';
import { mainSpaces, spaces } from '../../src/lib/spaces.ts';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const app = join(import.meta.dirname, '../..');
const out = process.argv[2] ?? join(app, 'public/share');
const font = readFileSync(join(app, 'node_modules/@fontsource-variable/lexend/files/lexend-latin-wght-normal.woff2')).toString('base64');
const GREEN = { back: '#0a7a57', ink: '#ffffff', light: '#2c9270', deep: '#086347' };

const mark = (tick) =>
  `<svg class="mark" viewBox="0 0 ${MARK_BOX} ${MARK_BOX}" fill="none" stroke-width="${MARK_STROKE}" stroke-linecap="round" stroke-linejoin="round"><path d="${BUBBLE}" stroke="currentColor"/><path d="${TICK}" stroke="${tick}"/></svg>`;
const drawing = (id) => `<svg class="drawing" viewBox="0 0 200 200">${spaceArt[id]}</svg>`;

const page = ({ back, ink, light, deep }, tick, body) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Lexend; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { position: relative; width: 1200px; height: 630px; overflow: hidden; padding: 64px 72px; background: ${back}; color: ${ink}; font-family: Lexend; }
.name { position: relative; display: flex; align-items: center; gap: 16px; font-size: 40px; font-weight: 700; letter-spacing: -0.02em; }
.mark { width: 60px; height: 60px; }
.words { position: absolute; left: 72px; bottom: 72px; }
h1 { font-weight: 800; letter-spacing: -0.03em; line-height: 1.05; }
.space h1 { font-size: 96px; }
.space .words { width: 640px; }
.space p { margin-top: 20px; width: 560px; font-size: 42px; line-height: 1.3; text-wrap: balance; }
.whole { white-space: nowrap; }
.space .back { position: absolute; right: -100px; bottom: -150px; width: 600px; height: 600px; border-radius: 50%; background: ${light}; }
.space .ring { position: absolute; left: 520px; top: -130px; width: 260px; height: 260px; border-radius: 50%; border: 44px solid ${deep}; }
.space .drawing { position: absolute; right: 72px; bottom: 72px; width: 400px; height: 400px; }
.all .ring { position: absolute; right: -110px; top: -170px; width: 400px; height: 400px; border-radius: 50%; border: 64px solid ${deep}; }
.all h1 { position: absolute; left: 72px; top: 196px; width: 940px; font-size: 92px; }
.all ul { position: absolute; left: 72px; right: 72px; bottom: 64px; display: grid; grid-template-columns: repeat(${mainSpaces.length}, 1fr); gap: 16px; list-style: none; padding: 0; }
.all li { aspect-ratio: 1; border-radius: 26px; display: grid; place-items: center; }
.all .drawing { width: 74%; height: 74%; }
</style><body class="${body.kind}"><i class="back"></i><i class="ring"></i><div class="name">${mark(tick)}Good Call</div>${body.html}</body>`;

const pictures = {
  'good-call': page(GREEN, '#7ff0c6', {
    kind: 'all',
    html: `<h1>Practise the call before it counts</h1><ul>${mainSpaces.map((space) => `<li style="background:${space.banner.back}">${drawing(space.id)}</li>`).join('')}</ul>`,
  }),
  ...Object.fromEntries(
    spaces.map((space) => [
      space.id,
      page(space.banner, space.banner.ink, { kind: 'space', html: `${drawing(space.id)}<div class="words"><h1>${space.name}</h1><p>${space.blurb.replace(/\S+-\S+/g, '<span class="whole">$&</span>')}</p></div>` }),
    ]),
  ),
};

mkdirSync(out, { recursive: true });
const temp = mkdtempSync(join(tmpdir(), 'good-call-share-'));
for (const [name, html] of Object.entries(pictures)) {
  const [from, shot] = [join(temp, `${name}.html`), join(temp, `${name}.png`)];
  writeFileSync(from, html);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', '--force-device-scale-factor=1', `--user-data-dir=${join(temp, 'profile')}`, '--window-size=1200,630', `--screenshot=${shot}`, `file://${from}`], { stdio: 'ignore', timeout: 30000 });
  const { size, width, height } = await sharp(shot).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(join(out, `${name}.png`));
  console.log(name, `${width}x${height}`, `${Math.round(size / 1024)} KB`);
}
rmSync(temp, { recursive: true, force: true });
