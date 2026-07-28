import { useEffect, useState } from 'react';

import {
  readAdvertisingConsent,
  writeAdvertisingConsent,
  type AdvertisingConsentChoice,
} from '@/lib/analytics/advertising-consent';
import { isMetaPixelConfigured } from '@/lib/analytics/meta-pixel';

type Choice = AdvertisingConsentChoice | null;

/**
 * Compact toggle for revisiting Meta measurement consent — place on a future
 * privacy page. Hidden when no pixel id is configured.
 */
export default function AdvertisingMeasurementControl() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!isMetaPixelConfigured()) {
      setReady(true);
      return;
    }
    setChoice(readAdvertisingConsent());
    setReady(true);
  }, []);

  const save = (next: AdvertisingConsentChoice) => {
    setPending(true);
    writeAdvertisingConsent(next);
    setChoice(next);
    setPending(false);
  };

  if (!ready || !isMetaPixelConfigured()) return null;

  const allowed = choice === 'allow';

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-ma-lg border border-ma-line bg-ma-surface-solid/70 px-4 py-3">
      <span className="text-sm font-semibold text-ma-text">
        Advertising measurement is {allowed ? 'on' : 'off'}.
      </span>
      <button
        type="button"
        disabled={pending}
        onClick={() => save(allowed ? 'reject' : 'allow')}
        className="rounded-ma-pill border border-ma-line-strong px-4 py-2 text-sm font-semibold text-ma-text disabled:opacity-50"
      >
        {pending ? 'Saving…' : allowed ? 'Turn off' : 'Turn on'}
      </button>
    </div>
  );
}
