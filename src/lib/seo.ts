/**
 * SEO helpers shared by `Seo.astro`.
 *
 * Kept separate from the component so title/URL logic and structured-data
 * shapes stay unit-testable and reusable from anywhere (feed routes, OG image
 * generation, redirects) without pulling in Astro's renderer.
 */

import { SITE } from '@/lib/site';

/**
 * Compose a page title. The home page passes its own full title, so an exact
 * match with the default is returned untouched instead of being suffixed.
 */
export function buildTitle(title: string): string {
  if (!title || title === SITE.name) return SITE.defaultTitle;
  if (title === SITE.defaultTitle) return title;
  return `${title} — ${SITE.name}`;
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

/** schema.org `Person` node describing the site owner. */
export function personSchema(origin: string = SITE.url): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.name,
    url: `${origin}/`,
    jobTitle: SITE.jobTitle,
    description: SITE.description,
    ...(SITE.sameAs.length > 0 ? { sameAs: [...SITE.sameAs] } : {}),
  };
}

/** `Person` reference used as author/publisher inside other nodes. */
function personRef(origin: string): Record<string, unknown> {
  return {
    '@type': 'Person',
    name: SITE.name,
    url: `${origin}/`,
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
