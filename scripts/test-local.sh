#!/usr/bin/env bash
# Build this library and install it into another local project.
# Usage: npm run test:local -- <other-repo-folder-name>
# The other repo must be a sibling folder of this one.
set -euo pipefail

TARGET_REPO="${1:?Usage: npm run test:local -- <other-repo-folder-name>}"

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET="$ROOT/../$TARGET_REPO"

if [ ! -d "$TARGET" ]; then
    echo "Repo '$TARGET_REPO' not found next to $(basename "$ROOT") ($TARGET)" >&2
    exit 1
fi
TARGET="$(cd "$TARGET" && pwd)"

cd "$ROOT"
npm run build:lib

TARBALL="$(npm pack --silent --pack-destination "$ROOT" | tail -n 1)"
echo "Packed $TARBALL"

cd "$TARGET"
npm install --no-save "$ROOT/$TARBALL"

rm -f "$ROOT/$TARBALL"
echo "Installed into $TARGET"
