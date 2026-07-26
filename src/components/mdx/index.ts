/**
 * The explicit component map handed to `<Content components={mdxComponents} />`.
 *
 * Deliberately not auto-imported: this file is the reviewable catalog of
 * everything MDX content is allowed to render, and adding a component here is
 * the single step that makes it available to every post.
 */
import Callout from '@/components/mdx/Callout.astro';
import Figure from '@/components/mdx/Figure.astro';
import StatGrid from '@/components/mdx/StatGrid.astro';
import Steps from '@/components/mdx/Steps.astro';

export const mdxComponents = {
  Callout,
  Figure,
  StatGrid,
  Steps,
};
