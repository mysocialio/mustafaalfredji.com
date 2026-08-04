/**
 * Consent-gated Meta Pixel client.
 *
 * Loads only after advertising consent is allowed. Queues conversion events
 * until the SDK is ready so Lead / Contact / custom events are not dropped on
 * slow loads. Advanced matching (email, etc.) is available but unused until a
 * form on this site collects identity.
 */

export type MetaAdvancedMatching = {
  em?: string;
  fn?: string;
  ln?: string;
  /** YYYYMMDD */
  db?: string;
  ge?: 'f' | 'm';
  country?: string;
  external_id?: string;
};

type FbqFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: FbqFn;
    _fbq?: FbqFn;
  }
}

type QueuedEvent = {
  name: string;
  eventId: string;
  parameters: Record<string, string | number | boolean>;
};

/** Window event name for firing Meta conversions from anywhere in the UI. */
export const META_EVENT_NAME = 'ma:meta-event';

let matching: MetaAdvancedMatching = {};
let queuedEvents: QueuedEvent[] = [];
let scriptRequested = false;
let measurementEnabled = false;

export function getMetaPixelId(): string | undefined {
  const id = import.meta.env.PUBLIC_META_PIXEL_ID;
  return id && /^\d+$/.test(id) ? id : undefined;
}

/** True when a pixel id is configured — used to hide the consent banner otherwise. */
export function isMetaPixelConfigured(): boolean {
  return Boolean(getMetaPixelId());
}

export function loadMetaPixel(): void {
  const pixelId = getMetaPixelId();
  if (!pixelId || typeof window === 'undefined') return;

  measurementEnabled = true;

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else (fbq.queue ??= []).push(args);
    } as FbqFn;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
  }

  if (!scriptRequested) {
    scriptRequested = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
    window.fbq('init', pixelId, toInitParams(matching));
    window.fbq('track', 'PageView');
  } else {
    applyAdvancedMatching();
  }

  flushQueuedEvents();
}

/** Merge and push advanced matching into the live pixel when available. */
export function setMetaAdvancedMatching(next: MetaAdvancedMatching): void {
  matching = { ...matching, ...sanitizeMatching(next) };
  if (measurementEnabled) applyAdvancedMatching();
}

/**
 * Fire a Meta standard or custom event. Pass a stable `eventId` when you also
 * send a server-side Conversion API event so Meta can dedupe.
 */
export function trackMetaEvent(
  name: string,
  eventId: string,
  parameters: Record<string, string | number | boolean> = {},
): void {
  if (!name || !eventId) return;
  if (!measurementEnabled || !window.fbq || !scriptRequested) {
    queuedEvents.push({ name, eventId, parameters });
    return;
  }
  applyAdvancedMatching();
  window.fbq('track', name, parameters, { eventID: eventId });
}

export function disableMetaPixel(): void {
  measurementEnabled = false;
  matching = {};
  queuedEvents = [];
  for (const name of ['_fbp', '_fbc']) {
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
  }
}

function applyAdvancedMatching(): void {
  const pixelId = getMetaPixelId();
  if (!pixelId || !window.fbq || !scriptRequested) return;
  const params = toInitParams(matching);
  if (Object.keys(params).length === 0) return;
  window.fbq('init', pixelId, params);
}

function flushQueuedEvents(): void {
  if (!measurementEnabled || !window.fbq || !scriptRequested || queuedEvents.length === 0) {
    return;
  }
  const pending = queuedEvents;
  queuedEvents = [];
  for (const event of pending) {
    window.fbq('track', event.name, event.parameters, { eventID: event.eventId });
  }
}

function toInitParams(value: MetaAdvancedMatching): Record<string, string> {
  const params: Record<string, string> = {};
  if (value.em) params.em = value.em;
  if (value.fn) params.fn = value.fn;
  if (value.ln) params.ln = value.ln;
  if (value.db) params.db = value.db;
  if (value.ge) params.ge = value.ge;
  if (value.country) params.country = value.country;
  if (value.external_id) params.external_id = value.external_id;
  return params;
}

function sanitizeMatching(value: MetaAdvancedMatching): MetaAdvancedMatching {
  const result: MetaAdvancedMatching = {};
  if (value.em?.trim()) result.em = value.em.trim().toLowerCase();
  if (value.external_id?.trim()) result.external_id = value.external_id.trim().toLowerCase();
  if (value.fn?.trim()) result.fn = normalizeName(value.fn);
  if (value.ln?.trim()) result.ln = normalizeName(value.ln);
  if (value.db?.trim() && /^\d{8}$/.test(value.db.trim())) result.db = value.db.trim();
  if (value.ge === 'f' || value.ge === 'm') result.ge = value.ge;
  if (value.country?.match(/^[a-z]{2}$/i)) result.country = value.country.toLowerCase();
  return result;
}

function normalizeName(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '');
}
