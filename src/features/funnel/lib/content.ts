/**
 * /apply — the application form's copy and question design.
 *
 * The form is built around one finding that holds across the conversion
 * literature: what kills completion is not the number of questions, it is the
 * effort of the *first* one. So the first two steps are a single tap each and
 * only the third asks for name and email. Optional context stays collapsed:
 * useful for the visitor who has it, invisible to the visitor who does not.
 *
 * Nothing here manufactures urgency. There is no countdown and no "2 spots
 * left"; the reassurance under the button is a promise about reply time, which
 * is a claim that can actually be kept.
 */

export const APPLY_STEPS = 3;

export type IntentId =
  | 'rebuild'
  | 'social-growth'
  | 'vip'
  | 'ai'
  | 'custom-ai'
  | 'call'
  | 'collab'
  | 'speaking'
  | 'media'
  | 'partnership'
  | 'investment'
  | 'other';

export type StageId = 'exploring' | 'building' | 'established' | 'company';

/**
 * Step 1 — one tap.
 *
 * `slugs` are the `?intent=` values already linked from across the site
 * (AI, social-growth, rebuild, VIP, the offer pages). They are matched, never
 * invented: changing one silently breaks a deep link, so treat this list as
 * the contract those pages depend on.
 */
export const INTENTS: ReadonlyArray<{
  id: IntentId;
  label: string;
  hint: string;
  slugs: readonly string[];
}> = [
  {
    id: 'social-growth',
    label: 'Social growth',
    hint: 'Positioning, platforms, content and the path from attention to business',
    slugs: ['social-growth', 'growth-blueprint', 'social-system'],
  },
  {
    id: 'ai',
    label: 'AI transformation',
    hint: 'Putting AI to work inside how you or your company actually operate',
    slugs: ['ai', 'ai-blueprint', 'ai-sprint'],
  },
  {
    id: 'custom-ai',
    label: 'A custom AI system',
    hint: 'Something built for your workflow, not bought off a shelf',
    slugs: ['custom-ai'],
  },
  {
    id: 'rebuild',
    label: 'Rebuilding yourself',
    hint: 'Standards, focus and the personal system underneath the work',
    slugs: ['rebuild'],
  },
  {
    id: 'vip',
    label: 'MySocial VIP',
    hint: 'Building products, software and partnerships around an audience',
    slugs: ['vip'],
  },
  {
    id: 'call',
    label: '1:1 call',
    hint: 'A focused hour — strategy, content, AI or the next decision',
    slugs: ['call', '1-1', '1on1'],
  },
  {
    id: 'partnership',
    label: 'Partnership or investment',
    hint: 'Ventures, equity and longer-term collaboration',
    slugs: ['partnership', 'investment'],
  },
  {
    id: 'collab',
    label: 'Brand collaboration',
    hint: 'Campaigns and sponsored work',
    slugs: ['collab'],
  },
  {
    id: 'speaking',
    label: 'Speaking or media',
    hint: 'Events, stages, podcasts and press',
    slugs: ['speaking', 'media', 'event'],
  },
  {
    id: 'other',
    label: 'Something else',
    hint: 'Tell me in your own words',
    slugs: ['other', 'custom'],
  },
];

/**
 * The generic /apply entry point deliberately shows only four broad routes.
 * More specific IDs remain above because offer-page deep links use them for
 * routing and attribution without asking the visitor the same question twice.
 */
export const PUBLIC_INTENTS = [
  {
    id: 'social-growth',
    label: 'Grow an audience or business',
    hint: 'Content, positioning, products or demand',
  },
  {
    id: 'ai',
    label: 'Put AI to work',
    hint: 'Strategy, automation or a custom system',
  },
  {
    id: 'rebuild',
    label: 'Rebuild how I operate',
    hint: 'Standards, focus, body or consistency',
  },
  {
    id: 'partnership',
    label: 'Invite or partner',
    hint: 'Speaking, media, brand, investment or collaboration',
  },
] as const satisfies ReadonlyArray<{ id: IntentId; label: string; hint: string }>;

/** Step 2 — one tap. Qualification and a second commitment at the same time. */
export const STAGES: ReadonlyArray<{ id: StageId; label: string; hint: string }> = [
  { id: 'exploring', label: 'Considering the next move', hint: 'I am still deciding what makes sense' },
  { id: 'building', label: 'Actively working on it', hint: 'Something is underway right now' },
  { id: 'established', label: 'Already seeing results', hint: 'There is real traction to build on' },
  { id: 'company', label: 'This is for a company', hint: 'I am enquiring on behalf of a team' },
];

/** Deep-link slug → the option it selects. Built from `INTENTS`, never by hand. */
export const INTENT_BY_SLUG: Record<string, IntentId> = Object.fromEntries(
  INTENTS.flatMap(intent => intent.slugs.map(slug => [slug, intent.id])),
);

export function resolveIntent(slug: string | null | undefined): IntentId | null {
  const key = slug?.trim().toLowerCase();
  return key ? (INTENT_BY_SLUG[key] ?? null) : null;
}

export const COPY = {
  heading: 'Let’s find the right way to work together.',
  lede: 'Two quick choices, then your name and email. It takes less than 30 seconds.',

  assurances: ['Read by me', 'Private by default', 'Reply within two business days'],
  stepLabels: ['Goal', 'Situation', 'Contact'],
  estimatedTime: 'Under 30 seconds',

  process: [
    {
      title: 'Personal review',
      body: 'I review the enquiry myself, not through a sales team or automated qualifier.',
    },
    {
      title: 'An honest answer',
      body: 'If I am not the right fit, I will say so and point you towards the clearest next step I can.',
    },
    {
      title: 'A focused conversation',
      body: 'If there is a fit, the first conversation starts with your outcome rather than a generic pitch.',
    },
  ],

  steps: {
    intent: {
      question: 'What would you like help with?',
      helper: 'Choose the closest fit.',
    },
    stage: {
      question: 'Where are you right now?',
      helper: 'One tap helps me route your enquiry at the right level.',
    },
    contact: {
      question: 'Where should I reply?',
      helper: 'Name and email are enough. Add context only if it will help.',
    },
  },

  /**
   * Shown once a deep link has already answered step 1 for them. The label
   * keeps its own casing — lowercasing it turns "AI transformation" into "ai
   * transformation" and "MySocial VIP" into "mysocial vip".
   */
  prefilled: (label: string) =>
    `You came here for ${label}, so I have already selected it.`,

  fields: {
    name: { label: 'Name', placeholder: 'Your name' },
    email: { label: 'Email', placeholder: 'you@company.com' },
    link: { label: 'Website or profile', optional: 'Optional', placeholder: 'https://yourcompany.com' },
    message: {
      label: 'Anything useful to know?',
      optional: 'Optional',
      placeholder: 'One sentence is enough.',
    },
    optionalDetails: 'Add a link or note',
  },

  submit: {
    idle: 'Get a personal reply',
    sending: 'Sending…',
    reassurance: 'No newsletter. No automated sales sequence.',
  },

  success: {
    heading: 'Thank you — I have it.',
    body: 'I will review it personally and reply from mustafa@mysocial.io — usually within two business days.',
  },

  errors: {
    name: 'Let me know what to call you.',
    email: 'That email doesn’t look right.',
    network: 'That didn’t send. Check your connection and try again.',
    generic: 'Something went wrong on my end. Try again, or email mustafa@mysocial.io directly.',
  },

  back: 'Previous step',
  progress: (current: number, total: number) => `Step ${current} of ${total}`,
} as const;
