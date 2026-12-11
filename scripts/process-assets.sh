#!/usr/bin/env bash
# Converts assets/raw + assets/video into web-ready files in public/.
# Requires ffmpeg and python3 with Pillow.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public
mkdir -p $OUT/img $OUT/seq $OUT/seq-sm $OUT/video

# 1) Images -> webp (max 1920 wide)
for f in assets/raw/*.webp; do
  n=$(basename "$f" .webp)
  ffmpeg -v error -y -i "$f" -vf "scale='min(1920,iw)':-2" -quality 82 "$OUT/img/$n.webp"
done

# 2) Videos: remove the corner watermark, then
#    - scroll-scrub videos -> numbered frame sequences
#    - ambient videos      -> looping mp4 + poster
LOGO="delogo=x=1128:y=568:w=64:h=64"
seq() { # name fps
  local src=assets/video/$1.mp4 dir=$OUT/seq/$1
  rm -rf "$dir"; mkdir -p "$dir"
  ffmpeg -v error -y -i "$src" -vf "$LOGO,fps=$2,scale=1280:-2:flags=lanczos,unsharp=5:5:0.6" -c:v libwebp -quality 85 -f image2 "$dir/%03d.webp"
  # lighter set for phones
  local sm=$OUT/seq-sm/$1
  rm -rf "$sm"; mkdir -p "$sm"
  ffmpeg -v error -y -i "$src" -vf "$LOGO,fps=$2,scale=720:-2:flags=lanczos,unsharp=5:5:0.5" -c:v libwebp -quality 76 -f image2 "$sm/%03d.webp"
  echo "$1: $(ls "$dir" | wc -l) frames"
}
seq V1-detail-story 12
seq V2-wash-spray 12
seq V4-ppf-wrap 14
seq V5-door-exit 14

ffmpeg -v error -y -i assets/video/V3-water-drop.mp4 -vf "$LOGO" -an -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart $OUT/video/V3-water-drop.mp4
ffmpeg -v error -y -ss 0.2 -i $OUT/video/V3-water-drop.mp4 -frames:v 1 -quality 75 $OUT/video/V3-water-drop.webp

# 3) Loader car + wheel with transparent background
python3 scripts/cutout.py
echo done
