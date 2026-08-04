/**
 * Homepage copy — v3 "The House and the Store".
 *
 * One story, three altitudes. The narrative spine runs recognition → reframe →
 * mechanism → merchandise → segmentation → proof → the man → the close. Every
 * pattern named on this page has an antidote with a price on it.
 */

/** Every destination the homepage routes to, in one place. */
export const LINKS = {
  apply: '/apply',
  pattern: '/pattern',
  rebuild: '/rebuild',
  socialGrowth: '/social-growth',
  founderGrowth: '/social-growth/founders',
  ai: '/ai',
  aiBlueprint: '/ai/blueprint',
  products: '/products',
  standardsReset: 'https://elitestandard.ai/standards-reset',
  eliteStandard: 'https://elitestandard.ai',
  eliteBody: 'https://elitestandard.ai/body',
  mysocial: 'https://mysocial.io',
} as const;

/**
 * The one action this page repeats. `/apply` resolves `?intent=` through
 * `resolveIntent()` in the funnel content module and starts the visitor on
 * step 2 with their lane already chosen — so a segmented CTA is still the
 * same single conversion, just one question shorter.
 *
 * The slugs below are matched against `INTENTS[].slugs`, never invented.
 */
export const APPLY_CTA_LABEL = 'Tell Me What You’re Building';

export const APPLY = {
  generic: LINKS.apply,
  rebuild: '/apply?intent=rebuild',
  socialGrowth: '/apply?intent=social-growth',
  ai: '/apply?intent=ai',
  custom: '/apply?intent=custom',
} as const;

export const PAGE = {
  title: 'Mustafa Alfredji — Personal Branding, AI Strategy & Elite Standards',
  description:
    'Grow your audience with organic social media, put AI to work in your business, and build personal standards that stick — the same systems behind 24M quarterly views.',
} as const;

/* ---- Section 1 — The Hero ------------------------------------------------ */

/**
 * The headline is the page's spine made visible: its three clauses map 1:1
 * onto the three Mirror cards and the three Offers rows below, so a visitor
 * who reads nothing else still knows which lane is theirs.
 *
 * The microcopy describes what the form actually does — under 30 seconds,
 * read personally, answered within two business days. Risk reduction is only
 * worth writing when it is a promise that can be kept.
 */
export const HERO = {
  /**
   * One line per sentence, forced rather than left to wrap — natural reflow
   * at in-between widths broke a sentence across two lines (e.g. "Build
   * Yourself." then "Build Your" / "Brand. Build" / "Your Business."),
   * which reads as noise instead of the three-lane structure it's naming.
   */
  headline: ['Build Yourself.', 'Build Your Brand.', 'Build Your Business.'],
  lede: 'I’ve built all three from zero. Now I build the systems that do it for you — standards that hold, a brand that creates demand, and AI leverage inside your business.',
  primaryCta: { label: APPLY_CTA_LABEL, href: APPLY.generic },
  secondaryCta: { label: 'See What I Offer', href: '#offers' },
  microcopy:
    'Two taps and your email — under 30 seconds. I read every one myself and reply within two business days.',
} as const;

/* ---- Section 2 — The Scale strip ---------------------------------------- */

/**
 * One job: answer "is this person actually credible?" in three seconds.
 * Scale only — no complexity, no biography. That comes later in the page.
 */
export const PROOF_STRIP = [
  { value: '50K+', label: 'Creators powered by MySocial' },
  { value: '31B+', label: 'Monthly views across their channels' },
  { value: '24M+', label: 'Quarterly views on my own content' },
  { value: 'Since 15', label: 'Building creator businesses and technology' },
] as const;

/* ---- Section 3 — The Mirror: three vignettes ---------------------------- */

