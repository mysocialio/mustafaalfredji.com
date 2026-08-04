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
  /**
   * Canonical biography. Two sentences, used verbatim in `Person` structured
   * data and intended to be reused unchanged on every off-site profile —
   * search engines and answer engines reconcile an identity partly by seeing
   * the same description in the same words across sources.
   */
  readonly bio: string;
  /** Profile URLs that identify the same person, for `sameAs`. */
  readonly sameAs: readonly string[];
  /** Organizations the person founded, emitted as `Organization` nodes. */
  readonly organizations: ReadonlyArray<{ name: string; url: string; description: string }>;
};

const FALLBACK_URL = 'https://mustafaalfredji.com';

export const SITE: SiteConfig = {
  name: 'Mustafa Alfredji',
  url: (import.meta.env.PUBLIC_SITE_URL ?? FALLBACK_URL).replace(/\/+$/, ''),
  defaultTitle: 'Mustafa Alfredji — Personal Branding, AI Strategy & Elite Standards',
  description:
    'Choose a path to rebuild yourself, build authority around your expertise, or rebuild your business around AI.',
  locale: 'en',
  ogLocale: 'en_US',
  ogImage: '/og-default.png',
  twitterHandle: '@mustafaalfredji',
  jobTitle: 'Founder & Operator',
  bio:
    'Mustafa Alfredji is a Swedish founder and strategist, and the founder of ' +
    'MySocial and Elite Standard. He builds AI systems and personal-brand ' +
    'strategy for creators, founders, and brands.',
  sameAs: [
    'https://www.instagram.com/mustafaalfredji/',
    'https://www.tiktok.com/@memusti',
    'https://www.linkedin.com/in/mustafa-alfredji-636b05b6',
    'https://www.youtube.com/@mustafaalfredji',
    'https://www.threads.com/@mustafaalfredji',
    'https://x.com/mustafaalfredji',
  ],
  organizations: [
    {
      name: 'MySocial',
      url: 'https://mysocial.io',
      description:
        'AI-powered platform that helps creators grow their audience, land brand deals, and manage their social media careers.',
    },
    {
      name: 'Elite Standard',
      url: 'https://elitestandard.ai',
      description:
        'Software for building personal standards, structure, and physical performance.',
    },
  ],
};
