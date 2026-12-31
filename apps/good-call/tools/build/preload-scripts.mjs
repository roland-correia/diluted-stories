// @ts-check
// Every page's scripts are small files that ask for one another, so a slow phone would fetch
// them one step at a time. After the site is built, this lists all of a page's scripts in its
// <head> (<link rel="modulepreload">), so the browser asks for them together. It adds nothing
// that the page wouldn't load anyway.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** The files a built script needs before it can run. Those it only might need, `import()`, are left out. */
export const needs = (/** @type {string} */ code) => [...code.matchAll(/(?:\bfrom|\bimport)\s*["']\.\/([\w.-]+\.js)["']/g)].map((match) => match[1]);

/**
 * A page with its scripts listed in its head.
 * @param {string} html
 * @param {(file: string) => string[]} needed what one script needs
 */
export function withPreloads(html, needed) {
  const own = [...html.matchAll(/<script type="module" src="([^"]+\/_astro\/)([^"]+)"/g)];
  if (own.length === 0) return html;
  const files = new Set(own.map((match) => match[2]));
  for (const file of files) for (const next of needed(file)) files.add(next);
  const links = [...files].map((file) => `<link rel="modulepreload" href="${own[0][1]}${file}">`).join('');
  return html.replace('</head>', () => `${links}</head>`);
}

/** @returns {import('astro').AstroIntegration} */
export const preloadScripts = () => ({
  name: 'preload-scripts',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      /** @type {Map<string, string[]>} */
      const known = new Map();
      for (const file of readdirSync(join(root, '_astro'))) if (file.endsWith('.js')) known.set(file, needs(readFileSync(join(root, '_astro', file), 'utf8')));
      let pages = 0;
      for (const file of /** @type {string[]} */ (readdirSync(root, { recursive: true }))) {
        if (basename(file) !== 'index.html' && basename(file) !== '404.html') continue;
        const html = readFileSync(join(root, file), 'utf8');
        const listed = withPreloads(html, (script) => known.get(script) ?? []);
        if (listed === html) continue;
        writeFileSync(join(root, file), listed);
        pages++;
      }
      logger.info(`${pages} pages ask for their scripts together.`);
    },
  },
});
