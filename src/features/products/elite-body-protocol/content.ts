import { LINKS } from '../shared/links';
import type { ProductContent } from '../shared/types';
import thumbnail from './thumbnail.svg';

/**
 * /elite-body — copy for the Elite Body Protocol, the first product of the
 * standards/performance lane (Elite Standard), not the social-growth
 * ecosystem. It reuses the same checkout shell but stays off the /products
 * index and carries no cross-sell card: the buyer arrives from fitness
 * content, and nothing on the page should point them at creator products.
 */
export const PRODUCT = {
  title: 'Elite Body Protocol',
  description:
    'Twelve years of training distilled into one system — my exact schedule, every exercise from beginner to pro, the tips that actually matter, fast nutrition for people who hate meal prep, and the products I use.',
  tagline:
    'Build a body that reflects your standards. My exact training schedule, every exercise from beginner to pro, the lessons twelve years taught me — and nutrition fast enough that you will actually follow it.',
  href: LINKS.eliteBody,
  thumbnail,
  thumbnailAlt:
    'A weekly training schedule card with a rising progression line, in front of exercise library and nutrition cards.',
  checkout: {
    // TODO: replace price and href with the live payment link before launch.
    price: '$99',
    amount: 99,
    currency: 'USD',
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
  ],
} as const satisfies ProductContent;
