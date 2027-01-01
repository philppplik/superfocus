# Storage

Superfocus stores one JSON document: goals, tasks, next id, weekly goal,
theme, and week seconds. The format is identical across targets.

| Target | Location |
| --- | --- |
| Web | `localStorage`, key `superfocus.doc.v1` |
| Native | `~/.superfocus.json` (override with `SUPERFOCUS_DATA`) |
| Tauri | WebView `localStorage` today; app data directory via Rust commands later |

## Web behavior

`web/storage.js` restores the document on start and saves it every two
seconds when it changed, on page hide, and on unload. Timer seconds are
included. A corrupt document is moved to `superfocus.doc.v1.corrupt`
instead of being discarded, and the app starts from sample data. The
"Reset sample data" button clears the stored document after confirmation.

If storage is unavailable (for example private browsing), the app keeps
working for the session and says so under the surface.

## Native behavior

The native app loads the document on start and saves on change.
`SUPERFOCUS_SEED=1` forces sample data without reading the file.
