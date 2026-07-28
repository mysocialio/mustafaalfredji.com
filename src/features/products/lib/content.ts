/**
 * /products copy — the self-serve tier of the social ecosystem.
 *
 * The rule inherited from the social-growth spec: never present everything as
 * one offer. Strategy is Mustafa, AI social memory is MySocial, and digital
 * products exist so people can run the system alone. These pages sell
 * ownership and pace, not access to me — each product page is a simple
 * checkout: one thumbnail, one title, one body, one buy box.
 */

/** Every destination the product pages route to, in one place. */
export const LINKS = {
  products: '/products',
  hookVault: '/products/hook-vault',
  socialMediaBlueprint: '/products/social-media-blueprint',
  viralThreadsGpt: '/products/viral-threads-gpt',
  socialGrowth: '/social-growth',
  growthBlueprint: '/social-growth/blueprint',
  mysocial: 'https://mysocial.io',
} as const;

/** A prose block on a product page: optional heading, paragraphs, list. */
export type BodySection = {
  readonly heading?: string;
  readonly paragraphs?: readonly string[];
  /** List items render as "lead — text", with the lead emphasised. */
  readonly list?: readonly { lead?: string; text: string }[];
  /**
   * Name of a slot the page shell fills with a graphic (see the
   * motion-visuals skill). Rendered after the section's prose.
   */
  readonly visual?: string;
};

/* ---- /products — the index ----------------------------------------------- */

export const INDEX = {
  title: 'Digital Products',
  description:
    'Self-serve systems for growing on social media: The Hook Vault and The Social Media Blueprint. The same thinking behind the client work, packaged so you can move alone.',
  kicker: 'Digital products',
  heading: 'The System, in Your Own Hands.',
  lede: 'Not every stage needs a strategist. These products package the same thinking behind my client work into systems you buy once and run yourself — at your pace, on your terms.',
  beyond: {
    kicker: 'When you want more than a product',
    heading: 'The rest of the ecosystem.',
    items: [
      {
        title: 'The Social Growth Blueprint',
        description:
          'The done-with-you version: a growth strategy I build around your actual data, audience and market.',
        cta: 'Apply for a Growth Blueprint',
        href: LINKS.growthBlueprint,
      },
      {
        title: 'MySocial',
        description:
          'Give your AI its social memory. Connect your channels and turn content history, performance and audience reactions into usable context.',
        cta: 'Explore MySocial',
        href: LINKS.mysocial,
        external: true,
      },
    ],
  },
} as const;

/* ---- /products/hook-vault ------------------------------------------------ */

export const HOOK_VAULT = {
  title: 'The Hook Vault',
  description:
    'A practical library of hooks, patterns and writing structures built to earn attention — organised so the right opening is minutes away, never a blank page.',
  tagline:
    'A practical library of hooks, patterns and writing structures built to earn attention — organised so the right opening is minutes away, never a blank page.',
  thumbnailAlt:
    'A stack of hook cards, with one lifted forward and its opening line highlighted.',
  checkout: {
    // TODO: replace price and href with the live payment link before launch.
    price: '$49',
    cta: 'Buy the Hook Vault',
    href: '#',
    includes: [
      'The complete hook library, organised by intent',
      'The patterns behind hooks that keep working',
      'Writing structures for full posts',
      'The usage system: hook → idea → platform',
      'Lifetime access, including updates',
    ],
    note: 'One-time payment · Instant digital access',
  },
  body: [
    {
      paragraphs: [
        'The feed does not read your post and then decide. It reads your first line. Strong ideas with weak openings lose to weak ideas with strong ones — every day, on every platform.',
        'Hooks are not tricks. They are the difference between publishing and being read. The Vault treats them as a craft you can learn, not a lottery you enter.',
      ],
    },
    {
      heading: 'What’s inside',
      list: [
        {
          lead: 'The hook library',
          text: 'opening lines organised by the reaction they earn: curiosity, tension, recognition, proof. You search by intent instead of scrolling.',
        },
        {
          lead: 'The patterns',
          text: 'the recurring structures behind hooks that keep working, so you can generate your own instead of recycling everyone else’s.',
        },
        {
          lead: 'The writing structures',
          text: 'post frameworks that carry earned attention through to the point, and to the action you want after it.',
        },
        {
          lead: 'The usage system',
          text: 'how to match hook to idea, platform and format, so the library becomes a habit instead of a bookmark.',
        },
      ],
    },
    {
      heading: 'How to use it',
      paragraphs: [
        'Start from the idea, not the library. Decide what the post needs to do, pull the hook family that earns that reaction, and pick a structure that carries it. Most posts go from blank page to working draft in minutes.',
      ],
    },
    {
      heading: 'Who it’s for',
      paragraphs: [
        'Creators, founders and marketers who publish regularly and are tired of watching strong ideas die unread. If you already have things to say, the Vault makes sure they get heard.',
      ],
    },
  ] satisfies readonly BodySection[],
} as const;

/* ---- /products/social-media-blueprint ------------------------------------ */

