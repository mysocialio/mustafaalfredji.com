/**
 * Related-post selection, ported from mysocial's matrix scorer and reduced
 * to the single-axis taxonomy: hub overlap scores, intent gates, freshness
 * decays, and a diversity cap keeps the list from collapsing into one hub.
 */
import { INTENT_COMPATIBILITY } from '@/consts/intents';

import { postDate } from './content';
import type { BlogPost } from './content';

const HUB_MATCH_SCORE = 2;
const FRESH_WINDOW_DAYS = 90;
const DECAY_HALF_LIFE_DAYS = 365;
const MAX_PER_PRIMARY_HUB = 2;

function freshnessMultiplier(post: BlogPost, now: Date): number {
  const ageDays = (now.getTime() - postDate(post).getTime()) / 86_400_000;
  if (ageDays <= FRESH_WINDOW_DAYS) return 1;
  return Math.exp(-(ageDays - FRESH_WINDOW_DAYS) / DECAY_HALF_LIFE_DAYS);
}

export function getRelatedPosts(
  current: BlogPost,
  allPosts: BlogPost[],
  limit = 3,
  now: Date = new Date(),
): BlogPost[] {
  const compatible = INTENT_COMPATIBILITY[current.data.intent];

  const scored = allPosts
    .filter(post => post.id !== current.id)
    .filter(post => compatible.includes(post.data.intent))
    .map(post => {
      const sharedHubs = post.data.hubs.filter(hub => current.data.hubs.includes(hub)).length;
      return { post, score: sharedHubs * HUB_MATCH_SCORE * freshnessMultiplier(post, now) };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);

  const picked: BlogPost[] = [];
  const perHub = new Map<string, number>();

  for (const { post } of scored) {
    if (picked.length >= limit) break;
    const primaryHub = post.data.hubs[0];
    if (!primaryHub) continue;
    const count = perHub.get(primaryHub) ?? 0;
    if (count >= MAX_PER_PRIMARY_HUB) continue;
    perHub.set(primaryHub, count + 1);
    picked.push(post);
  }

  return picked;
}