export const MIRROR = {
  kicker: 'The problem',
  headline: 'Your Problem Is Probably Not Effort.',
  lede: 'You are working. You are thinking. You are trying. But hard work cannot fix the wrong way of doing things — the way you operate has not caught up with what you are capable of.',
  loop: {
    label: 'The cycle',
    stations: ['New plan', 'Big effort', 'Life gets busy', 'Start over'],
    returnLabel: '…and back to Monday',
  },
  /**
   * Each vignette carries its own link because each one names a different
   * lane, and `/apply` can be told which lane before the visitor arrives.
   * All three must have a `cta` — the `graphic` literal union only narrows
   * while the array stays uniform.
   */
  vignettes: [
    {
      label: 'Yourself',
      graphic: 'streak',
      headline: 'You keep getting pulled back.',
      text: 'You know what to do. But old habits, emotions or distractions keep pulling you back.',
      alt: 'A woman walking forward while an anchor tied to her ankle pulls behind her.',
      cta: { label: 'Fix this with me', href: APPLY.rebuild, id: 'mirror-rebuild' },
    },
    {
      label: 'Your personal brand',
      graphic: 'path',
      headline: 'Your expertise is not becoming demand.',
      text: 'You may be excellent at what you do. But without a strategy, people either never see you — or see you and never pay.',
      alt: 'A person, their content and their audience flowing through a central system toward a payment card.',
      cta: { label: 'Fix this with me', href: APPLY.socialGrowth, id: 'mirror-social-growth' },
    },
    {
      label: 'Your business',
      graphic: 'tools',
      headline: 'Your business is working harder than it should.',
      text: 'Your business does not need more tools. It needs a better system—one that turns your knowledge, workflows and operations into real AI leverage.',
      alt: 'Business documents, customer data and tasks flowing into a central organising system and out as one clear stream.',
      cta: { label: 'Fix this with me', href: APPLY.ai, id: 'mirror-ai' },
    },
  ],
  closing: 'Sometimes you do not need to work harder. You need a better way.',
} as const;

/* ---- Section 4 — The Jar: the DIY objection ----------------------------- */

export const JAR = {
  quote: 'Can’t I just do this myself?',
  headline: 'You could. You just haven’t.',
  body: [
    'Doing it alone is the slow way. It’s hard to see your own blind spots, and motivation runs out before results show up.',
    'A clear plan, an outside eye, and a system that keeps you consistent — that’s what actually gets you there.',
  ],
  close: 'That’s what I bring.',
  /** Sits on the inverse band — primary is graphite on graphite, so secondary. */
  cta: { label: APPLY_CTA_LABEL, href: APPLY.generic, id: 'jar-primary' },
  chart: {
    label: 'Same effort, three months later',
    alone: 'On your own',
    withSystem: 'With a system',
    axis: ['Month 1', 'Month 2', 'Month 3'],
  },
} as const;

/* ---- Section 5 — The Six Patterns --------------------------------------- */

export const PATTERNS = {
  kicker: 'What I help with',
  headline: 'Six problems I built solutions for.',
  lede: 'Find yours — every one of them has a fix you can start using today.',
  items: [
    {
      index: '01',
      name: 'You keep starting over',
      tell: 'Every Monday there’s a new plan. By Friday it’s gone.',
      antidote: { label: 'The Standards Reset', href: LINKS.standardsReset, external: true },
    },
    {
      index: '02',
      name: 'Your consistency slips',
      tell: 'You do well for a while — until life gets busy.',
      antidote: { label: 'Elite Standard', href: LINKS.eliteStandard, external: true },
    },
    {
      index: '03',
      name: 'Nobody sees your work',
      tell: 'You’re great at what you do, but your reach doesn’t show it.',
      antidote: { label: 'Digital Products', href: LINKS.products, external: false },
    },
    {
      index: '04',
      name: 'Your content doesn’t grow',
      tell: 'You post and post, but the following and sales don’t follow.',
      antidote: { label: 'MySocial', href: LINKS.mysocial, external: true },
    },
    {
      index: '05',
      name: 'AI changed nothing',
      tell: 'Your business bought the tools. The work isn’t faster.',
      antidote: { label: 'AI Strategy', href: LINKS.ai, external: false },
    },
    {
      index: '06',
      name: 'Everything depends on you',
      tell: 'The business only moves when you push it.',
      antidote: { label: 'Private work', href: LINKS.apply, external: false },
    },
  ],
  cta: { label: 'Find What Fits', href: LINKS.pattern },
  ctaMicrocopy: 'Free · 3 minutes · Tells you exactly where to start.',
} as const;

/* ---- Section 5b — The Offers: three transformations ---------------------- */

