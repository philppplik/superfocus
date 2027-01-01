# Storage and privacy

Superfocus has no account, no server, and no sync. All data stays on
the device as one JSON document: goals, tasks, next id, weekly goal,
theme, and week seconds.

- Web: `localStorage`, key `superfocus.doc.v1`.
- Native: `~/.superfocus.json` (override with `SUPERFOCUS_DATA`).
- Tauri: WebView `localStorage` today, app data directory later.

Details: `docs/storage.md` in the repository.
