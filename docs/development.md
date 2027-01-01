# Development

## Prerequisites

- Blood 0.0.30: <https://blood-lang.org/> (`curl -fsSL https://blood-lang.org/install.sh | sh`)
- For the web build: a checkout of the Blood repository
  (<https://github.com/anomalyco/blood>) next to this project or pointed
  to by `BLOOD_SRC`.
- For the native Linux build: Clang 19+, a Vulkan driver, `wgpu-native`
  v29, and the development packages for Wayland, XCB, xkbcommon,
  FreeType, HarfBuzz, and Fontconfig (see the Blood `pkg/ui` docs).

## Commands

```sh
export PATH="$HOME/.blood/bin:$PATH"
blood check        # type and law check
blood test         # core logic tests
blood lint         # lint
./web/build-web.sh # web version into dist-web/
python3 -m http.server -d dist-web 8000
```

Native build and headless screenshots:

```sh
BLOOD_CC="$HOME/.local/wgpu-native/bin/wgpu-clang" blood build -o superfocus-bin
./superfocus-bin --headless-render out.png --frames 2
```

## Workflow

- `main` is protected. Changes land through pull requests from feature
  branches, with CI green.
- CI (`.github/workflows/ci.yml`) runs check, test, lint, and the web
  build on every pull request and push to `main`.
- Pushes to `main` deploy the web version to GitHub Pages
  (`.github/workflows/deploy-pages.yml`).
- Commit messages, documentation, and UI text are English. No emojis in
  code, docs, or commits.
- UI changes include updated screenshots in `screenshots/`.
