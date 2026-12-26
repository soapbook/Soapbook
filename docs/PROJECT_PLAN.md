# Soapbook project plan

Prepared 2026-09-27; status reviewed 2026-12-26. Confirmed scope: cold and hot
process NaOH bar soap research, with browser-local records and intended public
use as free, open-source software. Prioritize recipe comparison and making/curing
visualization. Use fragrance-free examples, mass-based formulation inputs and
explicit temperature units.

## Current status

Soapbook includes reference oils and additives, annotated sources, five
illustrative starting recipes, saved-recipe comparison, projects, experiment
planning and observations, and the costs/heating worksheet. Ingredient profiles
distinguish formulation inputs from research comparators. Workspace format 2
uses Kelvin and retains original temperature entries.

Five Start here lessons introduce ingredients, practice controls, result types,
batch records and single-change comparisons. The practice recipe and baseline
stay per tab, separate from workspace records. The full workbench retains its
controls, with optional plain-language result explanations; the manual opens
with shorter steps and expandable ingredient details.

Small screens have an All pages dialog with grouped navigation. Comparison
exports follow the active Making/Curing grid and include both recipes. Numeric
fields associate their units and guidance with the input. Recovery imports keep
both unreadable originals and new session records; the notebook supports
confirmed batch deletion to free capacity. Filtered recipe actions retain the
selected recipe while focus stays in its details pane.

The notebook compares whole-batch observations with the saved drying scenario
and an optional fitted curve, including exact-day mass differences. Batch search
uses saved names and planned factors. Workbench recording and the planner's
saved-batch action open the intended records across prior searches and project
filters.

Project links clear conflicting browsing filters so their counted records are
visible, including archived recipes. The planner can assign every randomized
run to a chosen project in one save and retains the draft when that destination
is removed, requiring a new choice before saving.

The Additives tab uses compact ingredient rows with visible amounts. Opening a
row groups its amount, form, concentration and guidance; nonzero ingredients
open when entering the tab. Closing a row preserves all inputs.

Recipe browsing keeps Search and Show visible, with project/category filters
and sorting grouped in one disclosure. Applied settings remain visible in its
summary when closed.

The notebook now compares measured whole-batch mass at one age and paired
percentage change between two ages. It shows run counts, means and ranges
at each planned factor level and exports the underlying run values by block.

The next scientific milestone is independent measured-batch validation. Curves
remain uncalibrated. Supplier/lot history, actual-versus-planned ingredient
masses, block-adjusted analysis and temperature-trace import remain future work. Ingredient
origin/processing descriptors and reference-only synthetic comparators are
documented in [INGREDIENTS](INGREDIENTS.md). Current contracts are in
[MODEL](MODEL.md) and [STORAGE](STORAGE.md); tested scope is in [VALIDATION](VALIDATION.md).

## Outcome and scope

Deliver a working browser-based research workbench that compares oil blends, alkali ratios, water, process temperatures, and selected additives. Show theoretical product inventories and illustrative time evolution without presenting unvalidated predictions as measurements. Provide a research section with source links, methods, findings, limitations, and explicit implications for the model. Save recipes and batch measurements locally, with portable exports.

The workbench is an approximation and experiment-planning tool. It does not certify a batch as safe, predict pH or skin effects, calculate a validated cure completion date, or resolve individual triglycerides, crystal phases, fragrances, oxidation products, or microbes. KOH and mixed-alkali liquid soaps require a separate calibrated physical model and are deferred. Oils are represented by reference SAP ranges; a supplier override can replace the working SAP value. Fatty-acid profiles are illustrative compositions within reference ranges, not supplier analyses.

## 1. Research and evidence

- Search primary literature and authoritative ingredient specifications. Prioritize recent work, retain earlier directly relevant work, and record search/access date. This is a curated review, not a systematic review.
- Extract design, feedstock, alkali basis, temperature, duration, analytical method, findings, limitations, access level, and applicability. Distinguish original experiments, standards, abstracts, and teaching studies.
- Audit whether reported rates have compatible units and whether endpoints really establish conversion, moisture, or hardness. Do not infer universal rate constants from fitted R² alone.
- Maintain a claim-to-model map. Literature supports mechanisms and proposed experiments; default kinetic and drying parameters remain visibly hypothetical until calibrated.
- Keep source metadata and original commentary in structured, version-controlled data. Link full papers; do not redistribute publishers' PDFs.

