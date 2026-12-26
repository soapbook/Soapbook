// Original use ideas, not dosage recommendations or performance coefficients.
// Citation IDs resolve to the library's scoped primary-source appraisals.
export const ingredientUses = {
  base: "Soap base",
  lather: "Lather & washing",
  firmness: "Firmness & unmolding",
  moisture: "Water retention",
  hardWater: "Hard water",
  oxidation: "Oxidation & storage",
  texture: "Texture & appearance",
  syndet: "Soap vs syndet",
} as const;
export type IngredientUse = keyof typeof ingredientUses;
export type IngredientClaim = { text: string; sources: string[] };
export type IngredientGuide = {
  uses: IngredientUse[];
  why: IngredientClaim;
  watch: IngredientClaim;
  evidence: string;
};

const liquidBase: IngredientGuide = {
  uses: ["base", "oxidation"],
  why: {
    text: "A liquid base oil for replacing part of a blend and comparing its fatty-acid mix, cost and wash behavior.",
    sources: ["codex210", "demul2000"],
  },
  watch: {
    text: "An oil name does not establish bar mildness or storage life. Check the lot and test the complete recipe.",
    sources: ["codex210", "vidal2018"],
  },
  evidence:
    "Proposed comparison from composition references. Mixed-soap solution studies explain why composition matters; they do not rank these oils in finished bars.",
};
const archivedLiquid: IngredientGuide = {
  ...liquidBase,
  why: { ...liquidBase.why, sources: ["codex210-2015", "demul2000"] },
  watch: { ...liquidBase.watch, sources: ["codex210-2015", "vidal2018"] },
};
const solidPlant: IngredientGuide = {
  uses: ["base", "firmness"],
  why: {
    text: "A solid plant fat for studying firmness and wash wear when changing the blend's palmitic/stearic share.",
    sources: ["codex210", "demul2000"],
  },
  watch: {
    text: "SAP tells you lye demand, not hardness. Melt and mix the actual grade consistently in comparisons.",
    sources: ["codex210", "demul2000"],
  },
  evidence:
    "Composition reference and proposed firmness trial. Soap phase behavior depends on mixtures and temperature; a solid raw fat is not proof of a harder cured bar.",
};
const lauricOil: IngredientGuide = {
  uses: ["base", "lather"],
  why: {
    text: "A lauric-rich base for comparing lather and washing with a more oleic-rich blend.",
    sources: ["codex210", "mijaljica2022"],
  },
  watch: {
    text: "More foam is not proof of a gentler bar. Compare the whole cleanser under matched washing conditions.",
    sources: ["mijaljica2022"],
  },
  evidence:
    "Composition reference and cleanser-review context. This is a comparison goal, not an oil-specific skin claim or a recommended percentage.",
};
const animalFat: IngredientGuide = {
  uses: ["base", "firmness"],
  why: {
    text: "A rendered-fat base for comparing bar structure and different rendering lots.",
    sources: ["codex211", "vera2025"],
  },
  watch: {
    text: "Does not fit a plant-only formulation. Animal source and rendering can change the material; generic data are not a lot assay.",
    sources: ["codex211", "vera2025"],
  },
  evidence:
    "Fat identity reference and full-text rendering study. The local raw-fat results vary by species and method; they do not measure finished-bar firmness or establish independent source lots.",
};

