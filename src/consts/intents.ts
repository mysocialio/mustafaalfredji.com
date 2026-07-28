/**
 * Post intents — the movement an insight should create in the reader.
 *
 * Intent does not create routes and is separate from editorial format. It
 * keeps recommendations coherent by moving readers sideways or forward
 * through Mustafa's diagnose → reframe → build → prove → decide journey.
 */

export const BLOG_INTENTS = ['diagnose', 'reframe', 'build', 'prove', 'decide'] as const;

export type BlogIntent = (typeof BLOG_INTENTS)[number];

/**
 * Which intents may be recommended from a post of a given intent.
 * Rows are the current post, values are acceptable related posts.
 */
export const INTENT_COMPATIBILITY: Record<BlogIntent, readonly BlogIntent[]> = {
  diagnose: ['diagnose', 'reframe', 'build'],
  reframe: ['diagnose', 'reframe', 'build', 'prove'],
  build: ['build', 'prove', 'decide'],
  prove: ['build', 'prove', 'decide'],
  decide: ['prove', 'decide'],
};
