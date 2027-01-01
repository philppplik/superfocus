# Desktop app (Tauri + Blood)

Status: scaffold in place, not yet built here. The build machine has no
Rust/Cargo and no WebKit system libraries. Once the web version is
technically mature and the frontend polish is done, this becomes the
desktop app for Windows, macOS, and Linux.

## Architecture

- **Frontend:** the Blood app as WebAssembly (`dist-web/`, built by
  `web/build-web.sh`). Same codebase as the browser version, no second UI.
- **Shell:** Tauri 2 (`src-tauri/`), loads `../dist-web` as
  `frontendDist`. Window 1280x860, CSP allows Wasm
  (`wasm-unsafe-eval`).
- **Storage today:** WebView `localStorage`, exactly like the browser
  (`web/storage.js`). Persists per installed app.
- **Storage later (Rust backend):** Tauri commands that write the
  Superfocus JSON document to the app data directory (same format as the
  native Blood version), plus notifications, tray icon, and autostart.
  The frontend then calls commands instead of `localStorage`; the JSON
  format does not change.

## Building

Prerequisites: Rust (rustup), the Tauri CLI
(`cargo install tauri-cli --version "^2"`), Blood 0.0.30 for the web
build, and the platform libraries:

- **Linux:** `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`,
  `libayatana-appindicator3-dev`, `librsvg2-dev`, `patchelf`.
- **macOS:** Xcode Command Line Tools. Signing and notarization for
  distribution require an Apple Developer account.
- **Windows:** Microsoft C++ Build Tools and WebView2 (preinstalled on
  Windows 11). Tauri produces MSI/NSIS installers when bundling.

```sh
./web/build-web.sh   # Blood/Wasm frontend into dist-web/
cargo tauri dev      # development with local server
cargo tauri build    # installer for the current platform
```

`beforeBuildCommand` in `src-tauri/tauri.conf.json` builds the frontend
automatically. Icons live in `src-tauri/icons/` (PNG). Generate
`icon.icns` and `icon.ico` with
`cargo tauri icon src-tauri/icons/icon.png`.

## Honest limits

- A Linux machine cannot produce a signed macOS app or a tested Windows
  installer. That needs CI runners or the target devices.
- Blood is pre-alpha (pinned to 0.0.30). Tauri packages the web frontend
  natively; it does not change Blood's maturity.
- The native Blood UI version (`main.blood`) remains as an experiment.
  Tauri is the reliable desktop path while Blood's Windows UI is
  experimental.
