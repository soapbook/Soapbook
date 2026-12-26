import {
  CODEX_OILS,
  CODEX_OLIVE,
  CODEX_ANIMAL,
  CODEX_SHEA,
  JECFA_CASTOR,
} from "./oils";
import { researchExpansion } from "./researchExpansion";
import { ingredientResearch } from "./ingredientResearch";
import { ingredientExpansion } from "./ingredientExpansion";
import { ingredientUseResearch } from "./ingredientUseResearch";
export type Source = {
  id: string;
  year: number | null;
  title: string;
  authors: string;
  publication: string;
  url: string;
  doi?: string;
  topic: string;
  type: string;
  access: string;
  reviewed: string;
  related?: { label: string; url: string; doi?: string }[];
  finding: string;
  methods: string;
  limitations: string;
  implication: string;
  status:
    | "Reference input"
    | "Context only"
    | "Calibration candidate"
    | "Do not transfer";
};
export const research: Source[] = [
  {
    id: "fdaoatidentity",
    year: null,
    title: "Oatmeal · substance identifier and colloidal oatmeal synonym",
    authors: "U.S. Food and Drug Administration",
    publication: "Substance Registration System · UNII 8PI54V663Y",
    url: "https://precision.fda.gov/uniisearch/srs/unii/8pi54v663y",
    topic: "Additives",
    type: "Substance identity",
    reviewed: "2026-12-26",
    access:
      "FDA online substance identity record and listed names; no USP monograph or batch specification reviewed",
    methods:
      "Regulatory substance identifier and synonym listing; not an experiment.",
    finding:
      "FDA lists oatmeal as the preferred name for UNII 8PI54V663Y. Colloidal oatmeal, oatmeal powder and oat flour appear among the synonyms.",
    limitations:
      "A shared identifier does not certify particle size, USP grade, regulatory approval or interchangeability. The record supplies no lot analysis or evidence of skin effects in NaOH soap.",
    implication:
      "Record the identified powder and lot. The app uses only a nominal retained-mass scenario; oat chemistry and actual performance remain unresolved.",
    status: "Context only",
  },
  ...ingredientUseResearch,
  ...ingredientExpansion,
  ...ingredientResearch,
  ...researchExpansion,
  {
    id: "andualem2026",
    year: 2026,
    title:
      "Sustainable valorization of animal tallow and Aloe abyssinica gel for bar soap formulation with physicochemical properties and quality assessment",
    authors: "Tebelay L. Andualem and colleagues",
    publication:
      "Scientific Reports · 16, 16502 · version of record 28 May 2026",
    doi: "10.1038/s41598-026-47511-9",
    url: "https://www.nature.com/articles/s41598-026-47511-9",
    reviewed: "2026-12-26",
    topic: "Additives",
    type: "Original study",
    access:
      "Publisher-indexed abstract, formulation description, assay equations and results checked. Direct full-text access was intermittent.",
    methods:
      "The authors report twelve cold-process formulations with varying tallow and aloe, plus coconut and either olive or palm oil. The method includes sodium silicate and LABSA. Bars were air-dried for four weeks.",
    finding:
      "The authors favor a formulation described as 15% aloe. Their methods express the dose relative to tallow, while their selected blend lists 15 parts aloe and 60 parts tallow. That ratio is 25% of the tallow mass.",
    limitations:
      "The dose denominator is ambiguous and the oil blend changes. The stated SAP assay supplies only about 40 mg NaOH/g oil, yet reports 181.78 mg/g. The cited tallow range uses KOH, despite the NaOH label. Equation 5 gives mass retained after drying as a percentage of starting mass, the complement of drying loss.",
    implication:
      "Do not transfer the reported dose, SAP or moisture results. An aloe comparison needs a stated denominator, matched oil and alkali inputs, and control of the water contributed by gel.",
    status: "Do not transfer",
  },
  {
    id: "vera2025",
    year: 2025,
    title:
      "Evaluation of physicochemical properties and fatty acid profile on Indonesian local beef tallow and lard using two different rendering methods",
    authors:
      "N. Vera, R. Rifqi, Y. Erwanto, N. A. Agus, D. T. Utama & M. Z. Abidin",
    publication: "Food Research · 9(1), 93–99",
    doi: "10.26656/fr.2017.9(1).021",
    url: "https://doi.org/10.26656/fr.2017.9(1).021",
    reviewed: "2026-10-14",
    topic: "Oil data",
    type: "Original study",
    access: "Publisher full text reviewed, pp. 93–99",
    methods:
      "Local beef and pig fat rendered dry or wet at 90–100 °C; Methods §2.2 says 1 hour, while the abstract says 30 minutes. Triplicate physicochemical tests and GC-FID fatty-acid analysis.",
    finding:
      "Reports higher acid values and method-dependent fatty-acid profiles for wet-rendered samples; SAP and peroxide values were not significantly different by method in the reported triplicates.",
    limitations:
      "The abstract's 30-minute rendering time conflicts with the methods' 1 hour. Results prose reverses the dry/wet tallow SAP means shown in Table 1; the reported n=3 does not establish independent source lots or rendering batches. Local raw fats are not a soap-bar trial, and a nonsignificant difference does not prove identical lots.",
    implication:
      "Record animal source, tissue, rendering method and lot. This study does not justify changing the general tallow/lard SAP intervals or predicting finished-bar properties; supplier lot measurements remain more informative.",
    status: "Context only",
  },
  {
    id: "codex211",
    year: 2024,
    title: "Standard for Named Animal Fats · CXS 211-1999",
    authors: "FAO/WHO Codex Alimentarius",
    publication: "Amended 2024 · redesigned/published 2026",
    url: CODEX_ANIMAL,
    topic: "Oil data",
    type: "Reference standard",
    access:
      "2026 portal PDF checked for the headed Appendix §2 SAP rows and the publication notice. Earlier review included fatty-acid Table 1.",
    reviewed: "2026-11-26",
    methods:
      "Identity/composition specifications distinguish lard, rendered pork fat, premier jus and edible tallow.",
    finding:
      "Reference SAP intervals are 192–203 mg KOH/g for lard and 190–202 for edible tallow.",
    limitations:
      "Edible tallow includes bovine and/or sheep fat; it is not a beef-specific lot certificate. Tissue, rendering and feedstock may vary.",
    implication:
      "Supplies the lard and beef-tallow working ranges. Use lot data where available, and do not substitute the distinct premier-jus interval without identifying that material.",
    status: "Reference input",
  },
  {
    id: "veloso2026",
    year: 2026,
    title:
      "A Hot-Process Soap-Making Experiment Using Potassium Hydroxide to Explore Triglyceride Structure and Soap Properties",
    authors: "Pedro Henrique Fonseca Veloso",
    publication: "Journal of Chemical Education · 103(8), 4614–4618",
    doi: "10.1021/acs.jchemed.6c00461",
    url: "https://doi.org/10.1021/acs.jchemed.6c00461",
    reviewed: "2026-12-26",
    topic: "Process",
    type: "Teaching experiment",
    access:
      "Publisher-indexed methods and excerpts; direct full text restricted",
    methods:
      "A classroom hot-process experiment compares triglyceride sources using KOH. The session includes stoichiometry and qualitative comparisons of resulting soaps.",
    finding:
      "Students compare appearance, texture and foam across different fat mixtures using KOH throughout. The activity does not isolate the effect of switching between KOH and NaOH.",
    limitations:
      "Educational outcomes and qualitative observations do not establish a predictive kinetic or hardness model. KOH behavior cannot be assumed to match NaOH bars.",
    implication:
      "Useful design for controlled comparisons. Supports keeping liquid/potassium soaps as a separate future module.",
    status: "Context only",
  },
  {
    id: "hussaini2026",
    year: 2026,
    title:
      "Kinetic and thermodynamic study of saponification of Neem oil (Azadirachta indica) with Sodium Hydroxide using Goat milk as a bioactive additive",
    authors:
      "Hambali Hussaini, Siaka Abdulfatai, Kamaludden S. Kabo, Haruna Safana & Auwal Yusha’u",
    publication:
      "Journal of Basics and Applied Sciences Research · 4(4), 158–166",
    url: "https://jobasrfudutsinma.com/index.php/ojs-files/article/view/517",
    doi: "10.4314/jobasr.v4i4.18",
    reviewed: "2026-12-26",
    topic: "Kinetics",
    type: "Original study",
    access:
      "Publisher PDF reviewed, including methods, Tables 1–3 and kinetic plots. DOI and pages checked against the journal and Crossref.",
    methods:
      "The authors describe triplicate neem-oil and goat-milk runs at 303, 313 and 323 K. They sampled over 10–60 seconds, diluted and cooled the samples, then estimated residual oil from separated layer volume. The NaOH stock is specified by mass per volume.",
    finding:
      "The authors report first-order fits and an apparent activation energy of 6.41 kJ/mol. Their claim that goat milk accelerates the reaction relies on a literature comparison at a different temperature. They show no matched milk-free run.",
    limitations:
      "The stated density and average molar mass imply about 1.04 mol/L for neat oil. Every residual concentration in Table 1 exceeds that bound as labeled. At 313 K, the magnitude of the slope in Fig. 5 disagrees with Table 3. Activation parameters alone do not establish overall reaction heat or spontaneity.",
    implication:
      "Resolve the concentration units and fit discrepancies and verify recovery of the separated phase. A milk-effect test needs a matched control at the same temperature. Do not apply a milk multiplier or transfer these rates to the timeline.",
    status: "Do not transfer",
  },
  {
    id: "wahyudi2025",
    year: 2025,
    title:
      "Kinetic Analysis of Saponification Reaction in Eco-Friendly Soap Production Based on Waste Cooking Oil",
    authors: "Apri Wahyudi, Berlian Sitorus & Ferdinand Hidayat",
    publication: "Hydrogen: Jurnal Kependidikan Kimia · 13(3), 713–723",
    doi: "10.33394/hjkk.v13i3.14828",
    url: "https://e-journal.undikma.ac.id/index.php/hydrogen/article/view/14828",
    reviewed: "2026-12-26",
    topic: "Kinetics",
    type: "Original study",
    access:
      "Publisher abstract/design rechecked; printed PDF names Sitorus, catalog spells Sitrous; DOI retained as printed despite unsuccessful registry lookup",
    methods:
      "Activated-carbon-treated waste oil, NaOH concentrations of 1–2 M, and 30–60 minute treatments; titrimetric and product-quality measurements.",
    finding:
      "The authors favor a pseudo-second-order fit and report free fatty acid and free alkali for their selected treatment. The abstract gives no treatment-by-treatment comparison for those two endpoints.",
    limitations:
      "Used oil is a variable feedstock. The reported min⁻¹ rate units require reconciliation with the stated second-order model. A high R² alone does not establish a transferable mechanism.",
    implication:
      "Retain concentration and time as experimental factors. Do not reuse the published fitted rate without auditing equations, units, and raw time-series data.",
    status: "Do not transfer",
  },
  {
    id: "cardenas2024",
    year: 2024,
    title: "Bar soap Cracking study by Differential Scanning Calorimetry",
    authors: "Erick Ansony Cardenas & Ivan Romero",
    publication: "AOCS Annual Meeting · Surfactants and Detergents poster",
    url: "https://aocs2024.eventscribe.net/fsPopup.asp?PresentationID=1386502&efp=VEhBSFZBRUMyMTc3NQ&mode=presInfo&rnd=0.6779477",
    reviewed: "2026-12-26",
    topic: "Curing",
    type: "Conference abstract",
    access:
      "Conference abstract and presenter affiliations checked. Poster and underlying data not reviewed.",
    methods:
      "Two Colgate-Palmolive researchers compared differential scanning calorimetry profiles of commercial bars with and without cracking. They discuss electrolyte levels, cooling conditions and mechanical processing.",
    finding:
      "The authors associate thermal transitions with cracking severity in the tested commercial bars.",
    limitations:
      "The abstract does not supply a controlled comparison that isolates composition, processing or conditioning. A thermal transition in a calorimeter cannot supply a mixing temperature or cracking threshold for a molded bar.",
    implication:
      "Water loss alone cannot establish final structure or performance. A future hardness model needs physical testing in addition to drying measurements.",
    status: "Context only",
  },
  {
    id: "faruk2021",
    year: 2021,
    title:
      "Comparative studies of the curing and hardening process of soaps produced from locally processed saturated and unsaturated fatty acids",
    authors:
      "Mohammed Umar Faruk, Akeeb Nuruddeen Adebayo & Kalgo Yusha’u Bello",
    publication: "Algerian Journal of Engineering and Technology · 05, 001–008",
    doi: "10.5281/zenodo.5525420",
    url: "https://zenodo.org/records/5525420",
    reviewed: "2026-12-26",
    related: [
      {
        label: "Journal PDF via Neliti · methods and results, pp. 3–7",
        url: "https://media.neliti.com/media/publications/360693-comparative-studies-of-the-curing-and-ha-56c431c5.pdf",
      },
    ],
    topic: "Curing",
    type: "Original study",
    access:
      "Full original paper reviewed via Neliti mirror, especially methods and results §§2.3–3.6",
    methods:
      "Five oil/fat soaps were weighed daily over 21 days. A 10.9 mm ball was loaded at 6.585 kgf for 10–15 seconds. The investigators measured two impression diameters with a ruler after unloading to calculate a Brinell-style hardness number.",
    finding:
      "The authors report smaller daily losses and greater indentation resistance with age. Their drying plots show mass lost over each interval. Water remaining was not assayed.",
    limitations:
      "The reported 35.5 g loss during tallow mixing changes the starting condition. The text calls a hardness difference significant with p > 0.05 and reports no time dependence of moisture loss with p < 0.05. Ambient conditions and unclear batch replication limit comparisons.",
    implication:
      "Keep impression diameters and hardness numbers in notes. Soapbook’s indentation field measures depth. Record process losses and successive whole-batch masses. The 14-day half-life is an assumption independent of this study.",
    status: "Context only",
  },
  {
    id: "date2020",
    year: 2020,
    title:
      "Date-fruit syrup waste extract as a natural additive for soap production with enhanced antioxidant and antibacterial activity",
    authors: "K. Rambabu and colleagues",
    publication: "Environmental Technology & Innovation · 20, 101153",
    doi: "10.1016/j.eti.2020.101153",
    url: "https://www.sciencedirect.com/science/article/pii/S235218642031453X",
    reviewed: "2026-12-26",
    related: [
      { label: "Codex CXS 210 · palm oil SAP, Table A2", url: CODEX_OILS },
    ],
    topic: "Additives",
    type: "Original study",
    access:
      "Publisher-indexed abstract, highlights and oil-selection excerpt reviewed. Full text unavailable for appraisal.",
    methods:
      "The authors screened date-syrup waste extracts in pomace-olive soap and evaluated the selected dose in soaps made with pomace olive, coconut and palm oils.",
    finding:
      "The authors selected an extract dose by antioxidant response in the pomace-olive system. They report increases in foam height and surface hardness across the three oil systems at that dose.",
    limitations:
      "The cited palm oil SAP range (245–255 mg KOH/g) conflicts with the 190–209 range for palm oil in Codex Table A2. The excerpt cannot resolve oil identity. Iodine value alone cannot rule out rancidity. Assay activity cannot establish preservation or skin benefit.",
    implication:
      "Track additive identity, preparation, dose and timing in experiments. No antibacterial, oxidation-life or skin-benefit coefficient is inferred.",
    status: "Context only",
  },
  {
    id: "vidal2018",
    year: 2018,
    title:
      "The Effects of Cold Saponification on the Unsaponified Fatty Acid Composition and Sensory Perception of Commercial Natural Herbal Soaps",
    authors: "Natalia Prieto Vidal and colleagues",
    publication: "Molecules · 23(9), 2356",
    doi: "10.3390/molecules23092356",
    url: "https://www.mdpi.com/1420-3049/23/9/2356",
    related: [
      {
        label: "PubMed Central · earlier citation",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6225244/",
      },
    ],
    reviewed: "2026-12-26",
    topic: "Additives",
    type: "Original study",
    access:
      "Publisher HTML reviewed, including §§2–3, Figure 3, the additive variants, extraction, reporting units and sensory design.",
    methods:
      "The chemical comparisons cover seven formulations from three base recipes, with a 6% lye discount and four weeks of curing. For the sensory study, 59 participants rated only the three base soaps.",
    finding:
      "The authors report differences in extracted fatty-acid profiles among base soaps. They distinguish the levels in finished soap from the percentage changes relative to feedstock. The control bar received the highest overall preference.",
    limitations:
      "Micrograms of a fatty acid per milligram of soap cannot establish the fraction of a starting oil left intact. Sections 3.1 and 3.2 mention four and eight batches per type. The allocation to analyses is unclear. Participant ratings cannot isolate an additive effect.",
    implication:
      "Separate theoretical oil equivalents from measured residual species. Do not promise that a chosen oil or antioxidant survives unchanged.",
    status: "Context only",
  },
  {
    id: "codex210",
    year: 2026,
    title: "Standard for Named Vegetable Oils · CXS 210-1999",
    authors: "FAO/WHO Codex Alimentarius",
    publication: "CXS 210-1999 · 2026 reformat, amendments and corrigenda",
    url: CODEX_OILS,
    related: [
      {
        label:
          "CCFO27 report: sunflower parameter revision (REP22/FO, paras 35–45)",
        url: "https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FMeetings%252FCX-709-27%252FREPORT%252FFinal%252520Report%252FREP22_FOe.pdf",
      },
    ],
    topic: "Oil data",
    type: "Reference standard",
    access:
      "2026 portal PDF retrieved and archived. Reviewed the change history, the relevant SAP rows in Table A2 (pp. 10–11) and the publication notice.",
    reviewed: "2026-11-26",
    methods:
      "Identity specifications include SAP intervals in mg KOH/g and fatty-acid composition ranges.",
    finding:
      "Table A2 lists 187–194 mg KOH/g for conventional sunflower, 182–194 for high-oleic sunflower, and 186–195 for sesame oil. The 2026 history confirms the July palm fatty-acid table correction and a separate amendment that points analytical methods to CXS 234-1999.",
    limitations:
      "The July correction concerns fatty-acid composition, not SAP. Category ranges do not describe the distribution or assay of a specific lot. Soapbook's fatty-acid profiles are illustrative.",
    implication:
      "All 16 vegetable-oil SAP intervals used by Soapbook match the 2026 PDF. Five entries retain the 2015 citation to identify their original provenance. Use supplier SAP data when available. The endpoints bound the app's sensitivity calculations.",
    status: "Reference input",
  },
  {
    id: "codex33",
    year: 2024,
    title: "Standard for Olive Oils and Olive Pomace Oils · CXS 33-1981",
    authors: "FAO/WHO Codex Alimentarius",
    publication: "Revised 2024 · reformatted/published 2026",
    url: CODEX_OLIVE,
    topic: "Oil data",
    type: "Reference standard",
    access:
      "2026 portal PDF checked for the category rows in Appendix §2.3 and the publication notice. Earlier review included the composition table.",
    reviewed: "2026-11-26",
    methods:
      "Defines olive-oil categories with identity/composition specifications.",
    finding:
      "Virgin/refined olive oil has a reference SAP interval of 184–196 mg KOH/g; pomace oil has a distinct interval.",
    limitations:
      "Category-wide limits do not establish your bottle’s exact alkali demand. Refinement, cultivar, origin and lot may change composition.",
    implication:
      "The olive option uses a 190 mg KOH/g midpoint and the full interval. Do not use it as an unqualified substitute for olive pomace.",
    status: "Reference input",
  },
  {
    id: "takada2023",
    year: 2023,
    title:
      "Effect of Water Hardness on Acute Aquatic Toxicity of Fatty Acid Salts",
    authors: "Noriko Takada, Takeshi Kobayashi & Masaru Oya",
    publication: "Journal of Oleo Science · 72(11), 1005–1014",
    doi: "10.5650/jos.ess23058",
    url: "https://www.jstage.jst.go.jp/article/jos/72/11/72_ess23058/_article/-char/en",
    reviewed: "2026-12-26",
    topic: "Measurements",
    type: "Original study",
    access:
      "Publisher abstract reviewed. Full methods and data were not appraised.",
    methods:
      "The authors tested single and mixed fatty-acid sodium salt solutions across water hardness levels. They measured Daphnia magna immobilization and solution surface tension.",
    finding:
      "Both immobilization and surface tension varied with water hardness. Filtration reduced immobilization for several solutions, with no observed change for the C18:1 salt.",
    limitations:
      "The authors discuss insoluble soap and calcium depletion as possible influences on immobilization. The aquatic test and surface tension measurements do not establish human skin mildness, foam volume or bar wear.",
    implication:
      "Hold wash-water hardness constant in foam and dissolution comparisons. Do not convert this study into skin-safety or lather coefficients.",
    status: "Context only",
  },
  {
    id: "dastidar2023",
    year: 2023,
    title: "Revisiting the role of total fatty matter in soap bars",
    authors: "Sudipta Ghosh Dastidar and colleagues",
    publication:
      "Journal of Surfactants and Detergents · 26(6), 797–806 · first published July 2023",
    doi: "10.1002/jsde.12699",
    url: "https://aocs.onlinelibrary.wiley.com/doi/10.1002/jsde.12699",
    reviewed: "2026-12-26",
    topic: "Measurements",
    type: "Original study",
    access:
      "Publisher abstract and affiliations checked. The prior full-text route returned the abstract and the supplement returned HTTP 403. No full results or supporting data reviewed.",
    methods:
      "Industrial formulation research examining total fatty matter (TFM) and bar performance; most authors list Unilever R&D affiliations.",
    finding:
      "The authors argue that formulation choices can preserve performance across different total fatty matter levels. The abstract alone does not quantify an equivalent performance level or a minimum TFM.",
    limitations:
      "Abstract-level review cannot audit recipes or effect sizes, and independent replication is not established. Engineered industrial bars may contain co-ingredients and use processing absent from plain cold-process soap.",
    implication:
      "Measure performance directly instead of assigning a universal quality score from TFM or fatty-acid percentages. No fitted quality coefficient is adopted.",
    status: "Context only",
  },
  {
    id: "codexshea",
    year: 2022,
    title: "Regional Standard for Unrefined Shea Butter · CXS 325R-2017",
    authors: "FAO/WHO Codex Alimentarius",
    publication: "Adopted 2017 · amended 2022",
    url: CODEX_SHEA,
    topic: "Oil data",
    type: "Reference standard",
    access: "Full official specification reviewed",
    reviewed: "2026-11-26",
    methods:
      "Identity and quality ranges for unrefined shea butter, including SAP, fatty acids and unsaponifiable matter.",
    finding:
      "SAP spans 160–195 mg KOH/g; unsaponifiable matter spans 1–19%. Oleic and stearic acid ranges are broad.",
    limitations:
      "These are category ranges, not a distribution, typical value or refined-shea specification. Combining extremes does not define a plausible individual lot.",
    implication:
      "Adds unrefined shea to the catalog. The lumped triglyceride model does not separate unsaponifiables, so product-yield and glycerol estimates deserve particular caution. Seek lot measurements.",
    status: "Reference input",
  },
  {
    id: "jecfacastor",
    year: 2004,
    title: "Castor oil · JECFA specification",
    authors: "FAO/WHO Joint Expert Committee on Food Additives",
    publication: "JECFA Monograph 1 (2006) · metals criteria revised 2004",
    url: JECFA_CASTOR,
    topic: "Oil data",
    type: "Reference standard",
    access: "Full official monograph reviewed",
    reviewed: "2026-11-26",
    methods:
      "Identity and purity specification, including saponification, hydroxyl, iodine and acid values.",
    finding:
      "Defines castor oil as primarily ricinoleic-acid triglycerides and specifies SAP 176–185 mg KOH/g.",
    limitations:
      "Does not supply a quantitative fatty-acid percentage table, a soap kinetic rate or a lather measurement.",
    implication:
      "Supplies castor SAP bounds and motivates a separate ricinoleic category. The displayed 90% ricinoleic profile is an illustrative project choice, not a measured value from this source.",
    status: "Reference input",
  },
  {
    id: "iso456",
    year: 1973,
    title:
      "Surface active agents — Analysis of soaps — Determination of free caustic alkali · ISO 456",
    authors: "International Organization for Standardization",
    publication: "ISO 456:1973 · catalog confirmed 2022",
    url: "https://www.iso.org/standard/4478.html",
    reviewed: "2026-12-26",
    topic: "Measurements",
    type: "Method standard",
    access:
      "Official catalog and publicly viewable introductory/scope preview reviewed; complete standard not obtained",
    methods:
      "The public scope distinguishes the ethanol and barium chloride methods. It describes the residual alkalinity in the latter as free potassium hydroxide. The complete procedure was not reviewed.",
    finding:
      "Free caustic alkali is a method-defined analytical endpoint; the public preview notes that residual neutral fat can react during sample preparation.",
    limitations:
      "The ethanol approach is limited to ordinary sodium soaps, and some additives can interfere. The full procedure, detection limit and any acceptance threshold were not reviewed. This standard does not validate the model.",
    implication:
      "Record the laboratory method, sample preparation and reporting basis. Never enter a result expressed as KOH directly in a NaOH or Na₂O field. Keep pH, total alkali and theoretical free NaOH separate. Obtain the complete method before performing the assay.",
    status: "Context only",
  },
  {
    id: "iso685",
    reviewed: "2026-12-26",
    year: 2020,
    title:
      "Analysis of soaps — Determination of total alkali content and total fatty matter content · ISO 685",
    authors: "International Organization for Standardization",
    publication: "ISO 685:2020 · catalog confirmed 2025",
    url: "https://www.iso.org/standard/69675.html",
    topic: "Measurements",
    type: "Method standard",
    access: "Official catalog scope only; complete standard not obtained",
    methods:
      "Defines total alkali and total fatty matter (TFM) measurements; scope includes liquid soaps but excludes compounded products.",
    finding:
      "ISO 685 covers simultaneous determination of total alkali and total fatty matter. Its public scope does not specify a measurement of free caustic alkali.",
    limitations:
      "The catalog is insufficient to reproduce a procedure. Applicability must be checked for additive-containing formulations.",
    implication:
      "Do not label modeled sodium-soap mass as measured TFM, or total alkali as free caustic alkali. Keep analytical method and mass basis with each result.",
    status: "Context only",
  },
];
export const researchMethod =
  "This is a targeted collection of soap studies, methods, specifications and handling references. The review dates include searches and individual appraisal checks. Each entry shows its latest appraisal check. Reuse checks are recorded separately. Calibration candidates require independent validation before use in the model.";

// Preserve past review rounds when a later appraisal replaces a source's date.
const reviewRounds = [
  "2026-09-27",
  "2026-09-28",
  "2026-10-07",
  "2026-10-08",
  "2026-10-09",
  "2026-10-10",
  "2026-10-13",
  "2026-10-14",
  "2026-11-01",
  "2026-11-03",
  "2026-11-26",
];
export const researchReviewDates = [
  ...new Set([...reviewRounds, ...research.map((source) => source.reviewed)]),
].sort();
