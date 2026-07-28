/**
 * Typed event catalogs.
 *
 * PostHog custom events and Meta standard events are declared separately so
 * each surface stays reviewable and typos become type errors.
 */

export const EVENTS = {
  CTA_CLICKED: 'cta_clicked',
  OUTBOUND_LINK_CLICKED: 'outbound_link_clicked',
} as const;

export type EventName = (typeof EVENTS)[keyof typeof EVENTS];

/** Only primitives are allowed as properties — no PII, no free-form objects. */
export type EventProperties = Record<string, string | number | boolean>;

/**
 * Meta Pixel standard event names we fire intentionally.
 * Fire via `trackMetaEvent` or `window.dispatchEvent(new CustomEvent('ma:meta-event', …))`.
 */
export const META_EVENTS = {
  PAGE_VIEW: 'PageView',
  CONTACT: 'Contact',
  LEAD: 'Lead',
  VIEW_CONTENT: 'ViewContent',
} as const;

export type MetaEventName = (typeof META_EVENTS)[keyof typeof META_EVENTS];
