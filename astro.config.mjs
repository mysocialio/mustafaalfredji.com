// @ts-check
import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { agentsSummary } from '@nuasite/agent-summary';
import pageMarkdown from '@nuasite/llm-enhancements';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

import { loadBlogLastmodMap, serializeSitemapItem } from './src/lib/sitemap-dates.ts';

const blogLastmod = loadBlogLastmodMap();
const viteCacheDirectory =
  process.env.npm_lifecycle_event === 'dev'
    ? 'node_modules/.vite-dev'
    : 'node_modules/.vite-build';

/**
 * Astro configuration for mustafaalfredji.com.
 *
 * - `output: 'static'` — every route is still prerendered to HTML at build time
 *   and served by Cloudflare Workers Static Assets. `astro:assets` runs Sharp
 *   during the build, so there is no runtime `/_image` endpoint.
 * - The Cloudflare adapter exists for exactly one route: `/api/apply` opts out
 *   with `export const prerender = false`. That is the application form's
 *   endpoint, which has to run on a server because it holds the Meta
 *   Conversions API token and the Resend key — neither can ship to a browser.
 *   Every other page remains prerendered and is served straight from the edge
 *   without invoking the Worker.
 * - `site` drives canonical URLs, Open Graph URLs, and the generated sitemap,
 *   so it must stay in sync with the deployed domain.
 */
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://mustafaalfredji.com',
  output: 'static',
  adapter: cloudflare({
    // Sharp already ran at build time for the prerendered pages; the Worker
    // has no native binary for it, so never route images through the runtime.
    imageService: 'passthrough',
  }),
  // Old service URLs, superseded by the offer architecture (2026-07).
  redirects: {
    '/personal-brand-strategy': '/social-growth',
    '/ai-transformation': '/ai',
    // Product slug rename (2026-08).
    '/products/viral-threads-gpt': '/products/threads-growth-system',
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
    // `astro dev` and `astro build` can run at the same time while the site is
    // being iterated. Giving them separate optimizer caches prevents a build
    // re-optimization from deleting the live dev server's Cloudflare entry.
    cacheDir: viteCacheDirectory,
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
    // These packages are consumed through several deep imports by Astro and
    // React islands. Keeping them out of Vite's transient dep cache prevents
    // long-running dev sessions from retaining URLs for chunks that were
    // replaced during a re-optimization.
    optimizeDeps: {
      exclude: [
        '@astrojs/cloudflare/entrypoints/server',
        'framer-motion',
        'react-icons',
        'react-icons/fa6',
        'react-icons/fi',
        'react-icons/ri',
        'react-icons/si',
      ],
    },
    ssr: {
      // Bundle React-aware dependencies into Astro's SSR graph so every
      // island resolves the same React dispatcher during development.
      noExternal: ['framer-motion', 'react-icons'],
      optimizeDeps: {
        exclude: [
          '@astrojs/cloudflare/entrypoints/server',
          'framer-motion',
          'react-icons',
          'react-icons/fa6',
          'react-icons/fi',
          'react-icons/ri',
          'react-icons/si',
        ],
      },
    },
  },
});
