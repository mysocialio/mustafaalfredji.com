# Quiet Sovereign design system

Quiet Sovereign is not a decorative style. It is the decision system behind
mustafaalfredji.com.

> Calm authority. Warm restraint. Psychological depth without visual noise.

The system should feel authoritative without coldness, warm without softness,
and deep without clutter. Every page should feel as if it came from the same
mind even when the logo is absent.

## Brand test

Before shipping a visual decision, it should pass all six questions:

1. Is the message obvious?
2. Does it communicate authority without aggression?
3. Does it feel warm without becoming soft?
4. Are accents behaving like accents?
5. Does it feel premium without obvious luxury shorthand?
6. Could this belong to Mustafa without the logo?

Avoid:

- black-and-gold luxury clichés;
- beige overload with insufficient contrast;
- fake mystical depth;
- decorative clutter;
- loud gradients, crowns, generic 3D shapes, or ornamental icons;
- dense SaaS dashboards used as decoration.

## Architecture

The implementation has three governed layers:

```text
Brand primitives
  graphite, bone, clay mist, warm stone, slate blue, brass, oxblood
        ↓
Semantic roles
  canvas, raised surface, primary text, information, emotion, detail, focus
        ↓
Component contracts
  button states, card treatments, controls, motion, grid and accessibility
```

Feature CSS consumes semantic or component tokens. Raw palette variables remain
private to `tokens.css`; they are not local styling shortcuts.

| File | Responsibility |
| :--- | :--- |
| `fonts.css` | `@font-face` declarations for the licensed Canela and Söhne files, plus metric-matched fallbacks |
| `tokens.css` | Primitive palette, semantic roles, component states, typography, grid, material, shape, elevation, icon, motion, and accessibility tokens |
| `base.css` | Rendering defaults, type behavior, focus, selection, disabled states, reduced motion, and forced-colors support |
| `utilities.css` | Containers, responsive grid, type primitives, surfaces, cards, buttons, controls, icons, skip links, and governed motion |
| `prose.css` | Long-form editorial typography and content-link treatment |
| `index.css` | Ordered design-system entry point |
| `TYPOGRAPHY.md` | Canela and Söhne reference: collection, licensing, fallback tuning, go-live steps |

`src/styles/global.css` republishes the semantic layer into Tailwind namespaces.
The class and custom-property APIs therefore share a single source of truth.

## Color system

### Master palette

| Primitive | Hex | Meaning |
| :--- | :--- | :--- |
| Graphite | `#17191C` | Authority and structural anchors |
| Bone | `#F5F1EA` | Warm clarity and the dominant canvas |
| Clay Mist | `#E6DED2` | Reflection, depth, and secondary warmth |
| Warm Stone | `#CFC6BA` | Structure, borders, and inverse metadata |
| Slate Blue | `#536A83` | Intelligence, systems, links, and focus |
| Aged Brass | `#A78450` | Value, precision, and micro-detail |
| Soft Oxblood | `#6B3E38` | Emotional depth and high-intent emphasis |

### Usage hierarchy

Approximate visual distribution:

- Bone and Clay Mist: **60–70%**
- Graphite: **20–25%**
- Slate Blue: **5–8%**
- Soft Oxblood: **3–5%**
- Aged Brass: **1–3%**

These are composition targets, not arithmetic quotas. Aged Brass is never a
paragraph color; Slate Blue is never a decorative wash; Oxblood is reserved for
emotion and intent.

### Semantic roles

Use these families in product code:

- `--ma-surface-*` for canvas, sunken, raised, overlay, inverse, information,
  emotion, and disabled planes.
- `--ma-text-*` for primary, secondary, tertiary, disabled, inverse, and
  on-accent copy.
- `--ma-info-*`, `--ma-emotion-*`, and `--ma-detail-*` for three meanings that
  must never be conflated.
- `--ma-border-*` for subtle, default, strong, and inverse boundaries.
- `--ma-action-*` and `--ma-control-*` for complete interaction states.

Stable compatibility aliases such as `--ma-bg`, `--ma-text`, and
`--ma-surface-solid` remain available while older components migrate.

### Verified combinations

The core pairs exceed WCAG AA:

- Graphite on Bone: `15.64:1`
- Graphite on Clay Mist: `13.21:1`
- Bone on Graphite: `15.64:1`
- Bone on Soft Oxblood: `7.87:1`
- Bone on Slate Blue: `4.96:1`

