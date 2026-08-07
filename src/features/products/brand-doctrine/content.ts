import { LINKS } from '../shared/links';
import type { ProductCard, ProductContent } from '../shared/types';
import thumbnail from './thumbnail.svg';

/** /products/brand-doctrine — copy for the brand documentation system. */
export const PRODUCT = {
  title: 'The Brand Doctrine System',
  description:
    'A guided interview system that turns your audience’s hidden psychology — desires, fears, shame stories, identities — into a complete brand documentation stack for your own Claude or ChatGPT. Any niche, any format.',
  tagline:
    'Everyone has the same AI now. The difference is what you feed it. A guided system that documents your brand the way strategists document it for clients — audience psychology, hidden desires, voice, hooks — then compiles it into context files that make AI write content only you could post. It runs inside your own Claude or ChatGPT: no new app, no subscription.',
  href: LINKS.brandDoctrine,
  thumbnail,
  thumbnailAlt:
    'Five stacked doctrine layers feeding into one master brand document with a highlighted title.',
  checkout: {
    price: '$149',
    amount: 149,
    currency: 'USD',
    cta: 'Get the Doctrine System',
    // TODO: paste the live Stripe Payment Link before launch — see
    // docs/how-to-make-a-digital-product-page.md → "Selling and fulfillment".
    href: '#',
    includes: [
      'Instant download: the guided interview system, fourteen doctrine templates, and a step-by-step setup tutorial',
      'The Doctrine Architect: an AI strategist that interviews you inside your own Claude or ChatGPT Project',
      'The psychology layer: your audience’s hidden desires, shame stories and unmet needs — documented',
      'Your voice, power words and hook strategy — extracted from how you actually talk, not guessed',
      'The master context file: your whole brand compiled into one file that makes any AI chat instantly yours',
      'Works in any niche, any format, on any platform — B2B or B2C',
      'Lifetime access and updates: the same download link always serves the newest version',
    ],
    note: 'One-time payment · Instant download · Lifetime updates',
    guarantee: '30-day money-back guarantee. One email, no questions.',
  },
  body: [
    {
      paragraphs: [
        'AI was supposed to be the advantage. Then everyone got the same models, and every feed filled with the same content. The bottleneck moved: it is no longer who can generate — it is who has something worth generating from.',
        'This is the system behind my own brands: a documentation stack that goes deeper than logos and tone words, down to the psychology of the people you want to reach — and a guided interview that builds that stack with you, for your niche, inside the AI you already use.',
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
        'You don’t write documents — you answer questions. Download the system, load it into a Claude Project or ChatGPT Project (the setup guide walks you through it — about ten minutes), and type “Begin.” The Doctrine Architect interviews you the way a strategist would: what your audience says they want, what they would never admit wanting, who they secretly hope sees their progress.',
        'Then it generates your stack layer by layer, for your review. Correct one document, and everything downstream inherits the correction. When it’s done, you own the folder: fourteen clean documents plus the master context file that makes every fresh chat instantly on-brand.',
      ],
      link: {
        href: '/blog/load-your-brand-into-a-claude-or-chatgpt-project/',
        label: 'See exactly what setup looks like',
      },
    },
    {
      heading: 'Who it’s for',
      paragraphs: [
        'Creators, founders and personal brands who use AI to publish but sound like everyone else — and anyone starting from zero who wants the brand decided before the posting begins. It works in any niche and any format, because it documents the one thing that never changes platforms: your audience’s psychology.',
        'The Hook Vault and the Short-Form System give you execution. This is the operating system they plug into.',
      ],
    },
    {
      heading: 'Questions, answered',
      faq: [
        {
          question: 'Is this an app or a download?',
          answer:
            'A download. You get a folder of files and load them into a Claude Project or ChatGPT Project — the guided experience runs inside the AI you already use. Nothing new to sign up for, nothing to subscribe to.',
        },
        {
          question: 'Which AI do I need?',
          answer:
            'A Claude or ChatGPT account that supports Projects — both work, and the setup tutorial covers each one click by click. If you can start a chat, you can set this up in about ten minutes.',
        },
        {
          question: 'How is this different from just prompting ChatGPT?',
          answer:
            'A prompt tells AI what to do — it still knows nothing about you. This builds the fourteen documents that make it know your audience’s psychology, your voice and your strategy, so every hook and script starts from your brand instead of the average of the internet.',
        },
        {
          question: 'Will it work for my niche?',
          answer:
            'The system documents the one thing every niche shares: the psychology of the people you want to reach. The interview adapts to what you sell — creator, coach, freelancer, founder, B2B or B2C — and the stack it generates is yours, not a template with your name pasted in.',
        },
        {
          question: 'How do updates reach me?',
          answer:
            'Your download link is permanent and always serves the latest version. When the system improves, re-download, swap the system files in your project, and keep every document you’ve generated — your doctrines are never overwritten.',
        },
        {
          question: 'What if it isn’t for me?',
          answer:
            'Thirty days, full refund, one email. If this doesn’t make your AI meaningfully better at sounding like you, I don’t want your money.',
        },
      ],
    },
  ],
} as const satisfies ProductContent;

export const CARD = {
  title: PRODUCT.title,
  description:
    'A guided interview system for your own Claude or ChatGPT that documents your audience’s hidden psychology — and makes AI write content only you could post.',
  price: PRODUCT.checkout.price,
  href: PRODUCT.href,
  thumbnail,
} as const satisfies ProductCard;
