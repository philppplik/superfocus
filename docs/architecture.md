# Architecture

Superfocus is a single Blood codebase with three delivery targets. The
model and views are shared; only the host differs.

## Layers

| File | Responsibility |
| --- | --- |
| `app.blood` | Model, messages, update logic, sample data, JSON document (`Doc`). No host access. |
| `views.blood` | All views and the visual design (Today, Plan, Calendar, Focus, Goals, Review). |
| `main.blood` | Native entry point: real date, load/save JSON, window. |
| `app_tests.blood` | Tests for the core logic (`blood test`). |
| `web/exports.blood` | Extra Wasm exports for browser storage and the real date. Appended to the preview file by `web/build-web.sh`. |
| `web/storage.js` | Browser glue: starts the Blood JS host, restores and saves state in `localStorage`, passes the real date. |
| `web/index.html` | Full-screen host page for the web version. |
| `src-tauri/` | Tauri 2 desktop shell around the web build. See [tauri.md](tauri.md). |

## Data model

State is a single `Model` value updated by messages (`Msg`) in `on()`.
The persisted form is `Doc`: goals, tasks, next id, weekly goal, theme,
week seconds. `to_doc` and `apply_doc` convert between the two. The same
JSON document is used by the native app (file) and the web version
(`localStorage` key `superfocus.doc.v1`), so states are interchangeable.

## Targets

1. **Web (primary).** `web/build-web.sh` compiles `app.blood` and
   `views.blood` plus `web/exports.blood` to WebAssembly using the
   `tools/ui-preview` host from the Blood repository. Output: `dist-web/`.
   Runs in any current browser on Windows, macOS, Linux, and mobile.
2. **Native (Blood UI).** `blood build` produces a desktop binary.
   Verified on Linux; macOS requires 15+ on Apple Silicon; the Windows UI
   in Blood is experimental and not verified for Superfocus.
3. **Desktop shell (Tauri).** Packages the web build as an installable
   app. See [tauri.md](tauri.md).

## Constraints

- Blood is early pre-alpha. The project is pinned to Blood 0.0.30; APIs
  may change without backward compatibility before 1.0.
- The Blood browser host provides no clock and no storage. Both are
  supplied by `web/storage.js` through the exports in `web/exports.blood`.
- No account, no server, no sync. All data stays on the device.
