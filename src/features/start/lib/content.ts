/**
 * /start — the fixed bio link.
 *
 * One URL, one storefront, one swappable featured slot, several clearly
 * separated revenue paths. The link never changes; `CAMPAIGN` decides which
 * offer opens the page.
 *
 * Three commercial jobs, three different visitors:
 *   1. Consumer attention from standards/identity content → Elite Standard.
 *   2. Creator attention from content/growth posts → digital products, MySocial.
 *   3. The rare founder → the session, private work, AI Transformation.
 *
 * They coexist; they do not get equal visual weight. Every card leads with the
 * outcome, and the brand name is the mechanism.
 */
import type { ImageMetadata } from 'astro';

import { PRODUCT as brandDoctrine } from '@/features/products/brand-doctrine/content';
import { PRODUCT as creatorGrowthStack } from '@/features/products/creator-growth-stack/content';
import { PRODUCT as hookVault } from '@/features/products/hook-vault/content';
import { PRODUCT as threadsGrowthSystem } from '@/features/products/threads-growth-system/content';
import { LINKS as PRODUCT_LINKS } from '@/features/products/shared/links';
import type { ProductContent } from '@/features/products/shared/types';
import { SITE } from '@/lib/site';
import profilePic from '../assets/profile-pic.jpg';

/** Shared profile asset for the storefront header. */
export const PROFILE_PIC = profilePic;

export const LINKS = {
  home: '/',
  about: '/about',
  apply: '/apply',
  ai: '/ai',
  products: PRODUCT_LINKS.products,
  mysocial: PRODUCT_LINKS.mysocial,
  eliteStandard: 'https://elitestandard.ai',
  instagram: SITE.sameAs.find(url => url.includes('instagram.com')) ?? SITE.sameAs[0]!,
  tiktok: SITE.sameAs.find(url => url.includes('tiktok.com')) ?? 'https://www.tiktok.com/@memusti',
  threads: SITE.sameAs.find(url => url.includes('threads.com')) ?? SITE.sameAs[0]!,
  linkedin: SITE.sameAs.find(url => url.includes('linkedin.com')) ?? SITE.sameAs[0]!,
} as const;

export const PAGE = {
  title: 'Start Here',
  description:
    'Products, software and private systems from Mustafa Alfredji. Creator systems you can buy today, Elite Standard, MySocial, and private strategy.',
} as const;

/**
 * A product is buyable only once a real Stripe Payment Link is pasted into its
 * `checkout.href`. Until then the storefront says "See what's inside" instead
 * of promising a purchase that dead-ends on a `#` button.
 */
function isBuyable(product: ProductContent): boolean {
  return product.checkout.href.startsWith('http');
}

export type SocialPlatform = 'instagram' | 'tiktok' | 'threads' | 'linkedin';

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
  /** Footer id. */
  dataCta: string;
  /**
   * Top-bar id. Declared separately rather than reusing the footer's: the same
   * channel in two places is two different decisions, and one id for both
   * would need a breakdown to tell them apart.
   */
  dataCtaTop: string;
};

/**
 * The channels worth cross-promoting from the top bar. LinkedIn is absent on
 * purpose — it stays in the footer, since the traffic this page is built for
 * does not come from there.
 */
export const CROSS_PROMOTE: readonly SocialPlatform[] = ['instagram', 'tiktok', 'threads'];

/**
 * The hero speaks to all three audiences at once — the standards reader, the
 * creator and the founder — because one bio link serves all of them. Keep it
 * small: routing cards before the products would bury the thing that monetises
 * a viral post fastest.
 */
export const PROFILE = {
  name: 'Mustafa Alfredji',
  headline: 'Build yourself. Build your audience. Build your business.',
  bio: 'Products, software and private systems from Mustafa Alfredji.',
  social: [
    {
      platform: 'instagram',
      label: 'Instagram',
      href: LINKS.instagram,
      dataCta: 'start-social-instagram',
      dataCtaTop: 'start-top-instagram',
    },
    {
      platform: 'tiktok',
      label: 'TikTok',
      href: LINKS.tiktok,
      dataCta: 'start-social-tiktok',
      dataCtaTop: 'start-top-tiktok',
    },
    {
      platform: 'threads',
      label: 'Threads',
      href: LINKS.threads,
      dataCta: 'start-social-threads',
      dataCtaTop: 'start-top-threads',
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      href: LINKS.linkedin,
      dataCta: 'start-social-linkedin',
      dataCtaTop: 'start-top-linkedin',
    },
  ] as const satisfies readonly SocialLink[],
} as const;

