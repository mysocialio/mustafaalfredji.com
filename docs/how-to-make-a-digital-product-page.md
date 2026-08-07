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
scoped-CSS graphic (see `threads-growth-system/Page.astro` for a working example,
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
templates), the source of truth is the product's local `deliverable/` folder
plus the uploaded R2 object. Two hard rules:

- **`deliverable/` is gitignored.** This repository is public; committing a
  paid product publishes it for free. The folder exists only on the machines
  that author it.
- **Nothing under `deliverable/` may be imported by site code.** It ships
  through the fulfillment pipeline below, never through the site build.

## Selling and fulfillment

The site fulfils its own sales: Stripe hosts checkout, the Worker verifies
and delivers. No database — the Stripe Checkout session ID is the license,
and the fulfillment email is the buyer's permanent copy of it.

The flow:

1. Buy button → Stripe Payment Link (`checkout.href` in `content.ts`).
2. Stripe redirects to `/products/{slug}/thanks?session_id={CHECKOUT_SESSION_ID}`.
3. The thanks page (shared shell: `shared/ThankYouPage.astro`) pockets the
   session ID, scrubs it from the URL, and points Download at
   `GET /api/download?session_id=…`.
4. `/api/download` verifies the session against Stripe (paid + a price in
   the `FULFILLMENT` map in `src/features/products/api/stripe.ts`) and
   delivers per the entry's `delivery` kind: `r2` streams a zip from the
   private `PRODUCT_FILES` bucket; `redirect` 302s to a private env-held URL
   (unlisted GPTs — the thanks page uses `mode="access"` and the email says
   "access" instead of "download").
5. `POST /api/stripe-webhook` (`checkout.session.completed`) emails the
   buyer their permanent thanks-page link via Resend. Non-2xx on failure so
   Stripe retries.

### Adding a sellable product

1. Author the deliverable under `{product}/deliverable/` (gitignored).
2. Add a packaging entry in `scripts/package-deliverable.ts`, run
   `npm run package:products -- {slug}`, and upload the zip with the printed
   `wrangler r2 object put` command.
3. Add a `FULFILLMENT` entry in `src/features/products/api/stripe.ts` and
   its price env key in `src/lib/server-env.ts` + `.env.example`.
4. Add the thanks route: `src/pages/products/{slug}/thanks.astro` wrapping
   `ThankYouPage`.
5. Stripe dashboard (test mode first, then live):
   - Product + one-time Price. Copy the `price_…` ID into the env/secret.
   - Payment Link from that price; set the confirmation to **redirect** to
     `https://mustafaalfredji.com/products/{slug}/thanks?session_id={CHECKOUT_SESSION_ID}`.
   - Webhook endpoint `https://mustafaalfredji.com/api/stripe-webhook` for
     `checkout.session.completed` (+ `checkout.session.async_payment_succeeded`);
     copy the signing secret.
6. Secrets: `wrangler secret put STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET`
   / `STRIPE_PRICE_{PRODUCT}`. Locally, test-mode values go in `.env` and
   `stripe listen --forward-to localhost:4321/api/stripe-webhook` supplies
   the webhook secret.
7. Paste the live Payment Link into `checkout.href` and drop the TODO.

### Lifetime updates

Re-package and re-upload to the same R2 key. Every existing buyer link (the
session-ID URL from their email) now serves the new bytes. No deploy needed.

### Known trade-offs (v1)

- Refunded sessions can still download (`payment_status` stays `paid`) —
  acceptable alongside the 30-day guarantee.
- Meta InitiateCheckout/Purchase undercount versus Stripe (consent gating);
  the Stripe dashboard is the source of truth for conversion math.
