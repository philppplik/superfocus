# Deployment

## Web version (GitHub Pages)

Every push to `main` runs `.github/workflows/deploy-pages.yml`:

1. Install Blood, run `blood check` and `blood test`.
2. Build the web version into `dist-web/` with `web/build-web.sh`.
3. Publish `dist-web/` to GitHub Pages with the official Pages actions.

The workflow uses least-privilege permissions (`contents: read`,
`pages: write`, `id-token: write`) and a dedicated `github-pages`
environment. Repository settings must have Pages enabled with
"GitHub Actions" as the source.

## Continuous integration

`.github/workflows/ci.yml` runs on pull requests and pushes to `main`:
check, test, lint, web build, and a downloadable `superfocus-web`
artifact. `main` requires the CI check and a pull request before merging;
force pushes and branch deletion are blocked.

## Release packages

`./package.sh` builds the downloadable packages locally:

- `superfocus-web.zip`: web build, README, start scripts.
- `superfocus-source.zip`: source, README, screenshots.
- `dist-linux/`: native Linux binary with `libwgpu_native.so`.

## Desktop (Tauri)

See [tauri.md](tauri.md). Installers are built per operating system;
signed macOS and Windows builds require the target platform or CI
runners and the respective developer accounts.
