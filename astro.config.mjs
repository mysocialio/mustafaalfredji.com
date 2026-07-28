// @ts-check
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { agentsSummary } from '@nuasite/agent-summary';
import pageMarkdown from '@nuasite/llm-enhancements';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

import { loadBlogLastmodMap, serializeSitemapItem } from './src/lib/sitemap-dates.ts';

const blogLastmod = loadBlogLastmodMap();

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
  // Old service URLs, superseded by the offer architecture (2026-07).
  redirects: {
    '/personal-brand-strategy': '/social-growth',
    '/ai-transformation': '/ai',
  },
  integrations: [
    react(),
    mdx(),
    sitemap({
      serialize: item => serializeSitemapItem(item, blogLastmod),
    }),
    // LLM discovery layer. `pageMarkdown` emits a markdown mirror of every
    // page (`/blog/{slug}.md`), plus `/llms.txt` and `/.well-known/llm.md`,
    // and injects `<link rel="alternate" type="text/markdown">` into each
    // page. `agentsSummary` rewrites the `<page_summary>` block of the root
    // AGENTS.md with a JSONL catalog of every route; the build script copies
    // it into `public/` and `dist/` so it is served at /AGENTS.md.
    pageMarkdown({
      contentDir: 'src/content',
      includeStaticPages: true,
      includeFrontmatter: true,
      llmEndpoint: true,
      llmsTxt: true,
    }),
    agentsSummary(),
  ],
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
