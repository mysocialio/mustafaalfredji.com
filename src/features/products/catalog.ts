/**
 * The catalog — the only file that knows about every product.
 *
 * The rule inherited from the social-growth spec: never present everything as
 * one offer. Strategy is Mustafa, AI social memory is MySocial, and digital
 * products exist so people can run the system alone. Each product lives in
 * its own folder and exports the same two things (PRODUCT, CARD); this file
 * only decides ordering and lookup.
 *
 * Elite Body Protocol is deliberately absent: it belongs to the
 * standards/performance lane and never mixes with the creator storefront.
 */
import { CARD as brandDoctrineCard, PRODUCT as brandDoctrine } from './brand-doctrine/content';
import { CARD as hookVaultCard, PRODUCT as hookVault } from './hook-vault/content';
import { CARD as shortFormSystemCard, PRODUCT as shortFormSystem } from './short-form-system/content';
import { CARD as socialMediaBlueprintCard, PRODUCT as socialMediaBlueprint } from './social-media-blueprint/content';
import { CARD as viralThreadsGptCard, PRODUCT as viralThreadsGpt } from './viral-threads-gpt/content';

/** Products on the /products storefront, in display order. */
export const STOREFRONT_PRODUCTS = [
  brandDoctrine,
  shortFormSystem,
  viralThreadsGpt,
  hookVault,
  socialMediaBlueprint,
] as const;

/** Cross-sell cards for the "other products" strip on each product page. */
export const CARDS = {
  brandDoctrine: brandDoctrineCard,
  hookVault: hookVaultCard,
  shortFormSystem: shortFormSystemCard,
  socialMediaBlueprint: socialMediaBlueprintCard,
  viralThreadsGpt: viralThreadsGptCard,
} as const;
