import type { Source } from "./research";

export const ingredientSources = {
  mango:
    "https://www.hallstarbeauty.com/product/biochemica-mango-butter-ultra/",
  mangoSheet:
    "https://glenncorp.com/wp-content/uploads/2018/09/Biochemica-Mango-Butter-Ultra.-PIS.-recd-07.30.18.pdf",
  sorbitol: "https://www.cir-safety.org/sites/default/files/xylito122019FR.pdf",
  phytate: "https://www.evonik.com/en/products/cs/pr_52044034.html",
  tocopherols:
    "https://www.dsm-firmenich.com/protected/beauty-care/en/products/vitamins/mixed-tocopherols-95.html",
  bht: "https://investors.elcompanies.com/en/innovation/transformative-innovation/product-responsibility/ingredient-glossary",
  fattyAcids: "https://www.ioioleo.com/pro_palmac_sds_down.html",
  fattyAcidRoute: "https://www.ioioleo.de/en/our-expertise/production/",
  waxes: "https://www.fao.org/4/a0044e/a0044e05.htm",
  jojoba:
    "https://www.heessoils.com/fileadmin/spezifikationen/504023-jojoba-oil-jojoba-wax-virgin.pdf",
  kaolin: "https://www.cir-safety.org/sites/default/files/FAR_Clays_032023.pdf",
} as const;

