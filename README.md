# Soapbook

Soapbook is a free, open-source, browser-based research notebook for fragrance-free NaOH cold- and hot-process bar soap. It supports recipe comparison, formulation calculations, experiments, and making/curing observations. Built with React, TypeScript and Vite; calculations and records stay in the browser. No account, backend, analytics, or external API is required.

[Open Soapbook](https://soapbook.github.io/Soapbook/)

## License and research material

Original project code is licensed under the [Apache License 2.0](LICENSE).
Original Soapbook artwork is dedicated to the public domain under
[CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).
Third-party research, standards, reference data and dependencies retain their
respective rights. See the [project notice](NOTICE) and the
[research rights review](docs/RESEARCH_RIGHTS.md).

## Run

Node 22.12+ within 22.x, Node 24.x, or Node 26+ and npm. The supported ranges
are in `engines.node` in `package.json`.

```bash
npm ci
npm run dev -- --port 5173
```

Check application changes:

```bash
npm run lint
npm run format:check
npm test
npm run build
```

Preview the production build after building:

```bash
npm run preview -- --port 4173
```

Format touched files with `npx oxfmt --write path/to/file`; `npm run format`
formats the whole repository. Oxlint checks the application and Vite configuration.

Development and preview servers bind to loopback. Deploy the contents of
`dist/` to an HTTPS static host. Relative assets support subdirectory hosting.
Choose a dedicated origin for private workspaces. If you run two trusted
Soapbook copies on one origin, you can give them separate workspace keys at
build time. See the [storage guide](docs/STORAGE.md#hosting-multiple-copies).

Supported browser targets are current Chromium-based browsers (including Brave),
Firefox and Safari. Theme colors use explicit CSS variables; native widget color
schemes are not responsible for applying the application palette. Browser-engine
coverage and outstanding checks are recorded in [the validation record](docs/VALIDATION.md).

## What is included

- **Start here:** five short beginner lessons with an isolated olive/coconut practice recipe. Change oil mass, blend, lye discount or water concentration; pin a practice baseline to see differences. Lessons switch in place, with URLs for reload and history; practice settings stay per tab, outside records and backups. Plain-language result help and glossary links lead into the full workbench and manual.

- Formulation with twenty-three reference oils/fats, including refined mango butter, supplier SAP overrides, NaOH purity, lye discount/manual alkali, solution concentration and acid compensation. Citric acid (anhydrous or monohydrate), pre-made trisodium citrate (anhydrous or dihydrate), dry sodium gluconate, glycerol and sorbitol/water inputs, salt, 60% sodium lactate solution and an identified neutral-additive mass placeholder have explicit accounting. Kaolin and colloidal oatmeal have nominal retained-powder inputs with unresolved moisture and oat chemistry. The placeholder does not support fragrance, volatile or reactive materials.
  The Additives editor groups each ingredient’s amount, form and guidance in an
  expandable row. Current amounts remain visible when closed; ingredients with
  nonzero amounts open when entering the tab. Set an amount to zero to remove it.
- Theoretical limiting-reagent inventories, conserved mass balance and SAP endpoint sensitivity. Adjustable reaction/drying scenarios include opt-in playback, single-step controls, pointer and keyboard time inspection, pinned comparisons, composition/mass bars, tables and CSV export.
- A research library of annotated sources. Search citations/appraisals, filter by topic, study set or model use, and sort by year/title, with undated sources last. Cards show findings and actual access scope before expandable analysis; an evidence map connects findings to app decisions. Browsing settings survive reload per tab.
- An ingredient explorer with separate oil/fat and additive collections, comparing up to four oil profiles or three additive use/concern profiles. SAP intervals and illustrative fatty-acid compositions remain available. Twenty-one other ingredient profiles have use-case, family, origin and support filters plus original SVG family icons. Qualitative processing descriptors distinguish feedstock from manufacture; free fatty acids, waxes, chelator and antioxidant preparations and synthetic surfactants include reference-only comparators. Cited “Why use it” and “Watch for” notes explain possible uses and concerns, with expandable evidence limits and controlled batch ideas. Search previews explain detailed-note matches; hidden-match actions keep the query while clearing other filters. See the [ingredient guide](docs/INGREDIENTS.md). An in-app manual explains workflows, measurements and assumptions; the searchable glossary defines recipe, chart and measurement terms.
- A [recipe library](docs/RECIPE_LIBRARY.md) with five fragrance-free illustrative starting points, notes, favorites, archives and comparison timelines. Examples are copied only on request. Projects organize related recipes and batch records; categories organize recipes.
- An experiment planner varying discount, concentration, temperature, oil substitution, salt, compensated citric acid, pre-made citrate, dry gluconate or sorbitol material across 2–5 editable levels, with batch scaling, randomized blocks, CSV recipes and independent notebook snapshots. Save all runs into a chosen project in one action.
- Searchable batch records with project and study filters and an optional production date. Select a study and choose **Compare runs** to view whole-batch mass at one age or percentage change between two ages. Inspect the mean, range and run count for each planned level, then export the run values and blocks as CSV.
- Open an individual run for notes, corrections, replicates and fixed-floor half-life fitting. A measured-versus-scenario chart shows the original and fitted curves, with exact-day mass differences and keyboard reading inspection. Separate quality records require sample identity and test conditions. Indentation, force, analytical drying loss and free-alkali reporting bases retain distinct meanings.
- A [costs/heating worksheet](docs/HEATING_AND_COSTS.md) with purchased quantities, metered energy and rated-power/on-off scenarios. The editable electricity presets cover the U.S. national average, all 50 states and D.C. Use a custom rate and currency label for other tariffs. Missing prices remain incomplete.
- [Local records and validated JSON backups](docs/STORAGE.md), research JSON and timeline CSV exports, recoverable storage errors and stale-tab protection. Preferences include Celsius/Fahrenheit/Kelvin, Light/Dark/Auto, larger text and Auto/Enabled/Disabled reduced motion; settings travel in backups.

## Scientific scope

The **mass balance** uses a lumped triglyceride approximation. It reports residual oil equivalents rather than identifying individual unreacted lipids. SAP reference intervals are neither lot certificates nor statistical confidence limits. Unknown reagent impurities are treated as inert. Acid neutralization is assumed complete and immediate before oil reaction. Scenarios with insufficient alkali to fully neutralize the added acid are rejected.

The **time model is uncalibrated**. Its initial t95, activation energy, cooling constant, drying half-life and residual-water floor are transparent working assumptions, not parameters validated by the papers. The shaded 0.5×–2× rate envelope is sensitivity, not confidence. Oil blend, water concentration and most additives have no invented kinetic coefficients. A prescribed temperature path does not predict self-heating or gel. Hot-process evaporation is omitted.

No predictions of pH, trace, hardness, lather, skin effects, oxidation lifetime, crystal phases or safe cure completion are made. A mass-loss curve cannot certify a batch. KOH/mixed-alkali and detailed reactive additives are future work.

## Guides and records

Current guides:

- [Contributing](CONTRIBUTING.md)
- [Preparing a public release](docs/RELEASING.md)
- [Agent instructions and VM publication workflow](AGENTS.md)
- [Development and validation plan](docs/PROJECT_PLAN.md)
- [Model equations and parameter provenance](docs/MODEL.md)
- [Workspace records, tab state and recovery](docs/STORAGE.md)
- [Recipe library and projects](docs/RECIPE_LIBRARY.md)
- [Costs and heating](docs/HEATING_AND_COSTS.md)
- [Ingredient identity, origin and processing](docs/INGREDIENTS.md)
- [Vector artwork](assets/identity/README.md)

Dated research and validation records preserve source findings and checks of
past checkouts. Historical counts, storage formats and browser coverage are not
current setup instructions:

- [Research search and appraisal record](docs/RESEARCH_LOG.md)
- [Local reference archive and provenance](docs/REFERENCE_ARCHIVE.md)
- [Research conclusions audit](docs/RESEARCH_CONCLUSIONS_AUDIT.md)
- [Research expansion and implementation decisions, version 0.3.0](docs/RESEARCH_EXPANSION.md)
- [Validation record](docs/VALIDATION.md)

Structured reference data:

- [Source catalog](src/data/research.ts)
- [Additional research appraisals](src/data/researchExpansion.ts)
- [Ingredient identity and processing appraisals](src/data/ingredientResearch.ts)
- [Oil reference data](src/data/oils.ts)
- [Origin and manufacturing descriptors](src/data/ingredients.ts)
- [Plain-language glossary](src/data/glossary.ts)

## Code map

- `src/app/` contains the application shell, navigation state, and workspace lifecycle.
- `src/pages/` contains page views. Workbench controls, results, and chart are grouped under `workbench/`; notebook components are grouped under `notebook/`.
- `src/domain/` contains recipe schemas, chemical calculations, experiment design, persistence, and size limits.
- `src/data/` contains oil references, research sources, and evidence summaries.
- `src/shared/` contains reusable form controls, notes, citations, and measurement guidance.
- `src/tests/` contains model, experiment, research, and storage regression tests.
- `src/main.tsx` starts the application; `src/styles.css` contains layout styles and `src/appearance.css` defines theme palettes and the visual system.
- `assets/identity/` contains editable Inkscape logo, icon and notebook-detail SVGs. Public logo exports live in `public/`; application icon paths live in `src/shared/WorkspaceIcon.tsx` and `src/shared/OilIcon.tsx`. Artwork uses original vector geometry without embedded images or external assets.

## Records and navigation

**Find a page** opens a searchable index; Ctrl/⌘ K opens it from any page.
Search by page name, workflow group, or terms such as batch measurements.
All entered words must match; their order does not matter.
On small screens, **All pages** opens the same index with keyboard focus
contained in the dialog; Escape closes it. Desktop navigation remains in the
sidebar. Numeric field units and guidance are associated with their inputs.

Records stay in local storage for this browser origin; development and hosted
workspaces are separate. Export a JSON backup for portability and recovery.
Imports validate and replace the workspace after preparing a download of the
previous data. Corrupt records retain their exact original for recovery, and
stale-tab writes are refused when another stored revision is detected.

Pages use URL query parameters, so reload, bookmarks, Back/Forward and native
new-tab links retain the destination. Session storage keeps browsing selections
and chart settings per tab. Planner drafts survive navigation and reload in the
same tab when session storage is available. Notebook entry drafts and drying
fits are also per-tab.
Recipes, batches and preferences remain shared through the local workspace.

Workspace format 2 stores Kelvin temperatures with original entries/units and
reads supported older Celsius records. The existing storage key is retained;
older application releases need not preserve current records. See the
[storage guide](docs/STORAGE.md) for limits, replacement semantics, restricted
storage, simultaneous-write limitations and recovery steps.

## Next work

The next scientific milestone is collecting controlled batch data and validating predictions on independent batches. The confirmed scope is cold/hot NaOH bars, fragrance-free examples, and browser-local research. The project is intended for public use as free, open-source software. Recipe comparison and time visualization come first, with deeper chemistry and physical-quality modeling supported by subsequent experiments. Consult the project plan before adding new predictive features.

## Attribution

Built by bluehexagons using [Basaltwater](https://github.com/bluehexagons/basaltwater).
The About page explains scope, local records, source rights and separate dependency licenses.
See [Research rights review](docs/RESEARCH_RIGHTS.md) for the material inventory and reuse limits.
Production builds generate bundled third-party notices and a public copy of that review.