export const SOCIAL_MEDIA_BLUEPRINT = {
  title: 'The Social Media Blueprint',
  description:
    'A clear system for choosing your platforms, content topics, formats and path from attention to business — decide once, then execute with confidence.',
  tagline:
    'A clear system for choosing your platforms, content topics, formats and the path from attention to business — so every post has a job before you write it.',
  thumbnailAlt:
    'A blueprint diagram of platforms, topics and formats converging into one path to business.',
  checkout: {
    // TODO: replace price and href with the live payment link before launch.
    price: '$79',
    cta: 'Buy the Blueprint',
    href: '#',
    includes: [
      'The platform decision framework',
      'The content topic map',
      'Format selection, matched to capacity',
      'The path from attention to business',
      'Lifetime access, including updates',
    ],
    note: 'One-time payment · Instant digital access',
  },
  body: [
    {
      paragraphs: [
        'Most people run social media on defaults. Platform chosen by habit. Topics chosen by mood. Formats copied from whoever went viral last week. It produces activity — and activity without direction is the most expensive thing on social media.',
        'The Blueprint replaces defaults with decisions. You make them once, deliberately. Then execution gets simple.',
      ],
    },
    {
      heading: 'Four decisions, made once',
      list: [
        {
          lead: 'Your platforms',
          text: 'where to show up, decided by where your strengths and your market overlap, not by where everyone else happens to be.',
        },
        {
          lead: 'Your content topics',
          text: 'the topics you can own: what you know deeply, what your audience wants, and what still compounds a year from now.',
        },
        {
          lead: 'Your formats',
          text: 'the formats that fit your topics and your real capacity, so publishing stays sustainable instead of heroic.',
        },
        {
          lead: 'Your path to business',
          text: 'how attention turns into enquiries, products and revenue: mapped before you post, not improvised after.',
        },
      ],
    },
    {
      heading: 'Who it’s for',
      paragraphs: [
        'Creators and founders who are willing to publish but tired of guessing — and anyone restarting who wants the next attempt built on decisions instead of momentum.',
        'If you want the strategy built for you instead, that is the Social Growth Blueprint — the done-with-you service. This product is for moving alone.',
      ],
    },
  ] satisfies readonly BodySection[],
} as const;

/* ---- /products/viral-threads-gpt ------------------------------------------ */

export const VIRAL_THREADS_GPT = {
  title: 'Viral Threads GPT',
  description:
    'A custom GPT trained on tens of thousands of viral and successful threads — pick a goal, feed it your idea, and get a thread built on formulas that already worked.',
  tagline:
    'A custom GPT trained on tens of thousands of viral and successful threads. Feed it your idea, pick a goal — grow followers or drive leads — and it writes with formulas that already worked.',
  thumbnailAlt:
    'A thread of three connected posts being assembled, with a highlighted opening card.',
  checkout: {
    // TODO: replace price and href with the live payment link before launch.
    price: '$59',
    cta: 'Get Viral Threads GPT',
    href: '#',
    includes: [
      'Instant access to the Viral Threads GPT',
      'Trained on tens of thousands of viral, proven threads',
      'Follower mode: formulas built to grow your audience',
      'Lead mode: structures built to start conversations that convert',
      'Works inside ChatGPT — no setup',
      'Lifetime access, including updates',
    ],
    note: 'One-time payment · Requires ChatGPT',
  },
  body: [
    {
      paragraphs: [
        'Most threads die at post one. Not because the idea was weak, but because the structure was improvised — no hook, no build, no reason to follow or reply at the end.',
        'Viral Threads GPT does not guess at structure. It is trained on tens of thousands of threads that actually travelled, and it writes yours on the patterns they share.',
      ],
    },
    {
      heading: 'Two goals, two engines',
      list: [
        {
          lead: 'Grow followers',
          text: 'formulas built to earn reach and turn readers into followers: hooks that stop the scroll, builds that hold attention, endings that convert the reader into an audience.',
        },
        {
          lead: 'Drive leads',
          text: 'proven structures that turn attention into conversations: threads engineered to surface the right readers and move them toward a reply, a DM or your offer.',
        },
      ],
      visual: 'thread-loop',
    },
    {
      heading: 'How to use it',
      paragraphs: [
        'Open the GPT inside ChatGPT. Give it your idea — a lesson, a story, an opinion, a result. Tell it the goal: followers or leads. It returns a structured thread, built on a formula with a track record, in your words.',
      ],
    },
    {
      heading: 'Who it’s for',
      paragraphs: [
        'Creators and founders who publish on X, Threads or LinkedIn and want every thread built on structure instead of hope. If you have ideas but your threads keep dying at post one, this is the fix.',
      ],
    },
  ] satisfies readonly BodySection[],
} as const;

/* ---- Cross-sell cards ----------------------------------------------------- */

/**
 * Compact cards for the "other products" strip at the end of each product
 * page. Thumbnails stay with the page shells (they own the asset imports).
 */
export const PRODUCT_CARDS = {
  hookVault: {
    title: HOOK_VAULT.title,
    description:
      'A practical library of hooks, patterns and writing structures built to earn attention.',
    price: HOOK_VAULT.checkout.price,
    href: LINKS.hookVault,
  },
  socialMediaBlueprint: {
    title: SOCIAL_MEDIA_BLUEPRINT.title,
    description:
      'Choose your platforms, topics, formats and the path from attention to business — decided once.',
    price: SOCIAL_MEDIA_BLUEPRINT.checkout.price,
    href: LINKS.socialMediaBlueprint,
  },
  viralThreadsGpt: {
    title: VIRAL_THREADS_GPT.title,
    description:
      'A custom GPT trained on tens of thousands of viral threads — for followers or for leads.',
    price: VIRAL_THREADS_GPT.checkout.price,
    href: LINKS.viralThreadsGpt,
  },
} as const;
