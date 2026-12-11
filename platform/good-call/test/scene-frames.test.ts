import { test } from 'node:test';
import assert from 'node:assert/strict';
import { frameAt, MOTIONS, type Motion, type Props } from '../client/src/scene-frames.ts';

// The website's scenes move with CSS (apps/good-call/src/styles/global.css), and the
// app's with client/src/scene-frames.ts. These numbers are what a browser
// (Chrome) computed for that CSS: each animation paused at a moment, then its
// opacity and transform matrix read back. The app must land on the same values.
//
// Each row: [milliseconds, opacity, "a b c d e f"], the matrix without its origin.

type Row = [number, number, string];

const browser: Record<string, { motion: Motion; delay: number; props: Props; rows: Row[] }> = {
  twinkle: {
    motion: 'twinkle', delay: 0, props: { cx: 50, cy: 40 },
    rows: [[0, 1, '1 0 0 1 0 0'], [700, 0.7247, '0.882 0 0 0.882 0 0'], [1600, 0.3, '0.7 0 0 0.7 0 0'], [2900, 0.9499, '0.9785 0 0 0.9785 0 0'], [4100, 0.5753, '0.818 0 0 0.818 0 0'], [5300, 0.4425, '0.7611 0 0 0.7611 0 0'], [9500, 0.9947, '0.9977 0 0 0.9977 0 0'], [13000, 0.9782, '0.9907 0 0 0.9907 0 0'], [20000, 0.65, '0.85 0 0 0.85 0 0'], [31000, 0.5049, '0.7878 0 0 0.7878 0 0']],
  },
  'twinkle, 1.5s late': {
    motion: 'twinkle', delay: 1.5, props: { cx: 80, cy: 40 },
    rows: [[0, 1, 'none'], [700, 1, 'none'], [1600, 0.9947, '0.9977 0 0 0.9977 0 0'], [2900, 0.3218, '0.7093 0 0 0.7093 0 0'], [4100, 0.7951, '0.9122 0 0 0.9122 0 0'], [9500, 0.3, '0.7 0 0 0.7 0 0'], [13000, 0.3501, '0.7215 0 0 0.7215 0 0'], [20000, 0.7247, '0.882 0 0 0.882 0 0']],
  },
  'glow, from opacity 0.8': {
    motion: 'glow', delay: 0, props: { opacity: 0.8 },
    rows: [[0, 0.8, 'none'], [700, 0.7361, 'none'], [1600, 0.5704, 'none'], [2900, 0.6536, 'none'], [4100, 0.7988, 'none'], [5300, 0.6139, 'none'], [9500, 0.5823, 'none'], [13000, 0.675, 'none'], [20000, 0.8, 'none']],
  },
  'screen, from opacity 0.85': {
    motion: 'screen', delay: 0, props: { opacity: 0.85 },
    rows: [[0, 0.85, 'none'], [700, 0.8011, 'none'], [1600, 0.631, 'none'], [2900, 0.5655, 'none'], [4100, 0.769, 'none'], [5300, 0.8414, 'none'], [9500, 0.8255, 'none'], [13000, 0.5745, 'none'], [31000, 0.7504, 'none']],
  },
  'tile, 0.5s late': {
    motion: 'tile', delay: 0.5, props: {},
    rows: [[0, 1, 'none'], [700, 0.9747, 'none'], [1600, 0.5561, 'none'], [2900, 1, 'none'], [4100, 0.55, 'none'], [9500, 0.775, 'none'], [13000, 0.8385, 'none'], [20000, 0.9419, 'none'], [31000, 0.7115, 'none']],
  },
  drift: {
    motion: 'drift', delay: 0, props: {},
    rows: [[0, 1, '1 0 0 1 0 0'], [700, 1, '1 0 0 1 -4.8 0'], [1600, 1, '1 0 0 1 -10.9714 0'], [4100, 1, '1 0 0 1 -28.1143 0'], [9500, 1, '1 0 0 1 -65.1429 0'], [13000, 1, '1 0 0 1 -89.1429 0'], [20000, 1, '1 0 0 1 -41.1429 0'], [31000, 1, '1 0 0 1 -20.5714 0']],
  },
  'drift-slow': {
    motion: 'drift-slow', delay: 0, props: {},
    rows: [[0, 1, '1 0 0 1 0 0'], [700, 1, '1 0 0 1 0.0698 0'], [2900, 1, '1 0 0 1 1.2565 0'], [5300, 1, '1 0 0 1 4.33 0'], [9500, 1, '1 0 0 1 13.1472 0'], [13000, 1, '1 0 0 1 20.1545 0'], [20000, 1, '1 0 0 1 23.4131 0'], [31000, 1, '1 0 0 1 3.8455 0'], [47000, 1, '1 0 0 1 16.457 0']],
  },
  steam: {
    motion: 'steam', delay: 0, props: {},
    rows: [[0, 0, '1 0 0 1 0 4'], [700, 0.6412, '1 0 0 1 0 2.6547'], [1600, 0.8986, '1 0 0 1 0 -2.6877'], [2900, 0.006, '1 0 0 1 0 -7.9744'], [4100, 0.9864, '1 0 0 1 0 0.6385'], [5300, 0.3143, '1 0 0 1 0 -6.6547'], [9500, 0.3588, '1 0 0 1 0 3.3264'], [13000, 0.9439, '1 0 0 1 0 1.2187'], [20000, 0.595, '1 0 0 1 0 -5.2187']],
  },
  sway: {
    motion: 'sway', delay: 0, props: {},
    rows: [[0, 1, '0.9976 -0.0698 0.0698 0.9976 0 0'], [700, 1, '0.9979 -0.0643 0.0643 0.9979 0 0'], [2900, 1, '0.9998 0.0189 -0.0189 0.9998 0 0'], [5300, 1, '0.9976 0.0688 -0.0688 0.9976 0 0'], [9500, 1, '0.9978 -0.067 0.067 0.9978 0 0'], [13000, 1, '0.9997 0.0235 -0.0235 0.9997 0 0'], [31000, 1, '0.9983 -0.0584 0.0584 0.9983 0 0']],
  },
  tick: {
    motion: 'tick', delay: 0, props: {},
    rows: [[0, 1, '1 0 0 1 0 0'], [700, 1, '0.9973 0.0732 -0.0732 0.9973 0 0'], [5300, 1, '0.8499 0.527 -0.527 0.8499 0 0'], [13000, 1, '0.2079 0.9781 -0.9781 0.2079 0 0'], [20000, 1, '-0.5 0.866 -0.866 -0.5 0 0'], [31000, 1, '-0.9945 -0.1045 0.1045 -0.9945 0 0'], [47000, 1, '0.2079 -0.9781 0.9781 0.2079 0 0']],
  },
  // From the club scene itself (Respect First, "Dressed for the night").
  sweep: {
    motion: 'sweep', delay: 0, props: {},
    rows: [[0, 1, '0.978148 -0.207912 0.207912 0.978148 0 0'], [1000, 1, '0.981838 -0.189721 0.189721 0.981838 0 0'], [2500, 1, '0.996063 -0.0886452 0.0886452 0.996063 0 0'], [3500, 1, '0.999848 0.0174524 -0.0174524 0.999848 0 0'], [6000, 1, '0.974619 0.223871 -0.223871 0.974619 0 0'], [8000, 1, '0.974619 0.223871 -0.223871 0.974619 0 0'], [11000, 1, '0.999289 -0.0377039 0.0377039 0.999289 0 0']],
  },
  'sweep-2': {
    motion: 'sweep-2', delay: 0, props: {},
    rows: [[0, 1, '0.970296 0.241922 -0.241922 0.970296 0 0'], [1000, 1, '0.972921 0.23114 -0.23114 0.972921 0 0'], [2500, 1, '0.985307 0.170794 -0.170794 0.985307 0 0'], [3500, 1, '0.994831 0.101549 -0.101549 0.994831 0 0'], [6000, 1, '0.994569 -0.104075 0.104075 0.994569 0 0'], [8000, 1, '0.980395 -0.197044 0.197044 0.980395 0 0'], [11000, 1, '0.986677 -0.162692 0.162692 0.986677 0 0']],
  },
};

