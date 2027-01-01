#!/usr/bin/env bash
# Builds the Superfocus web/Wasm version.
# Requires a checkout of the Blood repository (for tools/ui-preview and the JS host)
# and Blood 0.0.30 on PATH. Point BLOOD_SRC at the checkout;
# the default is ../../blood-src relative to this project.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/.." && pwd)"
blood_src="${BLOOD_SRC:-$root/../blood-src}"
out="${1:-$root/dist-web}"
if [[ ! -f "$blood_src/tools/ui-preview/build.sh" ]]; then
    echo "Blood checkout not found: $blood_src" >&2
    echo "Set BLOOD_SRC to a clone of https://github.com/anomalyco/blood." >&2
    exit 1
fi
# Join app.blood, views.blood, and web/exports.blood into one preview file.
view_file="$(mktemp -t superfocus-view.XXXXXX.blood)"
trap 'rm -f "$view_file"' EXIT
{
    echo "namespace preview"
    echo
    tail -n +2 "$root/app.blood"
    echo
    tail -n +2 "$root/views.blood"
    echo
    cat "$here/exports.blood"
} > "$view_file"
BLOOD="${BLOOD:-$HOME/.blood/bin/blood}" PREVIEW_HEIGHT=800 \
    "$blood_src/tools/ui-preview/build.sh" "$view_file" "$out"
# Full-screen host page and storage glue instead of the preview shell.
cp "$here/index.html" "$out/index.html"
cp "$here/storage.js" "$out/storage.js"
cp "$root/brand/favicon.svg" "$out/favicon.svg"
rm -f "$out/view.txt"
echo "Web version built: $out"
echo "Serve it locally to test, for example: python3 -m http.server -d \"$out\" 8000"
