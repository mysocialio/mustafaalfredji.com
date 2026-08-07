import { LINKS } from '../shared/links';
import type { ProductCard, ProductContent } from '../shared/types';
import thumbnail from './thumbnail.svg';

/** /products/hook-vault — copy for the hook library. */
export const PRODUCT = {
  title: 'The Hook Vault',
  description:
    'A hook bank of winning openings across niches, plus the AI documentation that turns them into your hooks — so the right opening is minutes away, never a blank page.',
  tagline:
    'Two things in one download: a large bank of hooks that already earned attention, sorted by niche and by the reaction they provoke — and the AI documentation that teaches Claude or ChatGPT to write new ones in your voice, instead of returning the same recycled openings everyone else is posting.',
  href: LINKS.hookVault,
  thumbnail,
  thumbnailAlt:
    'A stack of hook cards, with one lifted forward and its opening line highlighted.',
  checkout: {
    price: '$49',
    amount: 49,
    currency: 'USD',
    cta: 'Buy the Hook Vault',
    href: 'https://buy.stripe.com/4gMeVeejG2cR40o9Vf0ZW06',
    includes: [
      'The hook bank: winning openings organised by niche and by the reaction they earn',
      'The AI documentation: context files that teach Claude or ChatGPT to write hooks in your voice',
      'The patterns behind hooks that keep working, so you can generate your own',
      'Writing structures that carry a hook through to the point and the action after it',
      'The usage system: hook → idea → platform',
      'Lifetime access, including updates',
    ],
    note: 'One-time payment · Instant download · Works with Claude and ChatGPT',
    guarantee: '30-day money-back guarantee. One email, no questions.',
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
          lead: 'The hook bank',
          text: 'a large library of openings that already earned attention, organised by niche and by the reaction they provoke: curiosity, tension, recognition, proof. You search by intent instead of scrolling.',
        },
        {
          lead: 'The AI documentation',
          text: 'context files you load into Claude or ChatGPT so it writes hooks on these patterns in your voice — not the generic openings a cold prompt returns.',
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
  ],
} as const satisfies ProductContent;

export const CARD = {
  title: PRODUCT.title,
  description:
    'A hook bank of winning openings across niches, plus the AI documentation to write your own.',
  price: PRODUCT.checkout.price,
  href: PRODUCT.href,
  thumbnail,
} as const satisfies ProductCard;
