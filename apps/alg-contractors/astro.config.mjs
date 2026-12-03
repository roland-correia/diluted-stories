// @ts-check
import { defineConfig } from 'astro/config';

// Served from dilutedstories.com/projects/alg-contractors/, so every URL has to
// sit under that base path. Internal links go through href() in src/lib/paths.ts
// so they never hard-code it. When the site moves to alg-contractors.co.uk,
// change `site` here, remove `base`, and set `concept: false` in src/data/site.ts.
export default defineConfig({
  site: 'https://dilutedstories.com',
  base: '/projects/alg-contractors',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: 'always',
  },
});