export const oilGuidance: Record<string, IngredientGuide> = {
  olive: {
    uses: ["base", "oxidation"],
    why: {
      text: "An oleic-rich base and useful single-oil control; also used in blended soap formulations.",
      sources: ["codex33", "dunn2005", "jblsoap2021"],
    },
    watch: {
      text: "Do not rely on lye discount alone to prevent orange spots; olive-soap discoloration still occurred in accelerated tests.",
      sources: ["dunn2005"],
    },
    evidence:
      "The guild experiment aged small samples under heat and controlled gases. Its color results are not a room-temperature shelf-life estimate.",
  },
  coconut: {
    ...lauricOil,
    why: { ...lauricOil.why, sources: ["codex210", "jblsoap2021"] },
  },
  "palm-kernel": lauricOil,
  babassu: lauricOil,
  palm: solidPlant,
  lard: animalFat,
  tallow: animalFat,
  sunflower: liquidBase,
  canola: liquidBase,
  rice: liquidBase,
  avocado: liquidBase,
  almond: liquidBase,
  flaxseed: liquidBase,
  "sunflower-ho": {
    ...liquidBase,
    watch: {
      text: "Keep high-oleic and conventional sunflower separate; their composition ranges differ.",
      sources: ["codex210"],
    },
  },
  soybean: archivedLiquid,
  sesame: archivedLiquid,
  grapeseed: archivedLiquid,
  peanut: archivedLiquid,
  maize: archivedLiquid,
  castor: {
    uses: ["base", "lather"],
    why: {
      text: "A ricinoleic-rich oil for blend and lather comparisons; included in the supplier's olive/coconut soap example.",
      sources: ["jecfacastor", "jblsoap2021"],
    },
    watch: {
      text: "The blended example does not isolate a castor-oil benefit. Check grade and test lather rather than assuming an increase.",
      sources: ["jblsoap2021", "jecfacastor"],
    },
    evidence:
      "Identity specification plus a supplier demonstration. No independent castor-dose trial or foam coefficient is supplied.",
  },
  shea: {
    ...solidPlant,
    why: { ...solidPlant.why, sources: ["codexshea", "demul2000"] },
    watch: {
      text: "This reference is unrefined shea. Its unsaponifiable fraction varies and is not separately modeled.",
      sources: ["codexshea"],
    },
  },
  cocoa: {
    ...solidPlant,
    why: { ...solidPlant.why, sources: ["heesscocoa2026", "demul2000"] },
    watch: {
      text: "Use the named refined fat, not cocoa powder or butter substitutes. Extraction history can change raw-fat properties.",
      sources: ["heesscocoa2026", "lincocoa2022"],
    },
  },
  mango: {
    ...solidPlant,
    why: {
      text: "A solid plant-fat option for texture trials; the manufacturer lists bar-soap use for its refined grade.",
      sources: ["hallstarmango"],
    },
    watch: {
      text: "The supplier's cosmetic claims are not independent evidence for your bar. Pulp, extracts and butter blends are different inputs.",
      sources: ["hallstarmango"],
    },
    evidence:
      "Supplier application description, not a controlled bar-soap comparison. Grade properties supply no hardness or skin-benefit coefficient.",
  },
};

