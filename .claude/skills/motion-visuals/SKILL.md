---
name: motion-visuals
description: How to build this site's animated diagram visuals — looping React + framer-motion graphics (like the homepage channel ring and AI leverage schematic) delivered into Astro as islands, plus when to use plain scoped-CSS/SVG graphics instead. Use this whenever the user asks for an animated visual, looping animation, section illustration, diagram, motion graphic, animated icon arrangement, or mentions framer-motion, react-icons, or "delight" for any page section — even if they don't say "React" or "island". Also use it when adding a NON-animated diagram to a section, because it covers the CSS-graphic alternative and the shared design language.
---

# Motion Visuals: React + Framer Motion in Astro

This site (Astro + React islands, design system "Quiet Sovereign") illustrates
offers and sections with small diagrammatic visuals: not stock art, but tiny
system diagrams that *argue something* — a streak that holds, channels that
converge into money, one task fanning out into three systems. This skill is
how to build one that looks native to the site and ships correctly.

Live exemplars to read before building (in order of usefulness):

- `src/features/home/components/offers/SocialRevenueLoop.tsx` — radial loop,
  react-icons, staggered pulses into a center node
- `src/features/home/components/offers/AiLeverageLoop.tsx` — schematic with
  SVG rails and dots riding `offset-path` curves
- `src/features/home/components/OffersSection.astro` — how islands are framed
  and labeled inside an .astro section
- `src/features/home/components/MirrorSection.astro` — the CSS-only
  alternative (scoped-style graphics with infinite keyframe loops)

## Step 0 — Decide: CSS graphic or React island?

Every visual is a diagram first. Choose the lightest tool that can draw it:

- **Scoped CSS/SVG in the .astro file** when the graphic is static, replays
  on hover, or loops with simple CSS keyframes (bars, streaks, drawn lines,
  meters). Zero JS shipped. This is the default — see MirrorSection.
- **React + framer-motion island** only when the motion needs choreography
  CSS can't express cleanly: staggered multi-element sequences phase-locked
  to one cycle, dots traveling along curved paths, springs, or logic.

If you reach for React "because it's nicer", stop — the CSS version loads
faster and the site's convention is CSS-first. React must earn its hydration.

## The design language (non-negotiable, both approaches)

The visuals read as one system because they share rules:

- **Tokens only.** Every color, radius, shadow, font comes from
  `src/design-system/tokens.css` via `var(--ma-*)`. Never hex, never rgb.
  In React inline styles that means string values: `'var(--ma-info)'`.
- **Color is semantic.** Slate blue (`--ma-info`) = the system working.
  Brass (`--ma-detail`, `--ma-detail-strong`, `--ma-material-brass`) = the
  payoff, used sparingly at the moment of reward. Oxblood (`--ma-emotion`)
  = failure/alerts, and belongs only in "problem" graphics (Mirror), never
  in "solution" graphics. Graphite/bone carry everything else.
- **No card chrome.** Diagrams sit directly on the page background —
  no white panel, border box, or shadow around the graphic. Hairlines
  (`1px solid var(--ma-border)`) do the framing: baselines, rails, spokes.
- **Labels are mono microtype.** Small labels use
  `var(--ma-font-mono)`, ~9.5–13px, `letter-spacing: var(--ma-tracking-wide)`,
  uppercase, `var(--ma-text-meta)`. Never put the serif (Canela) on small
  labels.
- **The meta line.** Graphics in offer/section rows end with a
  left-vs-right caption row (`.gfx__meta` in OffersSection): neutral state
  on the left, the payoff on the right in `--ma-detail-strong`
  (`.gfx__meta-good`). Keep this row in the .astro file, not the React
  component, so the scoped styles apply.

## Building a React + framer-motion visual

### Component recipe

Create `src/features/<feature>/components/<section>/<Name>Loop.tsx`:

```tsx
import { motion, useReducedMotion } from 'framer-motion';

const W = 240;            // fixed-px stage; keep ≤240 wide so it fits the
const H = 150;            // narrowest grid column and mobile without scaling
const CYCLE = 4;          // one clock for the whole loop, in seconds

export default function NameLoop() {
  const reducedMotion = useReducedMotion();
  // deterministic geometry — trig/paths computed at render, no randomness
  return (
    <div style={{ position: 'relative', width: W, height: H, marginInline: 'auto' }}>
      {/* static skeleton: SVG rails/spokes, nodes, labels — always rendered */}
      {/* animated-only elements (pulse dots, ping rings): render only when
          !reducedMotion, so reduced-motion visitors get the finished diagram */}
    </div>
  );
}
```

