/**
 * Single source of truth for site identity.
 *
 * Everything user-facing — `<title>`, meta description, Open Graph, structured
 * data, the sitemap — flows from here so there is exactly one place to edit
 * when the brand, domain, or positioning changes.
 */

type SiteConfig = {
  /** Full name used in titles, structured data, and the visible brand mark. */
  readonly name: string;
  /** Canonical origin, without a trailing slash. */
  readonly url: string;
  /** Title used on the home page and as the Open Graph site name. */
  readonly defaultTitle: string;
  /** Fallback meta description for pages that do not supply their own. */
  readonly description: string;
  /** BCP 47 language tag applied to `<html lang>`. */
  readonly locale: string;
  /** Underscored locale required by the Open Graph spec. */
  readonly ogLocale: string;
  /** Path to the default social share image in `public/`, or `null` if none. */
  readonly ogImage: string | null;
  /** Twitter/X handle including the `@`, or `null` to omit the card author. */
  readonly twitterHandle: string | null;
  /** Short role line used in the `Person` structured data. */
  readonly jobTitle: string;
  /** Profile URLs that identify the same person, for `sameAs`. */
  readonly sameAs: readonly string[];
};

const FALLBACK_URL = 'https://mustafaalfredji.com';

export const SITE: SiteConfig = {
  name: 'Mustafa Alfredji',
  url: (import.meta.env.PUBLIC_SITE_URL ?? FALLBACK_URL).replace(/\/+$/, ''),
  defaultTitle: 'Mustafa Alfredji — Choose the Transformation That Matters Now',
  description:
    'Choose a path to rebuild yourself, build authority around your expertise, or rebuild your business around AI.',
  locale: 'en',
  ogLocale: 'en_US',
  ogImage: null,
  twitterHandle: null,
  jobTitle: 'Founder & Operator',
  sameAs: [],
};
