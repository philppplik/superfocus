# Development

Prerequisites: Blood 0.0.30 and, for the web build, a checkout of the
Blood repository.

```sh
export PATH="$HOME/.blood/bin:$PATH"
blood check
blood test
blood lint
./web/build-web.sh
```

`main` is protected; changes land through pull requests with green CI.
Everything is English, no emojis. Full guide: `docs/development.md` and
`docs/architecture.md` in the repository.
