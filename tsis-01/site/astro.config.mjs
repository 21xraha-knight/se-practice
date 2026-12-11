// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // `site` is set once the real hosting address is known (not before deployment).
  trailingSlash: 'ignore',
  // The separate About page was merged into Home. These static redirect pages keep any
  // old /{lang}/about/ link working (Astro writes an HTML page with a meta refresh).
  redirects: {
    '/kk/about': '/kk/',
    '/ru/about': '/ru/',
    '/en/about': '/en/',
  },
});
