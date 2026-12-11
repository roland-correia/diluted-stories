// Lets plain Node load the website's own modules (apps/good-call/src/lib), so the
// platform builds its content from the same code the website does, not a copy:
//
// - `astro:content` is Astro's, and only the website's build can use it. The modules
//   here never call it (the scenarios are read from their YAML files instead), so an
//   empty stand-in is enough.
// - `import.meta.env` is Vite's. It is replaced with the values the website is
//   built with: its base path, and a normal build (no drafts).
// - JSON files are imported the way Vite imports them, as their contents.
//
// Import this first, then import the website's modules with `await import(...)`.

import { registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ENV = JSON.stringify({ BASE_URL: '/projects/good-call/', DEV: false, PUBLIC_SHOW_DRAFTS: 'false' });

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'astro:content') return { url: 'gc-stub:astro-content', shortCircuit: true };
    // The website imports its own files without an extension, as Vite allows.
    if (/^\.{1,2}\//.test(specifier) && !/\.[a-z]+$/i.test(specifier)) {
      try {
        return nextResolve(`${specifier}.ts`, context);
      } catch {
        // Not a TypeScript file: resolve it as written.
      }
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url === 'gc-stub:astro-content') {
      return { format: 'module', source: 'export const getCollection = async () => [];', shortCircuit: true };
    }
    if (url.endsWith('.json') && url.startsWith('file:')) {
      return { format: 'module', source: `export default ${readFileSync(fileURLToPath(url), 'utf8')};`, shortCircuit: true };
    }
    const result = nextLoad(url, context);
    if (url.includes('/apps/good-call/src/') && result.source && /import\.meta\.env/.test(String(result.source))) {
      return { ...result, source: String(result.source).replace(/import\.meta\.env/g, `(${ENV})`) };
    }
    return result;
  },
});
