#!/usr/bin/env python3
"""Render the default Open Graph share card to public/og-default.png.

Every page that does not supply its own image falls back to this card
(`SITE.ogImage` in src/lib/site.ts), so it is the picture attached to any share
of the home page, an offer page, or a post without a hero image.

Run from the repo root:

    npm run og          # or: python3 scripts/generate-og-image.py

Why Python: the card is drawn with the licensed desktop cuts in assets/fonts/,
and FreeType (via Pillow) loads those .otf files directly by path. The Node
image pipeline rasterizes SVG text through the OS font stack instead, which
only sees fonts installed system-wide — so it silently substitutes Helvetica.
This mirrors scripts/build-webfonts.py, which owns the same source fonts.
"""

from pathlib import Path
import sys

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    sys.exit('Missing dependencies. Run: pip3 install Pillow')

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / 'assets' / 'fonts'
PORTRAIT = ROOT / 'src/features/home/components/hero/portrait-cutout.png'
OUT = ROOT / 'public' / 'og-default.png'

WIDTH, HEIGHT = 1200, 630

# Brand primitives, mirrored from src/design-system/tokens.css.
GRAPHITE = (23, 25, 28)
BONE = (245, 241, 234)
WARM_STONE = (207, 198, 186)
AGED_BRASS = (167, 132, 80)
SLATE_BLUE = (83, 106, 131)

SERIF = FONTS / 'canela-trial/Canela Family/Canela-Light-Trial.otf'
SERIF_MEDIUM = FONTS / 'canela-trial/Canela Family/Canela-Medium-Trial.otf'
SANS = FONTS / 'soehne-trial/TestSohne-Buch.otf'


def load(path: Path, size: int) -> ImageFont.FreeTypeFont:
    if not path.exists():
        sys.exit(f'Missing font: {path.relative_to(ROOT)}')
    return ImageFont.truetype(str(path), size)


def linear_alpha(size, start, end, horizontal=False):
    """A one-channel ramp from `start` to `end` alpha, as a paste mask."""
    w, h = size
    mask = Image.new('L', (w, h))
    span = (w if horizontal else h) - 1 or 1
    draw = ImageDraw.Draw(mask)
    for i in range(w if horizontal else h):
        value = round(start + (end - start) * (i / span))
        if horizontal:
            draw.line([(i, 0), (i, h)], fill=value)
        else:
            draw.line([(0, i), (w, i)], fill=value)
    return mask


def tracked_text(draw, xy, text, font, fill, tracking):
    """Draw `text` with letter-spacing, which Pillow has no native support for."""
    x, y = xy
    for char in text:
        draw.text((x, y), char, font=font, fill=fill)
        x += draw.textlength(char, font=font) + tracking
    return x


def main() -> None:
    card = Image.new('RGB', (WIDTH, HEIGHT), GRAPHITE)

    # Slate-blue wash across the top-left, so the flat graphite reads as lit.
    wash = Image.new('RGB', (WIDTH, HEIGHT), SLATE_BLUE)
    card.paste(wash, (0, 0), linear_alpha((WIDTH, HEIGHT), 46, 0))

    # Portrait, trimmed to its figure and seated on the bottom edge.
    portrait = Image.open(PORTRAIT).convert('RGBA')
    bbox = portrait.getbbox()
    if bbox:
        portrait = portrait.crop(bbox)
    target_h = 606
    ratio = target_h / portrait.height
    portrait = portrait.resize(
        (round(portrait.width * ratio), target_h), Image.LANCZOS
    )
    card.paste(
        portrait, (WIDTH - portrait.width - 44, HEIGHT - portrait.height), portrait
    )

    # Ground the figure so it emerges from the card rather than floating on it.
    floor = Image.new('RGB', (WIDTH, 150), GRAPHITE)
    card.paste(floor, (0, HEIGHT - 150), linear_alpha((WIDTH, 150), 0, 224))

    draw = ImageDraw.Draw(card)

    # Hairline frame: the "quiet sovereign" border.
    draw.rectangle(
        [28, 28, WIDTH - 29, HEIGHT - 29],
        outline=tuple(round(g + (b - g) * 0.12) for g, b in zip(GRAPHITE, BONE)),
        width=1,
    )

    tracked_text(
        draw, (76, 128), 'MUSTAFAALFREDJI.COM', load(SANS, 19), AGED_BRASS, 4.2
    )

    display = load(SERIF, 104)
    draw.text((72, 186), 'Mustafa', font=display, fill=BONE)
    draw.text((72, 286), 'Alfredji', font=display, fill=BONE)

    draw.rectangle([76, 440, 147, 441], fill=AGED_BRASS)

    draw.text((76, 470), 'Founder, Strategist, Builder', font=load(SERIF_MEDIUM, 30), fill=WARM_STONE)
    # The trial cuts carry 68 glyphs — only space, comma, hyphen and period as
    # punctuation — so the separators are drawn as brass dots rather than set
    # as U+00B7, which would rasterize to .notdef boxes.
    tagline = load(SANS, 21)
    x, y = 76, 522
    for index, part in enumerate(
        ['Personal branding', 'AI strategy', 'Elite standards']
    ):
        if index:
            draw.ellipse([x + 9, y + 12, x + 13, y + 16], fill=AGED_BRASS)
            x += 22
        draw.text(
            (x, y),
            part,
            font=tagline,
            fill=tuple(round(g + (b - g) * 0.5) for g, b in zip(GRAPHITE, BONE)),
        )
        x += draw.textlength(part, font=tagline)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    card.save(OUT, 'PNG', optimize=True)
    print(f'{OUT.relative_to(ROOT)} — {WIDTH}x{HEIGHT}, {OUT.stat().st_size / 1024:.1f} KB')


if __name__ == '__main__':
    main()
