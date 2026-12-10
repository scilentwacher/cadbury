#!/usr/bin/env python3
"""Convert PNG pack art in a folder tree to WebP (quality 88) next to the originals.

usage: python3 scripts/optimize-packs.py path/to/packs
Requires: pip install pillow
"""
import sys, pathlib
from PIL import Image

root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'public/packs')
for png in root.rglob('*.png'):
    out = png.with_suffix('.webp')
    Image.open(png).convert('RGB').save(out, 'WEBP', quality=88, method=6)
    print(f'{png} -> {out} ({out.stat().st_size // 1024} KB)')
