// @ts-check
import { defineConfig } from 'astro/config';

// Served from dilutedstories.com/projects/cafe-oporto/, so every URL has to sit
// under that base path. Internal links go through href() in src/lib/paths.ts so
// they never hard-code it. When the site moves to the café's own domain, change
// `site` here, remove `base`, and set `concept: false` in src/data/site.ts.
export default defineConfig({
  site: 'https://dilutedstories.com',
  base: '/projects/cafe-oporto',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: 'always',
  },
});
