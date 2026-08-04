import { useEffect } from 'react';

import {
  AD_CONSENT_CHANGED_EVENT,
  readAdvertisingConsent,
  type AdvertisingConsentChoice,
} from '@/lib/analytics/advertising-consent';
import {
  disableMetaPixel,
  isMetaPixelConfigured,
  loadMetaPixel,
  META_EVENT_NAME,
  trackMetaEvent,
} from '@/lib/analytics/meta-pixel';

/**
 * Boots the Meta Pixel when consent is already `allow`, and reacts to
 * consent / conversion events dispatched elsewhere in the UI.
 */
export default function MetaMeasurement() {
  useEffect(() => {
    if (!isMetaPixelConfigured()) return;

    if (readAdvertisingConsent() === 'allow') loadMetaPixel();

    const onMetaEvent = (event: Event) => {
      const detail = (
        event as CustomEvent<{
          name: string;
          eventId: string;
          parameters?: Record<string, string | number | boolean>;
        }>
      ).detail;
      if (detail?.name && detail.eventId) {
        trackMetaEvent(detail.name, detail.eventId, detail.parameters);
      }
    };

    const onConsentChanged = (event: Event) => {
      const choice = (event as CustomEvent<{ choice: AdvertisingConsentChoice }>).detail
        ?.choice;
      if (choice === 'allow') loadMetaPixel();
      if (choice === 'reject') disableMetaPixel();
    };

    window.addEventListener(META_EVENT_NAME, onMetaEvent);
    window.addEventListener(AD_CONSENT_CHANGED_EVENT, onConsentChanged);
    return () => {
      window.removeEventListener(META_EVENT_NAME, onMetaEvent);
      window.removeEventListener(AD_CONSENT_CHANGED_EVENT, onConsentChanged);
    };
  }, []);

  return null;
}
