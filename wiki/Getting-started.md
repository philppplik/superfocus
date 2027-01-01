# Getting started

## Web version (every device)

Open the GitHub Pages deployment, or run it locally:

```sh
./web/build-web.sh
python3 -m http.server -d dist-web 8000
# then open http://localhost:8000
```

Opening `index.html` by double-click does not work, because browsers do
not load WebAssembly from `file://`.

Your data stays in the browser (`localStorage`). Reloading keeps your
tasks, goals, theme, and weekly goal. "Reset sample data" under the app
clears the stored state after confirmation.

## Native version

```sh
export PATH="$HOME/.blood/bin:$PATH"
blood build -o superfocus-bin
./superfocus-bin
```

Data is stored as JSON in `~/.superfocus.json`. Platform notes are in
the README.
