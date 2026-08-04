import { LINKS } from '../shared/links';
import type { ProductCard, ProductContent } from '../shared/types';
import thumbnail from './thumbnail.svg';

/** /products/brand-doctrine — copy for the brand documentation system. */
export const PRODUCT = {
  title: 'The Brand Doctrine System',
  description:
    'A guided AI experience that turns your audience’s hidden psychology — desires, fears, shame stories, identities — into a complete brand documentation stack built to be loaded into AI. Any niche, any format.',
  tagline:
    'Everyone has the same AI now. The difference is what you feed it. A guided experience that documents your brand the way strategists document it for clients — audience psychology, hidden desires, voice, hooks — and compiles it into context files that make AI write content only you could post.',
  href: LINKS.brandDoctrine,
  thumbnail,
  thumbnailAlt:
    'Five stacked doctrine layers feeding into one master brand document with a highlighted title.',
  checkout: {
    // TODO: replace price and href with the live payment link before launch.
    price: '$149',
    cta: 'Get the Doctrine System',
    href: '#',
    includes: [
      'The complete doctrine stack: fourteen brand documents, built for your niche',
      'The guided AI experience: interviews that extract what you know but never wrote down',
      'The psychology layer: your audience’s hidden desires, shame stories and unmet needs',
      'Your voice, power words and hook strategy — documented, not guessed',
      'The master context file: load your whole brand into Claude or ChatGPT',
      'Works in any niche, any format, on any platform',
      'Lifetime access, including updates',
    ],
    note: 'One-time payment · Instant digital access',
  },
  body: [
    {
      paragraphs: [
        'AI was supposed to be the advantage. Then everyone got the same models, and every feed filled with the same content. The bottleneck moved: it is no longer who can generate — it is who has something worth generating from.',
        'This is the system behind my own brands: a documentation stack that goes deeper than logos and tone words, down to the psychology of the people you want to reach — and a guided AI experience that builds that stack with you, for your niche.',
      ],
    },
    {
      heading: 'Not a brand kit',
      paragraphs: [
        'Brand kits document how you look. Doctrines document why people follow, save, share and buy: the desires your audience acts on but never says out loud, the stories they tell themselves about their own struggles, the identities they want to become and the ones they fear they already are.',
        'It is built on the psychology the fathers of modern advertising used to move millions — held to one hard rule: make the truth easier to feel, never a lie easier to believe.',
      ],
    },
    {
      heading: 'The stack, layer by layer',
      list: [
        {
          lead: 'Foundation',
          text: 'who you are, who it’s for and what you stand against: your identity, your audience profile, your ideal enemy, and the identities your audience aspires to — or fears becoming.',
        },
        {
          lead: 'The psychology engine',
          text: 'the hidden desires underneath the stated ones, the shame stories your audience never posts about, and the false beliefs your content exists to replace.',
        },
        {
          lead: 'Language',
          text: 'your voice, your spoken-simple script style, and the power words your market learns to associate with you and nobody else.',
        },
        {
          lead: 'Attention',
          text: 'your hook strategy, and the sharing psychology behind it — including who a repost is secretly for.',
        },
        {
          lead: 'The growth system',
          text: 'content pillars with a job each, format architecture for your media, and the path from attention to business.',
        },
        {
          lead: 'The master context file',
          text: 'everything compiled into one file that turns a generic AI into your content engine.',
        },
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'You don’t write documents — you answer questions. The guided experience interviews you the way a strategist would: what your audience says they want, what they would never admit wanting, who they secretly hope sees their progress. Then it generates the stack layer by layer, for your review. Correct one document, and everything downstream inherits the correction.',
        'When it’s done, you own the folder: clean documents that drop into Claude, ChatGPT or Notion. From then on, every hook, script and post your AI writes is aimed by it.',
      ],
    },
    {
      heading: 'Who it’s for',
      paragraphs: [
        'Creators, founders and personal brands who use AI to publish but sound like everyone else — and anyone starting from zero who wants the brand decided before the posting begins. It works in any niche and any format, because it documents the one thing that never changes platforms: your audience’s psychology.',
        'The Hook Vault and the Short-Form System give you execution. This is the operating system they plug into.',
      ],
    },
  ],
} as const satisfies ProductContent;

export const CARD = {
  title: PRODUCT.title,
  description:
    'A guided AI experience that documents your audience’s hidden psychology — and makes AI write content only you could post.',
  price: PRODUCT.checkout.price,
  href: PRODUCT.href,
  thumbnail,
} as const satisfies ProductCard;
