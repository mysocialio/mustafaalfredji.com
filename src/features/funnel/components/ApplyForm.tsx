import { useEffect, useRef, useState } from 'react';

import { EVENTS, META_EVENTS } from '@/lib/analytics/events';
import { META_EVENT_NAME, setMetaAdvancedMatching } from '@/lib/analytics/meta-pixel';
import { trackEvent } from '@/lib/analytics/posthog';
import {
  APPLY_STEPS,
  COPY,
  INTENTS,
  PUBLIC_INTENTS,
  STAGES,
  resolveIntent,
  type IntentId,
  type StageId,
} from '../lib/content';

/**
 * The application form.
 *
 * Two tap-only questions before anything has to be typed. Each tap
 * auto-advances, so momentum is the default and the visitor has committed
 * twice before meeting a keyboard.
 *
 * A visitor arriving on `/apply?intent=ai-sprint` has already answered step 1
 * by clicking the CTA that sent them — asking again would be a step backwards,
 * so the form starts on step 2 and says why. That is the "smart" part: the
 * page knows where they came from and does not re-ask.
 *
 * On mobile this renders as a full-screen stepper: one question per screen,
 * the panel scrolled to and focused on every transition, and the submit action
 * pinned within thumb reach. Auto-advance without moving the viewport is worse
 * than no auto-advance — the answer appears somewhere the visitor cannot see.
 */
/**
 * Mirrors the caps in `src/features/funnel/api/apply.ts`. Enforced here too so
 * an over-long value is prevented at the keyboard rather than bounced back from
 * the server as a generic "something went wrong".
 */
const FIELD_LIMITS = { name: 120, email: 320, link: 500, message: 5000 } as const;

