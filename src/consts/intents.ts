/**
 * Post intents — what a post is *for*.
 *
 * Intent does not create routes. It exists to keep recommendations coherent:
 * the related-posts scorer only pairs posts whose intents make sense together
 * (an announcement should not surface under a deep tutorial, for example).
 */

export const BLOG_INTENTS = ['essay', 'tutorial', 'note', 'announcement'] as const;

export type BlogIntent = (typeof BLOG_INTENTS)[number];

/**
 * Which intents may be recommended from a post of a given intent.
 * Rows are the current post, values are acceptable related posts.
 */
export const INTENT_COMPATIBILITY: Record<BlogIntent, readonly BlogIntent[]> = {
  essay: ['essay', 'tutorial', 'note'],
  tutorial: ['tutorial', 'essay', 'note'],
  note: ['note', 'essay', 'tutorial'],
  announcement: ['announcement', 'essay'],
};
