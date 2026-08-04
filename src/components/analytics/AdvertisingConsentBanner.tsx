import { useEffect, useRef, useState } from 'react';

import {
  readAdvertisingConsent,
  writeAdvertisingConsent,
  type AdvertisingConsentChoice,
} from '@/lib/analytics/advertising-consent';
import { isMetaPixelConfigured } from '@/lib/analytics/meta-pixel';

type Choice = AdvertisingConsentChoice | null;

const choiceButton =
  'min-h-11 rounded-ma-md border border-ma-line-strong bg-ma-surface-solid px-5 text-sm font-semibold text-ma-text transition-colors hover:border-ma-accent disabled:opacity-50';

/**
 * First-visit banner asking for Meta measurement consent.
 *
 * Hidden when no pixel id is configured, or when a choice is already stored.
 * Consent is written client-side — this site has no server runtime.
 *
 * While it is on screen it publishes its own height as `--ma-bottom-inset` on
 * the root element, so anything else pinned to the bottom of the viewport — the
 * /apply action bar, for one — can sit clear of it instead of underneath it.
 */
export default function AdvertisingConsentBanner() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [managing, setManaging] = useState(false);
  const [pending, setPending] = useState(false);
  const bannerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isMetaPixelConfigured()) {
      setReady(true);
      return;
    }
    setChoice(readAdvertisingConsent());
    setReady(true);
  }, []);

  /**
   * Track the rendered height rather than hardcoding one — "Manage
   * preferences" expands the panel, and the copy wraps differently on a narrow
   * screen. Cleared on unmount so the inset disappears with the banner.
   */
  useEffect(() => {
    const node = bannerRef.current;
    const root = document.documentElement;
    if (!node) {
      root.style.removeProperty('--ma-bottom-inset');
      return;
    }

    const publish = () => {
      // 12px matches the banner's own `bottom-3` offset.
      root.style.setProperty('--ma-bottom-inset', `${Math.ceil(node.offsetHeight) + 12}px`);
    };

    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(node);

    return () => {
      observer.disconnect();
      root.style.removeProperty('--ma-bottom-inset');
    };
  }, [ready, choice, managing]);

  const save = (next: AdvertisingConsentChoice) => {
    setPending(true);
    writeAdvertisingConsent(next);
    setChoice(next);
    setPending(false);
  };

  if (!ready || !isMetaPixelConfigured() || choice) return null;

  return (
    <section
      ref={bannerRef}
      className="fixed inset-x-3 bottom-3 z-300 mx-auto max-w-[720px] rounded-ma-lg border border-ma-line bg-ma-paper/95 p-4 shadow-ma-md backdrop-blur-xl sm:p-5"
      role="region"
      aria-label="Cookie choices"
    >
      <div className="sm:flex sm:items-end sm:justify-between sm:gap-6">
        <div className="max-w-[420px]">
          <h2 className="m-0 font-deck text-[1.45rem] font-normal leading-tight text-ma-text">
            Help me understand what works.
          </h2>
          <p className="mb-0 mt-1.5 text-[0.82rem] leading-relaxed text-ma-muted">
            Optional Meta cookies show which campaigns bring people here. The
            rest of the site works either way.
          </p>
        </div>
        <div className="mt-4 grid shrink-0 grid-cols-2 gap-2 sm:mt-0">
          <button
            type="button"
            disabled={pending}
            onClick={() => save('allow')}
            className={choiceButton}
          >
            Allow
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => save('reject')}
            className={choiceButton}
          >
            Reject
          </button>
        </div>
      </div>

      {managing && (
        <div className="mt-4 grid gap-2 border-t border-ma-line pt-4 text-[0.78rem] leading-relaxed text-ma-muted sm:grid-cols-2">
          <div className="rounded-ma-md bg-ma-surface-solid/70 px-3.5 py-3">
            <strong className="block text-ma-text">Essential</strong>
            Preferences and analytics needed to run the site stay on.
          </div>
          <div className="rounded-ma-md bg-ma-surface-solid/70 px-3.5 py-3">
            <strong className="block text-ma-text">Meta measurement</strong>
            Connects visits to ad campaigns only when you allow it.
          </div>
        </div>
      )}

      <div className="mt-3">
        <button
          type="button"
          aria-expanded={managing}
          onClick={() => setManaging(value => !value)}
          className="text-[0.76rem] font-semibold text-ma-muted underline underline-offset-4"
        >
          {managing ? 'Hide preferences' : 'Manage preferences'}
        </button>
      </div>
    </section>
  );
}
