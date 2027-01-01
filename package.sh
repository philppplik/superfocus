#!/usr/bin/env bash
# Builds the release packages:
#   superfocus-web.zip     web/Wasm version + README + start scripts
#   superfocus-source.zip  source + docs + wiki + screenshots
#   dist-linux/            native Linux binary + libwgpu_native.so + start script
# Prerequisites: dist-web/ is built (./web/build-web.sh) and superfocus-bin
# is built (blood build -o superfocus-bin).
set -euo pipefail
root="$(cd "$(dirname "$0")" && pwd)"
cd "$root"

if [[ ! -f dist-web/index.html || ! -f dist-web/surface.wasm ]]; then
    echo "dist-web is missing. Run ./web/build-web.sh first." >&2
    exit 1
fi
if [[ ! -x superfocus-bin ]]; then
    echo "superfocus-bin is missing. Run blood build -o superfocus-bin first." >&2
    exit 1
fi

# Linux package
rm -rf dist-linux
mkdir -p dist-linux
cp superfocus-bin dist-linux/superfocus
wgpu_lib="${WGPU_LIB:-$HOME/.local/wgpu-native/lib/libwgpu_native.so}"
if [[ -f "$wgpu_lib" ]]; then
    cp "$wgpu_lib" dist-linux/libwgpu_native.so
else
    echo "Warning: libwgpu_native.so not found at $wgpu_lib" >&2
fi
cat > dist-linux/start.sh <<'EOS'
#!/usr/bin/env bash
# Starts Superfocus (Linux). The bundled libwgpu_native.so is found via
# LD_LIBRARY_PATH. The system also needs a Vulkan driver plus Wayland/XCB,
# xkbcommon, FreeType, HarfBuzz, and Fontconfig.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
export LD_LIBRARY_PATH="$here${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
exec "$here/superfocus" "$@"
EOS
chmod +x dist-linux/start.sh dist-linux/superfocus
cp README.md dist-linux/README.md

# Web zip with start scripts
rm -rf .pkg-web
mkdir -p .pkg-web/superfocus-web
cp -R dist-web/. .pkg-web/superfocus-web/
cp README.md .pkg-web/superfocus-web/README.md
cat > .pkg-web/superfocus-web/start.sh <<'EOS'
#!/usr/bin/env bash
# Serves the Superfocus web version locally (macOS/Linux).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
echo "Superfocus is running at http://localhost:8000 (stop with Ctrl+C)"
python3 -m http.server -d "$here" 8000
EOS
cat > .pkg-web/superfocus-web/start.bat <<'EOS'
@echo off
rem Serves the Superfocus web version locally (Windows, Python required).
echo Superfocus is running at http://localhost:8000 (stop with Ctrl+C)
python -m http.server -d "%~dp0" 8000
EOS
chmod +x .pkg-web/superfocus-web/start.sh
rm -f superfocus-web.zip
(cd .pkg-web && zip -qr ../superfocus-web.zip superfocus-web)
rm -rf .pkg-web

# Source zip without caches and binaries
rm -rf .pkg-source
mkdir -p .pkg-source/superfocus
cp app.blood views.blood main.blood app_tests.blood package.blood README.md LICENSE CONTRIBUTING.md package.sh .gitignore .gitattributes AGENTS.md .pkg-source/superfocus/
[[ -f package.lock ]] && cp package.lock .pkg-source/superfocus/
mkdir -p .pkg-source/superfocus/web .pkg-source/superfocus/screenshots .pkg-source/superfocus/docs .pkg-source/superfocus/wiki .pkg-source/superfocus/.github/workflows
cp web/build-web.sh web/index.html web/storage.js web/exports.blood .pkg-source/superfocus/web/
cp screenshots/*.png .pkg-source/superfocus/screenshots/
cp docs/*.md .pkg-source/superfocus/docs/
cp wiki/*.md .pkg-source/superfocus/wiki/
cp -R site brand .pkg-source/superfocus/
cp .github/workflows/*.yml .pkg-source/superfocus/.github/workflows/ 2>/dev/null || true
cp .github/pull_request_template.md .pkg-source/superfocus/.github/
cp -R src-tauri .pkg-source/superfocus/
rm -rf .pkg-source/superfocus/src-tauri/target .pkg-source/superfocus/src-tauri/gen
rm -f superfocus-source.zip
(cd .pkg-source && zip -qr ../superfocus-source.zip superfocus)
rm -rf .pkg-source

echo "Packages:"
ls -lh superfocus-web.zip superfocus-source.zip dist-linux/
sha256sum superfocus-web.zip superfocus-source.zip