/** The app's transform as a matrix, leaving out its pivot, as the browser reports it. */
function matrix(transform: string | undefined): number[] | 'none' {
  if (transform === undefined) return 'none';
  const rotate = /^rotate\(([-\d.e]+) [-\d.]+ [-\d.]+\)$/.exec(transform);
  if (rotate) {
    const r = (Number(rotate[1]) * Math.PI) / 180;
    return [Math.cos(r), Math.sin(r), -Math.sin(r), Math.cos(r), 0, 0];
  }
  const scale = /^translate\([-\d.]+ [-\d.]+\) scale\(([-\d.e]+)\) translate\([-\d.]+ [-\d.]+\)$/.exec(transform);
  if (scale) return [Number(scale[1]), 0, 0, Number(scale[1]), 0, 0];
  const translate = /^translate\(([-\d.e]+) ([-\d.e]+)\)$/.exec(transform);
  if (translate) return [1, 0, 0, 1, Number(translate[1]), Number(translate[2])];
  throw new Error(`Unexpected transform ${transform}`);
}

for (const [name, { motion, delay, props, rows }] of Object.entries(browser)) {
  test(`a scene's ${name} moves as the website's CSS does`, () => {
    for (const [ms, opacity, expected] of rows) {
      const frame = frameAt(motion, ms / 1000, delay, props);
      const label = `${name} at ${ms} ms`;
      const own = typeof props.opacity === 'number' ? props.opacity : 1;
      assert.ok(Math.abs((frame.opacity ?? own) - opacity) < 0.002, `${label}: opacity ${frame.opacity} is not ${opacity}`);
      const got = matrix(frame.transform);
      if (expected === 'none') {
        assert.ok(got === 'none' || got.every((v, i) => Math.abs(v - [1, 0, 0, 1, 0, 0][i]) < 0.002), `${label}: should not move yet`);
        continue;
      }
      assert.notEqual(got, 'none', `${label}: should have a transform`);
      const want = expected.split(' ').map(Number);
      (got as number[]).forEach((v, i) => assert.ok(Math.abs(v - want[i]) < 0.002, `${label}: matrix ${got} is not ${want}`));
    }
  });
}

test('every motion turns about the same point as on the website', () => {
  const pivot = (motion: Motion, props: Props = {}) => / ([-\d.]+ [-\d.]+)\)$/.exec(frameAt(motion, 1, 0, props).transform ?? '')?.[1];
  // transform-origin in global.css: sweep 60px 0, sweep-2 300px 0, sway 80px 0, tick 300px 44px.
  assert.equal(pivot('sweep'), '60 0');
  assert.equal(pivot('sweep-2'), '300 0');
  assert.equal(pivot('sway'), '80 0');
  assert.equal(pivot('tick'), '300 44');
  // A twinkle shrinks about its own centre (transform-box: fill-box).
  assert.match(frameAt('twinkle', 1, 0, { cx: 50, cy: 40 }).transform ?? '', /^translate\(50 40\) scale\([\d.]+\) translate\(-50 -40\)$/);
});

test('the browser numbers cover every motion the app knows', () => {
  const covered = new Set(Object.values(browser).map((b) => b.motion));
  assert.deepEqual(MOTIONS.filter((m) => !covered.has(m)), []);
});
