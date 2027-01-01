# Deployment

## Web version (GitHub Pages)

Every push to `main` runs `.github/workflows/deploy-pages.yml`:

1. Install Blood, run `blood check` and `blood test`.
2. Build the web version into `dist-web/` with `web/build-web.sh`.
3. Assemble `dist-site/`: the static site from `site/` (landing page,
   privacy, imprint, presskit) at the root, the web app under `app/`.
4. Publish `dist-site/` to GitHub Pages with the official Pages actions.

So the landing page lives at `/` and the app at `/app/` (for example
`https://philppplik.github.io/superfocus/` and
`https://philppplik.github.io/superfocus/app/`). All links in `site/`
and in the web app are relative, so the Pages subpath works without
configuration. The site is plain HTML/CSS with no build step; preview it
locally with `python3 -m http.server -d site`.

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
