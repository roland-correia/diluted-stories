// @ts-check
import { defineConfig } from 'astro/config';
import { preloadScripts } from './tools/build/preload-scripts.mjs';

// The site is served from dilutedstories.com/projects/good-call/, so every URL
// has to sit under that base path. Internal links go through href() in
// src/lib/paths.ts so they never hard-code it. Addresses that have changed are looked after
// by src/pages/[...old].astro.
export default defineConfig({
  site: 'https://dilutedstories.com',
  base: '/projects/good-call',
  trailingSlash: 'always',
  // The development toolbar sits over the bottom of the screen, where the flashcard
  // buttons are. It only ever appears in `npm run dev`, never on the live site.
  devToolbar: { enabled: false },
  integrations: [preloadScripts()],
  build: {
    // One small stylesheet per page: inline it so there is no render-blocking request.
    inlineStylesheets: 'always',
  },
});
