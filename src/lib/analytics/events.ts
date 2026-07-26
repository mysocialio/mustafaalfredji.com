/**
 * Typed event catalog.
 *
 * Every custom event the site can send is declared here, so the analytics
 * surface is reviewable in one file and typos become type errors rather than
 * silent orphan events in PostHog.
 */

export const EVENTS = {
  CTA_CLICKED: 'cta_clicked',
  OUTBOUND_LINK_CLICKED: 'outbound_link_clicked',
} as const;

export type EventName = (typeof EVENTS)[keyof typeof EVENTS];

/** Only primitives are allowed as properties — no PII, no free-form objects. */
export type EventProperties = Record<string, string | number | boolean>;
