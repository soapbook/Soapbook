# Research expansion — 0.3.0

Historical release record. Counts and access claims below apply to this review;
later additions are recorded in [the research log](RESEARCH_LOG.md) and the
structured source catalog linked from [README](../README.md).

Reviewed **27 September 2026**. Added **11 sources**, bringing the library to **29**. Six additions date from 2021–2026; five earlier sources address phase behavior, simulation and storage experiments that directly inform the project's open questions. This is an extension of a curated evidence map, not an exhaustive or systematic review.

## Search and appraisal

Search concepts combined sodium soap/cold process/hot process with phase behavior, rheology, crystallization, humidity, salt, citrate, natural antioxidants, oxidation, mixing, ultrasound, hyperspectral analysis, hardness and oil deterioration. Used original publisher pages, author abstracts indexed by PubMed, publisher PDFs, the original guild publication and DOI metadata. Crossref checks supplemented publication metadata where available; access failures were recorded rather than treated as evidence against a paper.

Three publisher PDFs (Glevitzky, Zayed and Antonic), Adigun's open full text and Dunn's full guild article were inspected for methods and interpretation. The remaining six records have narrower abstract/indexed-method access. Every app record states its actual access level. PDFs fetched for appraisal remain working research material outside the repository; the app links sources and provides original commentary.

| Added source                                                                                                                                   | Access reviewed             | Role in this project                                                                         |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | -------------------------------------------------------------------------------------------- |
| [Joshi et al., 2026 — phase behavior/rheology review](https://www.annualreviews.org/content/journals/10.1146/annurev-chembioeng-082223-055237) | Abstract and metadata       | Structure and mechanical properties require their own measurements.                          |
| [Glevitzky et al., 2026 — recovered-oil soap](https://www.mdpi.com/2071-1050/18/18/9558)                                                       | Publisher PDF               | Preserve feedstock history and Na₂O-equivalent reporting.                                    |
| [Shamuratov et al., 2025 — ultrasonic soapstock kinetics](https://ect-journal.kz/index.php/ectj/article/view/1883)                             | Abstract and metadata       | Record mixing; unresolved numerical inconsistencies prevent parameter transfer.              |
| [Jara-Vélez et al., 2025 — hyperspectral calibration](https://www.sciencedirect.com/science/article/pii/S0026265X25016133)                     | Indexed abstract/highlights | Candidate measurement-model approach; independent validation and full methods still needed.  |
| [Zayed et al., 2024 — organic-waste additives](https://www.mdpi.com/2227-9717/12/6/1279)                                                       | Publisher PDF               | Separate penetration force, drying loss and additive endpoints.                              |
| [Antonic et al., 2021 — fresh/fried oil comparisons](https://www.mdpi.com/2227-9717/9/3/529)                                                   | Publisher PDF               | Oil history and alkali balance can confound comparisons.                                     |
| [Adigun et al., 2019 — natural antioxidants](https://pmc.ncbi.nlm.nih.gov/articles/PMC6929008/)                                                | Open full text              | Match additive controls; distinguish assay activity from shelf life.                         |
| [King et al., 2011 — liquid-phase molecular dynamics](https://doi.org/10.1021/la2022903)                                                       | Abstract and metadata       | A future bounded phase benchmark, not reactive bar curing.                                   |
| [Lin et al., 2005 — soap/salt solubility](https://www.sciencedirect.com/science/article/pii/S0021979705006089)                                 | Indexed abstract/methods    | Motivate salt screening without assigning a hardness coefficient.                            |
| [Dunn, 2005/2006 — accelerated discoloration](https://www.soapguild.org/tools-and-resources/resource-center/174/dreaded-orange-spot/)          | Full practitioner article   | Motivate controlled citrate/storage experiments; distinguish from peer-reviewed calibration. |
| [de Mul et al., 2000 — phase and solid structure](https://doi.org/10.1021/la000467n)                                                           | Abstract                    | Record humidity and conditioning; water floor remains an assumption.                         |

Detailed methods, limitations, findings and model implications are in [the new catalog entries](../src/data/researchExpansion.ts). The phase/rheology article is a review and Dunn's article is practitioner research; neither is labeled an independent peer-reviewed experimental dataset. Lin's publication year is **2005**, verified against DOI metadata.

## Implemented decisions

1. **Evidence is visible at the point of use.** Four research themes explain consequences for structure, additives, measurement and modeling. Each planner factor now has linked rationale, controls and suggested observations. Those details survive saving and CSV export. Research JSON includes the decision map.
2. **Additive comparisons have explicit controls.** Added NaCl and compensated citric-acid dose factors. Levels are editable project screening choices, not doses endorsed by these studies. Citric acid retains its hydrate form and oil-available alkali; extra compensating reagent also increases solution water. The UI and export explain that coupling. No citrate antioxidant, salt hardness or lactate-equivalence multiplier was introduced.
3. **Measurements retain their meaning.** Added force in newtons at fixed penetration, analytical drying loss on an initial-sample-mass basis, and Na₂O-equivalent free alkali. Existing depth and NaOH metrics stay separate. Method, sample identity and conditions are required. These observations do not enter the drying fit.
4. **Prediction scope stays evidence-bounded.** SAP references, stoichiometry and reaction/drying assumptions are unchanged. Used-oil recipes cannot replace fresh-oil SAP data. Antioxidant assays, accelerated discoloration and microbial screens do not become shelf-life predictions. Nonreactive liquid simulations do not provide a curing clock.

## Findings requiring more evidence

The ultrasonic study's abstract has internally inconsistent treatment-time claims and conversion comparisons; the catalog marks it **Do not transfer** pending complete, reconciled data. The hyperspectral study is a **Calibration candidate**, meaning an approach worth examining with instrument data, not an adopted model. Full validation methods and independent batch coverage remain unreviewed. Other additions are **Context only**. No new empirical coefficient passed the threshold for adoption.

Screening also found [a 2026 “24-hours matured” multi-additive paper](https://www.jddtonline.info/index.php/jddt/article/view/7757). Its abstract does not establish an isolated lactate effect or a common validated cure endpoint; it was not used to introduce a 24-hour cure claim. [A 2025 cold/hot-process skin-pH study](https://www.mdpi.com/2079-9284/12/3/120) concerns a different endpoint from reaction conversion and was deferred with skin-response modeling. Syndet, lithium-grease, biodiesel and wastewater findings were not treated as direct sodium-bar calibration. These are scope/access decisions, not declarations that the excluded work has no value.

## Next research milestone

Obtain full restricted methods and raw datasets before extracting parameters. For the user's fragrance-free recipes, collect independent batches with actual temperature traces, mixing protocol, oil/alkali lots, weighed quantities, humidity, geometry and conditioning. Pair whole-batch mass with method-specific mechanical, analytical and wash observations. Reserve entire independent batches for validation; multiple bars or repeated probe sites from one batch are subsamples.

Keep the first calibration focused on observable quantities and residuals. A later phase module should reproduce a defined published composition/temperature system before expanding to a multicomponent bar. Supplier/lot history, temperature import, grouped study analysis, oxidation assays and richer additive identity remain future work, not completed features of this release.