/** Proof appears once, in the header, and nowhere else on the page. */
export const PROOF_INLINE = ['24M+ quarterly views', '50K+ creators powered'] as const;

/* -------------------------------------------------------- featured campaign */

export type FeaturedCampaign = {
  /** The product name — the card's heading, and the thing being sold. */
  name: string;
  /** The outcome, sitting directly under the name. */
  headline: string;
  description: string;
  /** Platform mark shown on the thumbnail, when the product is tied to one. */
  brand?: SocialPlatform;
  /** Omitted for waitlists and other unpriced campaigns. */
  price?: string;
  priceNote?: string;
  cta: string;
  href: string;
  external?: boolean;
  dataCta: string;
  /** Condensed from the product's own checkout note and guarantee. */
  reassurance?: string;
  thumbnail?: ImageMetadata;
  thumbnailAlt?: string;
  /** Sent to the pixel when the campaign is a purchase. */
  amount?: number;
  currency?: string;
};

/**
 * Every campaign this slot can run. Swapping the featured offer is one line —
 * change `CAMPAIGN` below. The URL in every bio stays exactly the same.
 */
export const CAMPAIGNS = {
  threads: {
    name: threadsGrowthSystem.title,
    headline: 'Turn one rough idea into a Threads post built to spread.',
    description: 'Choose your goal. Get three hooks and a finished post in your voice.',
    brand: 'threads',
    price: threadsGrowthSystem.checkout.price,
    priceNote: 'once',
    cta: isBuyable(threadsGrowthSystem) ? 'Get the system' : 'See what’s inside',
    href: threadsGrowthSystem.href,
    dataCta: 'start-featured-threads',
    reassurance: 'Instant access · Works with ChatGPT · 30-day guarantee',
    thumbnail: threadsGrowthSystem.thumbnail,
    thumbnailAlt: threadsGrowthSystem.thumbnailAlt,
    amount: threadsGrowthSystem.checkout.amount,
    currency: threadsGrowthSystem.checkout.currency,
  },
  stack: {
    name: creatorGrowthStack.title,
    headline: 'Every creator system I sell, in one purchase.',
    description:
      'The Hook Vault earns the read, the Threads Growth System writes the post, the Brand Doctrine System makes both sound like you.',
    price: creatorGrowthStack.checkout.price,
    priceNote: '$257 separately',
    cta: isBuyable(creatorGrowthStack) ? 'Get the stack' : 'See what’s inside',
    href: creatorGrowthStack.href,
    dataCta: 'start-featured-stack',
    reassurance: 'Instant access to all three · 30-day guarantee',
    thumbnail: creatorGrowthStack.thumbnail,
    thumbnailAlt: creatorGrowthStack.thumbnailAlt,
    amount: creatorGrowthStack.checkout.amount,
    currency: creatorGrowthStack.checkout.currency,
  },
  elite: {
    name: 'Elite Standard',
    headline: 'Stop living randomly.',
    description:
      'Elite Standard turns your goals, standards and personal patterns into clear next moves — so you stop starting over whenever life gets difficult.',
    cta: 'Join the waitlist',
    href: LINKS.eliteStandard,
    external: true,
    dataCta: 'start-featured-elite',
    reassurance: 'Get first access.',
  },
  mysocial: {
    name: 'MySocial',
    headline: 'Make AI understand your social media.',
    description:
      'Connect your content, analytics, audience and ideas so ChatGPT and Claude stop starting from zero.',
    cta: 'Start with MySocial',
    href: LINKS.mysocial,
    external: true,
    dataCta: 'start-featured-mysocial',
    reassurance: 'Powering the social intelligence of 50K+ creators.',
  },
} as const satisfies Record<string, FeaturedCampaign>;

export type CampaignId = keyof typeof CAMPAIGNS;

/**
 * ── THE ONLY LINE TO CHANGE WHEN YOU SWITCH CAMPAIGNS ──
 * Whatever you are actively pushing goes here. Options: 'threads', 'stack',
 * 'elite', 'mysocial'.
 */
export const ACTIVE_CAMPAIGN: CampaignId = 'threads';

