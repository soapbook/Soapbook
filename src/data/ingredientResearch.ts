import type { Source } from "./research";
import { CODEX_OILS_2015, COCOA_SPEC } from "./oils";

export const GLUCONATE_GRADE =
  "https://www.spectrumchemical.com/media/sd/SO168_SD.pdf";
export const GLUCONATE_ROUTE =
  "https://www.jungbunzlauer.com/ingredients/sodium-gluconate/";
export const CHELATION_STUDY =
  "https://www.jungbunzlauer.com/wp-content/uploads/2025/04/Effective-chelation-with-Citrates-and-Gluconates.pdf";
export const EDTA_GRADE =
  "https://promo.basf.com/campaign/Projetos/Melhorias_DCXSA_AR/Documentos/Trilon%20B%20LQ/Trilon%20B%20-%20Technical%20Information.pdf";
export const COCOA_ROUTE =
  "https://www.heessoils.com/en/product/cocoa-butter-refined.html";

export const GLYCEROL_SPEC =
  "https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-211.pdf";
export const CITRATE_SPEC =
  "https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-481.pdf";
export const GLYCEROL_ROUTES =
  "https://cir-safety.org/sites/default/files/glycer_122014_FR.pdf";
export const OIL_PROCESSING =
  "https://www.epa.gov/sites/default/files/2020-10/documents/c9s11-1.pdf";
export const NATURAL_SCOPE = "https://www.iso.org/standard/62503.html";
export const SCI_GRADE =
  "https://www.makingcosmetics.com/SRF-SODCOISETH-01-125.html?lang=en_US";
export const SULFATE_ROUTE =
  "https://care360.basf.com/asiapacific/en/industries/personal-care/core-competencies/all-about-hair/the-world-of-sulphates/much-more-than-whipping-up-foam";