export const OFFERS = {
  kicker: 'The better way',
  headline: 'Choose the result you need.',
  lede: 'Rebuild yourself. Turn social media into growth. Or rebuild your company around AI.',
  items: [
    {
      index: '01',
      eyebrow: 'For yourself',
      title: 'Rebuild Yourself',
      problem: 'Become someone you can trust.',
      solution:
        'Build the standards and the daily system, so following through stops depending on how you feel.',
      meta: 'Identity · Personal performance · Elite Body',
      graphic: 'momentum',
      cta: 'Start Rebuilding',
      href: LINKS.rebuild,
    },
    {
      index: '02',
      eyebrow: 'For your personal brand',
      title: 'Turn Social Media Into Growth',
      problem: 'Make the right people see you — and pay you.',
      solution:
        'Positioning, a content system, and a path from attention to income — so your reach finally matches your value.',
      meta: 'Creators · Founders · Brands · Agencies',
      graphic: 'channels',
      cta: 'Find Your Growth System',
      href: LINKS.socialGrowth,
    },
    {
      index: '03',
      eyebrow: 'For your business',
      title: 'Rebuild Your Business With AI',
      problem: 'Build a company that can carry its ambition.',
      solution:
        'Replace the slow tools, repeated work and messy systems with AI operations you own.',
      meta: 'Strategy · Workflows · AI systems · Custom products',
      graphic: 'leverage',
      cta: 'Explore AI Transformation',
      href: LINKS.ai,
    },
  ],
  /**
   * The three rows above route to reading pages. This is the row that routes
   * to the funnel, so it has to out-rank them visually or the section reads
   * as four competing actions instead of one.
   */
  cta: {
    label: APPLY_CTA_LABEL,
    href: APPLY.generic,
    id: 'offers-primary',
    microcopy: 'Not sure which one? Say so — I’ll tell you where to start.',
  },
  custom: {
    text: 'Looking for a brand collaboration, event, podcast, partnership, investment opportunity or something unusual?',
    cta: 'Submit a Custom Enquiry',
    href: APPLY.custom,
  },
} as const;

/* ---- Section 6 — The Method --------------------------------------------- */

export const METHOD = {
  headline: 'How I work.',
  intro: 'The same three steps — whether it’s your brand, your business, or your habits.',
  steps: [
    {
      index: '01',
      name: 'Diagnose',
      claim: 'Find what’s actually in the way.',
      description:
        'Usually it’s not what you think. We find the real blocker first, before you spend time or money on anything else.',
      graphic: 'scan',
      meta: { neutral: 'Suspects', payoff: 'Real blocker' },
    },
    {
      index: '02',
      name: 'Set the target',
      claim: 'Get specific about what good looks like.',
      description:
        'Clear standards for your content, your business, or your day — so you always know whether you’re on track.',
      graphic: 'target',
      meta: { neutral: 'Fuzzy aim', payoff: 'Locked' },
    },
    {
      index: '03',
      name: 'Build the system',
      claim: 'Make it run without willpower.',
      description:
        'The content engine, the AI workflow, the daily routine — built so that showing up is the easy part.',
      graphic: 'loop',
      meta: { neutral: 'No willpower', payoff: 'Still runs' },
    },
  ],
  closing: 'Advice changes what you know. Systems change what you do.',
} as const;

/* ---- Section 9 — Expanded commercial proof: The Evidence Archive ---------- */

/**
 * Sits after "How I work", before the embodied-proof section. By this point
 * the page has named the problem, the outcomes and the method — the visitor's
 * question is "has he actually done enough to justify this range?" This
 * section answers with the full body of evidence: the origin story, today's
 * scale, and the domains in between. It says "I can build." The dark section
 * after it says "I have lived it." Keep them separate.
 */
