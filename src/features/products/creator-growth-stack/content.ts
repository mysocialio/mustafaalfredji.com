import { LINKS } from '../shared/links';
import type { ProductCard, ProductContent } from '../shared/types';
import thumbnail from './thumbnail.svg';

/**
 * /products/creator-growth-stack — the bundle.
 *
 * Three products that were always used together, sold as one: the hook that
 * earns the read, the system that writes the post, the doctrine that makes
 * both sound like you. $257 separately, $169 together.
 *
 * The bundle is its own fulfillment entry (see api/stripe.ts), not a pointer
 * at the three products — so what is inside can change without reissuing
 * anyone's receipt.
 */
export const PRODUCT = {
  title: 'The Creator Growth Stack',
  description:
    'The Threads Growth System, The Brand Doctrine System and The Hook Vault in one purchase — the complete stack for turning ideas into content people actually read.',
  tagline:
    'Three systems that were always meant to run together. The Hook Vault earns the read, the Threads Growth System writes the post, and the Brand Doctrine System makes both sound like you instead of like everyone else using the same AI. $257 bought separately.',
  kind: 'Bundle',
  href: LINKS.creatorGrowthStack,
  thumbnail,
  thumbnailAlt: 'Three product cards bound together by a brass bracket into a single stack.',
  checkout: {
    price: '$169',
    amount: 169,
    currency: 'USD',
    cta: 'Get the Creator Growth Stack',
    href: 'https://buy.stripe.com/9B6aEY5Na5p3gNa2sN0ZW07',
    includes: [
      'The Threads Growth System — the custom GPT that writes your Threads posts ($59)',
      'The Brand Doctrine System — the guided interview that documents your brand for AI ($149)',
      'The Hook Vault — the hook bank and AI documentation for openings that earn the read ($49)',
      'All three delivered instantly, each with its own permanent access link',
      'Lifetime access and updates on every item in the stack',
    ],
    note: 'One-time payment · Instant access to all three · $257 bought separately',
    guarantee: '30-day money-back guarantee on the whole stack. One email, no questions.',
  },
  body: [
    {
      paragraphs: [
        'Everyone has the same AI now. That is exactly why generic output stopped working: the models are identical, so the only variable left is what you feed them. These three products are the three things worth feeding them.',
        'They were built separately, but nobody uses one alone for long. The hook decides whether the post is read. The structure decides whether it travels. The doctrine decides whether it sounds like you. Miss any one and the other two underperform.',
      ],
    },
    {
      heading: 'What you get',
      list: [
        {
          lead: 'The Hook Vault',
          text: 'a bank of openings that already earned attention, organised by niche and reaction, plus the AI documentation that teaches Claude or ChatGPT to write new ones in your voice.',
        },
        {
          lead: 'The Threads Growth System',
          text: 'a custom GPT that takes a rough idea and a goal — followers or leads — and returns three hook options and a structured post built on how the Threads feed actually distributes.',
        },
        {
          lead: 'The Brand Doctrine System',
          text: 'a guided interview that turns your audience’s psychology into positioning, content pillars, verbal identity and one master context file that makes any AI chat instantly yours.',
        },
      ],
    },
    {
      heading: 'The order to use them in',
      paragraphs: [
        'Start with the Brand Doctrine System. It is the slowest and the one everything else reads from — an afternoon of guided interview produces the context file the other two get better with.',
        'Then load the Hook Vault documentation alongside it, so your AI writes openings on proven patterns in your documented voice. Then run the Threads Growth System for anything going to Threads specifically.',
      ],
    },
    {
      heading: 'Questions, answered',
      faq: [
        {
          question: 'Is this just the three products, or is there bundle-only content?',
          answer:
            'It is the three products, complete and unmodified, at $88 less than buying them separately. There is no bundle-only bonus held back to make the bundle look better — if something is worth including, it goes in the product itself where every buyer gets it.',
        },
        {
          question: 'I already own one of them. Can I get the rest cheaper?',
          answer:
            'Reply to your receipt from the product you own and I will send you a link for the difference. You should never pay twice for the same thing.',
        },
        {
          question: 'How is it delivered?',
          answer:
            'Instantly, and separately. After checkout you get one page with a permanent link for each item: two downloads and one private GPT. Each link keeps working forever and always serves the newest version.',
        },
        {
          question: 'Do I need ChatGPT or Claude?',
          answer:
            'You need at least one of them. The Threads Growth System is a custom GPT, so that part needs ChatGPT specifically. The Brand Doctrine System and the Hook Vault work in either.',
        },
        {
          question: 'What if it isn’t for me?',
          answer:
            'Thirty days, full refund on the whole stack, one email. If it does not make your content noticeably stronger, I do not want your money.',
        },
      ],
    },
  ],
} as const satisfies ProductContent;

export const CARD = {
  title: PRODUCT.title,
  description: 'All three creator systems in one purchase — $257 separately.',
  price: PRODUCT.checkout.price,
  href: PRODUCT.href,
  thumbnail,
} as const satisfies ProductCard;
