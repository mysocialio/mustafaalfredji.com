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
  shortFormSystem: '/products/short-form-system',
  // The standards/performance lane — deliberately outside /products so
  // fitness traffic from social lands on a clean page, not the storefront.
  eliteBody: '/elite-body',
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
    'Self-serve systems for growing on social media: short-form video, hooks, strategy and AI. The same thinking behind the client work, packaged so you can move alone.',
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

/* ---- /products/short-form-system ------------------------------------------ */

export const SHORT_FORM_SYSTEM = {
  title: 'The Short-Form System',
  description:
    'The complete short-form video course: the exact structure behind my viral videos, plus scripting, hooks, equipment, batching, editing, publishing and repurposing — from first video to repeatable growth.',
  tagline:
    'The complete short-form video system, taught the way I actually run it: the structure my viral videos share, how we script and find hooks, the equipment I film with, how we batch without burning out, edit, publish — and turn one video into a week of content.',
  thumbnailAlt:
    'A vertical short-form video frame with a hook bar and play button, between a script card, a batching calendar and repurposed mini-clips.',
  checkout: {
    // TODO: replace price and href with the live payment link before launch.
    price: '$129',
    cta: 'Get the System',
    href: '#',
    includes: [
      'The viral video structure I use on every video',
      'How to find the hook inside any idea — and write it',
      'My complete scripting process, idea to final line',
      'The exact equipment I film with, plus the minimal starter setup',
      'The batching system: weeks of content without burnout',
      'The editing and publishing workflow, step by step',
      'The repurposing map: one video, every platform',
      'How views become leads, customers and a brand',
      'Lifetime access, including updates',
    ],
    note: 'One-time payment · Instant digital access',
  },
  body: [
    {
      paragraphs: [
        'Short-form video is the cheapest attention available right now — and most people waste it. They film when inspired, post when they remember, and hope the algorithm notices. Hope is not a structure.',
        'This is the full system behind my videos, end to end: the structure that keeps going viral, the process that turns views into leads and a brand, and the workflow that makes publishing every week sustainable instead of heroic. Not theory — the exact way I plan, film, edit, publish and repurpose.',
      ],
    },
    {
      heading: 'The system, module by module',
      list: [
        {
          lead: 'The viral structure',
          text: 'the shape every one of my videos follows — hook, tension, payoff, reason to follow — and why it keeps working across topics and platforms.',
        },
        {
          lead: 'Hooks',
          text: 'how to identify the hook hiding inside an idea, and how to write openings that earn the next three seconds instead of losing them.',
        },
        {
          lead: 'Scripting',
          text: 'my scripting process from idea to final line: what gets written word for word, what stays loose, and how a script protects retention.',
        },
        {
          lead: 'The equipment',
          text: 'the exact cameras, mics and lighting I use — and the minimal setup that is more than enough to start, because gear is never the bottleneck.',
        },
        {
          lead: 'Batching without burnout',
          text: 'how we film weeks of content in days: idea banks, filming blocks and a rhythm that survives busy seasons and low motivation.',
        },
        {
          lead: 'Edit and publish',
          text: 'the editing principles that hold attention — pacing, captions, cuts — and the publishing checklist that ships every video the same way.',
        },
        {
          lead: 'Repurposing',
          text: 'the map that turns one video into content for every platform: cut-downs, captions, threads and carousels, without it feeling recycled.',
        },
        {
          lead: 'From views to business',
          text: 'how attention converts: positioning, calls to action, and the path that moves a viewer to a follower, a lead and a buyer.',
        },
      ],
    },
    {
      heading: 'How to use it',
      paragraphs: [
        'Go through it once like a course. Then it becomes your operating rhythm: bank ideas, script, batch, edit, publish, repurpose — the same loop I run every week. The videos change. The system does not.',
      ],
    },
    {
      heading: 'Who it’s for',
      paragraphs: [
        'Creators, founders and marketers starting short-form — or already posting without results. If you have something to say and a phone to say it with, this is the complete path from first video to a repeatable engine for growth, leads and brand.',
      ],
    },
  ] satisfies readonly BodySection[],
} as const;