export const PROOF = {
  kicker: 'Proof across the whole problem',
  headline: 'Built From Zero. Proven at Scale.',
  lede: 'I have spent my life working across the full distance between an idea and a real result.',
  ledeEmphasis: ['Not only advising.', 'Building.'],
  origin: {
    index: '01',
    chapter: 'Featured origin story',
    age: '15 years old',
    lines: [
      { value: '250', rest: 'creators.' },
      { value: '70M', rest: 'monthly views.' },
      { value: '$10K+', rest: 'monthly revenue.' },
    ],
    body: [
      'Before I turned 16, I built my first YouTube creator network.',
      'I signed 250 creators, generated more than 70 million monthly views across the network and built a business producing over $10,000 in monthly revenue.',
    ],
    close: 'That was the beginning.',
  },
  today: {
    index: '02',
    chapter: 'Today',
    stats: [
      { value: '50K+', label: 'Creators powered by MySocial' },
      { value: '31B+', label: 'Monthly views across their channels' },
      { value: '24M+', label: 'Quarterly views generated through my own content' },
      { value: '2', label: 'Technology companies founded' },
    ],
    cta: { label: 'See MySocial', href: LINKS.mysocial, external: true },
  },
  range: {
    index: '03',
    chapter: 'The range',
    domains: [
      {
        name: 'Attention',
        graphic: 'attention',
        description:
          'YouTube networks, Instagram, TikTok, content systems, audience psychology and campaigns built to earn attention rather than rent it.',
      },
      {
        name: 'Products',
        graphic: 'products',
        description:
          'SaaS, mobile apps, web platforms, digital products, internal tools and B2B systems taken from an idea to something real people can use.',
      },
      {
        name: 'Brand and growth',
        graphic: 'brand',
        description:
          'Positioning, UX/UI, content strategy, SEO, conversion and marketing systems designed around how people actually think and behave.',
      },
      {
        name: 'AI and systems',
        graphic: 'ai',
        description:
          'AI agents, skills, MCP infrastructure, knowledge systems, automations and products built to improve real operations — not create more theatre.',
      },
    ],
  },
  business: {
    index: '04',
    chapter: 'Business',
    lines: ['Companies founded.', 'Capital raised.', 'Teams built.', 'Products launched.'],
    body: 'Work delivered across creators, founders, brands, agencies and B2B businesses.',
  },
  capability: {
    words: ['Psychology', 'Strategy', 'Brand', 'Product', 'Design', 'Code', 'AI', 'Growth'],
    line: 'I work across the whole problem because the real constraint rarely stays inside one discipline.',
  },
  validation: {
    brandsLabel: 'Experience across leading brands and agencies',
  },
  /** Fires at the peak-credibility moment: straight after the logos. */
  cta: {
    label: APPLY_CTA_LABEL,
    href: APPLY.generic,
    id: 'proof-primary',
    microcopy: 'Tell me where you are. I’ll tell you what I’d do first.',
  },
} as const;

/* ---- Section 10 — The Man: Embodied Proof --------------------------------- */

/**
 * The personal dimension, kept deliberately separate from the business proof.
 * The evidence archive says "I can build." This says "I have lived it."
 * No IQ claims — the work demonstrates the mind; a score invites debate.
 */
export const MAN = {
  kicker: 'The work is personal',
  headline: 'The Hardest System I Ever Rebuilt Was Myself.',
  paragraphs: [
    'I have built audiences, products, technology and companies. But I also know what it means to lose momentum, direction and belief in yourself.',
    'I survived rock bottom. I learned how to work with an autistic and ADHD mind instead of spending my life fighting it.',
    'I turned extreme pattern recognition into an advantage across psychology, strategy, design, code, marketing, products and AI.',
    'And after more than twelve years of training, I built a body that makes my standards visible before I say a word.',
  ],
  /** The rebuild arc, labeled left to right: the climb, the floor, the return. */
  arc: {
    start: 'Built',
    low: 'Rock bottom',
    high: 'Rebuilt higher',
    reference: 'Old peak',
  },
  stats: [
    { value: '12+ years', label: 'Of consistent physical training' },
    { value: 'Around 8%', label: 'Body fat maintained through discipline' },
    { value: 'Autistic + ADHD', label: 'A different operating system — not a limitation' },
    { value: 'Rock bottom', label: 'Survived, understood and rebuilt from' },
  ],
  closing: [
    'I do not teach standards because they sound good.',
    'I teach them because I know what happens when you live without them.',
    'And I know what becomes possible when you stop abandoning yourself.',
  ],
} as const;

/* ---- Section 11 — The Close ---------------------------------------------- */

/**
 * One button. The previous version offered two labels pointing at the same
 * URL, which reads as a choice and costs a beat of hesitation without
 * offering anything to choose between.
 *
 * The reassurance lines are the ones `/apply` actually keeps.
 */
export const CLOSE = {
  headline: 'Ready to Make It Show?',
  body: 'Choose the part of your life, your name or your business you are no longer willing to leave beneath its potential.',
  primaryCta: { label: APPLY_CTA_LABEL, href: APPLY.generic, id: 'close-primary' },
  reassurance: [
    'Read by me, not a sales team.',
    'Private by default.',
    'A reply within two business days — fit or no fit.',
  ],
} as const;

/* ---- The Crowd: relationship proof --------------------------------------- */

export type CreatorProofItem = {
  name: string;
  handle: string;
  followerCount: string;
  followerLabel: string;
  platforms: string;
  imageSrc: string;
  imageAlt: string;
  tone: 'slate' | 'brass' | 'oxblood' | 'stone';
};

