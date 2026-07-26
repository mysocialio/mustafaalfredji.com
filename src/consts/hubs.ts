/**
 * Blog hubs — the topic pillars.
 *
 * Every post must belong to at least one hub, and each hub gets an archive
 * page at `/blog/hub/{slug}/`. Keep this list short and stable: hubs are
 * navigation and SEO structure, not tags.
 *
 * PLACEHOLDER VALUES — replace with your real pillars. Everything (schema
 * validation, archive routes, hub nav, the blog registry) derives from this
 * file, so renaming a hub here is the only edit needed. Existing posts must
 * then be updated to match or the build fails validation.
 */

export const BLOG_HUBS = [
  'building-products',
  'ai-engineering',
  'founder-lessons',
  'engineering-craft',
] as const;

export type BlogHub = (typeof BLOG_HUBS)[number];

type HubMeta = {
  label: string;
  description: string;
};

export const HUB_META: Record<BlogHub, HubMeta> = {
  'building-products': {
    label: 'Building Products',
    description: 'Shipping software people want — product decisions, launches, and lessons from the build.',
  },
  'ai-engineering': {
    label: 'AI Engineering',
    description: 'Working with LLMs, agents, and the systems that make AI useful in real products.',
  },
  'founder-lessons': {
    label: 'Founder Lessons',
    description: 'What running a company actually teaches you — the parts that do not fit in a pitch deck.',
  },
  'engineering-craft': {
    label: 'Engineering Craft',
    description: 'Code quality, architecture, and the habits that keep software calm to work on.',
  },
};

export function isBlogHub(value: string): value is BlogHub {
  return (BLOG_HUBS as readonly string[]).includes(value);
}