## 2. Chemistry engine

- Use grams and hours internally and Kelvin for stored temperatures and Arrhenius calculations. Allow Celsius, Fahrenheit or Kelvin input/display and retain original entered values and units. Explicitly convert mg KOH/g SAP values to g NaOH/g.
- Account for alkali purity, target lye discount or manually supplied alkali, water concentration, oil-specific SAP variation, and citric-acid neutralization (anhydrous and monohydrate).
- Bound conversion by the limiting reagent. Conserve mass across soap, glycerol, residual oil equivalents, free NaOH, neutralization salts, water, retained additive mass, impurities, and evaporated water.
- Use a lumped triglyceride model; residual oil equivalents are not a measurement of free fatty acids or unsaponifiable matter. Ignore selective saponification and intermediate mono-/diglycerides explicitly.
- Provide an adjustable Arrhenius exposure scenario with a prescribed temperature path. No calculated exothermic peak or gel/trace forecast. Keep oil and additive rate effects unparameterized until measurements support them.
- Model cure water loss with an adjustable exponential half-life and residual-water floor, starting at unmolding. Display a 0.5×–2× rate sensitivity envelope, not a statistical confidence interval. Hot-process cook evaporation is not estimated.

## 3. Web experience

- Responsive recipe workbench: editable oil masses, SAP overrides, process and additive settings, theoretical alkali/water calculation, mass inventory, fatty-acid descriptors, making/curing plots and time scrubber.
- Save a baseline, edit a scenario, and compare endpoints and overlaid timelines.
- Search/filter the evidence library, expand critical appraisals, and follow original sources. Explain assumptions beside affected outputs.
- Save named experiments and batch observations; fit the drying half-life from a consistent whole-batch weighing series while holding the residual floor fixed. Retain recipe snapshots with observations.
- Browser-local persistence, schema-validated JSON backup/import, and CSV timeline export. No account, telemetry or backend is required.

## 4. Verification and delivery

- Test independent chemical reference cases, purity, limiting reactants, acid forms, uncertainty bounds, nonnegative inventories, mass conservation over time, monotonic behavior, and fitting recovery. Test malformed imports and invalid inputs.
- Build production assets and exercise recipe changes, process changes, comparisons, research filtering, persistence, exports/imports, measurement fitting, and responsive navigation in the managed VM browser.
- Document equations, each numerical default's provenance, known gaps, run commands, test results, and a practical calibration protocol. Provide a running preview accessible through the VM's managed tooling if available.

## 5. Measured-batch calibration and validation

Start with a fragrance-free reference blend and replicate batches. Independently check oil SAP/acid values and alkali purity. Record actual mass, temperature versus time, mixing protocol, mold/bar geometry, humidity, airflow, and unmolding time. Use validated free-alkali titration and moisture methods; pH and visual trace are not conversion measurements.

Change one factor at a time initially (oil blend, discount, water concentration, temperature, additive identity/dose), then design a blocked factorial study. Include independent batches, randomize order, standardize sample geometry and storage, and reserve validation batches. Log mass loss daily at first, then twice weekly; distinguish handling loss from evaporation. Pair drying data with objective indentation/hardness and standardized dissolution/lather tests. Fit kinetics and drying separately and report residuals and parameter identifiability. No automatic promotion from fitted to validated without held-out measurements.

## Further validation and later work

1. Batch traceability: supplier/lot identity, actual weighed quantities, rendering details for animal fats, measured fatty-acid distributions, acid/unsaponifiable values, repeatability checks and richer additive accounting. Add recipe revision history and independent review before using outputs to make production decisions.
2. Temperature-trace import, mixing/mass-transfer calibration, separate cure humidity/geometry effects, and parameter distributions supported by data.
3. Crystal/microstructure and practical quality models only after sufficient measurements; keep skin/medical claims outside recipe optimization.
4. KOH/mixed-alkali and liquid dilution/phase behavior with their own evidence and validation.
5. General public deployment, multi-device storage, accessibility audit, privacy
   controls, source-review workflow, and automated link/retraction checks.

## Release acceptance

A user can formulate a recipe, explain every mass category, inspect input uncertainty, compare two saved scenarios over time, trace assumptions to sources, save/import/export experiments, and use measured mass loss to adjust a drying scenario. Scientific unknowns are visible and do not silently receive invented coefficients.
