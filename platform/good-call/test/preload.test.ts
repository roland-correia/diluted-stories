// The website's build step that has each page ask for all its scripts at once.

import { test } from 'node:test';
import assert from 'node:assert/strict';

const { needs, withPreloads } = await import(String(new URL('../../../apps/good-call/tools/build/preload-scripts.mjs', import.meta.url)));

test('it finds what a script needs, and not what it only might', () => {
  assert.deepEqual(needs('import{a as b}from"./store.x1.js";import"./toast.y2.js";const c=()=>import("./games.z3.js");export{b}from"./ages.w4.js"'), ['store.x1.js', 'toast.y2.js', 'ages.w4.js']);
});

test('every script is listed once, however they lead to each other', () => {
  const graph: Record<string, string[]> = { 'page.js': ['store.js', 'toast.js'], 'base.js': ['store.js'], 'store.js': ['ages.js'], 'ages.js': ['store.js'] };
  const page = '<html><head><title>x</title></head><body><script type="module" src="/p/_astro/page.js"></script><script type="module" src="/p/_astro/base.js"></script></body></html>';
  const out = withPreloads(page, (file: string) => graph[file] ?? []);
  assert.deepEqual([...out.matchAll(/modulepreload" href="([^"]+)"/g)].map((m: any) => m[1]), ['page', 'base', 'store', 'toast', 'ages'].map((n) => `/p/_astro/${n}.js`));
  assert.ok(out.indexOf('modulepreload') < out.indexOf('</head>'));
  assert.equal(withPreloads('<html><head></head></html>', () => []), '<html><head></head></html>', 'a page with none is left alone');
});
