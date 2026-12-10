#!/bin/sh
# Rebuilds the app's icon PNGs from the SVGs in assets/source. Uses sips, so it
# runs on a Mac only. The design is the Good Call web app's own favicon.
set -eu
cd "$(dirname "$0")/../assets"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

render() { sips -s format png "source/$1.svg" --out "$2" -z "$3" "$3" >/dev/null; }

# The App Store rejects an icon with an alpha channel, so this one goes through
# JPEG (which has none) on its way back to PNG.
render icon "$tmp/icon.png" 1024
sips -s format jpeg -s formatOptions best "$tmp/icon.png" --out "$tmp/icon.jpg" >/dev/null
sips -s format png "$tmp/icon.jpg" --out icon.png >/dev/null

render android-foreground android-icon-foreground.png 1024
render android-monochrome android-icon-monochrome.png 1024
render favicon favicon.png 48
# The splash screen shows the rounded icon, which reads on light and dark alike.
render favicon splash-icon.png 1024
echo "Icons rebuilt in $(pwd)"
