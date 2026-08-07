import type { ImageMetadata } from 'astro';

/**
 * The module contract every product folder fulfils: `content.ts` exports a
 * `PRODUCT` (full page content) and a `CARD` (compact cross-sell card), both
 * carrying their own thumbnail so consumers never reach into another
 * product's folder. See docs/how-to-make-a-digital-product-page.md.
 */

/** A prose block on a product page: optional heading, paragraphs, list. */
export type BodySection = {
  readonly heading?: string;
  readonly paragraphs?: readonly string[];
  /** List items render as "lead — text", with the lead emphasised. */
  readonly list?: readonly { lead?: string; text: string }[];
  /**
   * Question/answer pairs rendered after the section's prose — and emitted
   * as FAQPage structured data by the page shell.
   */
  readonly faq?: readonly { readonly question: string; readonly answer: string }[];
  /** A quiet arrow link rendered after the section's content. */
  readonly link?: { readonly href: string; readonly label: string };
  /**
   * Name of a slot the page shell fills with a graphic (see the
   * motion-visuals skill). Rendered after the section's prose.
   */
  readonly visual?: string;
};

/** The buy box: one price, one action, the receipt of what's included. */
export type ProductCheckout = {
  readonly price: string;
  /**
   * The price as a number, with its ISO currency. Optional because display
   * alone doesn't need it — but Offer structured data and ad-conversion
   * values do, so sellable products should set both.
   */
  readonly amount?: number;
  readonly currency?: string;
  readonly cta: string;
  readonly href: string;
  readonly includes: readonly string[];
  readonly note: string;
  /** Rendered as a quiet line under the buy button, e.g. a refund promise. */
  readonly guarantee?: string;
};

/** Everything a product page renders, in one object. */
export type ProductContent = {
  readonly title: string;
  readonly description: string;
  readonly tagline: string;
  /**
   * What kind of product the meta bar announces, e.g. "Custom GPT".
   * Defaults to "Digital download" — only set it when that would mislead.
   */
  readonly kind?: string;
  /** The product's own URL — used by the storefront card. */
  readonly href: string;
  readonly thumbnail: ImageMetadata;
  readonly thumbnailAlt: string;
  readonly checkout: ProductCheckout;
  readonly body: readonly BodySection[];
};

/** Compact card for cross-sell strips and anywhere else a teaser is needed. */
export type ProductCard = {
  readonly title: string;
  readonly description: string;
  readonly price: string;
  readonly href: string;
  readonly thumbnail: ImageMetadata;
};