Warm Stone and Aged Brass are structural or decorative on light surfaces, not
body-copy colors. Flat Aged Brass measures only **3.08:1 on Bone**, which fails
AA at any normal text size. When brass must carry text — small numerals, indices,
precision labels — use `--ma-detail-strong` (`4.58:1`), never `--ma-detail`.
`--ma-detail` is for rules, marks and fills only.

## Typography

**`TYPOGRAPHY.md` is the full reference** — the Canela collection, licensing,
trial-font constraints, fallback tuning and the steps to go live. This section
is the working summary.

### Families

The system pairs a sovereign display serif with a grounded grotesk: Canela
carries identity and point of view, Söhne carries clarity and conversion.

- **Canela** (Commercial Type): wordmark, hero, section headings, pull quotes.
- **Söhne** (Klim): body text, navigation, labels, interfaces, and data.
- **System monospace**: code, measurements, and technical readouts only.

Both are commercially licensed and self-hosted from `public/fonts/`, generated
by `npm run fonts`. **The installed cuts are currently trials**, which cannot be
deployed publicly and carry stripped character sets — missing glyphs fall through
to the metric-matched fallbacks rather than breaking. Swap the retail files into
`assets/fonts/` and re-run before shipping. Font binaries are gitignored because
this repository is public.

### Optical sizes

Canela ships as optical sizes, not styles — the same design redrawn for
different rendered sizes. Choose by size, never by importance:

| Token | Family | Use at |
| :--- | :--- | :--- |
| `--ma-font-display` | Canela | 48px and up — hero, wordmark |
| `--ma-font-deck` | Canela Deck | roughly 24–48px — section headings |
| `--ma-font-editorial` | Canela Text | below 24px — long-form prose, print |

Canela Condensed is licensed but unmapped; it is available for print and tight
lockups. Canela never sets small controls, labels, or UI chrome — its low
x-height fails below the text cut, and that work belongs to Söhne regardless.

Each family carries Thin, Light, Regular, Medium, Bold and Black with italics.
Only Light, Regular and Medium are wired into tokens; Bold and Black read as
shouting on screen and are reserved for print.

### Söhne widths

Söhne splits by width rather than optical size. Only two are mapped:

| Token | Family | Use |
| :--- | :--- | :--- |
| `--ma-font-sans` | Söhne | Everything — body, UI, labels, navigation |
| `--ma-font-mono` | Söhne Mono | Code, measurements, technical readouts |

Söhne Schmal (condensed) and Breit (wide) are licensed but unmapped.

Söhne ships eight weights; the four the tokens use are Buch 400, Kräftig 500,
Halbfett 600 and Dreiviertelfett 700. The unused steps include non-standard
values (Extraleicht is 250), so do not reach for arbitrary numeric weights.

### Hierarchy

| Role | Token | Intended range |
| :--- | :--- | :--- |
| Display | `--ma-type-display-size` | `40–88px` |
| H1 | `--ma-type-h1-size` | `32–48px` |
| H2 | `--ma-type-h2-size` | `24–28px` |
| H3 | `--ma-type-h3-size` | `20–24px` |
| Lede / standfirst | `--ma-type-lede-size` | `18–24px` |
| Body | `--ma-type-body-size` | `16px` minimum |
| Long-form body | `--ma-type-body-size-lg` | `18px` |
| Caption | `--ma-type-caption-size` | `14px` |
| Label | `--ma-type-label-size` | `13px`, uppercase when useful |

`13px` is the floor for any text on the page, including captions and figure
credits. The only exemption is the wordmark, which WCAG treats as a logotype.
Reach for `--ma-type-label-size` instead of inventing a rem value.

Any feature rule that sets its own `font-size` on a Canela element must also set
its own `font-family` — `base.css` maps by element, and element type cannot
predict rendered size. See `TYPOGRAPHY.md`.

Use `.ma-display`, `.ma-heading`, and `.ma-subheading` instead of rebuilding
the hierarchy in feature CSS. Body copy should not exceed
`--ma-reading-measure`.

### Tracking

Canela is a serif with real width; over-tightening is what makes editorial faces
look cramped. The display tracking is `-0.02em`, not the `-0.045em` a geometric
sans would want. All-caps Söhne labels take `--ma-tracking-wide` at `0.05em`.

