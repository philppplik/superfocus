# Superfocus

A calm goal and day planner built in [Blood](https://blood-lang.org/)
(pre-alpha, pinned to 0.0.30). Superfocus connects a few large goals to
the concrete daily plan: tasks belong to a goal, focused time is
tracked, and the week becomes visible in the review.

Superfocus is an independent project. The concept and the quiet dark
aesthetic are inspired by Quest (quest.app); name, logo, copy, sample
data, and code are original.

## Views

- **Today.** Date, focused hours for today and the week with progress,
  task list with goal pills and start/pause, day timeline with time
  blocks and a now line.
- **Plan.** Seven day columns, Monday to Sunday. Today is highlighted,
  the past is dimmed. Add, complete, delete, and move tasks between days.
- **Calendar.** Month overview with the current week's tasks on their
  days and today marked.
- **Focus.** Full-screen count-up timer with pause/resume and complete.
  The timer keeps running across views.
- **Goals.** Goals with color, weekly hours, and progress. Create,
  archive, and restore goals.
- **Review.** Focused hours against the weekly goal, daily average,
  focus share, per-day bars, and hours per goal. The weekly goal is
  adjustable.

Plus a command menu (`Ctrl/Cmd+K`), dark/light theme, and keyboard
control: `N` new task, `F` focus, `Ctrl/Cmd+Enter` complete in focus,
`Esc` back, `1` to `6` switch views.

## Screenshots

| Today | Plan |
| --- | --- |
| ![Today](screenshots/01-today.png) | ![Plan](screenshots/02-plan.png) |

| Calendar | Focus |
| --- | --- |
| ![Calendar](screenshots/08-calendar.png) | ![Focus](screenshots/03-focus.png) |

| Goals | Review |
| --- | --- |
| ![Goals](screenshots/04-goals.png) | ![Review](screenshots/05-review.png) |

## Web version (every device)

The web version runs as WebAssembly in any current browser: Windows,
macOS, Linux, and mobile. Pushes to `main` deploy it to GitHub Pages.

Live site: https://superfocus.philipp-paulik.de.

Run it locally:

```sh
./web/build-web.sh
python3 -m http.server -d dist-web 8000
# then open http://localhost:8000
```

Opening `index.html` by double-click does not work, because browsers do
not load WebAssembly from `file://`.

Data stays in the browser (`localStorage`, key `superfocus.doc.v1`) and
survives reloads. The real date is passed in from the browser. See
[docs/storage.md](docs/storage.md).

## Native version

```sh
export PATH="$HOME/.blood/bin:$PATH"
blood check
blood test
blood build -o superfocus-bin
./superfocus-bin
```

Data is stored as JSON in `~/.superfocus.json` (override with
`SUPERFOCUS_DATA`; `SUPERFOCUS_SEED=1` forces sample data). On Linux the
native UI additionally needs Clang 19+, a Vulkan driver, `wgpu-native`
v29, and the development packages for Wayland, XCB, xkbcommon, FreeType,
HarfBuzz, and Fontconfig. macOS requires 15+ on Apple Silicon. The
Windows UI in Blood is experimental and not verified for Superfocus;
use the web version or the Tauri shell there.

## Desktop app (Tauri)

`src-tauri/` contains a Tauri 2 shell around the web build for
installable Windows, macOS, and Linux apps. See
[docs/tauri.md](docs/tauri.md).

## Documentation

- [Architecture](docs/architecture.md)
- [Development](docs/development.md)
- [Design principles](docs/design.md)
- [Storage](docs/storage.md)
- [Deployment](docs/deployment.md)
- [Tauri](docs/tauri.md)
- [Roadmap](docs/roadmap.md)
- Wiki: <https://github.com/philppplik/superfocus/wiki>

## Honest limits

- Blood is early pre-alpha. APIs may change without backward
  compatibility; this project is pinned to Blood 0.0.30.
- No account, no server, no sync. Historical week values in the sample
  data are fixed; real week rollover is on the roadmap.
- The layout is desktop-first (1280x800) and can feel tight on narrow
  phone screens.

## License

MIT. See [LICENSE](LICENSE).