export const ingredientResearch: Source[] = [
  {
    id: "heesscocoa2026",
    year: 2026,
    title: "Refined cocoa butter · supplier specification",
    authors: "Gustav Heess",
    publication: "Sp160030e · printed 22 January 2026",
    url: COCOA_SPEC,
    topic: "Oil data",
    type: "Supplier specification",
    reviewed: "2026-10-08",
    access:
      "Primary one-page PDF: identity and SAP specification reviewed; linked manufacturer refining description inspected",
    related: [
      { label: "Refining route and composition context", url: COCOA_ROUTE },
    ],
    methods:
      "Supplier identity specification, with SAP determined using a pharmacopoeial method.",
    finding: "This refined grade specifies a SAP interval of 188–200 mg KOH/g.",
    limitations:
      "A supplier specification is not a lot assay or a universal cocoa-butter standard. Minor components are unresolved; the displayed profile is an original illustrative composition.",
    implication:
      "Support this named refined reference with a supplier override. Record grade and route; add no melting, hardness or cure coefficient.",
    status: "Reference input",
  },
  {
    id: "spectrumgluconate2021",
    year: 2021,
    title:
      "Sodium gluconate · historical supplier identity and lot certificate",
    authors: "Spectrum Chemical",
    publication: "SO168 package · certificate approved 10 February 2021",
    url: GLUCONATE_GRADE,
    topic: "Additives",
    type: "Supplier specification",
    reviewed: "2026-12-26",
    access:
      "Earlier review covered pp. 3–4 of the Spectrum package. Rechecked SO168 identity in a distributor listing and the production route for a separate manufacturer. The historical certificate could not be reopened.",
    related: [
      {
        label: "Fisher Scientific · Spectrum SO168 product identity",
        url: "https://www.fishersci.com/shop/products/sodium-gluconate-fcc-98-102-spectrum-chemical-1/18606510",
      },
      {
        label: "Manufacturer fermentation route / crystalline grades",
        url: GLUCONATE_ROUTE,
      },
      {
        label: "JECFA identity metadata only · Monograph 1 (2006)",
        url: "https://www.fao.org/food/food-safety-quality/scientific-advice/jecfa/jecfa-additives/detail/en/c/350/",
      },
    ],
    methods:
      "Grade specification and an identified historical lot certificate report sodium gluconate identity and assay.",
    finding:
      "The SO168 listing identifies sodium gluconate. Jungbunzlauer describes crystalline material made by fermentation. Its description cannot verify a Spectrum lot.",
    limitations:
      "An old certificate does not characterize a user's lot or establish zero moisture. JECFA identity metadata was inspected; its full specification was not obtained. No finished-bar performance trial is provided.",
    implication:
      "Offer dry sodium gluconate as retained mass with no acid-compensation NaOH. Pure/dry accounting is a project assumption to check against grade, moisture and impurities.",
    status: "Reference input",
  },
  {
    id: "chelation2020",
    year: 2020,
    title: "Effective chelation with citrates and gluconates",
    authors:
      "Nicole Zeiler, Lena Martinez da Silva, Elise Romain and David Schäfer",
    publication: "Jungbunzlauer application report · © 2020-133",
    url: CHELATION_STUDY,
    topic: "Additives",
    type: "Manufacturer application tests",
    reviewed: "2026-12-26",
    access:
      "Primary eight-page PDF: precipitation-titration methods, comparison figures and scope reviewed",
    methods:
      "The supplier compared anhydrous trisodium citrate, sodium gluconate and EDTA by precipitation titration at 21 and 40 °C. Figures 1–3 cover pH 10–13 for calcium and copper but only 11–13 for magnesium. The figures report n = 4.",
    finding:
      "The amount of metal added per gram of chelator before precipitation varied with ion, pH and temperature. The same substitution ratio cannot be assumed across conditions.",
    limitations:
      "Manufacturer tests use solution precipitation endpoints, not NaOH soap bars. Complete protocols are available on request; independent batch replication is unclear. Reported ratios and application suggestions are not transferable dosage recommendations.",
    implication:
      "Fix the wash-water conditions. Report the weighed citrate form and its anhydrous equivalent, and account for hydrate water. Measure foam and wash loss directly.",
    status: "Context only",
  },
  {
    id: "basfedta",
    year: null,
    title: "Trilon B Liquid · tetrasodium EDTA grade bulletin",
    authors: "BASF",
    publication: "Technical bulletin · publication date not stated",
    url: EDTA_GRADE,
    topic: "Additives",
    type: "Manufacturer bulletin",
    reviewed: "2026-10-08",
    access:
      "Primary one-page PDF: salt identity, aqueous concentration and specifications reviewed; no publication year found",
    methods:
      "Commercial-grade description and concentration specification, rather than controlled formulation tests.",
    finding:
      "This named tetrasodium EDTA grade is supplied as a nominal 40% aqueous solution.",
    limitations:
      "This grade does not represent EDTA free acid, disodium salts or dry hydrates. Application claims establish neither soap-bar efficacy nor the user's lot composition.",
    implication:
      "Keep EDTA as a synthetic reference comparator until a specific salt, hydrate and active/water fraction have explicit accounting. Show an undated citation rather than inventing a year.",
    status: "Context only",
  },
  {
    id: "lincocoa2022",
    year: 2022,
    title:
      "Characterization and Yield of Crude Cocoa Butter Extracted from Taiwanese Cocoa Beans under Different Fermentation Degree and Roasting Conditions",
    authors: "Ying Chun Lin and Youk Meng Choong",
    publication: "Journal of Food and Nutrition Research · 10(2), 151–157",
    doi: "10.12691/jfnr-10-2-8",
    url: "https://pubs.sciepub.com/jfnr/10/2/8/index.html",
    topic: "Process",
    type: "Original study",
    reviewed: "2026-12-26",
    access:
      "Publisher full-text HTML reviewed. Rechecked preparation, pressing, measurement repeats and the two yield definitions in §3.1.",
    methods:
      "Six fermentation/roasting combinations of Taiwanese beans, pressed at 54 MPa and 60°C. Measurements in quadruplicate include yield and fatty-acid composition.",
    finding:
      "Preparation affected recovery and fatty-acid composition. The highest-yielding treatment recovered butter equal to 36.0% of bean mass, or 79.9% of the butter present in those beans. The two percentages describe the same extraction.",
    limitations:
      "The unfermented beans were blanched; independent production-batch replication is unclear. This study measured neither SAP nor soap-bar behavior. Crude pressed butter is distinct from the app's refined supplier grade.",
    implication:
      "Record upstream fermentation, roasting, extraction and refining where known. Use separate SAP evidence; transfer no hardness or drying-rate benefit.",
    status: "Context only",
  },
  {
    id: "codex210-2015",
    year: 2015,
    title: "Named vegetable oils · archived 2015 Codex edition",
    authors: "FAO/WHO Codex Alimentarius",
    publication: "CXS 210-1999 · amended through 2015",
    url: CODEX_OILS_2015,
    topic: "Oil data",
    type: "Reference standard",
    reviewed: "2026-10-08",
    access:
      "2015 FAO PDF: definitions, selected Table 1 profiles and Table 2 SAP rows inspected. See the separate 2026 record for the current edition.",
    methods:
      "Identity specifications for named oils; SAP in mg KOH/g oil and fatty-acid ranges.",
    finding:
      "Supplies category SAP intervals for soybean, sesame, grapeseed, peanut/groundnut and maize germ oils.",
    limitations:
      "This is a dated edition, not a claim of current standard compliance. Category intervals are not lot assays; illustrative profiles are not measured averages. Hydrogenated and high-oleic soybean variants are separate.",
    implication:
      "Use these five triglyceride references with an explicit edition and lot override. Infer no hardness, oxidation lifetime or extraction method from the oil name.",
    status: "Reference input",
  },
  {
    id: "jecfaglycerol2004",
    year: 2004,
    title: "Glycerol · JECFA identity and purity specification",
    authors: "FAO/WHO JECFA",
    publication:
      "Combined Compendium · Monograph 1 (2006); specifications revised 2004",
    url: GLYCEROL_SPEC,
    topic: "Additives",
    type: "Reference specification",
    reviewed: "2026-10-08",
    access:
      "Primary four-page PDF: identity, assay and water specifications reviewed; laboratory procedures not appraised",
    methods:
      "Identity and purity limits distinguish anhydrous assay from as-received water content.",
    finding:
      "An anhydrous glycerol assay does not establish that a purchased product contains no water.",
    limitations:
      "Food-additive identity limits do not certify a cosmetic lot or establish efficacy in NaOH soap. Non-water impurities and crude process streams need separate characterization.",
    implication:
      "Model added glycerol separately from reaction-produced glycerol; enter the solution mass and actual glycerol mass fraction. The simplified remaining-water assumption must be checked against the lot.",
    status: "Reference input",
  },
  {
    id: "jecfacitrate2002",
    year: 2002,
    title: "Trisodium citrate · JECFA identity and hydrate specification",
    authors: "FAO/WHO JECFA",
    publication:
      "Combined Compendium · Monograph 1 (2006); specifications revised 2002",
    url: CITRATE_SPEC,
    topic: "Additives",
    type: "Reference specification",
    reviewed: "2026-10-08",
    access:
      "Primary two-page PDF: formula, hydrate forms, dried assay and loss-on-drying limits reviewed",
    methods:
      "Distinguishes anhydrous citrate from hydrated forms using identity and analytical criteria.",
    finding:
      "Pre-made trisodium citrate is a different input from citric acid; hydrate water contributes to its weighed mass.",
    limitations:
      "The specification also recognizes another hydrate; the app supports only anhydrous and dihydrate. Moisture, impurities, citrate speciation and chelation effectiveness are not inferred from a dried assay.",
    implication:
      "Add pre-made citrate without acid-compensation NaOH. Separate dihydrate crystal water from retained citrate; do not apply this field to mono/disodium citrate or unspecified solutions.",
    status: "Reference input",
  },
  {
    id: "cirglycerin2015",
    year: 2015,
    title: "Safety Assessment of Glycerin as Used in Cosmetics",
    authors: "Lillian C. Becker · Cosmetic Ingredient Review",
    publication: "Final report · 14 January 2015",
    url: GLYCEROL_ROUTES,
    topic: "Process",
    type: "Expert review",
    reviewed: "2026-10-09",
    access:
      "Final report: chemistry, manufacture, impurity and reported cosmetic-function sections reviewed; toxicology evidence not independently reappraised",
    methods:
      "Literature and industry-data review describes fat/oil-derived and non-triglyceride manufacturing routes.",
    finding:
      "Glycerol is listed as a cosmetic humectant and can come from biological fats/oils or synthetic routes; identity alone does not establish feedstock.",
    limitations:
      "A review of reported routes is not a supplier-chain audit or a controlled soap comparison. The safety conclusion is scoped to assessed uses, not every crude stream or recipe.",
    implication:
      "Mark generic glycerol as route dependent. Ask for source, refining and lot assay before a natural-origin claim; change no skin-benefit or drying coefficient.",
    status: "Context only",
  },
  {
    id: "epaoils1995",
    year: 1995,
    title: "Vegetable Oil Processing · AP-42 Section 9.11.1",
    authors: "U.S. Environmental Protection Agency",
    publication: "AP-42 · November 1995",
    url: OIL_PROCESSING,
    topic: "Process",
    type: "Technical reference",
    reviewed: "2026-10-08",
    access:
      "Primary section: soybean extraction and refining descriptions reviewed; emission factors not adopted",
    methods:
      "Industrial process description covers extraction, solvent recovery, refining and oil finishing.",
    finding:
      "A biologically sourced oil may undergo extraction and several refining operations before sale.",
    limitations:
      "Historical soybean-focused processes do not describe every cold-pressed oil or today's supplier. They supply no comparable lifecycle score, energy estimate or factory step count for this catalog.",
    implication:
      "Show extraction-to-refining ranges and route uncertainty. Treat qualitative processing bands as workflow descriptors, not environmental or safety rankings.",
    status: "Context only",
  },
  {
    id: "iso16128",
    year: 2016,
    title: "Natural and organic cosmetic ingredients · ISO 16128-1 scope",
    authors: "International Organization for Standardization",
    publication: "ISO 16128-1:2016 · public catalog scope",
    url: NATURAL_SCOPE,
    topic: "Process",
    type: "Reference standard",
    reviewed: "2026-10-08",
    access:
      "Official public scope and edition metadata only; full standard not obtained",
    methods:
      "Defines the scope of ingredient-category guidance for natural/organic cosmetics.",
    finding:
      "The standard's stated scope excludes claims/labelling, human and environmental safety, and regulatory requirements.",
    limitations:
      "Catalog-level access cannot establish detailed classification compliance or natural-origin percentages. Local labels are research descriptors, not ISO or organic certification.",
    implication:
      "Separate feedstock origin from manufacturing route. Avoid a finished-product naturalness percentage or a natural-equals-safe implication.",
    status: "Context only",
  },
];
