# Research conclusions audit — 28 September 2026

This review checked selected high-impact claims against primary publisher and
standards pages. It is a targeted audit of conclusions used by the workbench,
not a systematic review of all 37 catalog entries. Access scope still varies
by source; see each Research card. The app includes original summaries and
links, not article text, figures or standards procedures.

| Source and access                                                                                                                                                                                                           | Reassessment                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Decision for Soapbook                                                                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Stănescu et al. 2025](https://www.mdpi.com/2076-3417/15/7/3821), publisher full text                                                                                                                                       | Plain olive/coconut and single-oil controls provide a useful _design_ for comparing oil and process. The article treats 0% lye discount as evidence of no residual oil and uses iodine value to infer no long-term rancidity; neither inference establishes a measured residual-lipid inventory or storage lifetime. Textile-washing and antimicrobial observations do not establish skin-bar performance, and the authors report no dermatological testing. | Keep controls as a design example. Distinguish theoretical alkali balance from measured residual species; require an oxidation/storage series before a shelf-life claim. Do not adopt its rapid-use statements as a cure date. |
| [ISO 456:1973](https://www.iso.org/standard/4478.html), catalog and publicly available introductory/scope preview                                                                                                           | Free caustic alkali is method-defined; sample preparation can consume some hydroxide when neutral fat remains. The ethanol route applies to ordinary sodium soaps and some additives can interfere.                                                                                                                                                                                                                                                          | Record method, sample conditions and NaOH reporting basis. Do not equate pH, total alkali or modeled excess NaOH with an analytical free-caustic result. The full standard is still required to run its procedure.             |
| [ISO 685:2020](https://www.iso.org/standard/69675.html), official catalog abstract                                                                                                                                          | The total-alkali/TFM method explicitly excludes compounded products. A product with additions cannot automatically be assumed in scope.                                                                                                                                                                                                                                                                                                                      | Check applicability before comparing an additive bar with a TFM result. Modeled soap-salt mass is not measured TFM.                                                                                                            |
| [Antonic et al. 2021](https://www.mdpi.com/2227-9717/9/3/529), publisher full text                                                                                                                                          | Hardness changed in different directions as oil deterioration increased, depending on oil type. The common recipe did not hold effective alkali balance constant across oils.                                                                                                                                                                                                                                                                                | Do not rank oils or predict hardness from a generic saturation score. Match alkali balance and oil history in comparisons.                                                                                                     |
| [de Mul et al. 2000](https://pubs.acs.org/doi/10.1021/la000467n), publisher abstract                                                                                                                                        | Selected long-chain sodium-soap mixtures had nonlinear phase behavior; measured crystal water varied with environmental humidity. This is a narrow soap-salt system, not a molded bar with glycerol and residual oils.                                                                                                                                                                                                                                       | Record humidity and conditioning; keep water floor adjustable. Do not turn these data into a universal drying half-life or bar-hardness coefficient.                                                                           |
| [Zayed et al. 2024](https://www.mdpi.com/2227-9717/12/6/1279), publisher full text                                                                                                                                          | Fillers changed mechanical measurements and antioxidant assay response in used-oil bars. The paper's inference that dissolution confirms biodegradability does not follow from a solubility test.                                                                                                                                                                                                                                                            | Keep mechanical, antioxidant, dissolution and biodegradation endpoints separate. No additive performance multiplier is adopted.                                                                                                |
| [Karunanithy & Shafer 2016](https://www.sciencedirect.com/science/article/abs/pii/S1359431115011084) and [Cabeza-Gil et al. 2020](https://www.sciencedirect.com/science/article/pii/S1359431120332713), publisher abstracts | Cooktop/pan pairing and power-control response matter in water or food tests. Neither abstract supplies a steel-pot soap temperature response or reaction coefficient.                                                                                                                                                                                                                                                                                       | The duty-cycle worksheet integrates electrical input only. A thermal model needs synchronized wall-power and batch-temperature traces for the actual setup.                                                                    |

These distinctions are now surfaced in the Research decisions, the manual and
the model page. No stoichiometric, reaction-rate or drying coefficient changed.
The next useful evidence is repeated, independent fragrance-free batches with
measured oil lots, exact inputs, power and temperature traces, humidity, batch
mass, and method-specific alkali and physical results. Independent batches
must be held back when evaluating any future fitted model.

## Current-checkout audit — 13 October 2026

This follow-up checked all 63 structured catalog records and their source
access descriptions, ingredient-use guidance, evidence map, equations and
user-facing model/safety advice in the current checkout. It is a targeted
software and evidence audit, not a systematic review, and it does not upgrade
abstract-level entries to full-text appraisals.

| Finding                                                                                                                                          | Correction                                                                                                                                                                                     | Scope                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| “Lye solution concentration” used weighed reagent mass, including inert impurities, as if it were active NaOH.                                   | Define concentration as active NaOH ÷ (active NaOH + added lye water), by mass. Calculate water from the active mass after purity correction.                                                  | Calculated and manual modes keep their entered lye masses and active NaOH amounts; the added-water result changes when purity is below 100%. Acid demand and reaction-rate assumptions do not change. Model version is 0.8.2. |
| A generic retained-mass field was labeled “Fragrance / other neutral additive,” while its inventory and drying scenarios assume inert retention. | Label it as an identified nonvolatile neutral additive, exclude fragrance/essential oils and reactive or unknown materials, and warn on nonzero legacy values. Existing records are preserved. | No fragrance loss, alkali demand or product effect is modeled. A legacy value must be checked against the actual material before relying on its calculations.                                                                 |
| Beginner NaOH advice named hazards but did not give directly usable first handling steps.                                                        | Add concise instructions based on linked NIOSH hazard, handling-control and first-aid pages, with a clear direction to the product SDS and current emergency guidance.                         | This remains a short hazard summary, not a full process procedure or finished-soap safety check.                                                                                                                              |

Primary-source checks on 13 October confirmed the existing appraisal boundaries:
the [NIOSH Pocket Guide](https://www.cdc.gov/niosh/npg/npgd0565.html) and its
[strong-acid/alkali controls](https://www.cdc.gov/niosh/engcontrols/ecd/detail28.html)
support the handling points; [Andualem et al.](https://www.nature.com/articles/s41598-026-47511-9)
still has dimensional and design issues recorded in the catalog; and
[Glevitzky et al.](https://www.mdpi.com/2071-1050/18/18/9558) reports free
alkali as Na₂O equivalent, not the model’s NaOH inventory. The current Codex
standard could not be freshly reviewed this pass: its official proxy returned
HTTP 502 and the canonical workspace URL redirected to Microsoft sign-in,
returning HTML rather than a PDF. A third-party mirror was not treated as an
authoritative source. The five affected oil references remain explicitly tied
to the inspected 2015 edition rather than being presented as current.

No additional kinetic coefficient, recommended dose, hardness/lather claim,
skin conclusion, shelf-life estimate or cure endpoint was supported by this
review. Current source records retain their actual access levels, and the
collection remains curated rather than systematic.

## Source and first-aid follow-up — 14 October 2026

This follow-up corrects a source-version claim and omissions in the concise NaOH
safety summary. It is not a fresh full-text review of the catalog.

- The current Codex CXS 210 PDF's official FAO indexed text shows amendments
  through 2024 and corrections in 2025. The indexed history also says that in
  May 2025 Section 8 was corrected to restore a fatty-acid composition method
  removed in error; this does not change the SAP intervals used by the app.
  The earlier catalog statement that the
  served PDF recorded 2026 amendments and a July 2026 palm-composition
  correction could not be substantiated and was removed. The official PDF
  could not be fetched directly on 14 October (VM HTTP 403; web open HTTP 502),
  so no current source bytes were retained.
- The first indexed-text pass mapped an unheaded 187–195 mg KOH/g excerpt to
  sesame and concluded it differed from the app's 2015 value. Reviewing the
  headed current Table 2 row corrected that source mapping: sesame is 186–195,
  matching the app. The 2022 report and headed current Table 2 rows on pages
  12–15 also confirm all 16 Codex-sourced SAP intervals used by the app,
  including the five still labeled with the archived 2015 edition. No SAP
  correction is indicated. Direct current-PDF retrieval and archiving remain
  open; supplier lot data remain preferable to category intervals.
- NIOSH's linked first-aid procedure distinguishes dry solid contact from
  caustic solution: dust solid off skin before flushing, and remove clothing
  penetrated by chemical while flushing. The Start here lesson and manual now
  distinguish these steps and retain the immediate eye/ingestion direction.
  This remains a concise hazard summary, not a complete exposure-response
  procedure.
- The NIOSH Pocket Guide lists inhalation as an exposure route and respiratory
  irritation/pneumonitis; its engineering-controls page recommends local exhaust
  ventilation for inhalation exposures. The lesson, manual and ingredient warning
  now advise avoiding dust or mist and following product-specific ventilation
  instructions. This adds no respirator prescription or home safety procedure.

No formulation equation, SAP interval, kinetic or drying parameter changed.
The current Codex check is limited to official indexed PDF text; the separate
retrieval failure and access scope are recorded in [REFERENCE_ARCHIVE](REFERENCE_ARCHIVE.md).

## Full-text research follow-up — 14 October 2026

Two records previously limited to abstracts now have publisher full-text
reviews. The added access changes appraisal detail, not model inputs.

- **[Shamuratov et al. (2025)](https://ect-journal.kz/index.php/ectj/article/view/1883):**
  reviewed the publisher article and supplementary Tables S1–S3. The
  same-temperature endpoint pairs imply 30–45 minutes saved,
  while the abstract claims 1.2–1.3 hours. The article gives 4.5 vs 3.75 hours
  in its lab summary and assumes 5 vs 3.75 hours in its energy example. Results
  prose describes free alkalinity as increasing although the listed values
  decrease. Printed Arrhenius Eq. 19 predicts log₁₀(rate) near −5.80 at 368 K,
  unlike the approximately −1.3 values in Table S3. Reported extent is inferred
  from titrated free alkali and stoichiometric demand; independent feedstock
  batches are not established. Retain **Do not transfer** and use none of its
  rates, activation energies or energy savings.
- **[Vera et al. (2025)](<https://doi.org/10.26656/fr.2017.9(1).021>):** reviewed
  the publisher PDF, methods and Tables 1–2.
  The abstract states a 30-minute rendering time, while Methods §2.2 states one
  hour. Results prose swaps the tallow dry/wet saponification-value means
  relative to Table 1. Triplicate tests do not establish independent lots or
  rendering batches. These local raw-fat results do not measure soap bars.
  Retain **Context only**; no SAP input or animal-fat performance advice changes.

The publisher full texts and original appraisal notes are preserved outside Git
with retrieval hashes. The Shamuratov publisher page identifies CC BY 4.0; the
Vera PDF states © 2025 The Authors, with no explicit reuse license located in
the reviewed copy. The catalog contains original commentary and links only.
Joshi et al. (2026) remains abstract-level: the publisher page states CC BY-NC-ND
4.0, while the full-text endpoint returned HTTP 403. Dastidar et al. (2023)
also remains abstract-level: the Wiley full-text route returned to the abstract
and its supporting-information request returned HTTP 403. Other
abstract/restricted entries and complete analytical standards remain open at
their recorded scopes.

## EIA Missouri electricity preset correction — 14 October 2026

The official EIA search index for Table 5.6.B supplied a Missouri row with
paired 2026/2025 year-to-date values by sector. The indexed 2026 commercial and
residential values are 10.56 and 13.45 cents/kWh, correcting the prior 10.92
and 13.96 presets. The [EIA Table 5.6.B
record](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_06_b)
is now marked as indexed-text scope: its live page returned a site-wide error
during this recheck, and no current source bytes were retained. Presets use the
indexed values pending direct table review. Existing saved prices remain intact
and display as Custom when they differ from the current preset.

## Project review checklist — 14 October 2026

This checklist closes the current-checkout review tasks and keeps evidence-
dependent gaps visible. “Reviewed” means the implementation, records, and
claims were checked at the scope stated; it does not mean every cited source
was available in full text or every model assumption was empirically validated.

| Review task                                                                           | Status                                        | Result / remaining evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Map pages, domain modules, research data and governing docs                           | Complete                                      | README, model/storage, research-rights/archive, validation and project-plan guidance were checked against the current tree.                                                                                                                                                                                                                                                                                                                                                     |
| Research catalog and evidence links                                                   | Complete at catalog level                     | All 63 records were checked for primary HTTPS links, access scope, methods, findings, limitations and implications; a regression now requires those appraisal fields. Individual appraisals remain bounded by each record's stated access level.                                                                                                                                                                                                                                |
| Current vegetable-oil reference standard                                              | Partial, all app values checked in index      | Headed official CXS 210 Table 2 rows on pages 12–15 match all 16 Codex-sourced SAP intervals in the app; the 2022 report documents the sunflower minimum revision. Indexed history shows 2025 corrections to an almond density value, a Table 3 footnote and restoration of a Section 8 fatty-acid method; none changes the app's SAP intervals. Direct PDF retrieval, byte-preserving archive and visual review remain open. Five inputs retain historical 2015 source labels. |
| Stoichiometry, alkali purity, SAP basis, acids, water and mass inventory              | Complete for code and documented assumptions  | Equation and unit paths, limiting cases, additive carriers, mass closure and uncalibrated reaction/drying scenarios were inspected against regression coverage. No new measured prediction claim is supported.                                                                                                                                                                                                                                                                  |
| Experiment planner, randomization, costs and exports                                  | Complete for code paths                       | Scaling, substitution, factor bounds, independent blocks, reproducible ordering, dependent recipe fields, budget units, spreadsheet-safe CSV and backup serialization were inspected with existing regression coverage.                                                                                                                                                                                                                                                         |
| Safety, measurements, curing and ingredient advice                                    | Complete at cited-source scope                | NaOH summary, measurement bases, conditioning guidance, ingredient limits and model warnings were checked. Standards whose full procedures are unavailable remain explicitly outside full-procedure appraisal.                                                                                                                                                                                                                                                                  |
| Persistence, import recovery and concurrent tabs                                      | Complete for implementation paths             | Schema validation, migration, corrupt-data recovery, size limits, stale-tab checks and non-destructive error paths were reviewed. No live user records were used.                                                                                                                                                                                                                                                                                                               |
| Rights, source archive and publication inputs                                         | Complete for current recorded policy          | Site/repository inputs were checked against the rights log; source files stay outside Git and deployment inputs. Document-specific FAO/JECFA commercial/data-reuse terms remain unresolved.                                                                                                                                                                                                                                                                                     |
| Automated quality and current hosted build                                            | Code checks complete; tests not run this pass | App corrections through `de34187` are published. Lint, format check and production build passed after the EIA preset and selector corrections; tests were not run in this pass. Gateway verification matched all 47 artifacts with clean source provenance, and the changed Costs and index bundle hashes match `dist`.                                                                                                                                                         |
| Browser rendering, keyboard/mobile behavior and console                               | Partial — hosted and isolated Chromium        | 15 views smoke-checked at 1280×800 without fallback/overflow; Research and About checked in both themes. Safety and Costs checked hosted at 390×844 dark; isolated Costs checked Light at 1280×800 and Dark at 390×844. Keyboard changed/restored the preset; the saved host price stayed Custom. NIOSH focus-visible, native engines and AT remain unverified.                                                                                                                 |
| Empirical prediction accuracy                                                         | Open by design                                | Requires measured independent batches and held-out validation. The model's reaction/drying curves remain scenarios, not calibrated predictions.                                                                                                                                                                                                                                                                                                                                 |
| Full-text appraisal of restricted/abstract-only sources and full analytical standards | Open for remaining entries                    | Shamuratov and Vera now have full publisher reviews. Joshi and Dastidar remain abstract-level after publisher full-text retrieval failed; other restricted entries and full analytical procedures remain open at cataloged scopes.                                                                                                                                                                                                                                              |

Open follow-up items are direct retrieval and visual review of the current
official CXS 210 PDF and EIA Table 5.6.B; lawful full-text access for
abstract-level sources such as Joshi and Dastidar; and authorized access to full
ISO procedures. The EIA indexed row supports the current presets, but direct
table review and byte-preserving archive remain open. Blocked endpoints will
not be retried unless access conditions change. The next model action depends on
a real, documented, independent-batch dataset; no coefficient should be fitted
before that evidence exists. Native browser engines and assistive technology
remain outside the available browser environment. These are evidence or
environment dependencies, not unchecked repository files.
