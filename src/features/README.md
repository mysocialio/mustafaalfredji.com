# Feature folders

Feature-driven layout for the site. Each domain keeps its UI, copy, and helpers
together, and `src/pages/` stays thin so Astro's file-based routing only wires
URLs to pages.

## Standard structure

```text
src/features/{feature}/
├── assets/      # Images owned by this feature, processed by astro:assets
├── components/  # Feature-specific UI (.astro, plus .tsx islands)
├── lib/         # Build-time helpers: copy, validation, path builders
└── pages/       # Full page templates consumed by route wrappers
```

Not every feature needs every folder — create them when there is something to
put in them.

## Route wrappers

A route file does one thing: name the URL.

```astro
---
import HomePage from '@/features/home/pages/HomePage.astro';
---

<HomePage />
```

## Where code belongs

| Concern | Home |
| :--- | :--- |
| Reusable visual language (tokens, primitives) | `src/design-system/` |
| Generic UI wrappers (`Button`, `Card`, `Section`) | `src/components/ui/` |
| Site-wide chrome (footer, future nav) | `src/components/layout/` |
| Head-level concerns (SEO, analytics boot) | `src/components/seo/`, `src/components/analytics/` |
| Site-wide helpers (site config, SEO helpers, analytics client) | `src/lib/` |
| Anything only one page needs | `src/features/{feature}/` |

Page copy always lives in `features/{feature}/lib/content.ts` as an `as const`
object, never inline in markup. That keeps wording reviewable in one place and
lets components stay purely structural.

## Current features

| Feature | Route |
| :--- | :--- |
| `home` | `/` |
| `blog` | `/blog/`, `/blog/{slug}/`, `/blog/hub/{hub}/`, `/blog/page/{n}/` |
| `not-found` | `/404` |

Blog *content* lives in `src/content/blog/`, not under the feature folder. The
feature owns queries, related-post scoring, reading time, and the page
templates that render that content.
