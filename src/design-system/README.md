# Design system

Shared visual foundation for the site. Light-first, warm, editorial, and quiet.

This layer describes *brand behaviour* only. It never contains page copy, page
layout, or feature names — those live in `src/features/*`.

## Files

| File | Contains |
| :--- | :--- |
| `tokens.css` | Raw palette plus semantic aliases for color, surface, text, border, gradient, elevation, radius, spacing, typography, layout width, z-index, and motion. |
| `base.css` | Reset, rendering defaults, selection, focus-visible, media defaults, reduced-motion handling. |
| `utilities.css` | Reusable primitives: layout, cards, buttons, inputs, badges, entrance motion. |
| `prose.css` | Long-form article typography (`.ma-rich`), applied to rendered markdown. |
| `index.css` | Single import point for the files above. |

## How styles reach the page

```
BaseLayout.astro
  └── src/styles/global.css
        ├── tailwindcss
        ├── design-system/index.css   (tokens → base → utilities)
        ├── @theme bridge             (--ma-* → Tailwind namespaces)
        └── @utility gradients
```

`BaseLayout.astro` is the only file that imports CSS. Pages and components get
the system for free and add composition with Tailwind utilities plus scoped
`<style>` blocks.

```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
---

<BaseLayout title="…" description="…">
  <!-- sections styled with primitives + Tailwind utilities -->
</BaseLayout>
```

## Token rules

Always consume the semantic layer, never the raw palette:

```css
color: var(--ma-text-muted);
background: var(--ma-surface);
border-radius: var(--ma-radius-md);
box-shadow: var(--ma-shadow-sm);
transition: transform var(--ma-duration-fast) var(--ma-ease-standard);
```

Do not hardcode reusable colors, spacing, radii, shadows, or durations in
feature CSS. If a value expresses brand behaviour, promote it to `tokens.css`.

Because the `@theme` bridge republishes the same tokens, the Tailwind
equivalents are interchangeable: `text-ma-muted`, `bg-ma-sand`,
`border-ma-line`, `rounded-ma-lg`, `shadow-ma-md`, `ease-settle`.

## Primitives

- `.ma-container` — centered max-width layout gutter.
- `.ma-prose` — readable measure for body copy.
- `.ma-section` — standard vertical section rhythm.
- `.ma-stack` — vertical stack, gap set via `--ma-stack-gap`.
- `.ma-card` — standard translucent card.
- `.ma-badge`, `.ma-kicker` — small labels and section markers.
- `.ma-button`, `.ma-button--primary`, `.ma-button--ghost` — actions with press depth.
- `.ma-input` — accessible form field.
- `.ma-motion-settle`, `.ma-motion-settle-delayed` — restrained entrance motion.
- `.ma-rich` — article prose wrapper for rendered markdown; `.ma-not-rich` is
  the escape hatch for custom MDX components that style themselves.

Prefer the typed Astro wrappers in `src/components/ui/` over writing these
class names by hand; they exist so prop-level intent survives refactors.

## Adding a dark theme

Add a `:root[data-theme='dark']` block to `tokens.css` that re-points the
semantic aliases. The raw palette, the primitives, and every consumer stay
unchanged.
