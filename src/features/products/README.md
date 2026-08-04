# Products feature

One folder per product; each folder owns its copy (`content.ts`), its
thumbnail, its page shell (`Page.astro`) — and later the deliverable itself.
`shared/` holds the checkout shell and contracts, `storefront/` renders
`/products`, and `catalog.ts` is the only file that knows about every product.

This deliberately deviates from the standard `assets/components/lib/pages`
feature layout (`src/features/README.md`): products are added, retired and
repriced independently, so the folder boundary follows the product, not the
file type.

Full guide: `docs/how-to-make-a-digital-product-page.md`.