Rules that make this work:

- **SSR-safe.** Astro server-renders the island; the static skeleton must be
  complete, meaningful markup with no `window`, `Date.now()`, or randomness.
  The page should look finished even if hydration never happens.
- **One clock.** Give every element `transition={{ duration: d, repeat:
  Infinity, repeatDelay: CYCLE - d, delay: phase }}`. Phase-locking to a
  single `CYCLE` is what makes the loop feel composed instead of busy; a
  cause (dot arrives) and its effect (node pulses, ring pings, label lifts)
  are just two elements whose `delay` values line up.
- **Path-following motion.** Draw rails as SVG `<path>`/`<line>` in a
  background SVG, then move dots along the same path string with CSS motion:
  `style={{ offsetPath: 'path("M2 75 H50")', offsetRotate: '0deg' }}` and
  `animate={{ offsetDistance: ['0%', '100%'], opacity: [0, 1, 1, 0] }}`.
  Exact same `d` string for rail and rider — the motion is precise, not
  approximated with x/y guesses.
- **Reduced motion is a design, not an off-switch.** `useReducedMotion()`
  gates the animated-only elements and the `animate` props. The static
  fallback is the finished state of the story, not a frozen mid-frame.
- **Brand icons** come from `react-icons` (installed): prefer `react-icons/si`
  (Simple Icons); LinkedIn is the known exception — Simple Icons dropped it,
  use `FaLinkedinIn` from `react-icons/fa6`. Keep icons 14–16px inside
  ~32px circular chips (`--ma-surface-raised` bg, `--ma-border` border).
- **Accessibility.** Decorative moving parts get `aria-hidden="true"`;
  meaningful nodes get `title`. The section heading/copy carries the actual
  information — the diagram is reinforcement.
- Styling inside the component is inline `style` objects using `var()`
  strings. Astro's scoped styles do not reach React-rendered DOM, so don't
  write classes in the .astro file that target the component's internals.

### Wiring it into Astro

```astro
---
import NameLoop from '@/features/<feature>/components/<section>/NameLoop';
---
<div class="gfx" aria-hidden="true">
  <NameLoop client:visible />
  <div class="gfx__meta">
    <span>Neutral state</span>
    <span class="gfx__meta-good">The payoff</span>
  </div>
</div>
```

- `client:visible` for anything below the fold (all section visuals) — the
  page ships zero island JS until the visitor scrolls near it. `client:load`
  only for above-the-fold heroes.
- The framing (spacing, meta row, responsive column) lives in the .astro
  scoped styles; the diagram internals live in the component.

## Building the CSS alternative

When Step 0 says CSS: draw the graphic as semantic-ish divs/SVG inside the
.astro template and animate with scoped keyframes. Follow MirrorSection's
conventions: default state is the *finished* graphic; motion only
embellishes (infinite ambient loops in "problem" sections, hover-replay in
interactive rows via `.row:hover .part { animation: ... backwards }`);
always wrap animation rules in `@media (prefers-reduced-motion:
no-preference)`. Stagger with a `--i` custom property per element and
`animation-delay: calc(var(--i) * 50ms)`.

## Verify before calling it done

1. `npx astro check` — must stay at 0 errors.
2. `curl -s localhost:4321/<page>` — confirm the island's SSR markup contains
   the full static skeleton (labels, nodes, rails), not an empty shell.
3. Browser: no console errors; no horizontal overflow at 375px, ~900px, and
   desktop widths (the fixed stage must fit its grid column at every
   breakpoint).
4. Dev-server gotcha: after editing an .astro file, Vite occasionally serves
   the new markup with a **stale scoped-style module** (graphic renders
   unstyled). `touch` the .astro file and hard-reload before debugging CSS
   that "isn't applying".
5. `client:visible` will not hydrate in a hidden/background tab — that's an
   IntersectionObserver fact, not a bug. Judge hydration in a visible tab.