## Spacing and grid

The system uses a strict 4px base unit.

- Desktop, `1280px+`: 12 columns.
- Tablet, `768–1279px`: 6 columns.
- Mobile, `≤767px`: 4 columns.
- Grid gaps and page gutters are fluid but token-governed.
- Interactive targets never fall below `44px`.
- Important content remains inside `--ma-safe-edge`.

Use `.ma-container`, `.ma-container--wide`, `.ma-grid`, and
`.ma-grid--editorial`. Feature layouts can span the grid but should not invent
new global gutters.

## Surfaces and material language

Surfaces organize information through quiet contrast. They should not look like
layered UI for its own sake.

### Governed surfaces

- `.ma-surface--paper`: dominant warm editorial plane.
- `.ma-surface--soft`: reflective Clay Mist plane.
- `.ma-surface--raised`: clear, minimally elevated Bone surface.
- `.ma-surface--glass`: smoked inverse material for rare overlays.
- `.ma-surface--inverse`: complete dark context that remaps text, borders,
  links, and focus.

### Card variants

- `.ma-card`: standard translucent information surface.
- `.ma-card--quiet`: low-priority structural grouping.
- `.ma-card--editorial`: paper-like authority for authored content.
- `.ma-card--interactive`: controlled lift and border sharpening.

Normal card radii sit between 8px and 14px. Shadows remain minimal; hierarchy
should come from composition and borders before elevation.

Material tokens provide paper, stone, smoked glass, and brass treatments.
Texture must be felt before it is noticed.

## Buttons and controls

The button hierarchy is intentional:

1. `primary`: Graphite on Bone contexts.
2. `emotional`: Oxblood for select high-intent moments.
3. `secondary`: Bone with a structural border.
4. `ghost`: compatibility alias for secondary low-emphasis actions.

Every variant includes hover, active, focus, and disabled behavior. Do not add
component-local action colors.

Inputs use a visible structural border, raised background, inset depth, and the
shared focus ring. Placeholder text never carries essential information.

## Iconography

Icons are quiet instruments of clarity:

- thin monoline construction;
- `1.5px` default stroke;
- round caps and joins;
- no fill unless the meaning requires it;
- no cartoon language or mixed icon families;
- Brass only for small precision details.

Apply `.ma-icon`, `.ma-icon--sm`, `.ma-icon--lg`, and `.ma-icon--detail` to
stroke-based icons.

The brand mark follows the same restraint: Graphite on Bone by default, no
gradients, no shadow, no crown, and no decorative luxury shorthand.

## Motion

Motion communicates precision and hierarchy, not playfulness.

- Fast feedback: `--ma-duration-fast`
- Standard component change: `--ma-duration-standard`
- Slow structural transition: `--ma-duration-slow`
- Editorial reveal: `--ma-duration-reveal`
- Entrances use `--ma-ease-enter`; exits use `--ma-ease-exit`
- Normal travel distances are 4px or 16px

Hover lift should remain subtle. Never use springy overshoot for primary brand
surfaces. All motion collapses under `prefers-reduced-motion`.

## Accessibility contract

Required:

- readable contrast;
- 16px minimum body copy;
- visible focus states;
- 44px interaction targets;
- captions on spoken video;
- links identified by more than color in content;
- semantic headings and landmarks;
- keyboard reachability;
- reduced-motion and forced-colors support.

`BaseLayout.astro` provides a skip link. Every route must expose
`id="main-content"` on its primary landmark. `.ma-visually-hidden` is the only
approved visually-hidden treatment.

## Usage

```css
.feature-card {
  color: var(--ma-text);
  background: var(--ma-surface-raised);
  border: 1px solid var(--ma-border-subtle);
  border-radius: var(--ma-radius-md);
  box-shadow: var(--ma-shadow-sm);
  transition:
    border-color var(--ma-duration-standard) var(--ma-ease-standard),
    transform var(--ma-duration-standard) var(--ma-ease-standard);
}
```

```astro
<Card tone="editorial" interactive>
  ...
</Card>

<Button variant="secondary">Learn more</Button>
```

If a reusable value expresses brand behavior, promote it into the token or
primitive layer. If it only describes one page’s composition, keep it scoped
to that feature.
