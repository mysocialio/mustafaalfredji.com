import { LINKS } from '../shared/links';
import type { ProductCard, ProductContent } from '../shared/types';
import thumbnail from './thumbnail.svg';

/** /products/social-media-blueprint — copy for the self-serve strategy system. */
export const PRODUCT = {
  title: 'The Social Media Blueprint',
  description:
    'A clear system for choosing your platforms, content topics, formats and path from attention to business — decide once, then execute with confidence.',
  tagline:
    'A clear system for choosing your platforms, content topics, formats and the path from attention to business — so every post has a job before you write it.',
  href: LINKS.socialMediaBlueprint,
  thumbnail,
  thumbnailAlt:
    'A blueprint diagram of platforms, topics and formats converging into one path to business.',
  checkout: {
    // TODO: replace price and href with the live payment link before launch.
    price: '$79',
    amount: 79,
    currency: 'USD',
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
  ],
} as const satisfies ProductContent;

export const CARD = {
  title: PRODUCT.title,
  description:
    'Choose your platforms, topics, formats and the path from attention to business — decided once.',
  price: PRODUCT.checkout.price,
  href: PRODUCT.href,
  thumbnail,
} as const satisfies ProductCard;
