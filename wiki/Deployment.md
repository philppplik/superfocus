# Deployment

- Pushes to `main` deploy the web version to GitHub Pages via
  `.github/workflows/deploy-pages.yml`.
- CI (`.github/workflows/ci.yml`) runs check, test, lint, and the web
  build on pull requests and pushes to `main`.
- `./package.sh` builds the downloadable web and source packages and
  the Linux bundle locally.
- Desktop installers come from the Tauri shell in `src-tauri/`; see
  `docs/tauri.md`.

Details: `docs/deployment.md` in the repository.
