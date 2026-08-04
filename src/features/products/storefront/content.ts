import { LINKS } from '../shared/links';

/** /products — storefront copy: the header and the beyond-products strip. */
export const INDEX = {
  title: 'Digital Products',
  description:
    'Self-serve systems for growing on social media: short-form video, hooks, strategy and AI. The same thinking behind the client work, packaged so you can move alone.',
  kicker: 'Digital products',
  heading: 'The System, in Your Own Hands.',
  lede: 'Not every stage needs a strategist. These products package the same thinking behind my client work into systems you buy once and run yourself — at your pace, on your terms.',
  beyond: {
    kicker: 'When you want more than a product',
    heading: 'The rest of the ecosystem.',
    items: [
      {
        title: 'The Social Growth Blueprint',
        description:
          'The done-with-you version: a growth strategy I build around your actual data, audience and market.',
        cta: 'Apply for a Growth Blueprint',
        href: LINKS.growthBlueprint,
      },
      {
        title: 'MySocial',
        description:
          'Give your AI its social memory. Connect your channels and turn content history, performance and audience reactions into usable context.',
        cta: 'Explore MySocial',
        href: LINKS.mysocial,
        external: true,
      },
    ],
  },
} as const;
