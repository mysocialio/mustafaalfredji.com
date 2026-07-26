// @ts-check
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

/**
 * Astro configuration for mustafaalfredji.com.
 *
 * - `output: 'static'` — every route is prerendered to HTML at build time and
 *   served by Cloudflare Workers Static Assets. No server runtime, so there is
 *   no adapter and no `/_image` endpoint to worry about: `astro:assets` runs
 *   Sharp during the build instead.
 * - `site` drives canonical URLs, Open Graph URLs, and the generated sitemap,
 *   so it must stay in sync with the deployed domain.
 */
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://mustafaalfredji.com',
  output: 'static',
  integrations: [react(), sitemap()],
  server: {
    host: true,
    port: 4321,
  },
  vite: {
    // Cast: @tailwindcss/vite ships types against a different bundled Vite
    // version than Astro's, so the Plugin interfaces are nominally
    // incompatible while runtime-compatible.
    plugins: [/** @type {any} */ (tailwindcss())],
    // `motion` uses React hooks. Without deduping React and bundling motion
    // through the same graph, Astro externalizes it for SSR and resolves a
    // second React instance, leaving the hooks dispatcher null.
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
    ssr: {
      noExternal: ['motion'],
    },
  },
});