/* ---- /elite-body — Elite Body Protocol ------------------------------------ */

/**
 * The first product of the standards/performance lane (Elite Standard), not
 * the social-growth ecosystem. It reuses the same checkout shell but stays
 * off the /products index and carries no cross-sell strip: the buyer arrives
 * from fitness content, and nothing on the page should point them at
 * creator products.
 */
export const ELITE_BODY_PROTOCOL = {
  title: 'Elite Body Protocol',
  description:
    'Twelve years of training distilled into one system — my exact schedule, every exercise from beginner to pro, the tips that actually matter, fast nutrition for people who hate meal prep, and the products I use.',
  tagline:
    'Build a body that reflects your standards. My exact training schedule, every exercise from beginner to pro, the lessons twelve years taught me — and nutrition fast enough that you will actually follow it.',
  thumbnailAlt:
    'A weekly training schedule card with a rising progression line, in front of exercise library and nutrition cards.',
  checkout: {
    // TODO: replace price and href with the live payment link before launch.
    price: '$99',
    cta: 'Get the Protocol',
    href: '#',
    includes: [
      'My complete weekly training schedule — the one I actually run',
      'The full exercise library: beginner, intermediate and pro versions',
      'Form tips and plateau-breakers from twelve years of training',
      'Fast nutrition hacks — no meal prep, no cooking marathons',
      'The exact products and supplements I use, and what I skip',
      'Lifetime access, including updates',
    ],
    note: 'One-time payment · Instant digital access · Launch price',
  },
  body: [
    {
      paragraphs: [
        'You do not need another program. You need one system you stop renegotiating. Most people fail in the gym the way they fail everywhere else — not from a lack of information, but from restarting with a new plan every time progress asks for patience.',
        'This is the system I have refined over twelve years of training. Not theory assembled from other people’s results — the schedule, the exercise progressions and the eating habits that survived twelve years of real life, busy weeks and low motivation. The proof walks into the room before I say a word.',
      ],
    },
    {
      heading: 'What’s inside',
      list: [
        {
          lead: 'The training schedule',
          text: 'my exact weekly split — what I train, in what order, and how it fits around a full life instead of demanding your life fit around it.',
        },
        {
          lead: 'The exercise library',
          text: 'every exercise in the system with beginner, intermediate and pro versions, so you enter at your level and the plan grows with you instead of expiring on you.',
        },
        {
          lead: 'The tips and tricks',
          text: 'form cues, tempo, recovery and the small adjustments that separate twelve years of progress from one year repeated twelve times.',
        },
        {
          lead: 'Fast nutrition',
          text: 'how to hit your protein and calories when you refuse to live in the kitchen — written by someone exactly that lazy about food.',
        },
        {
          lead: 'The products',
          text: 'the supplements and gear I actually use, what each one is for, and the popular ones I skip on purpose.',
        },
      ],
    },
    {
      heading: 'How to use it',
      paragraphs: [
        'Pick your level. Run the schedule. Eat by the hacks instead of a spreadsheet. When an exercise gets easy, move up one progression. The plan does not change every month — you do.',
      ],
    },
    {
      heading: 'Who it’s for',
      paragraphs: [
        'Beginners who want to skip years of trial and error, and experienced lifters stuck rotating programs instead of progressing through one. If you want a body that reflects your standards — without turning fitness into your whole personality — this is the only system you need.',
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
  shortFormSystem: {
    title: SHORT_FORM_SYSTEM.title,
    description:
      'The complete short-form video course: structure, hooks, scripting, equipment, batching, editing and repurposing.',
    price: SHORT_FORM_SYSTEM.checkout.price,
    href: LINKS.shortFormSystem,
  },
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
