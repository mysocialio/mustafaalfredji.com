# Typography

The system pairs a sovereign display serif with a grounded grotesk. **Canela**
(Commercial Type) carries identity and point of view. **Söhne** (Klim) carries
clarity, interface and conversion. Canela says who this is; Söhne makes it
usable.

The rule that governs everything below: **contrast between the two is the
asset**. Canela is never asked to do interface work, and Söhne is never asked to
carry the brand statement.

## Current status

| | State |
| :--- | :--- |
| Canela | **Trial** cut, loading from `public/fonts/` |
| Söhne | **Trial** cut, loading from `public/fonts/` |
| Web loading | **On.** 13 faces, 184 KB total, self-hosted |
| Safe to deploy | **No** — see below |

Sources live in `assets/fonts/`; `npm run fonts` converts them to `.woff2` in
`public/fonts/`. Both directories are gitignored.

### Before this can ship

Two blockers, in order:

1. **Retail files.** Trial and test licences cover local evaluation, not public
   deployment. Replace the contents of `assets/fonts/` with the retail files and
   re-run `npm run fonts` — the script globs on both naming conventions, so no
   code changes are needed.
2. **Deploy path.** `public/fonts/*.woff2` is gitignored, so CI builds will not
   have the fonts, but `npm run deploy` runs the build locally and *would* upload
   whatever is sitting in `public/fonts/` at the time. Do not run it until step 1
   is done.

`src/design-system/fonts.css` declares no `@font-face` sources. The site renders
in fallbacks that have been scaled to Canela's real proportions, so the layout
is already sitting at roughly the right density — it just is not Canela yet.

## The Canela collection

Canela ships as four families. They are **optical sizes, not styles**: the same
design redrawn for different rendered sizes. Using the wrong one is the single
most common way to make a licensed serif look cheap.

| Family | Token | Use at | Why |
| :--- | :--- | :--- | :--- |
| Canela | `--ma-font-display` | 48px and up | Tightest spacing, sharpest detail, lowest x-height (0.477em). Falls apart small. |
| Canela Deck | `--ma-font-deck` | roughly 24–48px | Opened spacing, x-height 0.493em. The workhorse for section headings. |
| Canela Text | `--ma-font-editorial` | below 24px | Widest spacing, x-height 0.506em, sturdiest strokes. Long-form and print. |
| Canela Condensed | *(unmapped)* | space-constrained display | Not used on the site. Available for print, decks and tight lockups. |

x-height values above are measured from the binaries in `assets/fonts/`, not
estimated. Cap height is a constant 0.732em across all four, which is why they
mix cleanly in a single lockup.

Each family carries six weights, roman and italic:

**Thin · Light · Regular · Medium · Bold · Black**

Only three are wired into tokens — Light (300), Regular (400), Medium (500).
That is deliberate restraint, not an oversight. Bold and Black exist for print
and campaign work; on the site they read as shouting.

Canela Text additionally ships **Regular No. 2** (roman and italic). It shares
identical vertical metrics and glyph count with Regular; check the Commercial
Type specimen before using it, as the difference is a design alternate rather
than a metric one.

## The Söhne collection

Söhne carries body, UI, captions, navigation and data. Where Canela splits by
optical size, Söhne splits by **width** — four families, all sharing a cap
height of 0.718em so they mix cleanly:

| Family | Token | x-height | Use |
| :--- | :--- | :--- | :--- |
| Söhne | `--ma-font-sans` | 0.523em | Everything. The default. |
| Söhne Mono | `--ma-font-mono` | 0.523em | Code, measurements, technical readouts |
| Söhne Schmal | *(unmapped)* | 0.546em | Condensed. Data-dense tables, tight labels |
| Söhne Breit | *(unmapped)* | 0.523em | Wide. Display lockups, rare |

Each family carries eight weights, roman and italic — 64 files in total. Klim
uses German names; the `usWeightClass` values below are read from the binaries,
not inferred:

| Klim name | CSS weight | Role here |
| :--- | :--- | :--- |
| Extraleicht | 250 | Unused |
| Leicht | 300 | Unused |
| **Buch** | **400** | Body copy, the workhorse |
| **Kräftig** | **500** | Subheads, emphasis, buttons |
| **Halbfett** | **600** | Strong emphasis |
| **Dreiviertelfett** | **700** | Labels and micro-headings |
| Fett | 800 | Unused |
| Extrafett | 900 | Unused |

Note that 250 and 300 are non-standard steps — a browser asked for `font-weight:
200` will pick Extraleicht, and `font-weight: 350` is ambiguous. Stick to the
four bolded weights, which are the ones the tokens reference.

Söhne's vertical metrics are generous for a grotesk: ascent 1.037em, descent
0.289em. That is why its line boxes feel airier than Helvetica at the same
`line-height`, and why the fallback overrides matter.

