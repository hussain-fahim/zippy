#!/bin/sh
# Renders the What's new pictures made from HTML (needs Google Chrome and macOS sips).
# The 1.6.0 and 1.7.0 ones, "sites", "playlist", "data" and "languages" show the real popup: run the extension's store-images/source/render.sh
# first, so ../../zippy/store-images/source/popup-shot.html is up to date.
cd "$(dirname "$0")"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
# Pass names to render only some, e.g. "./render-whats-new.sh skip".
for name in ${@:-sizes favourite style skip live keys-card fit lengths playlist hands-free sites menu data languages}; do
  png="${TMPDIR:-/tmp}/zippy-whats-new-$name.png"
  "$CH" --headless --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --user-data-dir="${TMPDIR:-/tmp}/zippy-whats-new" --window-size=1280,800 \
    --virtual-time-budget=4000 --screenshot="$png" "file://$PWD/whats-new-$name.html" 2>/dev/null
  sips -s format jpeg -s formatOptions 85 "$png" --out "../public/whats-new/$name.jpg" >/dev/null
  echo "rendered public/whats-new/$name.jpg"
done
