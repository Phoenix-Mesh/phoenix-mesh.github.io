# Phoenix documentation

[![CI](https://github.com/Phoenix-Mesh/phoenix-mesh.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/Phoenix-Mesh/phoenix-mesh.github.io/actions/workflows/ci.yml)

The source of **<https://phoenix-mesh.github.io>**, the documentation of
[Phoenix](https://github.com/Phoenix-Mesh/phoenix), a lightweight IoC-based orchestrator for
heterogeneous and legacy edge devices. Built with [Astro Starlight](https://starlight.astro.build).

## Run it locally

Requires Node.js 22.23 or later.

```bash
npm ci
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # the production build CI runs; fails on broken internal links
npm run preview   # serve the build
```

## Layout

```text
src/content/docs/      the pages (Markdown and MDX); the URL follows the path
astro.config.mjs       site settings and the sidebar
scripts/sync-reference.mjs
                       copies the protocol specifications and changelogs from the code
                       repositories into src/content/docs at build time (not committed)
src/components/        Figure (theme-aware diagram) and Screenshot, both click to enlarge
diagrams/              TikZ sources of the diagrams; npm run diagrams renders them
public/figures/        the rendered diagrams, light and dark
src/assets/screenshots/  screenshots, resized at build time
src/styles/, src/assets/brand/, public/brand/
                       theme, fonts and the Phoenix Mesh logo
```

The protocol pages and the changelogs come from the code repositories.
Edit them there. Each page links to its source.

## Deployment

Every push to `main` builds and deploys the site to GitHub Pages. A daily scheduled build picks up
changes to the synced pages. Pull requests are built and link-checked, not deployed.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

This project is licensed under the [Apache License, Version 2.0](LICENSE).
