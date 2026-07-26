import rss from '@astrojs/rss';
import type { APIContext } from 'astro';

import { getPublishedPosts, postDate } from '@/features/blog/lib/content';
import { blogPath } from '@/features/blog/lib/paths';
import { SITE } from '@/lib/site';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();

  return rss({
    title: `${SITE.name} — Blog`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    trailingSlash: true,
    items: posts.map(post => ({
      title: post.data.title,
      description: post.data.description,
      link: blogPath.post(post.id),
      pubDate: postDate(post),
    })),
  });
}
