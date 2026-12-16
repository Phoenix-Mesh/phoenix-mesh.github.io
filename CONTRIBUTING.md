# Contributing

This repository follows the workflow shared by every Phoenix repository, described in
[Contributing](https://phoenix-mesh.github.io/project/contributing/) on the site.

## Development setup

Requires Node.js 22.23 or later.

```bash
npm ci
npm run dev       # live preview at http://localhost:4321
npm run build     # full check: sync, build, internal link validation
```

`npm run sync` clones the code repositories into `.sources/` and copies the synced pages. Set
`PHOENIX_SOURCES_OFFLINE=1` to reuse `.sources/` without network access.

## Writing pages

- Pages live in `src/content/docs/`. Use `.mdx` only when a page needs components (`Steps`,
  `Tabs`, `Card`). Plain `.md` otherwise.
- Add new pages to the sidebar in `astro.config.mjs`.
- Check every command and setting against the code repositories. Link to the source when it helps.
- Give commands for bash. Add a Fish tab where the syntax differs, and Arch and Ubuntu tabs where
  the steps differ.
- Use placeholder addresses (`192.168.1.20`) and ids. **Never** commit a real password, enrollment
  token or private key, in text or in a screenshot. CI rejects anything that looks like an
  enrollment token.
- Don't edit the synced pages (`reference/mqtt-protocol`, `reference/http-push-protocol`,
  `project/changelog/*`). Change the source document in the code repository instead.

## Continuous integration

Every pull request and every push to `main` runs:

- **Build and test**: `npm ci && npm run build`, which fails on broken internal links and anchors.
- **Repo hygiene**: rejects tracked build output or synced pages, strings that look like enrollment
  tokens, and whitespace errors.

Both checks must pass before a pull request is merged. Pushes to `main` then deploy the site.

## Conventions

Branches are `<type>/<slug>` and pull request titles `<type>: summary`, with `<type>` one of `docs`,
`feat`, `fix`, `ci`, `chore` or `tooling`. Squash-merge with the PR title as the commit title.
