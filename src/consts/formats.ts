/**
 * Editorial formats describe how an insight is packaged.
 *
 * They are deliberately separate from hubs (the brand world) and intent
 * (the movement the content should create in the reader).
 */

export const BLOG_FORMATS = [
  'article',
  'framework',
  'founder-note',
  'video',
  'case-study',
  'field-guide',
] as const;

export type BlogFormat = (typeof BLOG_FORMATS)[number];
