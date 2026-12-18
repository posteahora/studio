#!/bin/sh
# Puts the PosteAhora grade script in DaVinci Resolve's Workspace > Scripts menu and the theme LUTs in its LUT folder
# (macOS). Restart Resolve afterwards, or use Color page > LUTs > Refresh.
set -e
HERE=$(cd "$(dirname "$0")" && pwd); ROOT=$(cd "$HERE/../.." && pwd)
SCRIPTS="$HOME/Library/Application Support/Blackmagic Design/DaVinci Resolve/Fusion/Scripts/Utility"
LUTS="/Library/Application Support/Blackmagic Design/DaVinci Resolve/LUT/PosteAhora"
mkdir -p "$SCRIPTS" "$LUTS"
cp "$HERE/PosteAhora Grade.py" "$SCRIPTS/"
for f in "$ROOT"/library/themes/*/grade/*.cube; do [ -e "$f" ] && cp "$f" "$LUTS/"; done
echo "Script: $SCRIPTS/PosteAhora Grade.py"; echo "LUTs:   $LUTS"; ls "$LUTS"
