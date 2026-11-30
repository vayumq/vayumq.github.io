#!/bin/sh
# Copy the console UI from the main repo (default ../vayumq or $VAYU_REPO) into public/demo/,
# unchanged except that absolute asset URLs (font, logo) become relative so it works under /demo/.
set -eu
SRC=${VAYU_REPO:-../vayumq}
cd "$(dirname "$0")/.."
D=public/demo
mkdir -p "$D/vendor"
cp "$SRC/ui/plex-sans.woff2" "$SRC/ui/plex-sans-OFL.txt" "$D/"
cp "$SRC/ui/vendor/"* "$D/vendor/"
cp "$SRC/assets/logo-icon.svg" "$D/logo.svg"
sed 's|"/logo.svg"|"logo.svg"|g' "$SRC/ui/app.js" > "$D/app.js"
sed 's|url("/plex-sans.woff2")|url("plex-sans.woff2")|' "$SRC/ui/app.css" > "$D/app.css"
echo "console UI copied from $SRC"
