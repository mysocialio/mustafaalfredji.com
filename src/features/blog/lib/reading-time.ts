/**
 * Reading time from raw MDX source. Deliberately rough — strips markup and
 * counts words at a fixed pace. Precision is not the point; honesty about
 * length is.
 */

const WORDS_PER_MINUTE = 200;

export function readingTimeMinutes(source: string): number {
  const text = source
    // Fenced code blocks read much faster than prose word counts suggest.
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~[\]()!-]/g, ' ');

  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function formatReadingTime(source: string): string {
  return `${readingTimeMinutes(source)} min read`;
}
