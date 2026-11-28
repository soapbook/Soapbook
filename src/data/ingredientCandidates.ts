import type { OtherIngredient } from "./ingredients";
import { ingredientSources as sources } from "./ingredientExpansion";

export const ingredientCandidates: OtherIngredient[] = [
  {
    id: "sorbitol",
    name: "Sorbitol · powder / water solution",
    family: "polyols",
    role: "Polyol comparator",
    support: "Formulation",
    origin: "derived",
    feedstock: "Typically carbohydrate-derived glucose",
    processing: [2, 2],
    steps: ["Obtain glucose", "Hydrogenate", "Purify / finish"],
    uncertainty:
      "Typical industrial route, not a supplier audit. Noncrystallizing syrups may contain other polyols; a total-solids percentage is not necessarily sorbitol content.",
    accounting:
      "Enter sorbitol/water material mass and as-received sorbitol fraction. Sorbitol is retained; the remainder joins the water pool. No additional NaOH demand or drying/foam benefit is assigned. Mixed-polyol syrups and sorbitan esters are excluded.",
    references: [
      {
        label: "Identity and manufacturing review · chemistry sections",
        url: sources.sorbitol,
      },
    ],
  },
  {
    id: "sodium-phytate",
    name: "Sodium phytate",
    family: "chelators",
    role: "Chelator comparator",
    support: "Reference only",
    origin: "derived",
    feedstock:
      "Biological phytate feedstock + sodium base; exact source unverified",
    processing: [1, 2],
    steps: [
      "Separate phytate feedstock",
      "Obtain sodium salt",
      "Purify / formulate",
    ],
    uncertainty:
      "Qualitative route estimate. The linked preparation includes water and alcohol; feedstock and sodium substitution require supplier confirmation. Phytic acid is a different input.",
    accounting:
      "Reference only: sodium stoichiometry, residual acidity, assay and carrier fractions need explicit accounting. Compare with citrate, gluconate and EDTA in matched wash-water tests; no chelation coefficient is assigned.",
    references: [
      {
        label: "Manufacturer preparation / ingredient list",
        url: sources.phytate,
      },
    ],
  },
  {
    id: "mixed-tocopherols",
    name: "Mixed tocopherols",
    family: "antioxidants",
    role: "Antioxidant comparator",
    support: "Reference only",
    origin: "variable",
    feedstock:
      "Often recovered from vegetable-oil processing; verify named grade",
    processing: [1, 2],
    steps: [
      "Obtain tocopherol-rich fraction",
      "Separate / concentrate",
      "Finish / blend",
    ],
    uncertainty:
      "Generic tocopherol does not establish feedstock or processing. Isomer composition, active concentration and carrier oils differ; tocopheryl acetate is not interchangeable.",
    accounting:
      "Reference only: confirm carrier oils, active assay and behavior during alkali exposure before formulation support. Record addition stage and measured oxidation. Antioxidation and microbial preservation are separate outcomes; shelf life is not predicted.",
    references: [
      {
        label: "Manufacturer mixed-isomer grade description",
        url: sources.tocopherols,
      },
    ],
  },
  {
    id: "bht",
    name: "BHT · butylated hydroxytoluene",
    family: "antioxidants",
    role: "Synthetic antioxidant comparator",
    support: "Reference only",
    origin: "synthetic",
    feedstock: "Manufactured phenolic antioxidant; supplier chain unverified",
    processing: [2, 3],
    steps: ["Obtain synthesis feedstocks", "Synthesize", "Purify / finish"],
    uncertainty:
      "Manufacturing band is qualitative; the glossary is not a synthesis-route audit or assay. Keep supplier grade and solvent/carrier details with the comparison.",
    accounting:
      "Reference comparator alongside mixed tocopherols. No recommended dose, retained-species assumption, shelf-life prediction or microbial-preservation claim is supplied. Match active dose, carrier, addition timing and storage in experiments.",
    references: [
      {
        label: "Manufacturer identity / antioxidant-use description",
        url: sources.bht,
      },
    ],
  },
  ...(["stearic", "lauric"] as const).map((acid): OtherIngredient => ({
    id: `${acid}-acid`,
    name: `${acid === "stearic" ? "Stearic" : "Lauric"} acid`,
    family: "fatty-acids",
    role: "Free-fatty-acid comparator",
    support: "Reference only",
    origin: "derived",
    feedstock: "Vegetable fats in the linked product range; other routes vary",
    processing: [2, 2],
    steps: [
      "Split triglyceride fat",
      "Distill / fractionate",
      "Finish named grade",
    ],
    uncertainty:
      "Commercial grades can be mixtures. Stated minimum acid content is not a full composition or acid-value assay; source fat and optional hydrogenation need verification.",
    accounting:
      "Reference only; not a triglyceride oil or neutral additive. RCOOH + NaOH → RCOONa + water, with no glycerol from this reaction. A future pathway needs acid value/composition, alkali allocation and reaction-water accounting.",
    references: [
      { label: "Manufacturer named grades", url: sources.fattyAcids },
      {
        label: "Oil splitting and fractionation route",
        url: sources.fattyAcidRoute,
      },
    ],
  })),
  {
    id: "beeswax",
    name: "Beeswax",
    family: "waxes",
    role: "Animal wax comparator",
    support: "Reference only",
    origin: "natural",
    feedstock: "Honeycomb wax",
    processing: [0, 1],
    steps: ["Recover comb wax", "Melt / filter", "Optional bleaching"],
    uncertainty:
      "Yellow and bleached white wax have different finishing histories. Verify grade, acid value and added materials; a food identity specification does not establish soap-bar performance.",
    accounting:
      "Mixed wax esters, hydrocarbons and free acids need separate accounting. Do not enter as triglyceride oil or assume inert mass. Wax-ester reaction can release fatty alcohols; it does not imply glycerol production.",
    references: [
      {
        label: "JECFA beeswax definition / manufacture · 2005",
        url: sources.waxes,
      },
    ],
  },
  {
    id: "candelilla-wax",
    name: "Candelilla wax",
    family: "waxes",
    role: "Plant wax comparator",
    support: "Reference only",
    origin: "natural",
    feedstock: "Candelilla plant surface wax",
    processing: [1, 1],
    steps: ["Extract with acidified water", "Separate wax", "Refine / filter"],
    uncertainty:
      "The JECFA-described route uses sulfuric-acid treatment. Plant sourcing and retained wax identity do not imply minimal processing; verify the actual supplier route.",
    accounting:
      "Predominantly hydrocarbons with esters and other constituents. Reference only until free-acid demand, ester-derived alcohols and retained hydrocarbons have explicit balances. No hardness or melting benefit is modeled.",
    references: [
      {
        label: "JECFA candelilla definition / manufacture · 2005",
        url: sources.waxes,
      },
    ],
  },
  {
    id: "jojoba-wax",
    name: "Jojoba oil · liquid wax",
    family: "waxes",
    role: "Liquid wax-ester comparator",
    support: "Reference only",
    origin: "natural",
    feedstock: "Jojoba seed wax",
    processing: [0, 1],
    steps: ["Express seeds", "Separate / filter", "Optional deodorizing"],
    uncertainty:
      "The linked specification is virgin jojoba, not hydrogenated or transesterified jojoba esters. Processing, minor components and acid value vary by grade and lot.",
    accounting:
      "Its oil-like appearance does not make it a triglyceride. Keep outside oil SAP slots: wax-ester hydrolysis releases fatty alcohols, which the glycerol model does not represent. Recorded fatty-acid percentages describe an analytical preparation.",
    references: [
      {
        label: "Virgin liquid-wax supplier specification · 2024",
        url: sources.jojoba,
      },
    ],
  },
  {
    id: "kaolin",
    name: "Kaolin · unmodified mineral",
    family: "minerals",
    role: "Mineral filler comparator",
    support: "Formulation",
    origin: "natural",
    feedstock: "Kaolin-bearing mineral deposits",
    processing: [0, 1],
    steps: ["Mine", "Separate / purify", "Dry / size"],
    uncertainty:
      "Category estimate for unmodified kaolin. Mineral composition, moisture and particle size vary; calcination, surface treatment and mixed clays need separate descriptions.",
    accounting:
      "The as-weighed powder is nominally retained. Moisture and added dispersion water are not separated; compare matched samples for texture and wash loss. Water binding, abrasion and skin effects are not predicted.",
    references: [
      {
        label: "CIR clay identity / manufacturing review · 2023",
        url: sources.kaolin,
      },
    ],
  },
  {
    id: "colloidal-oatmeal",
    name: "Colloidal oatmeal · powder",
    family: "botanicals",
    role: "Oat powder comparator",
    support: "Formulation",
    origin: "natural",
    feedstock: "Oat grain; verify the named supplier grade",
    processing: [0, 1],
    steps: ["Prepare grain", "Mill and size powder"],
    uncertainty:
      "Composition, moisture, particle size and possible contaminants depend on the grade. An extract or premixed preparation is a different material.",
    accounting:
      "As-weighed powder is carried as nominal retained mass only. Oat lipids, moisture and reactions with alkali are not resolved, so the model cannot establish actual alkali demand or skin effects. Record dispersion water separately; it is not included in the scenario.",
    references: [
      {
        label: "FDA substance identity · colloidal oatmeal",
        url: "https://precision.fda.gov/uniisearch/srs/unii/8pi54v663y",
      },
    ],
  },
];
