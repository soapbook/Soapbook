# Contributing to Soapbook

Soapbook is a browser-local research and formulation tool for fragrance-free
NaOH bar soap. Contributions should keep calculations auditable, distinguish
measured observations from model assumptions, and preserve user records.

## Set up and check changes

Use Node 22.12+ within 22.x, Node 24.x, or Node 26+ and npm, matching
`engines.node` in `package.json`. From the repository root:

```bash
npm ci
npm run lint
npm run format:check
npm test
npm run build
```

Use `npx oxfmt --write path/to/file` to format touched files with Oxfmt; avoid
formatting unrelated work. Oxlint is the linter. Repository-only documentation
changes need formatting, local-link/path and content checks.

For interface changes, check affected flows, both themes, keyboard interaction,
mobile layouts and console errors. On a Basaltwater VM, follow the browser and
publication workflow in [AGENTS.md](AGENTS.md) and the active session's browser
policy. Record actual results and coverage limits in
[the validation record](docs/VALIDATION.md); browser targets are not proof that
each engine has been tested.

## Scientific and source changes

- For changes to scientific behavior, update `docs/MODEL.md`, relevant research
  records, and tests. Keep assumptions, scenarios, calculations, and measured
  observations distinct.
- Follow the [research publication policy](docs/RESEARCH_RIGHTS.md#research-publication-policy).
  Cite and link the source even if full text requires a subscription. Record
  what you actually reviewed and write the appraisal in your own words. Keep
  working copies of source material outside Git and the build.
- Do not include personal batch records or exported workspace backups in
  commits. Use isolated test data and do not clear browser storage to test.
- Keep runtime calculations local, preserve the relative Vite asset base, and
  keep services bound to loopback.

## Design and documentation

Use explicit theme tokens, readable text in both themes and the workspace motion
setting (Auto follows the system). Keep new artwork in SVG/CSS; see the
[vector guide](assets/identity/README.md). Scientific labels and units must remain
readable alongside icons.

Keep current behavior in the feature/model/storage guides and dated evidence in
research and validation records. Preserve historical findings and their access
limits. Update source documents, not generated notices:
`npm run prebuild` uses `scripts/prepare-notices.mjs` to regenerate
`public/LICENSE.txt`, `public/NOTICE.txt`, `public/research-rights.md` and
`public/third-party-notices.txt`. Treat bundled notice updates as application
changes for build/publication checks.

## License

Original Soapbook project code is available under the Apache License 2.0.
Original artwork contributions are published under CC0 1.0 Universal. See
[the project notice](NOTICE), [the research rights review](docs/RESEARCH_RIGHTS.md)
and [third-party notices](public/third-party-notices.txt) for the applicable
terms.

See the [release guide](docs/RELEASING.md) for creating a public source snapshot,
verifying bundled notices and checking a static deployment.
