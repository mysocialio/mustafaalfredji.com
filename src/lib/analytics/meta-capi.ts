/**
 * Server-side Meta Conversions API sender.
 *
 * The browser pixel in `meta-pixel.ts` is only half the picture: iOS privacy
 * settings, ad blockers and tracking-prevention drop a meaningful share of it.
 * CAPI reports the same conversion from the server, where none of that
 * applies. Both halves carry one shared `event_id` so Meta collapses them into
 * a single Lead rather than counting it twice.
 *
 * Runs inside the Cloudflare Worker, so hashing uses Web Crypto — `node:crypto`
 * does not exist there. Normalisation is deliberately identical to what Meta
 * documents: it matches on the hash, so `Mustafa ` and `mustafa` are different
 * people unless every producer trims and lowercases the same way.
 *
 * @see https://developers.facebook.com/docs/marketing-api/conversions-api/parameters
 */

import type { MetaEventName } from './events';
import { serverEnv } from '@/lib/server-env';

/** Plaintext in, hashed on the way out — callers never hash themselves. */
export type MetaMatchingInput = {
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
  country?: string | null;
  /** Meta browser + click cookies. Never hashed. */
  fbp?: string | null;
  fbc?: string | null;
  clientIp?: string | null;
  userAgent?: string | null;
};

export type MetaConversionInput = {
  eventName: MetaEventName;
  /** Must equal the `eventID` the browser pixel fires, or Meta double-counts. */
  eventId: string;
  sourceUrl: string;
  matching: MetaMatchingInput;
  /** Non-PII context only — never answer text, names, or free-form messages. */
  customData?: Record<string, string | number | boolean>;
  eventTime?: number;
};

type MetaConfig = {
  pixelId: string;
  token: string;
  graphVersion: string;
  testEventCode?: string;
};

/**
 * Read at request time from the Cloudflare runtime, never inlined at build.
 * See `@/lib/server-env` — a build-time read here would be constant-folded to
 * `undefined` and this whole sender would vanish from the bundle as dead code.
 */
export async function readMetaCapiConfig(): Promise<MetaConfig | null> {
  const pixelId = await serverEnv('PUBLIC_META_PIXEL_ID');
  const token = await serverEnv('META_CONVERSIONS_API_TOKEN');
  if (!pixelId || !/^\d+$/.test(pixelId) || !token) return null;
  return {
    pixelId,
    token,
    graphVersion: (await serverEnv('META_GRAPH_API_VERSION')) || 'v23.0',
    testEventCode: await serverEnv('META_TEST_EVENT_CODE'),
  };
}

/**
 * Fire-and-forget by design: a Meta outage must never cost us the enquiry.
 * Returns whether it was accepted so the caller can log, not so it can retry.
 */
export async function sendMetaConversion(input: MetaConversionInput): Promise<boolean> {
  const config = await readMetaCapiConfig();
  if (!config) return false;

  let payload: Awaited<ReturnType<typeof buildMetaPayload>>;
  try {
    payload = await buildMetaPayload(input, config.testEventCode);
  } catch (error) {
    console.error('[meta-capi] payload invalid', { event: input.eventName, error });
    return false;
  }

  const endpoint = `https://graph.facebook.com/${config.graphVersion}/${config.pixelId}/events?access_token=${encodeURIComponent(config.token)}`;
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      console.error('[meta-capi] rejected', {
        event: input.eventName,
        status: response.status,
        body: await response.text(),
      });
      return false;
    }
    return true;
  } catch (error) {
    console.error('[meta-capi] request failed', { event: input.eventName, error });
    return false;
  }
}

export async function buildMetaPayload(input: MetaConversionInput, testEventCode?: string) {
  const userData = await buildUserData(input.matching);
  // Website events are rejected without these, and the rejection is only
  // visible inside Events Manager — so fail here, where it is loud.
  if (!userData.client_user_agent) throw new Error('Meta website events require client_user_agent');
  if (!input.sourceUrl?.trim()) throw new Error('Meta website events require event_source_url');

  return {
    data: [
      {
        event_name: input.eventName,
        event_time: input.eventTime ?? Math.floor(Date.now() / 1000),
        event_id: input.eventId,
        action_source: 'website' as const,
        event_source_url: input.sourceUrl,
        user_data: userData,
        ...(input.customData ? { custom_data: input.customData } : {}),
      },
    ],
    ...(testEventCode ? { test_event_code: testEventCode } : {}),
  };
}

export async function buildUserData(
  input: MetaMatchingInput,
): Promise<Record<string, string | string[]>> {
  const data: Record<string, string | string[]> = {};

  if (input.email?.trim()) data.em = [await hash(normalizeEmail(input.email))];
  if (input.firstName?.trim()) data.fn = [await hash(normalizeName(input.firstName))];
  if (input.lastName?.trim()) data.ln = [await hash(normalizeName(input.lastName))];
  if (input.phone?.trim()) {
    const digits = input.phone.replace(/[^\d]/g, '');
    if (digits) data.ph = [await hash(digits)];
  }
  if (input.country?.match(/^[a-z]{2}$/i)) data.country = [await hash(input.country.toLowerCase())];

  // Click / browser identifiers are matched verbatim — hashing destroys them.
  if (input.fbp) data.fbp = input.fbp;
  if (input.fbc) data.fbc = input.fbc;
  if (input.clientIp) data.client_ip_address = input.clientIp;
  if (input.userAgent?.trim()) data.client_user_agent = input.userAgent.trim();

  return data;
}

export async function hash(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

function normalizeName(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '');
}

/**
 * Rebuilds `_fbc` from an `fbclid` when Meta's own cookie is missing.
 *
 * `_fbc` is only ever written by the pixel, so an ad click that lands before
 * advertising consent is granted — or with the pixel blocked — loses its click
 * attribution entirely. The format is fixed: `fb.1.<timestamp_ms>.<fbclid>`.
 */
export function deriveFbc(
  fbclid: string | null | undefined,
  clickedAtMs = Date.now(),
): string | null {
  const id = fbclid?.trim();
  return id ? `fb.1.${clickedAtMs}.${id}` : null;
}
