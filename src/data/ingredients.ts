import { oils } from "./oils";
import { ingredientCandidates } from "./ingredientCandidates";
import { ingredientSources } from "./ingredientExpansion";
import {
  CITRATE_SPEC,
  GLYCEROL_SPEC,
  GLYCEROL_ROUTES,
  OIL_PROCESSING,
  SCI_GRADE,
  SULFATE_ROUTE,
  COCOA_ROUTE,
  GLUCONATE_GRADE,
  GLUCONATE_ROUTE,
  EDTA_GRADE,
} from "./ingredientResearch";

export const originLabels = {
  natural: "Naturally sourced",
  derived: "Naturally derived",
  synthetic: "Synthetic / manufactured",
  variable: "Route dependent",
} as const;
export type IngredientOrigin = keyof typeof originLabels;
export const ingredientFamilyLabels = {
  alkali: "Alkali",
  salts: "Salts",
  polyols: "Polyols",
  chelators: "Chelators",
  antioxidants: "Antioxidants",
  "fatty-acids": "Free fatty acids",
  waxes: "Waxes",
  minerals: "Minerals",
  botanicals: "Botanical powders",
  surfactants: "Surfactants",
} as const;
export type IngredientFamily = keyof typeof ingredientFamilyLabels;
export const processLabels = [
  "Extraction / rendering",
  "Refining / separation",
  "Chemical conversion",
  "Multiple synthesis stages",
] as const;
export type Provenance = {
  origin: IngredientOrigin;
  feedstock: string;
  processing: [0 | 1 | 2 | 3, 0 | 1 | 2 | 3];
  steps: string[];
  uncertainty: string;
  references: { label: string; url: string }[];
};
export const oilProvenance = (id: string): Provenance => {
  const o = oils.find((o) => o.id === id);
  if (!o) throw Error("Unknown oil provenance");
  const animal = id === "lard" || id === "tallow";
  if (id === "mango")
    return {
      origin: "natural",
      feedstock: "Mango kernel fat",
      processing: [1, 1],
      steps: ["Extract kernel fat", "Refine", "Deodorize"],
      uncertainty:
        "Named refined/deodorized reference. Extraction and finishing vary by supplier; retaining triglyceride identity does not imply minimal processing.",
      references: [
        {
          label: "Manufacturer identity / SAP / route",
          url: ingredientSources.mango,
        },
        {
          label: "Hallstar MB01 product sheet · SAP on p. 2",
          url: ingredientSources.mangoSheet,
        },
      ],
    };
  if (id === "cocoa")
    return {
      origin: "natural",
      feedstock: "Cocoa bean fat",
      processing: [1, 1],
      steps: ["Extract", "Refine / filter", "Deodorize"],
      uncertainty:
        "Named refined grade. Bean preparation and extraction vary; refining retains the triglyceride identity. This is not a factory audit or a claim that chemical treatments were absent.",
      references: [
        { label: "Supplier specification", url: o.source },
        { label: "Manufacturer refining route", url: COCOA_ROUTE },
      ],
    };
  return {
    origin: "natural",
    feedstock: animal ? "Animal fat" : "Plant oil / fat",
    processing: id === "shea" ? [0, 0] : [0, 1],
    steps: animal
      ? ["Render", "Separate / filter", "Optional refining"]
      : [
          "Extract",
          "Separate / filter",
          ...(id === "shea" ? [] : ["Optional refining"]),
        ],
    uncertainty:
      id === "shea"
        ? "Unrefined category; extraction and finishing still vary. Verify the supplier route."
        : "Category estimate: pressing/rendering, solvent use and refining depend on the product. This is not a lot-level process audit.",
    references: [
      { label: "Ingredient specification", url: o.source },
      ...(!animal && id !== "shea"
        ? [{ label: "Industrial route context", url: OIL_PROCESSING }]
        : []),
    ],
  };
};
export type OtherIngredient = Provenance & {
  id: string;
  name: string;
  role: string;
  family: IngredientFamily;
  support: "Formulation" | "Reference only";
  accounting: string;
};
export const otherIngredients: OtherIngredient[] = [
  ...ingredientCandidates,
  {
    id: "naoh",
    family: "alkali",
    name: "Sodium hydroxide · NaOH",
    role: "Alkali reagent",
    support: "Formulation",
    origin: "synthetic",
    feedstock: "Mineral brine + water",
    processing: [2, 2],
    steps: ["Purify brine", "Electrolyze", "Concentrate / finish"],
    uncertainty:
      "Manufactured from mineral feedstock. The route label does not establish reagent purity, renewable electricity or a natural-origin percentage.",
    accounting:
      "Weighed reagent and active NaOH are separate: enter purity and solution concentration. The simplified impurity pool is retained mass, not an assay of carbonate or moisture.",
    references: [
      {
        label: "Industry production route",
        url: "https://eurochlor.org/products/caustic-soda/",
      },
    ],
  },
  {
    id: "citric-acid",
    family: "chelators",
    name: "Citric acid",
    role: "Acid → citrate",
    support: "Formulation",
    origin: "derived",
    feedstock: "Commonly fermented carbohydrates",
    processing: [2, 2],
    steps: ["Ferment", "Separate / purify", "Crystallize / dry"],
    uncertainty:
      "Typical industrial route, not a statement about every supplier. Check acid identity, purity and hydrate; the app supports anhydrous and monohydrate.",
    accounting:
      "Consumes three moles of NaOH per mole of acid. Calculated compensation adds this demand after the oil lye discount. Neutralization and hydrate water join the drying pool.",
    references: [
      {
        label: "Manufacturer fermentation route",
        url: "https://www.jungbunzlauer.com/wp-content/uploads/2025/06/JBL-FL-PCAR-Product-Card-Citric-Acid-2022-015.pdf",
      },
    ],
  },
  {
    id: "sodium-chloride",
    family: "salts",
    name: "Sodium chloride · NaCl",
    role: "Dry salt",
    support: "Formulation",
    origin: "natural",
    feedstock: "Mineral salt deposits / brine",
    processing: [0, 1],
    steps: ["Mine or evaporate brine", "Separate / purify", "Dry / size"],
    uncertainty:
      "Mining, solar evaporation and vacuum evaporation are different routes. Purity and added flow agents depend on the grade; no energy ranking is assigned.",
    accounting:
      "Dry sodium chloride is retained as mass, with no extra NaOH demand. The field does not split salt-brine water or resolve trace minerals in an unspecified salt mixture.",
    references: [
      {
        label: "Manufacturer extraction routes",
        url: "https://www.mortonsalt.com/?post_type=faq&p=2393",
      },
    ],
  },
  {
    id: "sodium-lactate",
    family: "salts",
    name: "Sodium lactate solution · 60%",
    role: "Lactate salt solution",
    support: "Formulation",
    origin: "derived",
    feedstock: "Typically fermented lactic acid + sodium base",
    processing: [2, 2],
    steps: ["Obtain lactic acid", "Neutralize", "Purify / concentrate"],
    uncertainty:
      "The linked supplier describes a 60% sodium L-lactate solution. Check the actual salt, active fraction and remaining ingredients; other grades are not interchangeable.",
    accounting:
      "The supported solution is split into 60% retained sodium lactate and 40% water by mass. No extra NaOH demand, hardness benefit or drying-rate change is assigned.",
    references: [
      {
        label: "Manufacturer salt route / 60% grade",
        url: "https://www.jungbunzlauer.com/ingredients/sodium-l-lactate/",
      },
    ],
  },
  {
    id: "sodium-gluconate",
    family: "chelators",
    name: "Sodium gluconate · dry",
    role: "Chelator comparator",
    support: "Formulation",
    origin: "derived",
    feedstock: "Typically glucose fermentation + sodium base",
    processing: [2, 2],
    steps: ["Ferment glucose", "Obtain sodium salt", "Purify / crystallize"],
    uncertainty:
      "Typical crystalline-product route. Technical mother liquors and solutions can include water and other constituents; verify the supplier grade, assay and moisture.",
    accounting:
      "Pure, dry sodium gluconate is retained as mass without additional acid-compensation NaOH. Gluconic acid, glucono-delta-lactone and solutions are outside this field. Chelation and bar performance require measurements.",
    references: [
      {
        label: "Historical grade / identity certificate",
        url: GLUCONATE_GRADE,
      },
      { label: "Manufacturer fermentation route", url: GLUCONATE_ROUTE },
    ],
  },
  {
    id: "edta",
    family: "chelators",
    name: "Tetrasodium EDTA",
    role: "Synthetic chelator comparator",
    support: "Reference only",
    origin: "synthetic",
    feedstock:
      "Manufactured aminocarboxylate; supplier feedstock chain not established",
    processing: [3, 3],
    steps: [
      "Synthesize EDTA",
      "Form sodium salt",
      "Finish specified hydrate / solution",
    ],
    uncertainty:
      "Qualitative manufacturing estimate, not an audited synthesis route. Linked bulletin covers a named aqueous tetrasodium grade; EDTA free acid and disodium salts are different inputs.",
    accounting:
      "Reference comparator only. Salt form, hydrate, active fraction and carrier water need grade-specific accounting before formulation support. A manufacturer's aqueous grade does not establish finished-bar performance.",
    references: [
      {
        label: "Manufacturer tetrasodium grade bulletin · undated",
        url: EDTA_GRADE,
      },
    ],
  },
  {
    id: "glycerol",
    family: "polyols",
    name: "Glycerol / glycerin",
    role: "Added polyol",
    support: "Formulation",
    origin: "variable",
    feedstock: "Plant / animal fats, or synthetic feedstocks",
    processing: [2, 3],
    steps: [
      "Fat conversion or synthesis",
      "Separation",
      "Purification / concentration",
    ],
    uncertainty:
      "The molecule is the same across routes. Generic glycerol is not automatically vegetable, natural or minimally processed.",
    accounting:
      "Entered solution mass is split into glycerol and water. Added and reaction-produced glycerol are combined in the inventory; no humectancy or drying-rate benefit is predicted.",
    references: [
      { label: "Identity / water specification", url: GLYCEROL_SPEC },
      { label: "Manufacturing routes", url: GLYCEROL_ROUTES },
    ],
  },
  {
    id: "sodium-citrate",
    family: "chelators",
    name: "Trisodium citrate",
    role: "Pre-made citrate / chelator comparator",
    support: "Formulation",
    origin: "derived",
    feedstock: "Commonly fermented carbohydrate + sodium base",
    processing: [2, 2],
    steps: ["Obtain citric acid", "Neutralize", "Crystallize / dry"],
    uncertainty:
      "Typical route estimate; verify acid feedstock, sodium source, hydrate and purity. No natural-origin percentage is assigned.",
    accounting:
      "Anhydrous or dihydrate mass, with crystal water separated. No extra acid-compensation NaOH. Chelation and performance are unparameterized.",
    references: [
      { label: "Identity / hydrate specification", url: CITRATE_SPEC },
      {
        label: "Manufacturer route",
        url: "https://www.jungbunzlauer.com/ingredients/trisodium-citrate-dihydrate/",
      },
      {
        label: "Citric acid feedstock / fermentation",
        url: "https://www.jungbunzlauer.com/wp-content/uploads/2025/06/JBL-FL-PCAR-Product-Card-Citric-Acid-2022-015.pdf",
      },
    ],
  },
  {
    id: "sls",
    family: "surfactants",
    name: "Sodium lauryl sulfate · SLS",
    role: "Synthetic surfactant comparator",
    support: "Reference only",
    origin: "synthetic",
    feedstock: "Fatty alcohol: plant-derived or petrochemical",
    processing: [2, 3],
    steps: ["Produce fatty alcohol", "Sulfate", "Neutralize / finish"],
    uncertainty:
      "A renewable fatty chain does not make the finished surfactant an extracted oil. Manufacturer claims are route evidence, not a supplier audit or performance ranking.",
    accounting:
      "No oil SAP or NaOH recipe slot. Compare complete soap and syndet formulations under matched washing conditions; grade and active matter matter.",
    references: [
      { label: "Manufacturer route discussion", url: SULFATE_ROUTE },
      {
        label: "Soap / syndet review",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8954092/",
      },
    ],
  },
  {
    id: "sci",
    family: "surfactants",
    name: "Sodium cocoyl isethionate · SCI",
    role: "Synthetic surfactant comparator",
    support: "Reference only",
    origin: "synthetic",
    feedstock: "Coconut fatty acids + manufactured isethionate",
    processing: [3, 3],
    steps: ["Prepare fatty acids / isethionate", "React", "Separate / finish"],
    uncertainty:
      "Supplier-grade description, not all SCI products. Mixed renewable and manufactured inputs cannot be reduced to a coconut-only origin claim.",
    accounting:
      "Commercial grades may contain free fatty acids, sodium isethionate and water. A free-acid fraction can consume alkali; do not enter the blend as oil or a neutral additive.",
    references: [
      { label: "Supplier composition / manufacture", url: SCI_GRADE },
      {
        label: "Soap / syndet review",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8954092/",
      },
    ],
  },
];
