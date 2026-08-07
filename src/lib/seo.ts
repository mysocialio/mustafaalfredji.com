/**
 * SEO helpers shared by `Seo.astro`.
 *
 * Kept separate from the component so title/URL logic and structured-data
 * shapes stay unit-testable and reusable from anywhere (feed routes, OG image
 * generation, redirects) without pulling in Astro's renderer.
 */

import { SITE } from '@/lib/site';

/**
 * Compose a page title, appending the site name.
 *
 * Idempotent: a title that already carries the site name at either end is
 * returned untouched, so a page spelling out its own full title — as the home
 * page does — cannot produce "… — Mustafa Alfredji — Mustafa Alfredji".
 */
export function buildTitle(title: string): string {
  if (!title || title === SITE.name) return SITE.defaultTitle;
  const branded =
    title === SITE.defaultTitle ||
    title.startsWith(`${SITE.name} — `) ||
    title.endsWith(` — ${SITE.name}`);
  return branded ? title : `${title} — ${SITE.name}`;
}

/** Resolve a path or absolute URL against the canonical origin. */
export function absoluteUrl(pathOrUrl: string, origin: string = SITE.url): string {
  return new URL(pathOrUrl, `${origin}/`).href;
}

/**
 * Canonical URL for a pathname. The static build emits directory-format
 * pages (`/blog/foo/index.html`), and the sitemap lists them with trailing
 * slashes — so canonicals are normalized *to* a trailing slash, except for
 * file routes like `/rss.xml`.
 */
export function canonicalUrl(pathname: string, origin: string = SITE.url): string {
  const url = new URL(pathname, `${origin}/`);
  const isFile = /\.[a-z0-9]+$/i.test(url.pathname);
  if (!isFile && !url.pathname.endsWith('/')) {
    url.pathname = `${url.pathname}/`;
  }
  return url.href;
}

/**
 * Stable node identifiers. Every reference to the person across every page
 * resolves to one `@id`, so a crawler merges the author of a post, the founder
 * of MySocial, and the subject of the home page into a single entity instead
 * of three lookalikes.
 */
export const personId = (origin: string = SITE.url): string => `${origin}/#person`;
const organizationId = (url: string): string => `${url.replace(/\/+$/, '')}/#organization`;

/** schema.org `Person` node describing the site owner. */
export function personSchema(origin: string = SITE.url): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId(origin),
    name: SITE.name,
    url: `${origin}/`,
    jobTitle: SITE.jobTitle,
    description: SITE.bio,
    ...(SITE.sameAs.length > 0 ? { sameAs: [...SITE.sameAs] } : {}),
    ...(SITE.organizations.length > 0
      ? {
          worksFor: SITE.organizations.map(org => ({
            '@type': 'Organization',
            '@id': organizationId(org.url),
            name: org.name,
            url: org.url,
          })),
        }
      : {}),
  };
}

/**
 * schema.org `Organization` nodes for the companies the person founded, each
 * pointing back at the `Person` node so the relationship is stated from both
 * directions.
 */
export function organizationSchemas(
  origin: string = SITE.url,
): Array<Record<string, unknown>> {
  return SITE.organizations.map(org => ({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId(org.url),
    name: org.name,
    url: org.url,
    description: org.description,
    founder: { '@id': personId(origin) },
  }));
}

/**
 * `Person` reference used as author/publisher inside other nodes. Carries the
 * identifying fields rather than a bare name so the author of a post is
 * resolvable on its own page, without requiring the home page to be crawled.
 */
function personRef(origin: string): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': personId(origin),
    name: SITE.name,
    url: `${origin}/`,
    jobTitle: SITE.jobTitle,
    ...(SITE.sameAs.length > 0 ? { sameAs: [...SITE.sameAs] } : {}),
  };
}

/** schema.org `BlogPosting` node for an article page. */
export function blogPostingSchema(input: {
  title: string;
  description: string;
  /** Absolute canonical URL of the post. */
  url: string;
  /** Absolute URL of the hero image, if any. */
  imageUrl?: string;
  datePublished: Date;
  dateModified?: Date;
  origin?: string;
}): Record<string, unknown> {
  const origin = input.origin ?? SITE.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.title,
    description: input.description,
    url: input.url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': input.url },
    ...(input.imageUrl ? { image: input.imageUrl } : {}),
    datePublished: input.datePublished.toISOString(),
    dateModified: (input.dateModified ?? input.datePublished).toISOString(),
    author: personRef(origin),
    publisher: personRef(origin),
  };
}

/** schema.org `BreadcrumbList` node. Items are ordered root-first. */
export function breadcrumbSchema(
  items: ReadonlyArray<{ name: string; url: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** schema.org `FAQPage` node, built from `quickAnswers` frontmatter. */
export function faqSchema(
  questions: ReadonlyArray<{ question: string; answer: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

/**
 * schema.org `Product` node for a digital product page. The `Offer` is only
 * emitted when a numeric price is known — a price string like "$149" is for
 * humans; structured data wants the number and its currency.
 */
export function productSchema(input: {
  name: string;
  description: string;
  /** Absolute canonical URL of the product page. */
  url: string;
  /** Absolute URL of the product image, if any. */
  imageUrl?: string;
  price?: number;
  priceCurrency?: string;
  origin?: string;
}): Record<string, unknown> {
  const origin = input.origin ?? SITE.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: input.name,
    description: input.description,
    url: input.url,
    ...(input.imageUrl ? { image: input.imageUrl } : {}),
    brand: { '@type': 'Person', '@id': personId(origin), name: SITE.name },
    ...(typeof input.price === 'number'
      ? {
          offers: {
            '@type': 'Offer',
            price: input.price,
            priceCurrency: input.priceCurrency ?? 'USD',
            url: input.url,
            availability: 'https://schema.org/InStock',
            seller: personRef(origin),
          },
        }
      : {}),
  };
}

/** schema.org `HowTo` node. Steps are plain-text, in order. */
export function howToSchema(name: string, steps: readonly string[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    step: steps.map((text, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      text,
    })),
  };
}
