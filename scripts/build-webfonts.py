#!/usr/bin/env python3
"""Convert the licensed desktop fonts in assets/fonts/ into web-ready woff2.

Run from the repo root:

    python3 scripts/build-webfonts.py

Source files are whatever is currently in assets/fonts/ — trial cuts today,
retail cuts once those are licensed. The output names in public/fonts/ are what
src/design-system/fonts.css expects, so swapping the source files and re-running
is the whole upgrade path.
"""

from pathlib import Path
import sys

try:
    from fontTools.ttLib import TTFont
    import brotli  # noqa: F401  (fontTools needs it for woff2 output)
except ImportError:
    sys.exit('Missing dependencies. Run: pip3 install fonttools brotli')

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets' / 'fonts'
OUT = ROOT / 'public' / 'fonts'

# (source glob, output name). Globs so trial names (-Trial, TestSohne-) and
# retail names both resolve without editing this table.
FACES = [
    ('canela-trial/Canela Family/Canela-Light*.otf', 'Canela-Light.woff2'),
    ('canela-trial/Canela Family/Canela-Regular*.otf', 'Canela-Regular.woff2'),
    ('canela-trial/Canela Family/Canela-Medium*.otf', 'Canela-Medium.woff2'),
    ('canela-trial/Canela Deck Family/CanelaDeck-Regular*.otf', 'CanelaDeck-Regular.woff2'),
    ('canela-trial/Canela Deck Family/CanelaDeck-Medium*.otf', 'CanelaDeck-Medium.woff2'),
    ('canela-trial/Canela Text Family/CanelaText-Regular-*.otf', 'CanelaText-Regular.woff2'),
    ('canela-trial/Canela Text Family/CanelaText-RegularItalic*.otf', 'CanelaText-RegularItalic.woff2'),
    ('soehne-trial/*Sohne-Buch.otf', 'Soehne-Buch.woff2'),
    ('soehne-trial/*Sohne-BuchKursiv.otf', 'Soehne-BuchKursiv.woff2'),
    ('soehne-trial/*Sohne-Kraftig.otf', 'Soehne-Kraeftig.woff2'),
    ('soehne-trial/*Sohne-Halbfett.otf', 'Soehne-Halbfett.woff2'),
    ('soehne-trial/*Sohne-Dreiviertelfett.otf', 'Soehne-Dreiviertelfett.woff2'),
    ('soehne-trial/*SohneMono-Buch.otf', 'SoehneMono-Buch.woff2'),
]


def resolve(pattern):
    """Return the single source file for a pattern, or None."""
    hits = sorted(SRC.glob(pattern))
    # A bare -Regular glob also catches -RegularItalic and -RegularNo2; keep the
    # shortest stem, which is always the plain cut.
    return min(hits, key=lambda p: len(p.stem)) if hits else None


def main():
    if not SRC.exists():
        sys.exit(f'No source fonts at {SRC}')
    OUT.mkdir(parents=True, exist_ok=True)

    built, missing, total = 0, [], 0
    for pattern, name in FACES:
        src = resolve(pattern)
        if src is None:
            missing.append(name)
            continue
        font = TTFont(src)
        font.flavor = 'woff2'
        dest = OUT / name
        font.save(dest)
        size = dest.stat().st_size
        total += size
        built += 1
        print(f'  {name:<34} {size / 1024:6.1f} KB   ← {src.name}')

    print(f'\n{built} face(s), {total / 1024:.1f} KB total → {OUT.relative_to(ROOT)}')
    if missing:
        print('\nNot found (skipped):')
        for name in missing:
            print(f'  {name}')
        print('These faces will fall back. Add the source files and re-run.')


if __name__ == '__main__':
    main()