export const otherGuidance: Record<string, IngredientGuide> = {
  naoh: {
    uses: ["base"],
    why: {
      text: "Reacts with fats to make sodium bar soap; it is a reagent, not an optional texture additive.",
      sources: ["mijaljica2022"],
    },
    watch: {
      text: "Causes burns and releases heat with water. Avoid breathing dust or mist, use ventilation suited to the product, and avoid incompatible metals such as aluminum. Follow the supplier's handling instructions.",
      sources: ["nioshnaoh"],
    },
    evidence:
      "Cleanser chemistry plus official reagent-hazard guidance. A recipe calculation does not replace material-specific handling instructions or finished-bar testing.",
  },
  "citric-acid": {
    uses: ["hardWater"],
    why: {
      text: "Forms citrate after neutralization, for trials aimed at reducing hard-water interference.",
      sources: ["jecfacitrate2002", "chelation2020"],
    },
    watch: {
      text: "Poor fit if you do not recalculate lye: the acid consumes NaOH. Citrate alone did not prevent discoloration in the cited soap test.",
      sources: ["jecfacitrate2002", "dunn2005"],
    },
    evidence:
      "Acid-to-citrate accounting is our chemical interpretation of ingredient identity. Chelation tests used solutions; the guild test used accelerated soap aging. Neither establishes a universal dose.",
  },
  "sodium-citrate": {
    uses: ["hardWater", "oxidation"],
    why: {
      text: "Pre-made chelator for hard-water comparisons, without citric acid's extra lye requirement.",
      sources: ["chelation2020", "jecfacitrate2002"],
    },
    watch: {
      text: "Not a stand-alone shelf-life guarantee: citrate alone failed to improve the tested color response. Match the salt and hydrate form.",
      sources: ["dunn2005", "jecfacitrate2002"],
    },
    evidence:
      "Manufacturer solution tests and a limited accelerated soap experiment. Our pre-made-salt accounting is separate from measured chelation or oxidation protection.",
  },
  "sodium-gluconate": {
    uses: ["hardWater"],
    why: {
      text: "Chelator for hard-water trials; included alongside lactate in a supplier soap demonstration.",
      sources: ["chelation2020", "jblsoap2021"],
    },
    watch: {
      text: "Do not use a gluconic-acid, lactone or unspecified solution grade in the dry-salt field. Chelator performance changes with ions, pH and temperature.",
      sources: ["spectrumgluconate2021", "chelation2020"],
    },
    evidence:
      "Solution precipitation tests do not establish a finished-bar benefit. The supplier formula changes several ingredients together and provides no isolated gluconate comparison.",
  },
  edta: {
    uses: ["hardWater", "oxidation"],
    why: {
      text: "Synthetic chelator benchmark for hard-water and oxidation comparisons.",
      sources: ["chelation2020", "dunn2005"],
    },
    watch: {
      text: "Not interchangeable across EDTA salts and solutions. The cited 40% tetrasodium grade has no supported recipe input here.",
      sources: ["basfedta"],
    },
    evidence:
      "Solution tests and accelerated soap-color trials offer comparison ideas, not a universal EDTA dose or storage-life prediction. Reference only.",
  },
  "sodium-phytate": {
    uses: ["hardWater"],
    why: {
      text: "A naturally derived chelator candidate to compare with citrate, gluconate and EDTA.",
      sources: ["evonikphytate"],
    },
    watch: {
      text: "Avoid treating the commercial preparation as pure dry salt: the listed grade also contains water and alcohol.",
      sources: ["evonikphytate"],
    },
    evidence:
      "Manufacturer role and ingredient-list evidence. A matched soap/wash-water trial is proposed; independent bar performance has not been established here. Reference only.",
  },
  "sodium-chloride": {
    uses: ["firmness", "texture"],
    why: {
      text: "Salt for solubility, texture and unmolding trials; NaCl can salt soap out of aqueous solution.",
      sources: ["lin2005"],
    },
    watch: {
      text: "Poor fit when easy dissolution is the goal: the cited systems showed reduced solubility. Salt is not interchangeable with sodium lactate.",
      sources: ["lin2005"],
    },
    evidence:
      "Abstract-level study of dilute sodium-soap solutions, chiefly sodium myristate. It does not prove harder bars, improved lather or a lactate substitution rule.",
  },
  "sodium-lactate": {
    uses: ["firmness", "moisture"],
    why: {
      text: "A defined salt solution for bar-feel and unmolding trials; the supplier uses its 60% grade in a soap example.",
      sources: ["jblsoap2021"],
    },
    watch: {
      text: "Do not swap in another strength without accounting for its water. The example does not isolate a lactate hardening effect.",
      sources: ["jblsoap2021"],
    },
    evidence:
      "Supplier demonstration with several additives, not an independent lactate-dose study. The tool counts solution water and salt but predicts no hardness or cure benefit.",
  },
  glycerol: {
    uses: ["moisture", "texture"],
    why: {
      text: "A water-retaining ingredient (humectant) for bar-feel trials. Added glycerol is separate from glycerol made during the soap reaction.",
      sources: ["cirglycerin2015", "mijaljica2022"],
    },
    watch: {
      text: "Poor fit for crude or unidentified mixtures: this input assumes glycerol plus water. Cosmetic use is not proof of faster curing or a skin benefit.",
      sources: ["jecfaglycerol2004", "cirglycerin2015"],
    },
    evidence:
      "Review of reported cosmetic roles, not a controlled NaOH-bar trial. Water retention is a study goal; no drying-rate or moisturization coefficient is assigned.",
  },
  sorbitol: {
    uses: ["moisture", "texture"],
    why: {
      text: "An alternative to added glycerol for matched water-retention and bar-feel comparisons.",
      sources: ["cirpolyols2020"],
    },
    watch: {
      text: "Do not use total syrup solids as sorbitol content. Mixed-polyol syrups and sorbitan esters are different ingredients.",
      sources: ["cirpolyols2020"],
    },
    evidence:
      "Reported cosmetic function and identity evidence, not a soap-bar foam or drying study. Matching carrier water is part of our proposed comparison.",
  },
  "mixed-tocopherols": {
    uses: ["oxidation"],
    why: {
      text: "Antioxidant candidate for oil-storage and soap-discoloration trials.",
      sources: ["dsmtocopherols", "dunn2005"],
    },
    watch: {
      text: "Do not assume vitamin E prevents orange spots: the tested vitamin-E treatment did not help. Mixed isomers, carriers and tocopheryl acetate differ.",
      sources: ["dunn2005", "dsmtocopherols"],
    },
    evidence:
      "Supplier antioxidant role plus a guild test of vitamin E, not the exact mixed-tocopherol grade. Neither establishes microbial preservation or finished-bar shelf life. Reference only.",
  },
  bht: {
    uses: ["oxidation"],
    why: {
      text: "Synthetic antioxidant benchmark; delayed discoloration in the cited accelerated olive-soap test.",
      sources: ["dunn2005"],
    },
    watch: {
      text: "Oxidation tests do not establish microbial preservation or shelf life. Results depended on treatment combinations and aging conditions.",
      sources: ["dunn2005", "elcbht"],
    },
    evidence:
      "Practitioner experiment with limited formulation and replication scope. Its accelerated color endpoint is not room-temperature stability, regulatory approval or a recommended dose. Reference only.",
  },
  "stearic-acid": {
    uses: ["firmness", "texture"],
    why: {
      text: "A free-fatty-acid route to stearate-rich soap for structure comparisons.",
      sources: ["ioifattyacids", "demul2000"],
    },
    watch: {
      text: "Do not enter it as oil or a neutral additive: free acid consumes lye and makes water, without glycerol. Commercial grades may be mixtures.",
      sources: ["ioifattyacids", "mijaljica2022"],
    },
    evidence:
      "Our neutralization interpretation of grade identity, plus mixed-soap phase context. No free-acid recipe pathway or bar-hardness prediction is supported. Reference only.",
  },
  "lauric-acid": {
    uses: ["lather", "texture"],
    why: {
      text: "A free-fatty-acid route to laurate-rich soap for lather and washing comparisons.",
      sources: ["ioifattyacids", "mijaljica2022"],
    },
    watch: {
      text: "Not a direct coconut-oil replacement: it needs different lye accounting and makes no glycerol. Foam does not establish mildness.",
      sources: ["ioifattyacids", "mijaljica2022"],
    },
    evidence:
      "Grade identity and cleanser-review context motivate a proposed comparison. The calculator has no free-acid recipe pathway or skin-benefit prediction. Reference only.",
  },
  beeswax: {
    uses: ["texture"],
    why: {
      text: "A solid animal-wax comparator for texture and melting studies alongside plant waxes.",
      sources: ["jecfawaxes2005"],
    },
    watch: {
      text: "Not suited to a plant-only brief or the triglyceride oil slots. Its ester, acid and hydrocarbon mixture needs separate accounting.",
      sources: ["jecfawaxes2005"],
    },
    evidence:
      "Identity-based proposed comparison, not a measured bar benefit. Wax chemistry differs from the calculator's glycerol-producing fat reaction. Reference only.",
  },
  "candelilla-wax": {
    uses: ["texture"],
    why: {
      text: "A solid plant-wax comparator for texture and melting studies alongside beeswax.",
      sources: ["jecfawaxes2005"],
    },
    watch: {
      text: "Not an oil substitute or necessarily minimally processed: the specification describes acid-assisted extraction and mixed wax constituents.",
      sources: ["jecfawaxes2005"],
    },
    evidence:
      "Identity/manufacturing evidence supports the comparison idea, not a hardness claim or a one-for-one beeswax substitution. Reference only.",
  },
  "jojoba-wax": {
    uses: ["texture"],
    why: {
      text: "A liquid-wax comparator for separating wax-ester behavior from ordinary base oils.",
      sources: ["heessjojoba2024"],
    },
    watch: {
      text: "Do not put jojoba into the triglyceride slots. Virgin, hydrogenated and modified jojoba products are different materials.",
      sources: ["heessjojoba2024"],
    },
    evidence:
      "Supplier identity evidence and our proposed wax comparison. Oil-like appearance does not imply glycerol production or a proven soap benefit. Reference only.",
  },
  kaolin: {
    uses: ["texture"],
    why: {
      text: "Mineral filler for opacity, slip and texture trials; these are reported cosmetic roles.",
      sources: ["circlays2023"],
    },
    watch: {
      text: "Avoid substituting an unspecified industrial or treated clay. Composition, moisture and particle size vary; a name does not predict abrasion or skin effects.",
      sources: ["circlays2023"],
    },
    evidence:
      "Scoped cosmetic-function and identity review. No NaOH-bar texture, water-binding or skin test was established. Retention is a mass-accounting assumption.",
  },
  "colloidal-oatmeal": {
    uses: ["texture"],
    why: {
      text: "A finely milled oat powder for comparing appearance and feel in otherwise matched bars.",
      sources: ["fdaoatidentity"],
    },
    watch: {
      text: "Oat ingredients vary by grade and composition. Do not assume their skin effects, stability or alkali demand from the powder name.",
      sources: ["fdaoatidentity"],
    },
    evidence:
      "The FDA oatmeal entry lists several oat materials under one identifier. Verify the powder grade and particle size with the supplier. The comparison is a proposed trial and the model does not resolve oat chemistry.",
  },
  sls: {
    uses: ["lather", "syndet"],
    why: {
      text: "A non-soap cleansing and foaming benchmark for complete soap-versus-syndet comparisons.",
      sources: ["mijaljica2022"],
    },
    watch: {
      text: "Poor fit for an oil replacement. Surfactant class alone does not establish mildness; concentration, blend and wash conditions matter.",
      sources: ["mijaljica2022"],
    },
    evidence:
      "Narrative cleanser review, not a test of our recipes. Individual underlying clinical studies were not independently reappraised. Reference only.",
  },
  sci: {
    uses: ["lather", "syndet"],
    why: {
      text: "A syndet-bar surfactant comparator for cleansing, lather and complete-formula comparisons.",
      sources: ["mijaljica2022"],
    },
    watch: {
      text: "Not automatically a gentle bar or an inert additive. Named grades can contain free acids and water that need their own accounting.",
      sources: ["mijaljica2022", "scigrade"],
    },
    evidence:
      "Review-level context; grade composition must also be checked. A surfactant name does not certify the finished formulation. Reference only.",
  },
};
