# mustafaalfredji.com

Personal site. A fully static Astro build served from Cloudflare Workers Static
Assets, running the same architecture as our production web apps: a tokenized
design system, feature-driven source layout, layout-owned SEO, a typed
analytics catalog, and first-class LLM discovery.

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

| Script | What it does |
| :--- | :--- |
| `npm run dev` | Dev server on `http://localhost:4321`. |
| `npm run build` | Validates, prerenders every route to `dist/`, then copies `AGENTS.md` into the deploy. |
| `npm run preview` | Serves the built output locally. |
| `npm run typecheck` | `astro check` — must be clean before committing. |
| `npm run validate` | Pre-build checks for frontmatter, links, alt text, and site assets. |
| `npm run blog:registry` | Regenerates `.cursor/blog-registry.txt` for agent authoring. |
| `npm run deploy` | Builds, then publishes `dist/` with Wrangler. |

## Project structure

```text
.
├── astro.config.mjs      # site URL, static output, MDX, sitemap, LLM integrations
├── wrangler.toml         # assets-only Worker — no server runtime
├── tsconfig.json         # strict, noUncheckedIndexedAccess, @/* → src/*
├── scripts/              # validate-site + blog registry generators
├── public/               # favicon, robots.txt, served AGENTS.md
└── src/
    ├── content.config.ts # blog collection schema (Content Layer API)
    ├── content/blog/     # {slug}/index.mdx + colocated hero
    ├── consts/           # hubs + intents (the taxonomy)
    ├── design-system/    # tokens, base, primitives, prose
    ├── styles/global.css # the only stylesheet entry point
    ├── layouts/          # BaseLayout + BlogLayout
    ├── components/
    │   ├── analytics/    # PostHog boot script
    │   ├── layout/       # site-wide chrome
    │   ├── mdx/          # Callout, Steps, StatGrid, Figure
    │   ├── seo/          # every meta tag, in one place
    │   └── ui/           # typed wrappers over design-system primitives
    ├── features/         # one folder per domain
    ├── lib/              # site config, SEO helpers, analytics client
    ├── pages/            # thin route wrappers only
    └── env.d.ts          # typed PUBLIC_* environment contract
```

Nested READMEs carry the detailed rules: `src/design-system/README.md` for
styling, `src/features/README.md` for where code belongs.

## The conventions that matter

**One stylesheet entry.** Only `BaseLayout.astro` imports CSS. Everything else
gets tokens, primitives, and Tailwind for free.

**Tokens are the source of truth.** `--ma-*` tokens are defined once and bridged
into Tailwind through `@theme`, so `var(--ma-text-muted)` and `text-ma-muted`
can never drift apart.

**Routes are thin.** A file in `src/pages/` maps a URL to a feature page and
does nothing else. Page composition lives in `src/features/{feature}/pages/`.

**Copy lives in `content.ts` (or MDX frontmatter).** Marketing page strings sit
in feature `lib/content.ts` as `as const` objects. Blog posts own their copy in
`src/content/blog/{slug}/index.mdx`.

**SEO is not per-page work.** `Seo.astro` renders the title, description,
canonical, Open Graph, Twitter card, and JSON-LD from props. Pages supply
intent; they never hand-write meta tags.

**Analytics is declared, not inferred.** PostHog initializes in exactly one
place, autocapture is off, and every custom event must be added to
`src/lib/analytics/events.ts` before it can be sent. With
`PUBLIC_POSTHOG_KEY` unset the `posthog-js` chunk is never downloaded.

**Meta Pixel is consent-gated.** Set `PUBLIC_META_PIXEL_ID` to enable it. The
pixel only loads after the visitor allows measurement; consent is stored
client-side (`localStorage` + cookie) because the site has no server runtime.
`AdvertisingMeasurementControl` is ready for a future privacy page.

**Islands must earn hydration.** Pages are static HTML. React and `motion` are
available for genuinely interactive pieces, loaded with the narrowest client
directive that works.

## Blog

Posts live at `src/content/blog/{slug}/index.mdx` with the hero image beside
them. The schema in `src/content.config.ts` requires at least one hub from
`src/consts/hubs.ts` and an intent from `src/consts/intents.ts`.

| Route | Purpose |
| :--- | :--- |
| `/blog/` | Index (paginated; page 2+ at `/blog/page/N/`) |
| `/blog/{slug}/` | Individual post |
| `/blog/hub/{hub}/` | Hub archive |
| `/rss.xml` | Feed of published posts |

Every post emits `BlogPosting` + `BreadcrumbList` JSON-LD. Optional
`quickAnswers` frontmatter renders as a visible FAQ and `FAQPage` schema.
`<Steps schema="…">` in MDX optionally emits `HowTo`.

Authoring with an agent: read `.cursor/rules/blog-writing.mdc`, keep the
registry current with `npm run blog:registry`, and let `npm run validate`
catch broken links before the build.

## LLM discovery

At build time the site also emits machine-readable twins of every page:

| Artifact | URL |
| :--- | :--- |
| Markdown mirrors | `/blog/{slug}.md`, `/index.md`, … |
| Discovery index | `/llms.txt` |
| Full endpoint map | `/.well-known/llm.md` |
| Route catalog | `/AGENTS.md` |

`robots.txt` explicitly welcomes AI crawlers and points at the sitemap and
`llms.txt`.

## Environment

Two kinds of variable, and the difference matters — see `.env.example`.

`PUBLIC_*` values are inlined into the browser bundle at build time, so set
them in the build environment.

Everything else is a **server secret** read at request time by `/api/apply`
(`RESEND_API_KEY`, `APPLY_FROM_EMAIL`, `META_CONVERSIONS_API_TOKEN`). These
live in Cloudflare via `wrangler secret put`, never in the repo. Read them
through `serverEnv()` in `src/lib/server-env.ts` — never as
`import.meta.env.SECRET_NAME`, which Vite inlines at build time and which
silently deletes the surrounding code as dead code. That file explains the
failure in full.

When adding a variable, update `.env.example` and `src/env.d.ts` together.

## Deploying

```bash
npm run deploy
```

Almost every route is still prerendered and served straight from the edge.
`@astrojs/cloudflare` exists for exactly one route — `POST /api/apply`, which
opts out with a literal `export const prerender = false` — because it holds the
Resend key and the Meta CAPI token.

`wrangler.toml` deliberately has no `main`: the adapter injects its own
entrypoint and the `ASSETS` binding during the build. Prerendered output lands
in `dist/client/`, which is what `[assets] directory` points at.

New to the deploy, or setting it up again? **`docs/deployment-and-launch.md`**
is the checklist, including what is still outstanding.