export const CAMPAIGN: FeaturedCampaign = CAMPAIGNS[ACTIVE_CAMPAIGN];

/** Labelled "Featured now", never "Start here" — it is not where everyone starts. */
export const CAMPAIGN_LABEL = 'Featured now';

/* -------------------------------------------------------- elite standard */

/**
 * The flagship personal product, directly under the featured slot. This is
 * where the standards and identity audience — the largest one — belongs.
 */
export const ELITE = {
  /** The name leads; the outcome sits under it. */
  name: 'Elite Standard',
  headline: 'Stop living randomly.',
  description:
    'Elite Standard turns your goals, standards and personal patterns into clear next moves — so you stop starting over whenever life gets difficult.',
  cta: 'Join the waitlist',
  href: LINKS.eliteStandard,
  dataCta: 'start-elite-waitlist',
  note: 'Get first access.',
} as const;

/* -------------------------------------------------------- creator products */

export type ShelfItem = {
  title: string;
  description: string;
  /** Compact "what's inside" line — bundles only, joined with " · ". */
  contents?: readonly string[];
  price: string;
  priceNote?: string;
  /** Shown under the price only when the note is a compare-at, not a fact. */
  savings?: string;
  href: string;
  cta: string;
  dataCta: string;
  /** The product's own checkout note — never hand-authored. */
  reassurance: string;
  thumbnail: ImageMetadata;
  thumbnailAlt: string;
  /** The bundle gets the visual weight; the rest are ordinary cards. */
  featured?: boolean;
  /** Small corner label — reserved for the highest-value offer. */
  badge?: string;
};

export const SHELF_SECTION = {
  kicker: 'For creators',
  heading: 'Systems you can use today.',
} as const;

/**
 * Real products with real prices and real buy buttons — never a vague
 * "explore creator tools" router. A viral post can turn these into revenue the
 * same day, which no application-gated offer can do.
 *
 * Whatever is in the featured slot is filtered out at render time so the page
 * never shows the same full card twice.
 */
export const SHELF: readonly ShelfItem[] = [
  {
    title: creatorGrowthStack.title,
    description:
      'Get the complete system for finding your message, writing stronger hooks and turning ideas into content that spreads.',
    // Real product names, shortened to match — not "Viral Hook Vault", which
    // isn't this product's actual name (see hook-vault/content.ts).
    contents: ['Brand Doctrine', 'Threads Growth System', 'Hook Vault'],
    price: creatorGrowthStack.checkout.price,
    priceNote: '$257 separately',
    savings: 'Save $88',
    href: creatorGrowthStack.href,
    cta: isBuyable(creatorGrowthStack) ? 'Get the stack' : 'See what’s inside',
    dataCta: 'start-product-creator-growth-stack',
    reassurance: creatorGrowthStack.checkout.note,
    thumbnail: creatorGrowthStack.thumbnail,
    thumbnailAlt: creatorGrowthStack.thumbnailAlt,
    featured: true,
    badge: 'Best value',
  },
  {
    title: brandDoctrine.title,
    description:
      'A guided interview that turns your audience psychology into positioning, content pillars and a complete brand context file.',
    price: brandDoctrine.checkout.price,
    href: brandDoctrine.href,
    cta: isBuyable(brandDoctrine) ? 'Buy now' : 'See what’s inside',
    dataCta: 'start-product-brand-doctrine',
    reassurance: brandDoctrine.checkout.note,
    thumbnail: brandDoctrine.thumbnail,
    thumbnailAlt: brandDoctrine.thumbnailAlt,
  },
  {
    title: threadsGrowthSystem.title,
    description: 'A custom GPT that writes Threads posts built to travel — for followers or leads.',
    price: threadsGrowthSystem.checkout.price,
    href: threadsGrowthSystem.href,
    cta: isBuyable(threadsGrowthSystem) ? 'Buy now' : 'See what’s inside',
    dataCta: 'start-product-threads',
    reassurance: threadsGrowthSystem.checkout.note,
    thumbnail: threadsGrowthSystem.thumbnail,
    thumbnailAlt: threadsGrowthSystem.thumbnailAlt,
  },
  {
    title: hookVault.title,
    description:
      'A hook bank of winning openings across niches, plus the AI documentation to write your own.',
    price: hookVault.checkout.price,
    href: hookVault.href,
    cta: isBuyable(hookVault) ? 'Buy now' : 'See what’s inside',
    dataCta: 'start-product-hook-vault',
    reassurance: hookVault.checkout.note,
    thumbnail: hookVault.thumbnail,
    thumbnailAlt: hookVault.thumbnailAlt,
  },
] as const;

