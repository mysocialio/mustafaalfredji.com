# mustafaalfredji.com

Personal site. A fully static Astro build served from Cloudflare Workers Static
Assets, running the same architecture as our production web apps: a tokenized
design system, feature-driven source layout, layout-owned SEO, and a single
analytics init path.

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

| Script | What it does |
| :--- | :--- |
| `npm run dev` | Dev server on `http://localhost:4321`. |
| `npm run build` | Prerenders every route to `dist/`, plus the sitemap. |
| `npm run preview` | Serves the built output locally. |
| `npm run typecheck` | `astro check` — must be clean before committing. |
| `npm run deploy` | Builds, then publishes `dist/` with Wrangler. |

## Project structure

```text
.
├── astro.config.mjs      # site URL, static output, integrations, Vite tweaks
├── wrangler.toml         # assets-only Worker — no server runtime
├── tsconfig.json         # strict, noUncheckedIndexedAccess, @/* → src/*
├── public/               # favicon, robots.txt — copied verbatim
└── src/
    ├── design-system/    # tokens, base, primitives  (see its README)
    ├── styles/global.css # the only stylesheet entry point
    ├── layouts/          # BaseLayout — owns <html> and <head>
    ├── components/
    │   ├── analytics/    # PostHog boot script
    │   ├── layout/       # site-wide chrome
    │   ├── seo/          # every meta tag, in one place
    │   └── ui/           # typed wrappers over design-system primitives
    ├── features/         # one folder per domain  (see its README)
    ├── lib/              # site config, SEO helpers, analytics client
    ├── pages/            # thin route wrappers only
    └── env.d.ts          # typed PUBLIC_* environment contract
```

Two nested READMEs carry the detailed rules: `src/design-system/README.md` for
styling, `src/features/README.md` for where code belongs.

## The conventions that matter

**One stylesheet entry.** Only `BaseLayout.astro` imports CSS. Everything else
gets tokens, primitives, and Tailwind for free.

**Tokens are the source of truth.** `--ma-*` tokens are defined once and bridged
into Tailwind through `@theme`, so `var(--ma-text-muted)` and `text-ma-muted`
can never drift apart.

**Routes are thin.** A file in `src/pages/` maps a URL to a feature page and
does nothing else. Page composition lives in `src/features/{feature}/pages/`.

**Copy lives in `content.ts`.** Every user-facing string sits in its feature's
`lib/content.ts` as an `as const` object, never inline in markup.

**SEO is not per-page work.** `Seo.astro` renders the title, description,
canonical, Open Graph, Twitter card, and JSON-LD from props. Pages supply
intent; they never hand-write meta tags.

**Analytics is declared, not inferred.** PostHog initializes in exactly one
place, autocapture is off, and every custom event must be added to
`src/lib/analytics/events.ts` before it can be sent. With
`PUBLIC_POSTHOG_KEY` unset the `posthog-js` chunk is never downloaded.

**Islands must earn hydration.** Pages are static HTML. React and `motion` are
available for genuinely interactive pieces, loaded with the narrowest client
directive that works.

## Environment

Every variable is `PUBLIC_*` and inlined at build time — see `.env.example`.
There is no server runtime, so there are no secrets and no runtime config. When
adding a variable, update `.env.example` and `src/env.d.ts` together.

## Deploying

```bash
npm run deploy
```

`wrangler.toml` declares an assets-only Worker: no `main`, so Cloudflare serves
`dist/` straight from the edge and unmatched paths render `404.html` with a
real 404 status. Because `PUBLIC_*` values are baked in at build time, set them
in the build environment rather than in `[vars]`.
