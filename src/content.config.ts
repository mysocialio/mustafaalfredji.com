/**
 * Content collections (Astro Content Layer API).
 *
 * Posts are self-contained folders: `src/content/blog/{slug}/index.mdx` with
 * the hero image beside it. The `image()` helper turns `heroImage` into
 * ImageMetadata so `astro:assets` optimizes it at build time — no manual
 * WebP pipeline needed.
 */
import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

import { BLOG_FORMATS } from './consts/formats';
import { BLOG_HUBS } from './consts/hubs';
import { BLOG_INTENTS } from './consts/intents';

const blog = defineCollection({
  loader: glob({ pattern: '**/index.mdx', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: image(),
      heroAlt: z.string().min(1),
      hubs: z
        .array(z.enum(BLOG_HUBS))
        .max(2, { message: 'Use one primary hub and at most one secondary hub' })
        .nonempty({ message: 'Every post needs at least one hub' }),
      intent: z.enum(BLOG_INTENTS),
      format: z.enum(BLOG_FORMATS).default('article'),
      /** Rendered as a visible FAQ and emitted as FAQPage JSON-LD. */
      quickAnswers: z
        .array(
          z.object({
            question: z.string().min(1),
            answer: z.string().min(1),
          }),
        )
        .max(5)
        .optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
