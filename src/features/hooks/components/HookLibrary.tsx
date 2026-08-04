/**
 * The interactive hook library: ten patterns, filterable by the reaction they
 * earn, each template copyable in one tap.
 *
 * SSR renders the complete, unfiltered library — the page is whole without
 * JS. Hydration adds the two things markup cannot do: filtering and the
 * clipboard. Styling lives in HooksPage.astro under the `.hooklib` namespace
 * (Astro's scoped styles cannot reach React-rendered DOM, so the page uses a
 * namespaced global block instead).
 */

import { useState } from 'react';

import type { Reaction } from '@/features/hooks/lib/content';
import { buildPatternPrompt, HOOK_PATTERNS, REACTIONS } from '@/features/hooks/lib/content';

const FILTERS: ReadonlyArray<{ key: Reaction | 'all'; label: string }> = [
  { key: 'all', label: 'All ten' },
  ...(Object.keys(REACTIONS) as Reaction[]).map(key => ({
    key,
    label: REACTIONS[key].label,
  })),
];

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function HookLibrary() {
  const [filter, setFilter] = useState<Reaction | 'all'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible =
    filter === 'all'
      ? HOOK_PATTERNS
      : HOOK_PATTERNS.filter(pattern => pattern.reaction === filter);

  const onCopy = async (key: string, text: string) => {
    if (await copyText(text)) {
      setCopiedId(key);
      window.setTimeout(() => {
        setCopiedId(current => (current === key ? null : current));
      }, 1600);
    }
  };

  return (
    <div className="hooklib">
      <div className="hooklib__filters" role="group" aria-label="Filter hooks by reaction">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            className="hooklib__filter"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {label}
            <span className="hooklib__filter-count">
              {key === 'all'
                ? HOOK_PATTERNS.length
                : HOOK_PATTERNS.filter(pattern => pattern.reaction === key).length}
            </span>
          </button>
        ))}
      </div>

      <ol className="hooklib__list">
        {visible.map(pattern => (
          <li key={pattern.id} className="hooklib__card" id={pattern.id}>
            <div className="hooklib__card-head">
              <span className="hooklib__index" aria-hidden="true">
                {pattern.index}
              </span>
              <h3 className="hooklib__name">{pattern.name}</h3>
              <span className="hooklib__reaction">
                earns {REACTIONS[pattern.reaction].label.toLowerCase()}
              </span>
            </div>

            <blockquote className="hooklib__template">
              <p>{pattern.template}</p>
              <button
                type="button"
                className="hooklib__copy"
                onClick={() => onCopy(pattern.id, pattern.template)}
                aria-label={`Copy the ${pattern.name} template`}
              >
                {copiedId === pattern.id ? 'Copied' : 'Copy'}
              </button>
            </blockquote>

            <div className="hooklib__worked">
              <p className="hooklib__worked-label">In practice — tap to steal</p>
              <ul>
                {pattern.worked.map((line, index) => {
                  const key = `${pattern.id}:${index}`;
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        className="hooklib__worked-line"
                        onClick={() => onCopy(key, line)}
                        aria-label={`Copy example: ${line}`}
                      >
                        <span>{line}</span>
                        <i aria-hidden="true">{copiedId === key ? 'copied' : 'copy'}</i>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <dl className="hooklib__facts">
              <div>
                <dt>Why it works</dt>
                <dd>{pattern.mechanism}</dd>
              </div>
              <div>
                <dt>In the wild</dt>
                <dd>{pattern.example}</dd>
              </div>
              <div>
                <dt>The evidence</dt>
                <dd>{pattern.evidence}</dd>
              </div>
            </dl>

            <div className="hooklib__prompt">
              <div className="hooklib__prompt-text">
                <p className="hooklib__prompt-label">The mini app</p>
                <p className="hooklib__prompt-help">
                  A self-contained prompt that generates {pattern.name.toLowerCase()} hooks for
                  any topic you give it.
                </p>
              </div>
              <button
                type="button"
                className="hooklib__prompt-button"
                onClick={() => onCopy(`${pattern.id}:prompt`, buildPatternPrompt(pattern))}
              >
                {copiedId === `${pattern.id}:prompt`
                  ? 'Copied — paste into your AI'
                  : 'Copy prompt for any topic'}
              </button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
