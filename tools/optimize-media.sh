#!/bin/sh
# Re-encodes the heavy media for the web. Safe to run again: it only rewrites the files listed here.
# Needs ffmpeg and Python 3 with Pillow.
set -e
cd "$(dirname "$0")/../public/assets"

# Home hero: one sharp file for wide screens, a lighter one for phones, and a small one for the echo bars.
SRC=v/hero-montage.mp4
[ -f v/hero-montage-src.mp4 ] && SRC=v/hero-montage-src.mp4 || cp v/hero-montage.mp4 v/hero-montage-src.mp4
ffmpeg -v error -y -i v/hero-montage-src.mp4 -an -c:v libx264 -preset slow -crf 26 -maxrate 1900k -bufsize 3800k -pix_fmt yuv420p -movflags +faststart v/hero-montage.mp4
ffmpeg -v error -y -i v/hero-montage-src.mp4 -an -vf scale=540:-2 -c:v libx264 -preset slow -crf 27 -maxrate 1100k -bufsize 2200k -pix_fmt yuv420p -movflags +faststart v/hero-montage-m.mp4
ffmpeg -v error -y -i v/hero-montage-src.mp4 -an -vf scale=360:-2 -c:v libx264 -preset slow -crf 30 -maxrate 450k -bufsize 900k -pix_fmt yuv420p -movflags +faststart v/hero-montage-echo.mp4
rm v/hero-montage-src.mp4

# Clips over 1.2 MB get a lighter encode (none of them are shown larger than about 800 px wide).
for f in v/*.mp4; do
  case "$f" in v/hero-montage*|v/explainer-full.mp4) continue;; esac
  s=$(wc -c < "$f")
  if [ "$s" -gt 1200000 ]; then
    ffmpeg -v error -y -i "$f" -an -c:v libx264 -preset slow -crf 28 -maxrate 1100k -bufsize 2200k -pix_fmt yuv420p -movflags +faststart "$f.tmp.mp4" && mv "$f.tmp.mp4" "$f"
  fi
done

# Posters and stills: WebP instead of JPEG.
python3 -I - <<'PY'
import glob, os
from PIL import Image, ImageFilter
for f in glob.glob('p/*.jpg'):
    im = Image.open(f).convert('RGB')
    im.save(f[:-4] + '.webp', 'WEBP', quality=74, method=6)
    os.remove(f)
# A soft, blurred backdrop for the hero, so it no longer needs its own video.
im = Image.open('p/hero-montage.webp').convert('RGB'); im.thumbnail((360, 640))
im.filter(ImageFilter.GaussianBlur(18)).save('p/hero-blur.webp', 'WEBP', quality=60)
PY
echo done
