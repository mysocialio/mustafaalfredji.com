# How to make a digital product page

Every digital product lives in its own folder under `src/features/products/`.
A product folder is self-contained: its copy, its thumbnail, its page template
— and, when the time comes, the digital product itself. Nothing outside the
folder needs to change except one registry file and one route.

## The structure

```text
src/features/products/
├── catalog.ts                  # display order + cross-sell cards — the ONLY cross-product file
├── shared/
│   ├── ProductPage.astro       # the Gumroad-style checkout shell every product renders through
│   ├── types.ts                # ProductContent, ProductCard, BodySection contracts
│   └── links.ts                # every product URL, in one place
├── storefront/
│   ├── content.ts              # /products header copy + "beyond products" strip
│   └── ProductsPage.astro      # /products template — renders whatever the catalog lists
└── {product-slug}/             # one folder per product ← you create this
    ├── content.ts              # PRODUCT (full page copy) + CARD (cross-sell teaser)
    ├── thumbnail.svg           # 1600×900 cover in the house palette
    ├── Page.astro              # thin page shell: PRODUCT + cross-sell picks into the shared shell
    └── deliverable/            # (later) the digital product itself — files, prompts, exports
```

Rules that keep this modular:

- **A product folder never imports from another product folder.** Cross-sell
  cards come from `catalog.ts`; URLs come from `shared/links.ts`.
- **Every `content.ts` exports the same two names** — `PRODUCT` and `CARD` —
  typed by `shared/types.ts`. Uniform names mean you can copy a folder to
  start the next product.
- **Copy lives in `content.ts`, never in markup** (site-wide rule, see
  `src/features/README.md`).
- **The storefront reads the catalog.** Adding a product to `/products` is a
  one-line change in `catalog.ts`, not an edit to the storefront template.

## Adding a new product, step by step

Assume the product is "The Example System" at `/products/example-system`.

### 1. Register the URL

In `src/features/products/shared/links.ts`:

```ts
exampleSystem: '/products/example-system',
```

### 2. Create the folder and content

Create `src/features/products/example-system/`, then `content.ts`. Copy an
existing product's `content.ts` as the starting point — the shape is:

```ts
import { LINKS } from '../shared/links';
import type { ProductCard, ProductContent } from '../shared/types';
import thumbnail from './thumbnail.svg';

/** /products/example-system — copy for ... */
export const PRODUCT = {
  title: 'The Example System',
  description: '…',            // SEO description + storefront card text
  tagline: '…',                // the lede paragraph at the top of the body
  href: LINKS.exampleSystem,
  thumbnail,
  thumbnailAlt: '…',
  checkout: {
    // TODO: replace price and href with the live payment link before launch.
    price: '$99',
    cta: 'Get the System',
    href: '#',
    includes: ['…'],           // the "What you get" checklist in the buy box
    note: 'One-time payment · Instant digital access',
  },
  body: [ /* BodySection[]: paragraphs, headed lists, optional visual slots */ ],
} as const satisfies ProductContent;

export const CARD = {
  title: PRODUCT.title,
  description: '…',            // one-sentence teaser for cross-sell strips
  price: PRODUCT.checkout.price,
  href: PRODUCT.href,
  thumbnail,
} as const satisfies ProductCard;
```

Body sections support `heading`, `paragraphs`, `list` (items render as
"**lead** — text"), and `visual` — a named slot the page shell can fill with a
scoped-CSS graphic (see `viral-threads-gpt/Page.astro` for a working example,
and the motion-visuals skill for how to build one).

Copy conventions: typographic apostrophes (`’`), British spellings
(`organised`), short declaratives, and the standard section rhythm — cold-open
paragraphs, "What's inside" list, "How to use it", "Who it's for".

### 3. Draw the thumbnail

`thumbnail.svg`, 1600×900 viewBox, in the Quiet Sovereign palette the other
covers share:

| Role | Hex |
| :--- | :--- |
| Bone canvas | `#F5F1EA` |
| Clay mist cards | `#EDE7DC` (front card `#FBF8F3`) |
| Card strokes / quiet lines | `#CFC6BA` |
| Muted bars | `#B9AE9F` |
| Graphite text bars / strong stroke | `#3A3E44` / `#17191C` |
| Oxblood — ONE emphasis element | `#6B3E38` |
| Brass — numerals, threads, flourishes | `#A78450` |

One idea, drawn abstractly with cards/bars/lines; oxblood appears exactly
once; keep important content inside the central area (the cover crops to 2:1).

### 4. Create the page shell

`Page.astro` — pick two cross-sell cards from the catalog (never import
another product's folder directly):

```astro
---
import ProductPage from '../shared/ProductPage.astro';
import { CARDS } from '../catalog';
import { PRODUCT } from './content';

/** /products/example-system — checkout page for … */
---

<ProductPage product={PRODUCT} others={[CARDS.shortFormSystem, CARDS.hookVault]} />
```

Standalone-lane products (like Elite Body Protocol) pass `breadcrumb={null}`
and no `others`, so nothing routes fitness traffic into the creator
storefront.

### 5. Register in the catalog

In `src/features/products/catalog.ts`, import the new module and add it to:

- `STOREFRONT_PRODUCTS` — position = display order on `/products`
  (skip this for standalone-lane products that stay off the storefront);
- `CARDS` — so other products can cross-sell it.

### 6. Add the route

`src/pages/products/example-system.astro` — a thin wrapper, nothing else:

```astro
---
import ExampleSystemPage from '@/features/products/example-system/Page.astro';
---

<ExampleSystemPage />
```

### 7. Verify

`npm run build` must pass, then check `/products/example-system` and the
`/products` grid in the preview. Before launch, replace the checkout `href`
placeholder with the live payment link and drop the TODO comment.

## Where the actual product lives

When a product's deliverable is digital files (documents, prompt packs,
templates), keep the source of truth in the product's folder under
`deliverable/`. It ships through the payment platform, not the site build —
so nothing under `deliverable/` may be imported by site code.
