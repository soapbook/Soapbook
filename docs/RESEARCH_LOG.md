# Research record

The [conclusions audit](RESEARCH_CONCLUSIONS_AUDIT.md) rechecks selected
claims, records corrections and identifies the evidence boundaries highlighted
in the site manual.

Search and primary-source checks began **27 September 2026** and continued on
28 September. The complete structured bibliography, findings, limitations and
model implications are in `src/data/research.ts`,
`src/data/researchExpansion.ts`, `src/data/ingredientResearch.ts`,
`src/data/ingredientUseResearch.ts`, `src/data/ingredientExpansion.ts` and
the application's Research library.
Export the catalog from the app as JSON.

## Evidence and measurement follow-up — 26 December 2026

The review found eight entries without individual appraisal dates. We
rechecked the following material and added dates to those entries only.
The catalog now has 38 appraisals dated 26 December. Each of the 66 records
belongs to at least one study set. Dates of publication and reuse checks
remain separate.

- The publisher abstract for [Karunanithy and Shafer](https://www.sciencedirect.com/science/article/pii/S1359431115011084)
  distinguishes the seven pans' surface temperature measurements from a
  water-heating cost example. The [Cabeza-Gil abstract and methods summary](https://www.sciencedirect.com/science/article/pii/S1359431120332713)
  describe two induction hobs, pan modeling and food loads. Removed the
  implication of independent validation. [DOE guidance](https://www.energy.gov/articles/making-switch-induction-stoves-or-cooktops)
  supports checking the pan base for compatibility. None establishes the
  temperature of a soap batch or calibrates electrical cycling.
- The [Mijaljica review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8954092/)
  chemistry sections describe fatty-acid salts and syndet mixtures. We
  checked the authors' affiliation and retained the limits on extrapolating
  from a review to a particular formula.
- The [King abstract](https://pubmed.ncbi.nlm.nih.gov/21838286/) reports
  combined time over 33 liquid-system simulations. The [Lin abstract](https://www.sciencedirect.com/science/article/pii/S0021979705006089)
  distinguishes the effects of different electrolytes in dilute soap.
  The [de Mul abstract](https://doi.org/10.1021/la000467n) distinguishes
  solution measurements from solid-phase structure and water uptake. These
  results support separate records of composition, humidity and conditions.
  We did not review the complete papers or infer a drying parameter.
- The [ISO 685 scope](https://www.iso.org/standard/69675.html) includes
  liquid soaps and excludes compounded products. Total alkali and total
  fatty matter do not measure free caustic alkali. No full procedure was
  accessed.

Restored lookup by the earlier PubMed Central citations in saved records.
Short citations now distinguish JECFA from Codex and identify the Codex
standard. New plans record each source ID, model use and appraisal date.
The [measurement checks](VALIDATION.md#evidence-and-measurement-follow-up--26-december-2026)
cover exports, drying fits and keeping observations with their test methods.
The [previous access limits](RESEARCH_REVIEW_2026-12-26.md#where-earlier-evidence-still-matters)
still apply. We did not retry restricted source downloads.

## Catalog review completed — 26 December 2026

The [remaining 58 sources](RESEARCH_REVIEW_2026-12-26.md) now have a record
of the evidence checked and access limits. We revised 22 appraisals in
this second pass. The new Hussaini citation brings the catalog to 29 primary
DOIs across 66 sources. The earlier Wahyudi registry caveat still applies.

The review distinguishes measured separation from conversion, daily losses
from whole masses, and impression diameter from depth. It also corrects the
source for dry-solid NaOH precautions and separates KOH results from the
two supported free-alkali reporting bases. No new parameter was fitted.

## Findings and measurement review — 26 December 2026

Revisited eight of 66 appraisals. The focus was what the authors actually
compared, which quantities they reported and what a Soapbook user can measure
on the same basis. No calculation, coefficient or source classification changed.

### Samples, conditioning and mechanical response

- [Amber Beltran, Nurture Handmade](https://nurturehandmade.com/blogs/nurture-handmade-blog/cure-cold-process-soap-properties).
  The archived heading, byline and structured metadata identify the author,
  26 April 2023 publication and 28 September 2026 revision. A different piece
  from one batch was tested at each age. The day-10 piece was 0.4 g heavier
  than the day-5 piece but 0.3 g below its own trimmed starting mass. This
  corrects our October interpretation. There is no paired day-5 to day-10
  gain and no measured humidity series. Equal final readings on two other
  pieces cannot establish a plateau.
- [Antonic et al.](https://www.mdpi.com/2227-9717/9/3/529).
  Checked the abstract, preparation and test methods, Tables 1–3 and pp. 6–7
  of the publisher PDF. In Table 3 the final sampled frying stage versus the
  corresponding unheated control gives lower penetration force for rapeseed
  and palm and higher force for sunflower. The discussion supports those
  directions. The abstract reverses them. Intermediate means change direction,
  so this comparison supplies no monotonic relationship.
- [Łusiak et al.](https://www.nature.com/articles/s41598-024-54794-3).
  The PDF's preparation and test descriptions, Figs. 3–5 and conclusions
  distinguish peak penetration force from work. Figure 5 shows newtons.
  The work value in the conclusion cannot reconstruct a work series. The
  control and six treatments at the stated number per group would total 126
  soaps, whereas the text gives 114. The [author correction](https://www.nature.com/articles/s41598-024-64152-y)
  concerns funding. The production replicate count remains unclear.
- [Zayed et al.](https://www.mdpi.com/2227-9717/12/6/1279).
  Checked §§2.1–2.5 and Tables 2–4. Both this paper and Antonic label the
  penetration result in g. Retain the original unit until the instrument
  basis is verified. Their 5 mm probes differ from Łusiak's 2 mm probe even
  though speed and travel match. Five test sites cannot establish how many
  independent batches were made.

### Chemical measurements and interpretation

- [Jara-Vélez et al.](https://www.sciencedirect.com/science/article/pii/S0026265X25016133).
  The publisher-indexed abstract and highlights give NaOH mass per solution
  volume. Soapbook uses [active NaOH and added lye water](MODEL.md) by mass.
  Our earlier description incorrectly included reagent impurities. The pH
  and hardness model results are distinct. The abstract's separate use of
  “alkalinity” does not identify a free caustic alkali assay. Independent
  validation by production batch remains unverified.
- Zayed's Table 4 gives higher mean ABTS and lower mean FRAP readings for
  every additive group relative to control. These are directions of means,
  without a claim of significance for every comparison. Neither assay is a
  storage trial. The zeros under total alkali in Table 2 cannot be used as
  free alkali measurements. The [ISO 685 catalog scope](https://www.iso.org/standard/69675.html)
  excludes compounded products. No complete standard was obtained.
- [Dunn](https://www.soapguild.org/tools-and-resources/resource-center/174/dreaded-orange-spot/).
  Checked the guild article's sample allocation, scanner measurements, lye
  discount and additive comparisons. Time to discoloration and eventual color
  intensity differed as endpoints. Adding citrate had opposite effects with
  BHT and rosemary extract. The two gases were separate treatments.
- [Takada et al.](https://www.jstage.jst.go.jp/article/jos/72/11/72_ess23058/_article/-char/en).
  The publisher abstract describes both single and mixed salt solutions.
  Filtration effects on immobilization varied by salt. Surface tension and an
  aquatic response cannot supply a bar-wear or lather coefficient.
- [Lin and Choong](https://pubs.sciepub.com/jfnr/10/2/8/index.html).
  Restored the published title. The publisher HTML (§§2–3.1) distinguishes
  recovered butter per mass of beans from recovery relative to the butter
  already present. A 36.0% extraction and 79.9% recovery refer to the same
  treatment. Neither is a saponification value.

### Citation checks

Checked the 28 primary catalog DOIs against Crossref metadata. Of these,
26 returned records, including the link to the Łusiak correction.
[DataCite](https://api.datacite.org/dois/10.5281/zenodo.5525420) confirmed
the Faruk repository record. The [Wahyudi publisher page](https://e-journal.undikma.ac.id/index.php/hydrogen/article/view/14828)
still displays the printed DOI, for which Crossref returned 404. Retained
the publisher link and existing caveat. Registry lookups alone do not verify
findings. The [archive notes](REFERENCE_ARCHIVE.md) separate online checks
from local source files. Only the eight reappraisals received a new date
in this first pass.

## Oil reference editions — 26 November 2026

The PDFs obtained through the new Codex portal confirmed all 16
vegetable-oil SAP intervals in Table A2 and the July 2026 palm fatty-acid
correction. The current standards for olive oil, animal fats and unrefined
shea, and the JECFA castor monograph, confirmed the other five reference
intervals. No calculation inputs changed. The
[reference archive notes](REFERENCE_ARCHIVE.md#codex-portal-follow-up--26-november-2026)
record the new access scope and preserve the earlier retrieval history.

## Powder input review — 3 November 2026

The [FDA substance record](https://precision.fda.gov/uniisearch/srs/unii/8pi54v663y)
was inspected online for colloidal-oatmeal identity and listed names, not for a
USP specification or a NaOH-bar experiment. No source bytes were retained. The
existing kaolin appraisal covers CIR's identity, manufacturing and cosmetic
function discussion. Neither source validates a bar-performance coefficient.
Oatmeal's composition and possible reactions make its assumed full retention a
nominal scenario; actual alkali demand and powder moisture remain unresolved.
The calculator and its warning make these limits explicit. No research text or
figures are reproduced.

## Targeted literature screen — 1 November 2026

Searched for recent bar-soap drying and saponification studies; this was a
targeted screen, not a systematic review. The publisher HTML for
[Okorodudu et al. (2026)](https://doi.org/10.1007/s44371-026-00817-z)
was inspected online in its methods and selected results, without archiving
source bytes or completing a full appraisal. The study compares coconut-oil
soaps made with ash-derived alkalis and NaOH controls, reporting moisture and
other properties. Its ash-derived, predominantly potassium chemistry and
formulation differences limit transfer to this NaOH-only model; correlations
do not establish causal coefficients. It does not provide a validated drying
curve for the app. No model or catalog change follows from this screen.

Other results included already cataloged Glevitzky and Joshi papers and the
previously deferred cold/hot-process skin-pH study. A publisher request for
Glevitzky returned HTTP 429; no further request was made to that endpoint and
the existing appraisal was not re-reviewed. Source links, access limits and
prior review dates remain unchanged.

## Checkout audit and model basis — 13 October 2026

Reviewed the current 63 structured appraisals, ingredient-use notes, evidence
map, model equations and safety language. This was a targeted checkout audit,
not a systematic literature review or a fresh full-text review of every source;
each record retains its actual access scope.

- Corrected lye-solution concentration to use active NaOH mass, after purity,
  divided by active NaOH plus added lye water. The previous calculation used
  gross purchased reagent mass, making the displayed active concentration too
  low when reagent purity was below 100%. Stoichiometric alkali demand is
  unchanged; calculated added water and associated drying scenarios change.
- Renamed the generic retained-additive input, which had been labeled
  “Fragrance / other neutral additive.” The model has no fragrance or
  volatile/reactive additive pathway. Stored values remain intact and are
  identified as legacy values for review.
- Rechecked CDC/NIOSH sodium-hydroxide hazard, handling-control and first-aid
  guidance. The Start here lesson and manual now surface basic protective
  handling, safe order of addition, incompatible metals, immediate rinsing and
  referral to the supplier SDS and emergency guidance. This is not a complete
  soapmaking procedure or finished-bar safety assessment.
- Rechecked the current publisher pages for the Andualem et al. 2026 tallow/
  aloe paper and Glevitzky et al. 2026 used-oil paper. Existing limitations on
  questionable equations, formulation confounding and Na₂O reporting remain;
  neither supplies a model coefficient.
- Retried the current Codex CXS 210 source. The official proxy returned HTTP
  502; the canonical workspace URL redirected to Microsoft sign-in and yielded
  an HTML sign-in page, not a PDF. A third-party mirror was visible but was not
  treated as primary evidence. No selected oil values or source review dates
  changed; five profiles remain tied to the inspected 2015 edition.

Only the NIOSH appraisal review date changed in the catalog. No empirical
reaction, drying, hardness, lather, chelation, skin or shelf-life parameter was
added. See the [13 October conclusions audit](RESEARCH_CONCLUSIONS_AUDIT.md).

## Codex source and first-aid follow-up — 14 October 2026

The current official FAO indexed PDF text shows CXS 210-1999 amended through
2024, with 2025 corrigenda. It does not substantiate the catalog's earlier
claim of 2026 amendments or a July 2026 palm-composition correction. Direct
retrieval again failed (VM HTTP 403; web open HTTP 502), so no bytes were
archived. The initial indexed excerpt was unheaded; its 187–195 mg KOH/g range
was misattributed to sesame. The headed current Table 2 row gives sesame
186–195, matching the app's archived 2015 value. Headed rows on pages 12–15
also match all 16 Codex-sourced SAP intervals used by the app. No input values
changed. Use supplier lot data where available; the historical source labels
remain until direct retrieval and archival. The catalog records the partial
access and the latest verified correction year, 2025.

The lesson and manual distinguished dry solid from solution contact.
**Attribution corrected 26 December 2026.** The specific dry-solid precaution
comes from [ATSDR](https://wwwn.cdc.gov/TSP/MMG/MMGDetails.aspx?mmgid=246&toxid=45).
The NIOSH entry directs immediate skin flushing. No model equation, oil input, or empirical parameter
changed. See the [14 October conclusions follow-up](RESEARCH_CONCLUSIONS_AUDIT.md).

An additional query of the official CXS 210 indexed history found a May 2025
Section 8 correction restoring a fatty-acid composition analysis method that
had been removed in error. This affects the standard's analytical-method text,
not any of the SAP intervals used by Soapbook. Direct PDF retrieval and
visual review remain open; no current source bytes were retained. The indexed
record and its access limit are described in the [archive note](REFERENCE_ARCHIVE.md).

## Cure-time and independent online experiments — 14 October 2026

Added two scoped records after searching current soap research and first-person
experiment reports:

- [Imani et al. (2025)](https://ojs3.unpatti.ac.id/index.php/ijcr/article/view/17142)
  compares curing durations in durian-peel-extract soap. The publisher PDF text
  was available once in the research browser; only the abstract, methods and
  early results (pp. 15–19) could be appraised before later page requests timed
  out. The NaOH description is ambiguous, the abstract and test dates disagree
  on the time range, and the reviewed methods give no instrumented hardness
  procedure. It is marked **Do not transfer**. No recipe, safety conclusion or
  cure coefficient is taken from it, and no source bytes were archived.
- [Nurture Handmade's 30-day cure experiment](https://nurturehandmade.com/blogs/nurture-handmade-blog/cure-cold-process-soap-properties)
  gives a formula, seven 12 g test-piece weights and repeated qualitative
  hardness/lather observations. It is cataloged as a **Practitioner experiment**
  and **Context only**: all pieces came from one batch, endpoints are subjective,
  humidity was not measured, and a 24-hour use observation does not test free
  alkali or establish safety. **Correction, 26 December 2026.** The reported
  day-10 difference compares separate pieces. Our earlier interpretation as
  a humidity-associated gain was unsupported.

Social-media screening found [NileRed's 2017 solid-soap](https://www.youtube.com/watch?v=uMBeXHnWhsE)
and [liquid-soap](https://www.youtube.com/watch?v=VeNDrtB62es) demonstrations.
The indexed creator description acknowledges and corrects an earlier ash-alkali
error, but direct video pages did not load; the videos provide demonstrations,
not a controlled data series, so they are not cataloged as experimental evidence.
The directly reviewed [Reddit single-oil report](https://www.reddit.com/r/soapmaking/comments/1vn8ufz/10_singleoil_soaps_a_longterm_experiment/)
lists oil identities and qualitative early observations, but not full batch
masses, lye/water amounts or standardized endpoints. A separate [four-week
kitchen-bar comparison](https://www.reddit.com/r/soapmaking/comments/1w65lno/4week_experiment_results_coconut_80_vs_85_vs_90/)
appeared in search excerpts describing spoon cleaning and rinse observations;
the exposed text does not specify enough of its recipe/additive controls, wash-water
hardness or replication to assess transferability. Neither is cataloged or used
to change model inputs. These posts may be useful leads for future collaboration
if authors publish complete protocols and repeatable data.

The source-rights register and external archive record the blog's private working
copy and the journal article's CC BY-NC-ND notice. Research commentary remains
original; no social post, article text, image or table is reproduced.

## Full-text research follow-up — 14 October 2026

Publisher [full text](https://ect-journal.kz/index.php/ectj/article/view/1883)
and [supplementary Tables S1–S3](https://ect-journal.kz/index.php/ectj/article/view/1883/1035)
are now accessible for Shamuratov et al. (2025). The full paper confirms
material internal conflicts:
same-temperature endpoint pairs imply 30–45 minutes saved, while the abstract
claims 1.2–1.3 hours; the prose reverses the reported free-alkalinity trend; and
printed Arrhenius Eq. 19 does not reproduce the supplement's Table S3 log-rate
values. The extent is inferred from titrated free alkali and stoichiometric
demand, and independent feedstock batches are not established. The source
remains **Do not transfer**; no kinetic or energy parameter is adopted.

The [publisher PDF](<https://doi.org/10.26656/fr.2017.9(1).021>) is also available
for Vera et al. (2025). The abstract says rendering lasted 30 minutes, while
Methods §2.2 reports 1 hour. Results prose reverses the tallow dry/wet SAP means
shown in Table 1, and triplicate measurements do not establish independent fat
lots. Raw-fat measurements do not validate bar-soap behavior. The source
remains **Context only**; Codex SAP intervals and ingredient advice do not
change.

Both source files and original notes were added to the external reference archive
with retrieval hashes. The Shamuratov journal page states CC BY 4.0; the Vera
PDF states author copyright and no explicit reuse license was identified. Only
citations and original commentary enter the site. See the updated
[conclusions audit](RESEARCH_CONCLUSIONS_AUDIT.md), [archive](REFERENCE_ARCHIVE.md)
and [rights record](RESEARCH_RIGHTS.md).

The same access follow-up checked Joshi et al. (2026) and Dastidar et al. (2023).
Annual Reviews exposes a CC BY-NC-ND 4.0 notice for Joshi et al., but its full-text
endpoint returned HTTP 403; the app remains explicitly abstract-level. Wiley's
Dastidar page supplied its abstract and author affiliations, but its full-text
route returned to the abstract and the supplementary-data request returned
HTTP 403. No full-text claim was added. The Dastidar record remains abstract-only,
with most listed authors affiliated with Unilever R&D; recipes, results and
supporting data were not checked. Neither article material nor figures were copied.

Dated source counts describe each research step, not the current catalog size.
This log preserves the original review/access dates; it does not imply a fresh
review of linked sources.

## Beginner guidance — 10 October 2026

Rechecked the [CDC/NIOSH sodium hydroxide entry](https://www.cdc.gov/niosh/npg/npgd0565.html)
for contact burns, heat generation with water and incompatible metals before
adding the short handling note in Start here. Only `nioshnaoh` has its review
date advanced. The entry remains workplace hazard guidance, not a complete
soapmaking procedure or a finished-bar safety assessment. No new source,
recipe, dose recommendation or empirical coefficient was added.

## Ingredient uses and concerns — 9 October 2026

The catalog now has 63 sources. All 23 oils/fats and twenty other ingredients
have original, cited use/concern notes; use-case filters and search expose the
same guidance. No doses, formulas, clinical outcomes or empirical coefficients
were imported. Composition-based ideas are labeled proposed comparisons.

New primary records and actual access:

- `jblsoap2021`: both pages of Jungbunzlauer's soap demonstration, including
  its fat-mass basis, ingredient table and limitations. Its copyright is 2021;
  the hosting path is not its publication date. Lactate and gluconate occur
  together without an isolated-effect control. Optional ERYLITE is erythritol,
  not sorbitol; supplier directions do not establish a safe cure endpoint.
- `nioshnaoh`: CDC/NIOSH identity, contact hazards, water/metal incompatibilities
  and prevention fields. Reagent hazards do not certify finished soap. No
  medical protocol or workplace exposure-limit advice was adopted.
- `scigrade`: primary MakingCosmetics SCI identity/composition/purity page.
  The named grade includes fatty acids, sodium isethionate and water. Supplier
  claims do not establish whole-bar mildness or a recipe input.

Affected reappraisals:

- `dunn2005`: full author guild article rechecked for olive-soap discount, gas
  exposure, vitamin E, citrate, BHT and combinations. Vitamin E/citrate alone
  failed the tested color endpoint; BHT delayed it. Small accelerated samples
  are not independent shelf-life, microbial-preservation or skin evidence.
- `cirglycerin2015`: PDF page 2, reported cosmetic functions, added to earlier
  chemistry/manufacture/impurity scope.
- `cirpolyols2020`: PDF page 16, sorbitol cosmetic-function table. A reported
  humectant role motivates a comparison, not a bar drying-rate claim.
- `circlays2023`: PDF page 24, kaolin cosmetic functions, including opacity and
  slip. No toxicology conclusion or lot-specific abrasion claim was imported.
- `hallstarmango`: primary manufacturer's listed bar-soap application added
  to identity/SAP scope; suggested doses and benefit claims were not adopted.

Lin's salt/soap result remains abstract-only; Mijaljica's cleanser review and
other existing specifications retain their previously recorded scope. Only
these five affected appraisal dates changed. New source files and three dated
CIR review notes were retained privately; earlier bytes and notes were preserved.
See [reference archive](REFERENCE_ARCHIVE.md) and [rights](RESEARCH_RIGHTS.md).

## Polyols, antioxidants, fatty acids and waxes — 8 October 2026

Added nine scoped appraisals (60 catalog entries). Hallstar's undated mango
MB01 typical-property interval supports a named refined-butter input; it is
neither a lot assay nor a universal mango SAP value. Sorbitol uses an explicit
purchased-mass/active-fraction split for pure powder or identified binary aqueous
material. Retention is our accounting assumption, without a foam or drying-rate
benefit. Dose planning holds concentration fixed and includes a zero control;
solution water changes with dose.

- `hallstarmango`: primary HTML identity, refining and SAP interval; no complete
  fatty-acid profile. The app's composition remains original and illustrative.
- `cirpolyols2020`: final report cover, chemistry, manufacturing and identity
  table, excluding toxicology appraisal. Hydrogenated carbohydrate feedstock is
  a derived route; mixed-polyol syrup does not fit the binary input.
- `evonikphytate`, `dsmtocopherols`, `elcbht`: primary manufacturer HTML identity
  and stated function. Phytate sodium stoichiometry/assay, antioxidant carriers,
  alkaline survival and finished-bar performance remain unresolved.
- `ioifattyacids`: primary indexed grade list and manufacturing HTML. Individual
  SDS/assays and the full specification bulletin were not obtained. Commercial
  acid names can denote mixtures; neutralization must generate water, not glycerol.
- `jecfawaxes2005`: JECFA beeswax/candelilla definitions and manufacturing only.
  Food-use conclusions and analytical procedures were not appraised for soap.
- `heessjojoba2024`: dated supplier PDF identity and reporting bases; liquid wax
  esters require fatty-alcohol accounting rather than a triglyceride slot.
- `circlays2023`: final report's kaolin identity, manufacture and composition/
  particle-size discussion; toxicology and finished-bar effects not appraised.

The last nine ingredients remain reference comparators: sodium phytate, mixed
tocopherols, BHT, stearic acid, lauric acid, beeswax, candelilla wax, jojoba and
kaolin. Nine family filters/symbols help browse the expanded catalog. No empirical
performance, rate, oxidation-lifetime or lifecycle coefficient was added.
Seven source files (three PDFs/four HTML pages) were retained privately; two
retrievals returned HTTP 403 and were recorded without retaining error bodies.
Earlier hashes and unrelated review dates were preserved. See [archive](REFERENCE_ARCHIVE.md)
and [ingredient guide](INGREDIENTS.md).

## Catalog and chelator comparisons — 8 October 2026

Added five scoped appraisals (51 catalog entries) and a Chelators and wash-water
conditions study set. Extended the archived 2015 Codex appraisal to peanut/groundnut
and maize germ oil definitions and Table 2 SAP intervals. Existing review dates
outside these affected entries were preserved.

- `heesscocoa2026`: primary one-page supplier specification, printed 22 January
  2026, supports refined cocoa butter at 188–200 mg KOH/g. The supplier refining
  page supplies route context; neither is a user's lot assay.
- `spectrumgluconate2021`: primary online package, specification/certificate
  pages 3–4, including the historical certificate approved 10 February 2021.
  Identity supports a dry-salt field; pure/dry retained mass is our assumption,
  not a universal moisture result. JECFA identity metadata only was inspected.
- `chelation2020`: primary manufacturer report, methods and comparisons,
  with ©2020-133 date. Four-repeat precipitation titrations at selected pH,
  temperature and ion systems do not validate soap-bar dosages or performance.
- `basfedta`: primary one-page tetrasodium EDTA grade bulletin. Its nominal
  40% aqueous form does not cover every EDTA salt; the missing year stays null.
- `lincocoa2022`: publisher full-text HTML, preparation/pressing/analytical
  methods, results and article-specific license. Measurements were quadruplicate;
  independent batch replication is unclear. The unfermented group was blanched,
  and SAP and NaOH-bar behavior were not measured.

Added three oils and dry sodium gluconate, explicit citrate/gluconate dose
planning, existing-input provenance and reference-only EDTA. Search and filters
help compare source/route with formulation support. No kinetics, hardness,
chelation, oxidation-lifetime or lifecycle coefficient was adopted. Three PDFs
were retained locally; two other VM retrievals failed. See [archive](REFERENCE_ARCHIVE.md).

## Ingredient identity and processing — 8 October 2026

Added six scoped appraisals (46 catalog entries) and an Ingredient identity and
processing study set. Reviewed primary identity specifications and manufacturing
context before adding ingredients; this remains targeted research, not a
systematic comparison of performance or environmental burden.

- `codex210-2015`: archived 2015 FAO/WHO edition, selected definitions and
  Tables 1/2. Conventional soybean, sesame and grapeseed SAP intervals are
  explicitly tied to that edition. Current FAO proxy retrieval failed; no
  assertion of current standard compliance or review of current source bytes.
- `jecfaglycerol2004`, `jecfacitrate2002`: primary JECFA PDF identity, assay,
  water and hydrate sections. Laboratory procedures were not independently
  appraised. Dry-basis assay does not substitute for as-received composition.
- `cirglycerin2015`: final report's chemistry, manufacture and impurity sections;
  no independent toxicology reappraisal or soap performance transfer.
- `epaoils1995`: historical EPA soybean extraction/refining description;
  emission factors, energy estimates and universal route claims excluded.
- `iso16128`: official public catalog scope and edition metadata only. Full
  standard not obtained; local labels do not claim ISO compliance or percentages.

Manufacturer/supplier pages from Jungbunzlauer, BASF and MakingCosmetics provide
route or grade context, not independent comparison trials. Commercial SCI may
include reactive free fatty acids; SLS and SCI therefore remain reference-only,
without SAP slots or neutral-additive instructions. Feedstock origin and typical
processing are distinct. Qualitative bands are not safety or lifecycle rankings.

Glycerol solution mass is split into retained glycerol and assumed carrier water.
Pre-made trisodium citrate consumes no acid-compensation NaOH; dihydrate water
joins the drying pool. Added glycerol is not subtracted from soap-salt production.
No kinetic, hardness, chelation, skin-benefit or oxidation coefficient was added.
See [INGREDIENTS](INGREDIENTS.md) for forms, assumptions and comparison scope.

The external archive now holds nine PDFs: added unchanged CIR/EPA files, derived
text and original notes with hashes. VM retrieval of JECFA/current Codex PDFs
failed, so those failed requests are recorded without fabricated files. Selected
archived-Codex/JECFA sections were readable online. Only the six affected
appraisals/rights records carry the new date; previous checks remain dated.

Next: obtain lot-specific origin, water/assay and hydrate certificates, verify
updated oil specifications when accessible, and design controlled, complete-formula
soap/syndet comparisons before adopting performance claims.

## Conditioning and measurement follow-up — 7 October 2026

Searched primary records for soap humidity/geometry effects and defined physical
tests. Added three entries, bringing the catalog to 40:

- [Ezaki et al., 1957](https://doi.org/10.1252/kakoronbunshu1953.21.666): Japanese
  PDF, English abstract and selected experimental sections; translation remains
  partial. No humidity threshold or thickness-scaling coefficient adopted.
- [Greenspan, 1977](https://nvlpubs.nist.gov/nistpubs/jres/81A/jresv81An1p89_A1b.pdf):
  full NBS reference and uncertainty tables. Supports conditioning design, not
  an RH-dependent soap model.
- [Łusiak et al., 2024](https://www.nature.com/articles/s41598-024-54794-3): full
  publisher paper and [funding correction](https://www.nature.com/articles/s41598-024-64152-y).
  Keep cutting, penetration and friction endpoints distinct; independent batch
  replication and the inconsistent sample total need clarification.

The new Conditioning and physical tests study set links these to existing
drying/structure records. Manual and measurement guidance now specify local
temperature/RH, geometry and mechanical-test conditions. Coefficients, reference
SAP values, observation schemas and fitting rules are unchanged. The monotonic
fixed-floor model cannot represent moisture uptake or changing conditions.

Screened the Rosman 2025 cinnamon/waste-oil paper as a reference, without adding
it to the catalog or transferring outcomes. Excluded unrelated surfactant films,
liquid-soap preservation and ash-derived mixed-alkali studies from NaOH-bar
model inputs. This remains a targeted review, not an exhaustive search.

Established the external [local reference archive](REFERENCE_ARCHIVE.md) with
seven unchanged PDFs, derived search text, original notes, corrections and
hashes. No paper copies, extracted text or reference images enter the checkout
or hosted site. Appraisals and reuse checks carry their own dates; older rights
checks retain September dates. Public summaries are original commentary.

Next: obtain independent-batch raw readings for paired mass/conditioning and
mechanical tests; resolve translation/sample-count issues before numerical
extraction. Saturated-solution reference values do not establish actual chamber
conditions, and FTIR intensity alone does not identify crystal phases.

## Cycle and plain-control search — 28 September 2026

Searched original/publisher records for electric-coil cycling, saucepan heat
transfer, induction power control, and matched cold/hot soap controls. Added
three primary-study entries with explicit access levels: the 2016 saucepan
comparison and 2020 controlled induction-pan study were appraised from
publisher abstracts/metadata, while the 2025 olive/coconut laundry-soap paper
had full publisher methods and results available. See source IDs
`karunanithy2016`, `cabezagil2020`, `stanescu2025` and the [heating record](HEATING_AND_COSTS.md).

No inspected source supplies a transferable coefficient connecting on/off
period to NaOH bar-soap conversion for a steel pot on a resistance element.
The cycle worksheet therefore integrates electrical input only. The soap
paper's plain controls inform experimental design; its essential-oil and
laundry-use outcomes were not adopted for the fragrance-free example recipes.
The five built-in recipes are original illustrative blend families, not
literature recipes or recommendations for an untested production batch.

## Strategy and selection

Searches combined soap/saponification with kinetics, temperature, alkali concentration, oil composition, additives, curing, moisture loss, crystallization and hardness. Prioritized 2020–2026 work, original publisher/repository records, and authoritative oil specifications. Retained the 2018 Molecules experiment because it directly examines residual lipid composition and additives. Rejected unrelated machine-learning “SOAP”, wastewater calcium soap, organogel/soap-film systems and pyrolysis as direct bar-soap model inputs.

This is a scoped evidence map, **not a systematic review or exhaustive collection**. No assertion is made that this catalog covers all modern soap chemistry. Restricted full texts are linked and explicitly marked. Source access is not a journal-quality ranking. App commentary is our interpretation, separate from authors' reported results.

## Provenance checks

- Codex CXS 210-1999: the 27 September appraisal recorded SAP ranges in Appendix Table 2. Official indexed PDF text checked on 14 October lists amendments through 2024 and 2025 corrigenda, not the previously stated 2026 amendment history. A first, unheaded Table 2 excerpt was misattributed to sesame; a later headed-row check confirms sesame at 186–195 mg KOH/g and all 16 Codex-sourced SAP intervals used by the app. No input values changed. The July 2026 palm correction could not be verified at that time. The [26 November PDF check](#oil-reference-editions--26-november-2026) subsequently confirmed it.
- Codex CXS 33-1981: official FAO PDF, revised 2024, reformatted/published 2026. Appendix §2.3 supplies olive SAP intervals. Catalog year is the revision year, not access year.
- Veloso (2026): DOI and methods from publisher-indexed text. Direct full-text request was restricted; no claim to full appraisal.
- Hussaini et al. (2026): initially limited to the publisher abstract with an incomplete DOI. The [26 December PDF and registry check](RESEARCH_REVIEW_2026-12-26.md#reaction-measurements) supersedes that assessment.
- Wahyudi et al. (2025): original journal PDF available from the alternate journal domain; abstract/design reviewed. Rate-unit/model-order concern retained explicitly; reported coefficients are not adopted.
- Cardenas & Romero (2024): original AOCS conference abstract. Marked as a poster/abstract rather than a full journal paper.
- Faruk et al. (2021): initially repository abstract; full original PDF reviewed during the 0.2 extension below. No drying constant is extracted.
- Rambabu et al. (2020): publisher-indexed abstract; DOI metadata independently checked against Crossref. Correct journal is _Environmental Technology & Innovation_, volume 20, article 101153 (November 2020).
- Prieto Vidal et al. (2018): open full text at PMC. Residual extractable lipid findings are not treated as a complete mass inventory or a general selective-saponification mechanism.

## Evidence-to-model map

| Evidence                    | Use in this release                                         | What it does not justify                                |
| --------------------------- | ----------------------------------------------------------- | ------------------------------------------------------- |
| Oil identity specifications | SAP inputs and endpoint sensitivity                         | Exact lot properties or probabilistic bounds            |
| Kinetic experiments         | Variables and methods for follow-up experiments             | Universal rate constants or reaction order              |
| Drying/hardness comparison  | Separate drying from quality; try calibrated decay          | Universal half-life, cure date or hardness function     |
| DSC abstract                | Preserve a future structure/phase-validation milestone      | A quantified crystal-structure prediction               |
| Additive/lipid studies      | Record identity/dose, avoid selective-survival promises     | Universal additive benefit or skin/antimicrobial claims |
| KOH teaching study          | Design comparative experiments; plan separate liquid module | Direct transfer to NaOH bars                            |

## Next research tasks

Obtain the restricted full texts and underlying data; extract uncertainty, replicates, mixing, sampling, analytical methods and complete formulations. Audit dimensional consistency and compare raw observations, rather than ranking fits by R² alone. Seek controlled time-series measurements of free alkali, water activity/moisture, temperature, phase structure and mechanical/dissolution properties. Add supplier certificates and user lot records. Schedule source/link/retraction checks before a public release and preserve revisions when scientific interpretation changes.

## Extension for animal-fat references

Added Codex CXS 211-1999 (amended 2024, published in its current design in 2026) for animal-fat inputs. Lard and edible-tallow SAP ranges were checked in the official PDF. The broader edible-tallow category is explicitly distinguished from a beef-specific supplier lot. Added Vera et al. (2025), a repository-abstract study on rendering and fat composition, and Andualem et al. (2026), publisher-indexed tallow/aloe formulation methods. The latter uses sodium silicate and LABSA; those co-ingredients matter when considering transfer to simple natural soaps. Direct article/PDF access was limited, so neither is labeled fully appraised.

## Version 0.2 research extension — 27 September 2026

Added six records (18 total): Codex unrefined shea, JECFA castor, two analytical-method standards, and two 2023 papers addressing TFM/performance and water hardness. Primary sources and access scope:

- [Unrefined shea, CXS 325R-2017](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXS%2B325R-2017%252FCXS_325Re.pdf): full specification, amended 2022. Supplies SAP bounds; its broad unsaponifiable range requires explicit yield-model limitations.
- [JECFA castor monograph](https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-120.pdf): full specification, metals criteria revised 2004. Supplies SAP and ricinoleic identity, not a quantitative fatty-acid profile or soap-performance coefficient.
- [ISO 456](https://www.iso.org/standard/4478.html) and [ISO 685](https://www.iso.org/standard/69675.html): official catalog scopes only. Full analytical procedures were not obtained or reproduced. These sources define measurement categories, not product pass/fail thresholds.
- [Dastidar et al., 2023](https://aocs.onlinelibrary.wiley.com/doi/10.1002/jsde.12699): publisher abstract. Industrial-formulation claims do not establish a quality equation for artisanal bars.
- [Takada et al., 2023](https://www.jstage.jst.go.jp/article/jos/72/11/72_ess23058/_article/-char/en): publisher abstract; PDF access was intermittent and no quantitative parameter extraction was completed. Guides control of wash-water conditions. Aquatic endpoints are not human mildness endpoints.

The full paper by Faruk et al. was reviewed through a mirror. The [Zenodo record](https://zenodo.org/records/5525420) provides the citation and access to the paper. §§2.3–3.6 clarify daily mass differences versus remaining water and a load-dependent improvised indentation method. Mixing loss and inconsistent significance statements weaken generalization. Changed status from “Calibration candidate” to “Context only”; retained the hypothesis that drying and physical properties should be measured separately.

[NIST randomized-block guidance](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm) informs the planner's blocking and randomization. It is linked as methodology rather than counted as soap chemistry literature. Independent batches are the experimental units; multiple bars from one batch are subsamples. A one-factor design cannot estimate interactions.

A 2025 student thesis abstract on chain length/base choice described proposed work in future tense; no results were promoted into the model. Searches also identified older phase-behavior papers, but restricted abstracts did not justify new phase coefficients. Research priority remains obtaining complete methods and paired measurements, not increasing source count alone.

## Version 0.2.1 source review — 27 September 2026

Rechecked source metadata, access levels and the ingredient SAP references. The important change is Andualem et al.: publisher-indexed methods/equations exposed assay-quantity, reporting-unit and moisture-equation inconsistencies. The catalog now marks it “Do not transfer.” This supersedes the earlier limited-access appraisal above; it does not establish corrected measurements or invalidate every qualitative observation. No model coefficients came from this source.

Changed the Wahyudi link to the stable publisher landing page and recorded the author-spelling/DOI lookup discrepancies without treating a failed registry lookup as proof against the study. Completed Veloso and Dastidar publication metadata. Rechecked the Prieto Vidal primary PDF and retained its extraction-versus-total-inventory limitation. Other restricted sources remain explicitly restricted. Ingredient SAP values did not change. Current primary links, access scope and unresolved limitations are recorded in the structured research catalog and the [research conclusions audit](RESEARCH_CONCLUSIONS_AUDIT.md).

## Version 0.3.0 research extension — 27 September 2026

Added 11 sources (29 total) on phase/rheology, salt, additive/storage experiments, oil history, ultrasound kinetics, spectral calibration and molecular simulation. The [expansion report](RESEARCH_EXPANSION.md) records primary links, reviewed access, screening decisions and implementation consequences. Full appraisals are in `src/data/researchExpansion.ts`, combined with the original catalog at runtime and in exported research JSON.

The release adds an evidence-to-decision map, salt and compensated citric-acid planning, linked experimental controls, and distinct measurement bases for force, analytical drying loss and free alkali as Na₂O equivalents. Defaults and equations remain unchanged; no newly reviewed source justified universal predictive coefficients. The six recent sources and five older foundations are deliberately distinguished from a systematic review, and review/practitioner publication types are explicit.

## Heating and ingredient extension — 28 September 2026

Searched agency/author sources for cooktop energy tests, unit conversions,
additional Codex oils and alternative cleanser chemistry. Appraised Frontier
Energy's eight-page report via its own host after the DOE mirror failed; inspected
DOE guidance, EIA conversions, Codex Tables 1/A2, and PMC chemistry sections of
Mijaljica et al. Added four catalog entries and four source records.
See HEATING_AND_COSTS.md for decisions and the next measured experiment.
No efficiencies from cooking tests were transferred to the soap model.

Preset follow-up: EIA Table 5.6.B (release 24 September 2026) checked
for Missouri January–July 2026 commercial/residential averages; stored as dated
editable USD presets. Cadco KR-1 specifications and Secura/Duxtop manual supplied
representative plug-in wattages. Added the EIA rate record, bringing the catalog
to 34 entries. These facts set scenario defaults, not appliance efficiencies.

## EIA Missouri preset row correction — 14 October 2026

The official EIA search index for Table 5.6.B showed the Missouri row as paired
2026/2025 year-to-date values by sector. The indexed 2026 commercial and
residential values are 10.56 and 13.45 cents/kWh, correcting the prior 10.92
and 13.96 presets. The direct [EIA Table 5.6.B
page](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_06_b)
returned a site-wide error on 14 October. No alternate endpoint was probed and
no current source bytes were retained. The structured appraisal records this
indexed-text access limit; direct table review and archival remain open. State
averages are not marginal tariffs, so actual utility bills remain preferable.

## U.S. and state electricity presets — 26 November 2026

Directly reviewed [EIA Table 5.6.B](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_06_b)
from the 24 November release. The January–September 2026 residential and
commercial columns supply 52 pairs of rates for the U.S., all states and D.C.
Converted cents to dollars per kWh. The published figures are preliminary
regional averages. The archive retains the source HTML, reuse policy and
review notes with hashes. The app defaults new workspaces to the national
commercial figure and preserves amounts from earlier workspaces.
