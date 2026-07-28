/**
 * Blog hubs — the three permanent worlds of Mustafa's personal brand.
 *
 * Every post has one primary hub (the first value in frontmatter) and may
 * have one secondary hub when it genuinely connects two worlds. Hubs create
 * navigation and SEO structure at `/blog/hub/{slug}/`; narrower subjects
 * belong in topics rather than becoming more hubs.
 */

export const BLOG_HUBS = ['build-the-person', 'build-the-brand', 'build-the-system'] as const;

export type BlogHub = (typeof BLOG_HUBS)[number];

type HubMeta = {
  label: string;
  description: string;
};

export const HUB_META: Record<BlogHub, HubMeta> = {
  'build-the-person': {
    label: 'Build the Person',
    description:
      'Identity, standards, emotional clarity, performance, and the body required to hold the next level.',
  },
  'build-the-brand': {
    label: 'Build the Brand',
    description:
      'Positioning, voice, content, audience intelligence, and the systems that turn expertise into demand.',
  },
  'build-the-system': {
    label: 'Build the System',
    description:
      'AI, products, software, workflows, and founder lessons about turning clear thinking into leverage.',
  },
};

export function isBlogHub(value: string): value is BlogHub {
  return (BLOG_HUBS as readonly string[]).includes(value);
}