## Hierarchy

| Role | Token | Size | Family |
| :--- | :--- | :--- | :--- |
| Display | `--ma-type-display-size` | 40–88px | Canela |
| H1 | `--ma-type-h1-size` | 32–48px | Canela Deck |
| H2 | `--ma-type-h2-size` | 24–28px | Canela Deck |
| H3 | `--ma-type-h3-size` | 20–24px | Canela Deck |
| Lede / standfirst | `--ma-type-lede-size` | 18–24px | Söhne |
| Long-form body | `--ma-type-body-size-lg` | 18px | Söhne, or Canela Text on essays |
| Body | `--ma-type-body-size` | 16px | Söhne |
| Caption | `--ma-type-caption-size` | 14px | Söhne |
| Label | `--ma-type-label-size` | 13px | Söhne, uppercase when useful |

**13px is the floor.** Nothing renders below it, including figure credits and
micro-labels. Feature CSS should reach for `--ma-type-label-size` rather than
inventing a rem value — that is how the site previously ended up with text as
small as 6.4px.

The one exemption is the **wordmark**. `.site-nav__brand` and the footer
identity link render at 11.5px, wide-tracked. WCAG exempts logotypes from text
minimums, and the letterspacing carries legibility at that size. Nothing else
qualifies.

### Choosing a Canela cut in feature CSS

`base.css` maps `h1` to Display and `h2`/`h3` to Deck, which is a sane default
but only a default — the same tag ranges from 18px to 72px across this site, and
element type cannot predict rendered size. **Any rule that sets its own
`font-size` on a Canela element must also set its own `font-family`:**

```css
.section__lede h3 {
  font-family: var(--ma-font-display); /* because this renders at 72px */
  font-size: clamp(2.4rem, 5vw, 4.5rem);
}
```

Current distribution, which should hold: Display 56–112px, Deck 22–48px,
Text 18–22px.

## Tracking and line height

Canela is a serif with real width. Over-tightening is what makes editorial faces
look cramped, so display tracking is `-0.02em`, not the `-0.045em` a geometric
sans would want.

| Token | Value | Applies to |
| :--- | :--- | :--- |
| `--ma-tracking-display` | `-0.02em` | Hero, wordmark |
| `--ma-tracking-tight` | `-0.01em` | Section headings |
| `--ma-tracking-body` | `0` | All body copy |
| `--ma-tracking-caption` | `0.01em` | Captions |
| `--ma-tracking-wide` | `0.05em` | All-caps Söhne labels |
| `--ma-tracking-namemark` | `-0.025em` | Canela-set namemark lockup |
| `--ma-tracking-wordmark` | `0.28em` | Wide-tracked all-caps wordmark |

Line heights: display `0.98`, headings `1.05`, lede `1.3`, body `1.625`,
relaxed `1.7`.

## Accessibility

Text must survive user overrides at 1.5 line height, 0.12em letter spacing and
0.16em word spacing without breaking layout — test with a browser text-spacing
bookmarklet, not by eye. Contrast minimums are 4.5:1 for normal text and 3:1 for
large text; Graphite on Bone clears both comfortably.

Avoid Canela Light below roughly 32px. Thin is display-only at any size.

## Trial font limitations

Everything in `assets/fonts/` is a **trial** cut — Commercial Type trials for
Canela, Klim test fonts for Söhne. Two hard constraints:

**1. Licence.** Trial and test fonts are for internal evaluation and mockups
only. They may not be embedded on a website, redistributed, or committed to this
repository — which is public. `assets/fonts/` is gitignored for that reason, as
are font binaries in `public/fonts/`.

**2. Character set.** Both are deliberately crippled, and Söhne more so:

| | Codepoints | Covers |
| :--- | :--- | :--- |
| Canela trial | 74 | `A–Z a–z 0–9` space `! " ' , - . ?` and curly quotes |
| Söhne test | 68 | `A–Z a–z 0–9` space `, - .` and `Ö ö` |

Söhne's test cut has **no apostrophe, no question mark, no exclamation mark** —
only comma, hyphen and period. Canela adds quotes and question marks but still
has no colon, semicolon, parentheses, ampersand, slash, en dash, em dash, or
accented characters.

CSS font matching is **per character**, and the metric-matched fallbacks are
declared right after the real faces, so a missing glyph falls through to Georgia
or Helvetica Neue rather than rendering as a `.notdef` box. Nothing looks broken
— but punctuation is visibly set in a different typeface.

On the homepage alone, 28 characters currently fall back in Söhne, including
every one of these:

```text
’  :  ?  !  ;  "  (  )  [  ]  {  }  &  @  ·  —  →  ↗  ©  $  *  +  =  <  >  |  _  `
```

Canela fares better — only `+` and `—` fall back.

The practical consequences while on trial cuts:

- Do not judge punctuation spacing, kerning around quotes, or the colour of a
  paragraph. You are looking at two typefaces interleaved.
- Do judge headline shapes, weight relationships, x-height and overall scale.
  Those are all real.
- Any screenshot for client or stakeholder review should wait for retail files.

## Going live

### 1. Licence

| Family | Foundry | Licences needed |
| :--- | :--- | :--- |
| Canela, Deck, Text | [Commercial Type](https://commercialtype.com/catalog/canela) | Desktop **and** Web |
| Söhne | [Klim](https://klim.co.nz/retail-fonts/soehne/) | Desktop **and** Web |

A desktop licence does not cover the website. Both foundries price web licences
by pageviews — buy against realistic traffic, not current traffic. Klim
recommends the end client hold the licence in agency scenarios; since this is
your own brand, licence it in your own name. Confirm the licence covers the
deployed domain before launch.

### 2. Convert and place

Drop the retail OTFs into `assets/fonts/` and run:

```bash
npm run fonts
```

`scripts/build-webfonts.py` converts every face the design system needs and
writes it to `public/fonts/` under the names below. It globs on both trial and
retail naming, reports the size of each file, and lists anything it could not
find rather than failing silently.

**Canela** — `Canela-Light.woff2` · `Canela-Regular.woff2` · `Canela-Medium.woff2`

**Canela Deck** — `CanelaDeck-Regular.woff2` · `CanelaDeck-Medium.woff2`

**Canela Text** — `CanelaText-Regular.woff2` · `CanelaText-RegularItalic.woff2`

**Söhne** — `Soehne-Buch.woff2` · `Soehne-BuchKursiv.woff2` ·
`Soehne-Kraeftig.woff2` · `Soehne-Halbfett.woff2` ·
`Soehne-Dreiviertelfett.woff2` · `SoehneMono-Buch.woff2`

Klim drops the umlaut in filenames (`TestSohne-Kraftig`, `soehne-kraeftig`); the
script normalises this, and the CSS family name is ASCII `'Soehne'` to avoid
encoding surprises. Söhne Schmal and Breit are unmapped — licence them only if a
specific layout needs them.

Both `assets/fonts/` and `public/fonts/*.woff2` are gitignored, so no binary
reaches this public repository. That also means CI has no fonts: builds there
fall back silently. Ship through a local `npm run deploy`, or add the files to
your host's asset pipeline out of band.

### 3. Loading

Already wired. `src/design-system/fonts.css` declares all 13 faces, and
`BaseLayout.astro` preloads the two that block first paint — `Canela-Regular`
for the hero and `Soehne-Buch` for body copy. Everything else loads on demand
via `font-display: swap`.

If you licence a different set of weights, edit the `FACES` table in
`scripts/build-webfonts.py` and the matching `@font-face` rules together — the
script's output names and the CSS `url()` values must stay in sync.

### 4. Verify the fallback metrics

Every `size-adjust` in `fonts.css` is measured from the trial binaries, so the
values should carry over to the retail files unchanged. Confirm rather than
assume — foundries do revise metrics between releases:

```bash
python3 -c "
from fontTools.ttLib import TTFont
for p in ['path/to/Canela-Regular.otf','path/to/Soehne-Buch.otf']:
    t=TTFont(p, lazy=True); u=t['head'].unitsPerEm
    print(p.split('/')[-1], 'x=%.4f asc=%.4f desc=%.4f' % (
        t['OS/2'].sxHeight/u, t['hhea'].ascent/u, abs(t['hhea'].descent)/u))
"
```

`size-adjust` is the target's x-height ratio divided by the fallback's, as a
percentage. Reference values already measured on this machine:

| Face | x-height | Role |
| :--- | :--- | :--- |
| Canela | 0.4770 | target |
| Canela Deck | 0.4930 | target |
| Canela Text | 0.5060 | target |
| Söhne | 0.5230 | target |
| Georgia | 0.4814 | serif fallback |
| Helvetica Neue | 0.5170 | sans fallback, macOS |
| Arial | 0.5186 | sans fallback, Windows |

Set `ascent-override` and `descent-override` to the target's own ratios so line
boxes stop shifting on swap.

## Non-Latin

Neither family solves Arabic. Commercial Type sells **Canela Arabic** as a
headline companion with the closest tonal match. For Arabic in body copy, forms
or UI, use **Noto Sans Arabic** or **IBM Plex Sans Arabic** — both open-source
and shaped for interface work.

Klim's standard retail fonts do not support Greek or Cyrillic, so treat Söhne as
Latin-only and plan a companion family rather than assuming coverage.
