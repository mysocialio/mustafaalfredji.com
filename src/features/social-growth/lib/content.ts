/**
 * /social-growth copy — v2 "Grow. Remember. Monetise. Own."
 *
 * One journey, told in order: grow the audience, remember what works, turn
 * attention into business, build something you own. The page never collapses
 * into one offer — strategy is Mustafa, memory is MySocial, products let
 * people move alone, and VIP is for creators ready to build bigger.
 */
import hookFrameworkThumbnail from '@/features/hooks/assets/thumbnail.svg';

/** Every destination this page routes to, in one place. */
export const LINKS = {
  paths: '#paths',
  products: '#products',
  creators: '/social-growth/creators',
  founders: '/social-growth/founders',
  brands: '/social-growth/brands',
  agencies: '/social-growth/agencies',
  strategy: '/social-growth/blueprint',
  vip: '/social-growth/vip',
  hooks: '/hooks',
  hookVault: '/products/hook-vault',
  blueprintProduct: '/products/social-media-blueprint',
  threadsGrowthSystem: '/products/threads-growth-system',
  mysocial: 'https://mysocial.io',
  mysocialHowItWorks: 'https://mysocial.io/how-it-works',
} as const;

export const PAGE = {
  title: 'Social Media Growth',
  description:
    'Build a social strategy that earns attention, gives your AI real memory and turns your audience into leads, products, brand deals and revenue.',
} as const;

/* ---- Section 1 — The Hero ------------------------------------------------ */

export const HERO = {
  eyebrow: 'Social media growth, AI memory and monetisation',
  heading: 'Grow Your Audience. Then Build Something From It.',
  lede: 'Build a social strategy that earns attention, gives your AI real memory and turns your audience into leads, products, brand deals and revenue.',
  cta: { label: 'Find Your Best Path', href: LINKS.paths },
  secondaryCta: { label: 'Explore MySocial', href: LINKS.mysocial, external: true },
  microcopy: 'For creators, founders, brands and agencies.',
} as const;

/* ---- Section 2 — The Scale strip ----------------------------------------- */

export const PROOF_STRIP = [
  { value: '24M+', label: 'Quarterly views on my own content' },
  { value: '50K+', label: 'Creators powered by MySocial' },
  { value: '31B+', label: 'Monthly views across their channels' },
  { value: 'Since 15', label: 'Building creator businesses and technology' },
] as const;

/* ---- Section 3 — The Problem --------------------------------------------- */

export const PROBLEM = {
  kicker: 'The real problem',
  heading: 'More Content Is Not the Answer.',
  lede: 'You may already be posting.',
  /**
   * The four "but" lines, each drawn instead of listed: ideas that never
   * gather, results without a why, context that resets, attention that
   * never crosses into business.
   */
  vignettes: [
    {
      label: 'Your ideas',
      graphic: 'scatter',
      text: 'Your best ideas are scattered.',
    },
    {
      label: 'Your results',
      graphic: 'bars',
      text: 'Your results are hard to understand.',
    },
    {
      label: 'Your AI',
      graphic: 'memory',
      text: 'Your AI starts from zero every time.',
    },
    {
      label: 'Your audience',
      graphic: 'gap',
      text: 'Your audience is not turning into enough business.',
    },
  ],
  /** The verdict's glyph: three systems, drawn disconnected. */
  disconnect: ['Content', 'Data', 'Offers'],
  verdict: 'Your content, data and offers are not working together.',
} as const;

/* ---- Section 4 — The Full System ----------------------------------------- */

export const SYSTEM = {
  kicker: 'The full system',
  heading: 'Grow. Remember. Monetise. Own.',
  /**
   * Each move answers a problem vignette, drawn in the solution palette:
   * the scatter ordered, the meter that keeps, the gap built, the stack
   * crowned. Slate is the system working; brass is the payoff.
   */
  items: [
    {
      title: 'Grow',
      graphic: 'grow',
      text: 'Build a clear strategy across YouTube, Instagram, TikTok, LinkedIn and Facebook. Know what to say, where to say it and how to package it.',
    },
    {
      title: 'Remember',
      graphic: 'remember',
      text: 'Bring your content, results, comments, ideas and brand voice into one memory. Give ChatGPT, Claude and Gemini the context they need.',
    },
    {
      title: 'Monetise',
      graphic: 'monetise',
      text: 'Turn attention into leads, customers, brand deals and product sales. Views should lead somewhere.',
    },
    {
      title: 'Own',
      graphic: 'own',
      text: 'Build digital products, software, mobile apps or subscriptions your audience can buy.',
    },
  ],
} as const;

