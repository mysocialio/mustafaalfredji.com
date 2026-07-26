/**
 * All copy for the home page.
 *
 * Content lives apart from markup so wording can change without touching
 * layout, and so every string on the page is reviewable in one place.
 */

export const PAGE = {
  title: 'Mustafa Alfredji — Building products with clarity',
  description:
    'Personal site of Mustafa Alfredji. A static Astro site built on a tokenized design system, feature-driven architecture, and first-class SEO.',
} as const;

export const HERO = {
  kicker: 'Hello, world',
  headline: 'Mustafa Alfredji',
  lede: 'Founder and engineer. I build calm, considered software — and this site is the smallest complete version of the system I build it with.',
  primaryCta: { label: 'Get in touch', href: 'mailto:mustafa@mysocial.io' },
  secondaryCta: {
    label: 'View the source',
    href: 'https://github.com/mysocialio/mustafaalfredji.com',
  },
} as const;

export const SYSTEM = {
  kicker: 'What is wired up',
  headline: 'A small site on a serious foundation.',
  lede: 'Nothing here is a placeholder for infrastructure. Every layer below is the same one a production site would use — there is simply less content sitting on top of it.',
  items: [
    {
      title: 'Tokenized design system',
      copy: 'Palette, type, spacing, elevation, and motion live as semantic tokens, bridged into Tailwind so utilities and primitives share one source of truth.',
    },
    {
      title: 'Feature-driven structure',
      copy: 'Each domain owns its components, copy, and helpers. Routes stay thin — they only map a URL to a page.',
    },
    {
      title: 'SEO by default',
      copy: 'Canonical URLs, Open Graph, Twitter cards, JSON-LD, robots, and a generated sitemap are handled by the layout, not by each page.',
    },
    {
      title: 'Analytics with intent',
      copy: 'PostHog boots from one place, autocapture stays off, and every custom event is declared in a typed catalog before it can be sent.',
    },
    {
      title: 'Islands where they earn it',
      copy: 'The page ships as static HTML. React and motion are available, but only hydrate for the pieces that genuinely need to move.',
    },
    {
      title: 'Deployed as static assets',
      copy: 'The build prerenders to HTML and serves from Cloudflare Workers Static Assets — no server runtime, no cold starts.',
    },
  ],
} as const;