export const CREATOR_PROFILES: readonly CreatorProofItem[] = [
  {
    name: 'Creator 01',
    handle: '@creator',
    followerCount: '—',
    followerLabel: 'Combined followers',
    platforms: 'Instagram · TikTok · YouTube',
    imageSrc: '',
    imageAlt: 'Portrait of Creator 01',
    tone: 'slate',
  },
  {
    name: 'Creator 02',
    handle: '@creator',
    followerCount: '—',
    followerLabel: 'Combined followers',
    platforms: 'Instagram · TikTok · YouTube',
    imageSrc: '',
    imageAlt: 'Portrait of Creator 02',
    tone: 'brass',
  },
  {
    name: 'Creator 03',
    handle: '@creator',
    followerCount: '—',
    followerLabel: 'Combined followers',
    platforms: 'Instagram · TikTok · YouTube',
    imageSrc: '',
    imageAlt: 'Portrait of Creator 03',
    tone: 'oxblood',
  },
  {
    name: 'Creator 04',
    handle: '@creator',
    followerCount: '—',
    followerLabel: 'Combined followers',
    platforms: 'Instagram · TikTok · YouTube',
    imageSrc: '',
    imageAlt: 'Portrait of Creator 04',
    tone: 'stone',
  },
];

export const CREATOR_PROOF = {
  label: 'Creators I’ve worked with',
  description: 'Audience scale across social media',
  items: CREATOR_PROFILES,
} as const;

export type BrandLogo = {
  name: string;
  src: string;
  alt: string;
  /**
   * 'mark' (default) renders `src` as a flat single-color logo via CSS mask —
   * for vector/vector-like brand marks. 'photo' renders `src` as a grayscale
   * circular avatar — for individuals (angel investors) who have a real
   * photo but no company logo to stand in for them.
   */
  kind?: 'mark' | 'photo';
  /** Multiplier on the rendered mark size, for logos whose source art reads
   * smaller than its neighbors at the same "contain" fit (e.g. a wide,
   * short wordmark). Does not affect the surrounding slot box. Default 1. */
  scale?: number;
};

export const BRAND_LOGOS: readonly BrandLogo[] = [
  {
    name: 'Domino’s Pizza',
    src: '/logos/clients/dominos-pizza.svg',
    alt: 'Domino’s Pizza logo',
  },
  {
    name: 'L’Oréal',
    src: '/logos/clients/loreal.svg',
    alt: 'L’Oréal logo',
  },
  {
    name: 'Lyko',
    src: '/logos/clients/lyko.svg',
    alt: 'Lyko logo',
  },
  {
    name: 'Sportkost',
    src: '/logos/clients/sportkost.svg',
    alt: 'Sportkost logo',
  },
  {
    name: 'Occtoo',
    src: '/logos/clients/occtoo.png',
    alt: 'Occtoo logo',
  },
  {
    name: 'Duck.tech',
    src: '/logos/clients/duck-tech.svg',
    alt: 'Duck.tech logo',
  },
  {
    name: 'TV4',
    src: '/logos/clients/tv4.png',
    alt: 'TV4 logo',
    scale: 1.15,
  },
  {
    name: 'Eton',
    src: '/logos/clients/eton.png',
    alt: 'Eton logo',
  },
  {
    name: 'Converse',
    src: '/logos/clients/converse.svg',
    alt: 'Converse logo',
    scale: 1.15,
  },
  {
    name: 'Nike',
    src: '/logos/clients/nike.svg',
    alt: 'Nike logo',
    scale: 1.15,
  },
  {
    name: 'McDonald’s',
    src: '/logos/clients/mcdonalds.svg',
    alt: 'McDonald’s logo',
    scale: 1.15,
  },
  {
    name: 'Bureca',
    src: '/logos/clients/bureca.svg',
    alt: 'Bureca logo',
  },
  {
    name: 'NOCCO',
    src: '/logos/clients/nocco.png',
    alt: 'NOCCO logo',
  },
  {
    name: 'Malmö universitet',
    src: '/logos/clients/malmo-universitet.svg',
    alt: 'Malmö universitet logo',
  },
  {
    name: 'Malmö stad',
    src: '/logos/clients/malmo-stad.png',
    alt: 'Malmö stad logo',
  },
  {
    name: 'Momondo',
    src: '/logos/clients/momondo.png',
    alt: 'Momondo logo',
    scale: 1.15,
  },
  {
    name: 'Boohoo',
    src: '/logos/clients/boohoo.png',
    alt: 'Boohoo logo',
  },
  {
    name: 'Bona',
    src: '/logos/clients/bona.png',
    alt: 'Bona logo',
  },
];

export const BRAND_PROOF = {
  label: 'Brands I’ve worked with',
  items: BRAND_LOGOS,
} as const;

