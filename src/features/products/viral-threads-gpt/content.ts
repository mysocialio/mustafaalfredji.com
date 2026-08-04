import { LINKS } from '../shared/links';
import type { ProductCard, ProductContent } from '../shared/types';
import thumbnail from './thumbnail.svg';

/** /products/viral-threads-gpt — copy for the custom GPT. */
export const PRODUCT = {
  title: 'Viral Threads GPT',
  description:
    'A custom GPT trained on tens of thousands of viral and successful threads — pick a goal, feed it your idea, and get a thread built on formulas that already worked.',
  tagline:
    'A custom GPT trained on tens of thousands of viral and successful threads. Feed it your idea, pick a goal — grow followers or drive leads — and it writes with formulas that already worked.',
  href: LINKS.viralThreadsGpt,
  thumbnail,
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
  ],
} as const satisfies ProductContent;

export const CARD = {
  title: PRODUCT.title,
  description:
    'A custom GPT trained on tens of thousands of viral threads — for followers or for leads.',
  price: PRODUCT.checkout.price,
  href: PRODUCT.href,
  thumbnail,
} as const satisfies ProductCard;
