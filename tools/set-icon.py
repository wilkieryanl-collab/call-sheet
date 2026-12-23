#!/usr/bin/env python3
"""Make one design the app's icon everywhere. Usage: python3 tools/set-icon.py icons/options/2-grin.svg   (needs: pip install cairosvg)"""
import os, shutil, sys, cairosvg
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); src = sys.argv[1]
for name, size in [("apple-touch-icon.png", 180), ("icons/icon-180.png", 180), ("icons/icon-192.png", 192), ("icons/icon-512.png", 512)]:
    cairosvg.svg2png(url=src, write_to=os.path.join(R, name), output_width=size)
shutil.copyfile(src, os.path.join(R, "icons/icon.svg")); print("Icon set from", src)
