import { LINKS } from '../shared/links';
import type { ProductCard, ProductContent } from '../shared/types';
import thumbnail from './thumbnail.svg';

/** /products/threads-growth-system — copy for the custom GPT. */
export const PRODUCT = {
  title: 'The Threads Growth System',
  description:
    'A custom GPT that writes high-performing Threads posts using the hooks, structures and emotional psychology behind content that spreads — for followers or for leads.',
  tagline:
    'A custom GPT by Mustafa Alfredji, built for Meta’s Threads. Feed it your idea, pick a goal — grow followers or drive leads — and it writes your post on the hooks, structures and emotional psychology behind content that spreads, tuned to how the Threads feed actually distributes.',
  kind: 'Custom GPT',
  href: LINKS.threadsGrowthSystem,
  thumbnail,
  thumbnailAlt:
    'A thread of three connected posts being assembled, with a highlighted opening card.',
  checkout: {
    price: '$59',
    amount: 59,
    currency: 'USD',
    cta: 'Get the Threads Growth System',
    href: 'https://buy.stripe.com/28E7sM6Re04JgNac3n0ZW04',
    includes: [
      'Instant access to the private Threads Growth System GPT — unlisted, yours for life',
      'Follower engine: structures built to earn reach and turn readers into followers',
      'Lead engine: structures built to start the conversations that become clients',
      'Built on how Threads actually ranks: replies, early velocity and the recommendation feed',
      'Every draft opens with three hook options, written to stop the scroll',
      'Runs inside your own ChatGPT — no new app, no subscription',
    ],
    note: 'One-time payment · Instant access · Requires ChatGPT',
    guarantee: '30-day money-back guarantee. One email, no questions.',
  },
  body: [
    {
      paragraphs: [
        'Threads is the fastest place to grow a text audience right now — the feed actively recommends posts to people who don’t follow you. But that cuts both ways: structure decides whether a post travels or dies in the first hour, and most posts are structured by improvisation.',
        'The Threads Growth System doesn’t guess at structure. It writes your idea on the hooks, post architectures and emotional psychology behind content that spreads — and it knows the mechanics of the platform it’s writing for.',
      ],
    },
    {
      heading: 'Two goals, two engines',
      list: [
        {
          lead: 'Grow followers',
          text: 'structures built to earn reach and convert readers into followers: hooks that stop the scroll, builds that hold attention, endings that give people a reason to follow.',
        },
        {
          lead: 'Drive leads',
          text: 'structures built to turn attention into conversations: posts engineered to surface the right readers and move them toward a reply, a DM or your offer.',
        },
      ],
      visual: 'thread-loop',
    },
    {
      heading: 'Built on how Threads actually works',
      paragraphs: [
        'Threads is not X with a new coat of paint. Replies are the strongest ranking signal, the first hour decides distribution, posts cap at 500 characters, and the recommendation feed — not your follower count — decides who sees you.',
        'The system writes for those mechanics: endings engineered to earn replies, single posts and multi-post threads that respect the format, and one idea per post so every card in a thread can travel on its own.',
      ],
    },
    {
      heading: 'How to use it',
      paragraphs: [
        'Open the GPT inside ChatGPT. Give it your idea — a lesson, a story, an opinion, a result — and tell it the goal: followers or leads. It returns three hook options and a structured post or thread built on the matching engine, in your words. Then iterate with one-word commands: more hooks, make it a thread, tighten, remix.',
      ],
    },
    {
      heading: 'Who it’s for',
      paragraphs: [
        'Creators and founders building on Threads who have ideas but keep watching their posts die in the first hour. If you want every post built on structure and platform mechanics instead of hope, this is the fix.',
      ],
    },
    {
      heading: 'Questions, answered',
      faq: [
        {
          question: 'Is this for Meta’s Threads app or for X threads?',
          answer:
            'Meta’s Threads. The whole system is tuned to how that platform distributes: reply-driven ranking, the recommendation feed, 500-character posts and multi-post threads. The writing principles carry anywhere, but Threads is what it’s built for.',
        },
        {
          question: 'Do I need a paid ChatGPT plan?',
          answer:
            'You need a ChatGPT account. Free accounts can use custom GPTs with usage limits; a paid plan removes most of those limits. Either way there’s nothing extra to install — the GPT runs inside the ChatGPT you already have.',
        },
        {
          question: 'How do I get access after buying?',
          answer:
            'Instantly. The Threads Growth System is a private, unlisted GPT — after checkout you get your personal access link. Open it once and it stays in your ChatGPT sidebar forever, updates included.',
        },
        {
          question: 'Will it sound like me?',
          answer:
            'Yes — it writes your ideas, not stock content. Tell it about your niche or paste a couple of your posts and it matches how you talk. It also runs every draft through rules that strip the tells of AI writing.',
        },
        {
          question: 'What if it isn’t for me?',
          answer:
            'Thirty days, full refund, one email. If it doesn’t make your Threads noticeably stronger, I don’t want your money.',
        },
      ],
    },
  ],
} as const satisfies ProductContent;

export const CARD = {
  title: PRODUCT.title,
  description:
    'A custom GPT that writes high-performing Threads posts — grow followers or drive leads.',
  price: PRODUCT.checkout.price,
  href: PRODUCT.href,
  thumbnail,
} as const satisfies ProductCard;
