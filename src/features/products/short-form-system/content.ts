import { LINKS } from '../shared/links';
import type { ProductCard, ProductContent } from '../shared/types';
import thumbnail from './thumbnail.svg';

/** /products/short-form-system — copy for the short-form video course. */
export const PRODUCT = {
  title: 'The Short-Form System',
  description:
    'The complete short-form video course: the exact structure behind my viral videos, plus scripting, hooks, equipment, batching, editing, publishing and repurposing — from first video to repeatable growth.',
  tagline:
    'The complete short-form video system, taught the way I actually run it: the structure my viral videos share, how we script and find hooks, the equipment I film with, how we batch without burning out, edit, publish — and turn one video into a week of content.',
  href: LINKS.shortFormSystem,
  thumbnail,
  thumbnailAlt:
    'A vertical short-form video frame with a hook bar and play button, between a script card, a batching calendar and repurposed mini-clips.',
  checkout: {
    // TODO: replace price and href with the live payment link before launch.
    price: '$129',
    amount: 129,
    currency: 'USD',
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
  ],
} as const satisfies ProductContent;

export const CARD = {
  title: PRODUCT.title,
  description:
    'The complete short-form video course: structure, hooks, scripting, equipment, batching, editing and repurposing.',
  price: PRODUCT.checkout.price,
  href: PRODUCT.href,
  thumbnail,
} as const satisfies ProductCard;
