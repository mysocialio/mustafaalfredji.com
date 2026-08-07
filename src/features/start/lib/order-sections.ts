/**
 * Channel scent → which offer opens the page.
 *
 * One storefront that reorders itself, rather than four websites. The `?src=`
 * keys are a contract with the link-in-bio URLs already in the wild — add keys
 * freely, but do not rename or remove them.
 *
 * Every section appears in every order. Only the sequence changes: an offer
 * that is wrong for this visitor still belongs on the page, just lower.
 */

export type SectionId = 'featured' | 'elite' | 'shop' | 'mysocial' | 'session' | 'ai';

/**
 * The default: whatever is being featured, then the flagship personal product,
 * then the products a viral post can convert the same day, then software,
 * then the offers that need a conversation.
 */
export const DEFAULT_ORDER: readonly SectionId[] = [
  'featured',
  'elite',
  'shop',
  'mysocial',
  'session',
  'ai',
];

const SRC_TO_ORDER: Record<string, readonly SectionId[]> = {
  // Creator traffic — already sold on the topic, closest to buying.
  threads: ['featured', 'shop', 'mysocial', 'session', 'elite', 'ai'],
  creator: ['featured', 'shop', 'mysocial', 'session', 'elite', 'ai'],

  // Identity-led audiences: the standards audience is the biggest one, and
  // Elite Standard is what it came for.
  ig: ['featured', 'elite', 'shop', 'mysocial', 'session', 'ai'],
  tiktok: ['featured', 'elite', 'shop', 'mysocial', 'session', 'ai'],

  // Professional traffic — the rare high-value visitor. Lead with the offers
  // that need a person, and surface the AI ladder early.
  linkedin: ['session', 'ai', 'mysocial', 'featured', 'shop', 'elite'],
  founder: ['session', 'ai', 'mysocial', 'featured', 'shop', 'elite'],
  call: ['session', 'ai', 'featured', 'shop', 'mysocial', 'elite'],

  // Already inside the product — show the software, then the tools around it.
  mysocial: ['mysocial', 'featured', 'shop', 'session', 'ai', 'elite'],
};

/** Unknown or missing `src` keeps the default store order. */
export function orderSections(src: string | null | undefined): readonly SectionId[] {
  const key = src?.trim().toLowerCase() ?? '';
  return SRC_TO_ORDER[key] ?? DEFAULT_ORDER;
}
