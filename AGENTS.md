# Agent conventions

## Context and structure

Soapbook is a free, open-source, browser-local research and formulation tool for
fragrance-free cold/hot-process NaOH bar soap. Prioritize recipe comparison,
experiments, and making/curing visualization.
Read `README.md` for setup and the code map, `docs/MODEL.md` for scientific
behavior, and `docs/STORAGE.md` for persistence. Dated audits and validation
entries describe the checkout tested at that time, not current instructions.
Use direct research/workflow language, not marketing copy.
Target current Chromium-based browsers (including Brave), Firefox and Safari.
Use explicit theme tokens (including SVG charts) and the workspace motion
setting; Auto follows the system preference. Keep dark-theme text light and
readable on nested surfaces. `src/appearance.css` loads after `src/styles.css`
and defines the final visual treatment. Use original SVG/CSS artwork, without
bitmaps or embedded binary payloads; follow `assets/identity/README.md`.
Keep instructions specific to inputs, observations, assumptions and records.

- `src/app/`: application shell, navigation, workspace lifecycle.
- `src/pages/`: feature views; keep domain logic out of components.
- `src/domain/`: schemas, chemistry, recipe operations, experiment design, storage.
- `src/data/`: oil references, research appraisals, evidence links.
- `src/shared/`: reusable UI and measurement guidance; `src/tests/`: regressions.

Inspect the current checkout rather than relying on earlier conversation paths.
Other agents may have pending work; preserve unrelated edits and untracked files.
Do not reset, clean, or reorganize their work incidentally.
Commit completed changes and push to `main` at reasonable milestones, after the
required checks pass. Include only the work covered by the current task.

## Scientific and data contracts

- Keep mass conservation, limiting-reactant handling, SAP units, alkali purity,
  acid compensation, and measurement reporting bases explicit and tested.
- Reaction/drying curves remain uncalibrated scenarios. Do not invent empirical
  coefficients or imply validated hardness, pH, shelf life, or safe cure dates.
  Separate theoretical inventories, observations, and fitted assumptions.
- Research entries need primary links, actual access scope, methods, limitations,
  and implications. Distinguish study findings from our interpretation; abstracts
  are not full-text appraisals. Update `docs/MODEL.md` and research records when
  scientific assumptions change.
- Follow `docs/RESEARCH_RIGHTS.md` before including source material. Reading
  access is not reproduction permission. Apache 2.0 applies to original project
  code; it does not relicense research or other third-party material.
- Keep research working files outside Git/publication inputs; follow
  `docs/REFERENCE_ARCHIVE.md`. Preserve source bytes, retrieval hashes, reviewed
  sections, corrections and rights evidence. Update only affected review dates.
- Backward compatibility across releases is optional. Preserve current user
  records; validate imports, retain corrupt-data recovery and stale-tab protection,
  and surface persistence errors.
  Never clear user data for testing. Use isolated test data or restore the exact
  original workspace; development and hosted origins have separate storage.
- Keep runtime calculations local and assets bundled. Preserve Vite's relative
  asset base for subdirectory hosting.

## Verification

Use npm and the lockfile. Formatting/linting use **Oxfmt and Oxlint**, not Prettier.
For code changes, run `npm run lint`, `npm run format:check`, `npm test`, and
`npm run build`; add meaningful regressions for calculation or persistence changes.
Format touched files without sweeping unrelated work. Repository-only
documentation changes need formatting, local-link/path and content checks.

For UI changes, follow the `basaltwater-browser-testing` skill and the active
session's browser policy when choosing tools. Check affected flows, both themes, keyboard interaction,
narrow/mobile layouts and console errors. Preserve user records; record actual
coverage and limitations in `docs/VALIDATION.md`, without implying untested
browser-engine or accessibility coverage.

`npm run prebuild` regenerates public license/research notices from their sources
via `scripts/prepare-notices.mjs`; do not edit generated copies directly. Bundled
notice updates require a build and publication as application changes.

## Keep the hosted website current

In a workspace with a configured Soapbook preview, reuse its existing site
identifier and look up its URL through the hosting tool. Keep private addresses
and machine-specific paths outside Git. The maintained preview is a copied
static publication. Finish user-facing application changes by publishing the
validated checkout unless the user explicitly requests otherwise. Repository-only
documentation changes do not require publication. Coordinate with concurrent
work before publishing.

On a Basaltwater VM, follow the `basaltwater-web-gateway` skill for static
publication and verification of the configured site.

After publication, verify served artifacts against `dist/` and
browser-check the actual HTTPS page and changed feature. A healthy route or
matching version label alone does not prove freshness. Report publication status
honestly. Keep services on loopback and TLS verification enabled; do not replace
the managed gateway with ad hoc hosting.
