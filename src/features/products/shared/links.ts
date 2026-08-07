/** Every destination the product pages route to, in one place. */
export const LINKS = {
  products: '/products',
  brandDoctrine: '/products/brand-doctrine',
  creatorGrowthStack: '/products/creator-growth-stack',
  hookVault: '/products/hook-vault',
  socialMediaBlueprint: '/products/social-media-blueprint',
  threadsGrowthSystem: '/products/threads-growth-system',
  shortFormSystem: '/products/short-form-system',
  // The standards/performance lane — deliberately outside /products so
  // fitness traffic from social lands on a clean page, not the storefront.
  eliteBody: '/elite-body',
  socialGrowth: '/social-growth',
  growthBlueprint: '/social-growth/blueprint',
  mysocial: 'https://mysocial.io',
} as const;
