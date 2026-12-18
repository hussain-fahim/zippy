#!/bin/sh
# Renders the link preview picture (needs Google Chrome).
cd "$(dirname "$0")"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --hide-scrollbars \
  --allow-file-access-from-files --user-data-dir="${TMPDIR:-/tmp}/zippy-og" --window-size=1200,630 \
  --virtual-time-budget=3000 --screenshot="$PWD/../app/opengraph-image.png" "file://$PWD/og-image.html" 2>/dev/null
cp ../app/opengraph-image.png ../app/twitter-image.png
echo "rendered app/opengraph-image.png and app/twitter-image.png"