export const ingredientExpansion: Source[] = [
  {
    id: "hallstarmango",
    year: null,
    title: "Refined mango butter · Biochemica Mango Butter Ultra",
    authors: "Hallstar",
    publication: "Manufacturer product page · MB01 · undated",
    url: ingredientSources.mango,
    related: [
      {
        label: "Hallstar MB01 product sheet via Glenn · SAP on p. 2",
        url: ingredientSources.mangoSheet,
      },
    ],
    topic: "Oil data",
    type: "Manufacturer specification",
    reviewed: "2026-12-26",
    access:
      "Earlier manufacturer page checked against Hallstar’s MB01 product sheet via its distributor. Pages 1–2 identify the grade, refining steps and SAP interval.",
    methods:
      "Named-grade product description and typical properties; no lot certificate or experimental protocol supplied.",
    finding:
      "This refined/deodorized mango-kernel fat lists SAP 183–198 mg KOH/g and bar soap among its suggested applications.",
    limitations:
      "A named-grade interval is not a universal mango-butter standard or lot assay. The page supplies no complete fatty-acid profile; Soapbook's displayed composition is illustrative. Marketing claims and suggested doses are not validated NaOH-bar outcomes.",
    implication:
      "Use the named grade as a reference. Prefer a measured lot SAP when available. No hardness, melting, skin or cure benefit is assumed.",
    status: "Reference input",
  },
  {
    id: "cirpolyols2020",
    year: 2020,
    title: "Mannitol, sorbitol and xylitol · identity and manufacture",
    authors: "Priya Cherian / Cosmetic Ingredient Review",
    publication: "Final report · released 24 January 2020",
    url: ingredientSources.sorbitol,
    topic: "Additives",
    type: "Commissioned review",
    reviewed: "2026-10-09",
    access:
      "Primary final-report PDF: cover, chemistry, manufacturing, identity and cosmetic-function table reviewed; toxicology sections not appraised",
    methods:
      "Review of ingredient identity and manufacturing literature; not a controlled soap-bar experiment.",
    finding:
      "Sorbitol is a sugar alcohol listed as a cosmetic humectant. Described industrial production includes sugar hydrogenation and subsequent purification.",
    limitations:
      "The report found no manufacturing methods specific to cosmetic ingredients. Its cosmetic-use assessment does not establish alkaline-process retention, drying rates or foam effects in NaOH bars. Mixed-polyol syrups are not pure sorbitol/water.",
    implication:
      "Support an identified sorbitol/water input with an explicit as-received mass fraction. Retained sorbitol is a mass-balance assumption; measure physical effects separately.",
    status: "Reference input",
  },
  {
    id: "evonikphytate",
    year: null,
    title: "Sodium phytate · dermofeel PA-3 preparation",
    authors: "Evonik",
    publication: "Manufacturer product page · undated",
    url: ingredientSources.phytate,
    topic: "Additives",
    type: "Manufacturer ingredient description",
    reviewed: "2026-10-08",
    access:
      "Primary HTML: ingredient list and claimed chelating role reviewed; technical assay and sodium stoichiometry not obtained",
    methods:
      "Commercial preparation description; no NaOH-bar protocol or raw results provided.",
    finding:
      "The listed preparation contains sodium phytate, water and alcohol.",
    limitations:
      "The ingredient name does not specify sodium substitution, active fraction, carrier proportions or residual acidity. Claimed EDTA substitution and antioxidant synergy do not establish performance in this tool's bars.",
    implication:
      "Add a chelator research comparator. Require grade-specific alkalinity, salt and carrier accounting before a recipe input; do not substitute phytic acid.",
    status: "Context only",
  },
  {
    id: "dsmtocopherols",
    year: null,
    title: "Mixed Tocopherols 95 · antioxidant grade description",
    authors: "dsm-firmenich",
    publication: "Manufacturer product page · undated",
    url: ingredientSources.tocopherols,
    topic: "Stability",
    type: "Manufacturer ingredient description",
    reviewed: "2026-10-08",
    access:
      "Primary HTML: product description and tocopherol-isomer ranges reviewed; technical documents and process data not obtained",
    methods:
      "Named commercial-grade description rather than a soap oxidation experiment.",
    finding:
      "The manufacturer describes a mixture of alpha, beta, gamma and delta tocopherols for stabilization of oxygen-sensitive formulation ingredients.",
    limitations:
      "This is not evidence of survival or effectiveness in concentrated NaOH soap. Carrier oils, active assay and upstream route require supplier confirmation. Tocopheryl acetate is a different ingredient.",
    implication:
      "Add an antioxidant comparator and record grade, carrier, timing and storage. Compare measured oxidation with matched controls; infer no shelf life or microbial preservation.",
    status: "Context only",
  },
  {
    id: "elcbht",
    year: null,
    title: "BHT · manufacturer ingredient glossary",
    authors: "The Estée Lauder Companies",
    publication: "Ingredient glossary · BHT section · undated",
    url: ingredientSources.bht,
    topic: "Stability",
    type: "Manufacturer ingredient description",
    reviewed: "2026-10-08",
    access:
      "Primary HTML: BHT identity and stated antioxidant function reviewed; safety and regulatory claims not appraised",
    methods:
      "Manufacturer explanation of its ingredient use; no defined soap-bar experiment.",
    finding:
      "The manufacturer identifies BHT as a synthetic antioxidant used to protect oxygen-sensitive ingredients.",
    limitations:
      "The glossary is not a grade assay, synthesis-route audit or NaOH-bar comparison. Its claims about relative efficacy and permitted concentrations are not adopted.",
    implication:
      "Keep BHT as a synthetic research comparator alongside mixed tocopherols. Match active dose and carrier in documented experiments; make no stability coefficient or dosage recommendation.",
    status: "Context only",
  },
  {
    id: "ioifattyacids",
    year: null,
    title: "Commercial stearic and lauric acids · grades and processing",
    authors: "IOI Oleochemical / IOI Oleo GmbH",
    publication:
      "Palmac product list and production description · undated grade list",
    url: ingredientSources.fattyAcids,
    related: [
      {
        label: "IOI PALMAC brochure · fatty-acid specifications",
        url: "https://pub-mediabox-storage.rxweb-prd.com/exhibitor/document/exh-ce636f2b-acca-4223-9da6-1a5d71e8b6b6/170f2597-7b1c-4321-8c76-0437d9df6a9c.pdf",
      },
      {
        label: "Oil splitting, distillation and fractionation",
        url: ingredientSources.fattyAcidRoute,
      },
    ],
    topic: "Process",
    type: "Manufacturer grade and route descriptions",
    reviewed: "2026-12-26",
    access:
      "Earlier indexed grade list cross-checked against the lauric and stearic entries in IOI’s PALMAC brochure and the manufacturer’s production page. No lot assay reviewed.",
    methods:
      "Commercial grade enumeration plus manufacturer process description.",
    finding:
      "The brochure lists stearic grades with minimum contents ranging from 50% to 98% and several lauric grades. The manufacturer describes oil splitting, distillation and fractionation.",
    limitations:
      "A product called stearic acid may be a fatty-acid mixture. Minimum content is not a complete assay. The process description does not establish every product's feedstock or factory route.",
    implication:
      "Add free-fatty-acid comparators outside triglyceride slots. A future neutralization pathway must consume NaOH, generate water and avoid inventing glycerol; use grade acid value/composition rather than a generic oil SAP.",
    status: "Context only",
  },
  {
    id: "jecfawaxes2005",
    year: 2005,
    title: "Beeswax and candelilla wax · identity and manufacture",
    authors: "FAO / WHO Joint Expert Committee on Food Additives",
    publication: "FNP 52 Addendum 13 · 65th JECFA specifications",
    url: ingredientSources.waxes,
    topic: "Oil data",
    type: "Identity specification",
    reviewed: "2026-10-08",
    access:
      "Primary HTML: beeswax and candelilla definitions and manufacturing descriptions reviewed; analytical procedures not appraised",
    methods:
      "Identity specifications describing heterogeneous wax materials, not soap formulations.",
    finding:
      "Beeswax contains wax esters, hydrocarbons and free acids. Candelilla wax is predominantly hydrocarbons with esters and other components; described extraction uses acidified water.",
    limitations:
      "Food-additive specifications do not validate use levels or performance in NaOH soap. SAP alone cannot identify ester-derived alcohols or hydrocarbon retention. Plant origin does not establish minimal processing.",
    implication:
      "Add separate animal/plant wax comparators. Keep them outside oil and neutral-additive calculation slots until wax-ester, free-acid and retained-material accounting is explicit.",
    status: "Context only",
  },
  {
    id: "heessjojoba2024",
    year: 2024,
    title: "Virgin jojoba · liquid-wax identity specification",
    authors: "Gustav Heess",
    publication: "Sp504023d · printed 5 September 2024",
    url: ingredientSources.jojoba,
    topic: "Oil data",
    type: "Supplier specification",
    reviewed: "2026-10-08",
    access:
      "Primary two-page PDF: first-page identity, extraction description and analytical reporting bases reviewed; second page is an unfilled continuation",
    methods:
      "Supplier specification distinguishes liquid wax and reports fatty-acid composition after FAME preparation.",
    finding:
      "The named virgin jojoba material is expressed from seeds and consists of high-molecular-weight wax esters.",
    limitations:
      "A fatty-acid percentage after analytical preparation does not make the input a triglyceride oil. This specification is not a lot assay; native, hydrogenated and transesterified jojoba materials differ.",
    implication:
      "Add jojoba to wax comparators, not the triglyceride picker. Its future reaction balance must retain fatty alcohols rather than generating glycerol.",
    status: "Context only",
  },
  {
    id: "circlays2023",
    year: 2023,
    title: "Clays · kaolin identity and processing scope",
    authors: "Christina L. Burnett / Cosmetic Ingredient Review",
    publication: "Final amended report · March 2023",
    url: ingredientSources.kaolin,
    topic: "Additives",
    type: "Commissioned review",
    reviewed: "2026-10-09",
    access:
      "Primary report: kaolin identity, manufacturing, composition/particle-size discussion and cosmetic-function table reviewed; toxicology not appraised",
    methods:
      "Review of named clay ingredients, manufacturing descriptions and supplier characterizations.",
    finding:
      "Kaolin is listed for cosmetic roles including opacity and slip. Named clays differ in mineral composition, processing and particle characteristics.",
    limitations:
      "A clay name is not a lot composition or moisture assay. The report supplies no NaOH-bar drying, texture or wash-loss calibration. Calcined or chemically modified products are distinct inputs.",
    implication:
      "Support a nominal as-weighed kaolin powder inventory while recording moisture, particle size, dispersion and wash loss. Water binding and actual retained solids remain unresolved.",
    status: "Context only",
  },
];
