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

/** Strip the trailing slash from a canonical URL, except for the root path. */
export function canonicalUrl(pathname: string, origin: string = SITE.url): string {
  const url = new URL(pathname, `${origin}/`);
  if (url.pathname !== '/' && url.pathname.endsWith('/')) {
    url.pathname = url.pathname.replace(/\/+$/, '');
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