/* ---- Section 5 — Choose Your Path ---------------------------------------- */

export const PATHS = {
  kicker: 'Choose what you are building',
  heading: 'Find the Right Path for You.',
  /** Each door's diagram argues its promise; drawn at rest, replayed on hover. */
  items: [
    {
      label: 'Creators',
      graphic: 'creators',
      heading: 'Build a business around your audience.',
      text: 'Grow across the right platforms, understand what your audience wants and turn attention into products, software and better brand deals.',
      cta: 'Solutions for Creators',
      href: LINKS.creators,
    },
    {
      label: 'Founders',
      graphic: 'founders',
      heading: 'Turn your personal brand into leads.',
      text: 'Build authority around what you know and create content that reaches the right buyers for your company.',
      cta: 'Solutions for Founders',
      href: LINKS.founders,
    },
    {
      label: 'Brands',
      graphic: 'brands',
      heading: 'Make social media drive real growth.',
      text: 'Build organic attention around your products and use content, audience behaviour and AI to make better marketing decisions.',
      cta: 'Solutions for Brands',
      href: LINKS.brands,
    },
    {
      label: 'Agencies',
      graphic: 'agencies',
      heading: 'Give every client a smarter social system.',
      text: 'Bring client content, results, comments and ideas into one shared memory and create better strategies without rebuilding from zero.',
      cta: 'Solutions for Agencies',
      href: LINKS.agencies,
    },
  ],
} as const;

/* ---- Section 6 — MySocial ------------------------------------------------- */

export const MYSOCIAL = {
  kicker: 'The memory behind better strategy',
  heading: 'Your AI Should Remember Your Social Media.',
  intro:
    'ChatGPT, Claude and Gemini give better answers when they understand what you have already created, what worked and what your audience said. MySocial turns your social media history into memory AI can use.',
  remembersLabel: 'MySocial remembers',
  remembers: [
    'Posts and videos',
    'Hooks and transcripts',
    'Comments and reactions',
    'Analytics and past results',
    'Saved ideas',
    'Your brand voice',
    'Products and offers',
  ],
  helpsLabel: 'What it helps you do',
  helps: [
    {
      title: 'Repeat what works',
      text: 'Find winning ideas and create new versions.',
    },
    {
      title: 'Understand your audience',
      text: 'Turn comments and reactions into useful insights.',
    },
    {
      title: 'Keep your voice',
      text: 'Give AI the context it needs to sound like you.',
    },
    {
      title: 'Find opportunities',
      text: 'Discover ideas, creators, brands and partnerships that fit.',
    },
  ],
  cta: { label: 'Explore MySocial', href: LINKS.mysocial, external: true },
  secondaryCta: {
    label: 'See How It Works',
    href: LINKS.mysocialHowItWorks,
    external: true,
  },
} as const;

/* ---- Section 7 — Choose How You Want to Start ----------------------------- */

export const START = {
  kicker: 'Choose how you want to start',
  heading: 'Start Alone. Use the Software. Or Build With Us.',
  items: [
    {
      name: 'Digital products',
      heading: 'Learn the systems yourself.',
      text: 'Use practical tools and playbooks built from real social growth experience.',
      bestFor: 'People who want to move without direct help.',
      cta: { label: 'Explore Digital Products', href: LINKS.products, external: false },
    },
    {
      name: 'MySocial',
      heading: 'Give your AI social media memory.',
      text: 'Connect your channels and give AI the context behind your content, audience and brand.',
      bestFor: 'Creators, founders, brands and agencies that publish regularly.',
      cta: { label: 'Explore MySocial', href: LINKS.mysocial, external: true },
    },
    {
      name: 'Strategy with Mustafa',
      heading: 'Build a clear social growth plan.',
      text: 'Get direct help with positioning, platforms, content, growth, leads and monetisation.',
      bestFor: 'People and teams that need a plan built around them.',
      cta: { label: 'Work With Mustafa', href: LINKS.strategy, external: false },
    },
    {
      name: 'MySocial VIP',
      heading: 'Build something bigger around your audience.',
      text: 'For established creators ready to build products, software and stronger partnerships.',
      bestFor: 'Creators with real attention and a clear audience.',
      cta: { label: 'Explore MySocial VIP', href: LINKS.vip, external: false },
    },
  ],
} as const;

