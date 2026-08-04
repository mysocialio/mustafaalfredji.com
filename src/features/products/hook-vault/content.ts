import { LINKS } from '../shared/links';
import type { ProductCard, ProductContent } from '../shared/types';
import thumbnail from './thumbnail.svg';

/** /products/hook-vault — copy for the hook library. */
export const PRODUCT = {
  title: 'The Hook Vault',
  description:
    'A practical library of hooks, patterns and writing structures built to earn attention — organised so the right opening is minutes away, never a blank page.',
  tagline:
    'A practical library of hooks, patterns and writing structures built to earn attention — organised so the right opening is minutes away, never a blank page.',
  href: LINKS.hookVault,
  thumbnail,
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
  ],
} as const satisfies ProductContent;

export const CARD = {
  title: PRODUCT.title,
  description:
    'A practical library of hooks, patterns and writing structures built to earn attention.',
  price: PRODUCT.checkout.price,
  href: PRODUCT.href,
  thumbnail,
} as const satisfies ProductCard;