export default function ApplyForm() {
  // Read the deep link during the first render so the initial paint is already
  // correct — starting on step 1 and jumping would undo the head start.
  const [{ intent: initialIntent, slug }] = useState(() => {
    if (typeof window === 'undefined') return { intent: null, slug: null };
    const raw = new URLSearchParams(window.location.search).get('intent');
    return { intent: resolveIntent(raw), slug: raw };
  });

  const [step, setStep] = useState(initialIntent ? 1 : 0);
  const [intent, setIntent] = useState<IntentId | null>(initialIntent);
  const [stage, setStage] = useState<StageId | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [link, setLink] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);

  const startedRef = useRef(false);
  const startedAtRef = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const questionRef = useRef<HTMLParagraphElement & HTMLLegendElement>(null);
  const isFirstRenderRef = useRef(true);

  const intentLabel = INTENTS.find(option => option.id === intent)?.label ?? '';

  /**
   * Move the viewport and focus with the visitor.
   *
   * Both taps auto-advance, and without this the new panel renders wherever
   * the old one was: on a phone the next question lands hundreds of pixels
   * below the fold and focus falls back to `<body>`. Skipped on first render
   * so arriving at `/apply` does not yank the page.
   */
  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rootRef.current?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    // `preventScroll` so focus does not fight the smooth scroll above.
    questionRef.current?.focus({ preventScroll: true });
  }, [step]);

  /**
   * Publish the step onto the page's `.apply` section (an ancestor outside
   * this component's own DOM) so mobile CSS can hide the hero — kicker,
   * headline, trust bullets — once the visitor is past step 0.
   *
   * That framing has done its job by then; repeating it above every question
   * only pushes the question further down a screen that has no room to
   * spare. Runs on mount too, unlike the scroll effect above, so a prefilled
   * deep link that starts on step 1 never flashes the hero before hiding it.
   */
  useEffect(() => {
    const section = rootRef.current?.closest<HTMLElement>('.apply');
    if (section) section.dataset.step = String(step);
  }, [step]);

  /** Per-step arrival, so drop-off can be attributed to a specific question. */
  useEffect(() => {
    void trackEvent(EVENTS.APPLY_STEP_VIEWED, {
      step: step + 1,
      intent: intent ?? 'none',
      prefilled: Boolean(initialIntent),
    });
    // Intent is deliberately not a dependency: it changes with the answer, and
    // this should fire once per step arrival, not again when the answer lands.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  function trackStart(nextIntent: IntentId | null) {
    if (startedRef.current) return;
    startedRef.current = true;
    startedAtRef.current = Date.now();
    void trackEvent(EVENTS.APPLY_STARTED, {
      intent: nextIntent ?? 'none',
      prefilled: Boolean(initialIntent),
    });
  }

  /**
   * Typing is the visitor correcting themselves, so the complaint should go
   * away then — not survive until the next submit, which is what it used to do.
   */
  function edit<T>(setValue: (value: T) => void) {
    return (value: T) => {
      if (error) setError(null);
      setValue(value);
    };
  }

  function showError(message: string, reason: string) {
    setError(message);
    void trackEvent(EVENTS.APPLY_ERROR, {
      reason,
      step: 3,
      intent: intent ?? 'none',
      stage: stage ?? 'none',
    });
  }

  function pickIntent(next: IntentId) {
    trackStart(next);
    setIntent(next);
    setStep(1);
    void trackEvent(EVENTS.APPLY_STEP_COMPLETED, { step: 1, intent: next });
  }

  function pickStage(next: StageId) {
    trackStart(intent);
    setStage(next);
    setStep(2);
    void trackEvent(EVENTS.APPLY_STEP_COMPLETED, {
      step: 2,
      intent: intent ?? 'none',
      stage: next,
    });
  }

  async function submit(event: { preventDefault: () => void }) {
    event.preventDefault();
    if (status === 'sending' || !intent || !stage) return;

    if (!name.trim()) return showError(COPY.errors.name, 'invalid_name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return showError(COPY.errors.email, 'invalid_email');
    }

    setError(null);
    setStatus('sending');

    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          intent,
          stage,
          name: name.trim(),
          email: email.trim(),
          link: link.trim() || undefined,
          message: message.trim(),
          intentSlug: slug || undefined,
          pageUrl: window.location.href,
          referrer: document.referrer || undefined,
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; eventId?: string; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        setStatus('idle');
        showError(
          data?.error === 'invalid_email' ? COPY.errors.email : COPY.errors.generic,
          data?.error ?? `http_${response.status}`,
        );
        return;
      }

      // The server already reported this Lead over CAPI with the same id;
      // firing the pixel with it lets Meta dedupe into one conversion.
      if (data.eventId) {
        const [firstName, ...lastName] = name.trim().split(/\s+/);
        setMetaAdvancedMatching({
          em: email.trim(),
          fn: firstName,
          ln: lastName.join(' ') || undefined,
        });
        window.dispatchEvent(
          new CustomEvent(META_EVENT_NAME, {
            detail: {
              name: META_EVENTS.LEAD,
              eventId: data.eventId,
              parameters: { content_category: intent, lead_stage: stage },
            },
          }),
        );
      }
      void trackEvent(EVENTS.APPLY_SUBMITTED, {
        intent,
        stage,
        prefilled: Boolean(initialIntent),
        link_provided: Boolean(link.trim()),
        note_provided: Boolean(message.trim()),
        completion_seconds: startedAtRef.current
          ? Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000))
          : 0,
      });
      setStatus('done');
    } catch {
      setStatus('idle');
      showError(COPY.errors.network, 'network');
    }
  }

  if (status === 'done') {
    return (
      <div className="apply-form apply-form--done" role="status">
        <span className="apply-form__success-mark" aria-hidden="true">
          ✓
        </span>
        <p className="apply-form__success-heading">{COPY.success.heading}</p>
        <p className="apply-form__success-body">{COPY.success.body}</p>
      </div>
    );
  }

  return (
    <div className="apply-form" ref={rootRef}>
      <div className="apply-form__chrome">
        {/* Kept in the accessibility tree at every width. On mobile the labels
            are clipped rather than removed, and the count below says the same
            thing in the ~100px the three columns used to cost. */}
        <ol className="apply-form__steps" aria-label="Application progress">
          {COPY.stepLabels.map((label, index) => {
            const state = index < step ? 'complete' : index === step ? 'current' : 'upcoming';
            return (
              <li key={label} data-state={state} aria-current={index === step ? 'step' : undefined}>
                <span aria-hidden="true">{index < step ? '✓' : index + 1}</span>
                <small>{label}</small>
              </li>
            );
          })}
        </ol>

        <div className="apply-form__chrome-row">
          {step > 0 && (
            <button type="button" className="apply-form__back" onClick={() => setStep(step - 1)}>
              <span aria-hidden="true">←</span>
              <span className="apply-form__back-text">
                {step === 1 && initialIntent ? 'Change goal' : COPY.back}
              </span>
            </button>
          )}

          <div className="apply-form__progress" aria-hidden="true">
            <span style={{ width: `${((step + 1) / APPLY_STEPS) * 100}%` }} />
          </div>

          <p className="apply-form__count" aria-hidden="true">
            {COPY.progress(step + 1, APPLY_STEPS)}
          </p>
        </div>
      </div>

      {step === 0 && (
        <fieldset className="apply-form__fieldset apply-form__panel">
          <legend className="apply-form__question" tabIndex={-1} ref={questionRef}>
            {COPY.steps.intent.question}
          </legend>
          <p className="apply-form__helper">{COPY.steps.intent.helper}</p>
          <div className="apply-form__choices">
            {PUBLIC_INTENTS.map((option, index) => (
              <button
                key={option.id}
                type="button"
                onClick={() => pickIntent(option.id)}
                aria-pressed={intent === option.id}
                className="apply-form__choice"
              >
                <span className="apply-form__choice-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="apply-form__choice-copy">
                  <strong>{option.label}</strong>
                  <small>{option.hint}</small>
                </span>
                <span className="apply-form__choice-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <fieldset className="apply-form__fieldset apply-form__panel">
          <legend className="apply-form__question" tabIndex={-1} ref={questionRef}>
            {COPY.steps.stage.question}
          </legend>
          <p className="apply-form__helper">
            {initialIntent && intentLabel ? COPY.prefilled(intentLabel) : COPY.steps.stage.helper}
          </p>
          <div className="apply-form__choices">
            {STAGES.map((option, index) => (
              <button
                key={option.id}
                type="button"
                onClick={() => pickStage(option.id)}
                aria-pressed={stage === option.id}
                className="apply-form__choice"
              >
                <span className="apply-form__choice-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="apply-form__choice-copy">
                  <strong>{option.label}</strong>
                  <small>{option.hint}</small>
                </span>
                <span className="apply-form__choice-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <form className="apply-form__fieldset apply-form__panel" onSubmit={submit} noValidate>
          <p className="apply-form__question" tabIndex={-1} ref={questionRef}>
            {COPY.steps.contact.question}
          </p>
          <p className="apply-form__helper">{COPY.steps.contact.helper}</p>

          {/* No answer recap here. The last step's only job is name and email;
              restating the two taps behind them looks backwards and adds a
              second action competing with submit. "Previous step" above is
              still the way back if either answer was wrong. */}
          <div className="apply-form__fields">
            <label className="apply-form__field" htmlFor="apply-name">
              <span className="apply-form__label">{COPY.fields.name.label}</span>
              <input
                id="apply-name"
                type="text"
                value={name}
                onChange={event => edit(setName)(event.target.value)}
                placeholder={COPY.fields.name.placeholder}
                autoComplete="name"
                autoCapitalize="words"
                enterKeyHint="next"
                maxLength={FIELD_LIMITS.name}
                className="ma-input apply-form__input"
              />
            </label>

            <label className="apply-form__field" htmlFor="apply-email">
              <span className="apply-form__label">{COPY.fields.email.label}</span>
              <input
                id="apply-email"
                type="email"
                inputMode="email"
                value={email}
                onChange={event => edit(setEmail)(event.target.value)}
                placeholder={COPY.fields.email.placeholder}
                autoComplete="email"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="send"
                maxLength={FIELD_LIMITS.email}
                className="ma-input apply-form__input"
              />
            </label>

            <details className="apply-form__optional">
              <summary>
                <span>{COPY.fields.optionalDetails}</span>
                <small>Optional</small>
              </summary>
              <div className="apply-form__optional-fields">
                <label className="apply-form__field" htmlFor="apply-link">
                  <span className="apply-form__label">
                    {COPY.fields.link.label} <em>{COPY.fields.link.optional}</em>
                  </span>
                  <input
                    id="apply-link"
                    type="url"
                    inputMode="url"
                    value={link}
                    onChange={event => edit(setLink)(event.target.value)}
                    placeholder={COPY.fields.link.placeholder}
                    autoComplete="url"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    maxLength={FIELD_LIMITS.link}
                    className="ma-input apply-form__input"
                  />
                </label>

                <label className="apply-form__field" htmlFor="apply-message">
                  <span className="apply-form__label">
                    {COPY.fields.message.label} <em>{COPY.fields.message.optional}</em>
                  </span>
                  <textarea
                    id="apply-message"
                    value={message}
                    onChange={event => edit(setMessage)(event.target.value)}
                    placeholder={COPY.fields.message.placeholder}
                    rows={3}
                    maxLength={FIELD_LIMITS.message}
                    className="ma-input apply-form__input apply-form__textarea"
                  />
                </label>
              </div>
            </details>
          </div>

          {error && (
            <p role="alert" className="apply-form__error">
              {error}
            </p>
          )}

          {/* Pinned to the bottom of the viewport on mobile so the one action
              that completes the form is always in thumb reach, instead of
              sitting ~1200px down behind the optional fields. */}
          <div className="apply-form__bar">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="ma-button ma-button--primary apply-form__submit"
            >
              {status === 'sending' ? COPY.submit.sending : COPY.submit.idle}
              {status !== 'sending' && <span aria-hidden="true">→</span>}
            </button>
            <p className="apply-form__reassurance">{COPY.submit.reassurance}</p>
          </div>
        </form>
      )}
    </div>
  );
}