/* ---- Section 8 — Digital Products ----------------------------------------- */

/**
 * Prices are not written here — they resolve from each product's own file at
 * render, so this page can never quote a number the product page has moved
 * on from. The exception is the one item that has no product file: the Hook
 * Framework is a free pillar page, and "Free" is its price.
 */
export const PRODUCTS = {
  kicker: 'Digital products',
  heading: 'Move Alone, With a System.',
  items: [
    {
      title: 'The Hook Framework',
      description:
        'The full hook → tension → payoff framework: ten proven hook patterns with the psychology and research behind each, plus a copy-ready version for your AI. No email, no signup.',
      cta: 'Read the Hook Framework',
      href: LINKS.hooks,
      price: 'Free',
      thumbnail: hookFrameworkThumbnail,
    },
    {
      title: 'The Threads Growth System',
      description:
        'A custom GPT that writes high-performing Threads posts — pick a goal, grow followers or drive leads.',
      cta: 'Explore the Threads Growth System',
      href: LINKS.threadsGrowthSystem,
    },
    {
      title: 'The Hook Vault',
      description:
        'A practical library of hooks, patterns and writing structures built to earn attention.',
      cta: 'Explore The Hook Vault',
      href: LINKS.hookVault,
    },
    {
      title: 'The Social Media Blueprint',
      description:
        'A clear system for choosing your platforms, content topics, formats and path from attention to business.',
      cta: 'Explore The Blueprint',
      href: LINKS.blueprintProduct,
    },
  ],
} as const;

/* ---- Section 9 — MySocial VIP --------------------------------------------- */

export const VIP = {
  kicker: 'For established creators',
  heading: 'You Already Have the Audience. Now Build What It Wants.',
  intro: 'Through MySocial VIP, selected creators can build:',
  builds: [
    'Digital products',
    'Paid communities',
    'Courses',
    'Software',
    'Mobile apps',
    'Subscriptions',
    'Stronger brand partnerships',
    'Offers and sales systems',
  ],
  how: [
    'You bring the audience and expertise.',
    'MySocial helps us understand what the audience wants.',
    'Then we help shape the idea, build it and bring it to market.',
  ],
  commercialLabel: 'Commercial options',
  commercial: [
    'Fixed project fee',
    'Selected partnerships',
    'Custom structure for larger software products',
  ],
  cta: { label: 'Build a Product With Us', href: LINKS.vip },
} as const;

/* ---- Section 10 — Proof ---------------------------------------------------- */

export const PROOF = {
  kicker: 'Built on proof',
  heading: 'I Have Done This From Every Side.',
  origin: {
    chapter: 'At fifteen',
    body: 'At 15, I built my first YouTube creator network.',
    stats: [
      { value: '250', label: 'Creators signed' },
      { value: '70M+', label: 'Monthly views' },
      { value: '$10K+', label: 'Monthly revenue' },
    ],
  },
  today: {
    chapter: 'Today',
    stats: [
      { value: '50K+', label: 'Creators powered by MySocial' },
      { value: '31B+', label: 'Monthly views across their channels' },
      { value: '24M+', label: 'Quarterly views on my own content' },
      { value: '2', label: 'Technology companies founded' },
    ],
  },
} as const;

/* ---- Section 11 — The Close ------------------------------------------------ */

export const CLOSE = {
  kicker: 'Ready to build something bigger?',
  heading: 'Your Social Media Should Do More Than Get Views.',
  journey: [
    'Grow your audience.',
    'Give your AI the memory it needs.',
    'Turn attention into leads, products and revenue.',
    'Build something you own.',
  ],
  cta: { label: 'Find Your Best Path', href: LINKS.paths },
  secondaryCta: { label: 'Explore MySocial', href: LINKS.mysocial, external: true },
} as const;
