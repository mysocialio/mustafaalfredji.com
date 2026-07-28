/**
 * Client-side advertising consent.
 *
 * The site is fully static, so there is no `/api/advertising-consent` cookie
 * endpoint like Elite. Consent lives in `localStorage` (and a readable cookie
 * mirror for tools that only see cookies). The Meta pixel only loads after
 * an explicit `allow`.
 */

export type AdvertisingConsentChoice = 'allow' | 'reject';

export const AD_CONSENT_STORAGE_KEY = 'ma-ad-consent';
export const AD_CONSENT_COOKIE = 'ma-ad-consent';
export const AD_CONSENT_CHANGED_EVENT = 'ma:advertising-consent-changed';

const MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

export function readAdvertisingConsent(): AdvertisingConsentChoice | null {
  if (typeof window === 'undefined') return null;

  try {
    const fromStorage = window.localStorage.getItem(AD_CONSENT_STORAGE_KEY);
    if (fromStorage === 'allow' || fromStorage === 'reject') return fromStorage;
  } catch {
    // Private mode / blocked storage — fall through to the cookie.
  }

  const match = document.cookie.match(new RegExp(`(?:^|; )${AD_CONSENT_COOKIE}=([^;]+)`));
  const fromCookie = match?.[1];
  if (fromCookie === 'allow' || fromCookie === 'reject') return fromCookie;

  return null;
}

export function writeAdvertisingConsent(choice: AdvertisingConsentChoice): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(AD_CONSENT_STORAGE_KEY, choice);
  } catch {
    // Still write the cookie so a choice is remembered somehow.
  }

  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${AD_CONSENT_COOKIE}=${choice}; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;

  window.dispatchEvent(
    new CustomEvent(AD_CONSENT_CHANGED_EVENT, { detail: { choice } }),
  );
}