/** Maps a campaign to the shelf card it duplicates, so it can be filtered out. */
export const CAMPAIGN_SHELF_DUPLICATE: Partial<Record<CampaignId, string>> = {
  threads: 'start-product-threads',
  stack: 'start-product-creator-growth-stack',
};

/* -------------------------------------------------------------- mysocial */

export const MYSOCIAL = {
  /** The name leads; the outcome sits under it. */
  name: 'MySocial',
  headline: 'Make AI understand your social media.',
  description:
    'Connect your posts, analytics, audience and ideas so ChatGPT and Claude stop starting from zero.',
  proof: 'Powering the social intelligence of 50K+ creators.',
  cta: 'Connect your social media',
  href: LINKS.mysocial,
  dataCta: 'start-action-mysocial',
  logo: '/logos/mysocial-icon.png',
} as const;

/* --------------------------------------------------------- direct access */

/**
 * Narrowed to creator, brand, product and monetisation decisions. Company AI
 * work is a different buyer with a different sales process and gets its own
 * card — mixing them made the $500 card try to do two incompatible jobs.
 */
export const SESSION = {
  /** The name leads; the outcome sits under it. */
  name: 'Creator Strategy Session',
  headline: 'Solve the decision slowing your growth.',
  description:
    'Bring one important positioning, content, offer or monetisation problem. Leave with the answer and your next three moves.',
  includes: 'Pre-call review · 60-minute session · Written action plan',
  price: '$500',
  cta: 'Book your session',
  href: 'https://buy.stripe.com/cNi8wQ7Vi8Bf9kIebv0ZW05',
  dataCta: 'start-session-buy',
  amount: 500,
  currency: 'USD',
  // Growth-specific on purpose — keeps someone from a personal-development
  // audience booking this expecting relationship or life advice.
  escalation: {
    lead: 'Need the solution implemented too?',
    label: 'Apply for private work',
    href: LINKS.apply,
    dataCta: 'start-private-work',
  },
} as const;

/* ------------------------------------------------------- ai transformation */

/**
 * This card identifies the buyer and routes. It does not try to close a
 * five-figure engagement — /ai does that, with the case study and the ladder.
 */
export const AI_TRANSFORMATION = {
  kicker: 'For owner-led companies',
  headline: 'Rebuild your business for the age of AI.',
  description:
    'I identify the workflows, knowledge and systems limiting the company — then design and build the AI-native operating layer that creates leverage.',
  price: 'AI Opportunity Blueprint from $5,000',
  cta: 'Explore AI Transformation',
  href: LINKS.ai,
  dataCta: 'start-ai-transformation',
} as const;

/* ------------------------------------------------------------ sticky + nav */

/** The mobile bar that keeps the featured offer reachable after it scrolls away. */
export const STICKY_CTA = {
  label: CAMPAIGN.name,
  price: CAMPAIGN.price,
  cta: CAMPAIGN.cta,
  href: CAMPAIGN.href,
  external: CAMPAIGN.external,
  dataCta: 'start-sticky-cta',
} as const;

export const FOOTER = {
  links: [
    { label: 'About', href: LINKS.about, dataCta: 'start-footer-about' },
    { label: 'Products', href: LINKS.products, dataCta: 'start-footer-products' },
    { label: 'Private Work', href: LINKS.apply, dataCta: 'start-footer-apply' },
    { label: 'AI Transformation', href: LINKS.ai, dataCta: 'start-footer-ai' },
    {
      label: 'MySocial',
      href: LINKS.mysocial,
      external: true,
      dataCta: 'start-footer-mysocial',
    },
    {
      label: 'Elite Standard',
      href: LINKS.eliteStandard,
      external: true,
      dataCta: 'start-footer-elite',
    },
  ],
} as const;

/** Append `?src=` to on-site apply URLs so channel scent survives the click. */
export function withSrc(href: string, src: string | null): string {
  if (!src || !href.startsWith('/apply')) return href;
  const url = new URL(href, 'https://mustafaalfredji.com');
  url.searchParams.set('src', src);
  return `${url.pathname}${url.search}`;
}
