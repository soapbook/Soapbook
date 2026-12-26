// Plain-language definitions of the existing model and measurement contracts.
// Detailed equations, evidence and reporting limits stay in the reference pages.
export const lyeConcentrationBasis =
  "Soapbook expresses active NaOH mass as a percentage of the combined mass of active NaOH and added lye water. This excludes reagent impurities and water in other ingredients.";

export const glossary = [
  {
    id: "activation-energy",
    label: "Activation energy",
    aliases: "Ea temperature sensitivity",
    definition:
      "A chart setting for how strongly reaction speed changes with temperature. Soapbook's starting value is an assumption, not a measured result.",
    reference: "model",
    section: "reaction-notes",
  },
  {
    id: "alkali",
    label: "Alkali / lye",
    aliases: "caustic sodium hydroxide NaOH KOH",
    definition:
      "The chemical that reacts with fats to make soap. Soapbook supports sodium hydroxide (NaOH) bar soap; potassium hydroxide (KOH) needs a different model.",
    reference: "model",
  },
  {
    id: "antioxidant",
    label: "Antioxidant",
    aliases: "tocopherols BHT oxidation",
    definition:
      "An ingredient studied for slowing oxidation. That role does not establish a bar's shelf life or protection against microbes.",
    reference: "research",
  },
  {
    id: "as-received",
    label: "As-received content",
    aliases: "assay mass fraction concentration dry basis",
    definition:
      "The ingredient's percentage of the material you actually weigh, including any water. A percentage reported after drying is a different basis.",
    reference: "model",
    section: "ingredient-notes",
  },
  {
    id: "baseline",
    label: "Baseline",
    aliases: "pin comparison",
    definition:
      "A recipe pinned for comparison. Edit the current recipe to see how its calculated results differ.",
    reference: "manual",
    section: "manual-compare",
  },
  {
    id: "block",
    label: "Block",
    aliases: "replicate independent batch randomized trial",
    definition:
      "A complete round of the planner's trial recipes, with one separately made batch at each level. More bars from one batch are not more independent batches.",
    reference: "manual",
    section: "manual-experiment",
  },
  {
    id: "carrier-water",
    label: "Carrier water",
    aliases: "solution glycerol sorbitol sodium lactate",
    definition:
      "Water already present in a purchased ingredient solution. It adds to the batch's water and is included in that ingredient's purchased cost.",
    reference: "model",
    section: "ingredient-notes",
  },
  {
    id: "chelator",
    label: "Chelator",
    aliases: "citrate gluconate phytate EDTA hard water",
    definition:
      "An ingredient that binds certain metal ions. Soapbook records supported ingredient masses but does not predict how well they work in a finished bar.",
    reference: "research",
  },
  {
    id: "cold-process",
    label: "Cold process",
    aliases: "CP making",
    definition:
      "Soapmaking without a planned heated cook after mixing. The reaction can still release heat; Soapbook does not calculate that self-heating.",
    reference: "model",
    section: "reaction-notes",
  },
  {
    id: "conversion",
    label: "Conversion",
    aliases: "reaction progress oil conversion limit ceiling",
    definition:
      "The modeled share of oil that has reacted. Available lye sets its upper limit; the time curve is an example, not a measurement.",
    reference: "model",
  },
  {
    id: "cooling-time",
    label: "Cooling time constant",
    aliases: "cooling hours temperature",
    definition:
      "A chart setting for cooling toward room temperature. After one time constant, about 37% of the initial temperature gap remains.",
    reference: "model",
    section: "reaction-notes",
  },
  {
    id: "curing",
    label: "Curing",
    aliases: "drying age ready safe cure",
    definition:
      "The period after making soap when it loses water and its structure can change. The drying chart does not tell you when a bar is ready or safe to use.",
    reference: "model",
    section: "drying-notes",
  },
  {
    id: "drying-half-life",
    label: "Drying half-life",
    aliases: "fit water evaporation",
    definition:
      "Time for half the modeled water above the chosen water floor to leave the batch. A fitted value describes the entered readings and conditions.",
    reference: "model",
    section: "drying-notes",
  },
  {
    id: "duty-cycle",
    label: "Duty cycle / on-fraction",
    aliases: "heater power repeating cycle",
    definition:
      "The share of time a heater is on. For example, 50% means on for half the interval; a dial setting is not a measurement of this share.",
    reference: "manual",
    section: "manual-heating",
  },
  {
    id: "fatty-acid",
    label: "Fatty acid",
    aliases: "lipid profile stearic lauric triglyceride",
    definition:
      "One of the chemical building blocks of fats. An illustrative profile helps compare blends; it is not a test of your oil lot or a bar-quality score.",
    reference: "model",
    section: "ingredient-notes",
  },
  {
    id: "free-alkali",
    label: "Free caustic alkali",
    aliases: "free NaOH Na2O sodium hydroxide excess",
    definition:
      "Uncombined alkali measured by a stated laboratory method. Report the basis exactly: % NaOH and % Na₂O equivalent are different, and neither is pH.",
    reference: "manual",
    section: "manual-experiment",
  },
  {
    id: "glycerol",
    label: "Glycerol / glycerin",
    aliases: "polyol reaction",
    definition:
      "A product of the fat-to-soap reaction that can also be added separately. Added glycerol does not increase calculated lye demand.",
    reference: "model",
    section: "ingredient-notes",
  },
  {
    id: "hot-process",
    label: "Hot process",
    aliases: "HP hold cook",
    definition:
      "Soapmaking with a heated cook after mixing. Soapbook uses the entered hold temperature; it does not estimate water lost during cooking.",
    reference: "model",
    section: "reaction-notes",
  },
  {
    id: "hydrate",
    label: "Hydrate / anhydrous",
    aliases: "monohydrate dihydrate crystal water salt citric citrate",
    definition:
      "A hydrate includes water in its crystal form; anhydrous means without that crystal water. The named form changes how much ingredient and water a weighed dose contains.",
    reference: "model",
    section: "ingredient-notes",
  },
  {
    id: "loss-on-drying",
    label: "Loss on drying",
    aliases: "LOD moisture oven percent",
    definition:
      "The percentage of a sample's initial mass lost during a stated drying test. The loss may include substances other than water.",
    reference: "manual",
    section: "manual-experiment",
  },
  {
    id: "lye-discount",
    label: "Lye discount",
    aliases: "superfat percent oil demand",
    definition:
      "A signed percentage adjustment to the lye calculated for the oils: positive values reduce the calculated amount, while negative values increase it. It does not measure the amount or identity of fat left in the finished bar or the free alkali in a bar.",
    reference: "model",
  },
  {
    id: "lye-concentration",
    label: "Lye solution concentration",
    aliases: "active NaOH reagent purity water mass fraction strength",
    definition: lyeConcentrationBasis,
    reference: "model",
  },
  {
    id: "mass-balance",
    label: "Mass balance",
    aliases: "inventory retained evaporation conservation",
    definition:
      "An account of where the weighed mass goes: ingredients become reaction products, and some water evaporates. Accounting for mass does not verify every chemical or bar property.",
    reference: "model",
  },
  {
    id: "natural-origin",
    label: "Natural origin / processing",
    aliases: "naturally sourced derived synthetic feedstock route",
    definition:
      "Source describes where an ingredient starts; processing describes what is done to it. These labels are rough route descriptions, not safety, certification or environmental scores.",
    reference: "model",
    section: "ingredient-notes",
  },
  {
    id: "naoh-purity",
    label: "NaOH purity",
    aliases: "reagent active assay sodium hydroxide",
    definition:
      "The active NaOH percentage of the purchased lye material. Soapbook counts the rest as retained impurity without identifying it.",
    reference: "model",
  },
  {
    id: "ph",
    label: "pH",
    aliases: "acidity alkaline dilution",
    definition:
      "A measure of acidity or alkalinity in a stated solution. Record dilution, temperature and meter calibration; pH alone does not measure free caustic alkali.",
    reference: "manual",
    section: "manual-experiment",
  },
  {
    id: "reference-only",
    label: "Reference only",
    aliases: "comparator unsupported formulation ingredient",
    definition:
      "An ingredient available for research comparison, with no recipe input yet. Its grade or chemistry needs more specific accounting before calculation support.",
    reference: "model",
    section: "ingredient-notes",
  },
  {
    id: "residual-oil",
    label: "Residual oil equivalents",
    aliases: "unreacted lipid unsaponified superfat",
    definition:
      "A combined estimate of unreacted oil-like material. It does not identify which fats, free acids or other oil components remain.",
    reference: "model",
  },
  {
    id: "rmse",
    label: "RMSE",
    aliases: "root mean square error fit drying grams",
    definition:
      "A summary of the differences between fitted and measured masses, in grams. A smaller value means a closer fit to those readings, not proof that the model is correct.",
    reference: "model",
    section: "drying-notes",
  },
  {
    id: "sap",
    label: "SAP value",
    aliases: "saponification value mg KOH per g oil",
    definition:
      "An oil's measured lye requirement, reported as mg KOH per gram of oil. Soapbook converts it to NaOH; a supplier's lot value can replace the reference midpoint.",
    reference: "model",
  },
  {
    id: "scenario",
    label: "Scenario / uncalibrated",
    aliases: "assumption hypothetical curve predicted validated",
    definition:
      "An example based on adjustable assumptions. Soapbook's reaction and drying curves have not been checked against independent batches as reliable predictions.",
    reference: "model",
  },
  {
    id: "soap-salts",
    label: "Soap salts",
    aliases: "sodium soap theoretical products",
    definition:
      "The sodium salts made when supported fats react with NaOH. Their calculated mass excludes water, glycerol and the other batch components.",
    reference: "model",
  },
  {
    id: "surfactant",
    label: "Surfactant / syndet",
    aliases: "synthetic detergent SLS SCI soap",
    definition:
      "A surfactant helps water interact with oils and surfaces; soap is one kind. A syndet uses other detergent ingredients, which cannot be entered as oils in this calculator.",
    reference: "research",
  },
  {
    id: "t95",
    label: "t95",
    aliases: "time 95 percent reaction attainable conversion",
    definition:
      "The chart's assumed time to 95% of its conversion limit at a constant 40 °C. It is not a cure time or proof of complete reaction.",
    reference: "model",
    section: "reaction-notes",
  },
  {
    id: "tfm",
    label: "Total fatty matter (TFM)",
    aliases: "analytical soap quality",
    definition:
      "A laboratory result for fatty matter using a stated method. It differs from calculated soap-salt mass and is not an automatic quality score.",
    reference: "manual",
    section: "manual-experiment",
  },
  {
    id: "water-floor",
    label: "Water floor",
    aliases: "residual moisture final initial total water percent",
    definition:
      "The water the drying chart assumes remains, as a percentage of initial batch water. It is not the finished bar's water percentage or a measured moisture limit.",
    reference: "model",
    section: "drying-notes",
  },
  {
    id: "whole-batch",
    label: "Whole-batch mass",
    aliases: "weigh observations mold bar sample",
    definition:
      "The mass of the same complete batch each time, excluding the mold. Removed samples or handling losses must be recorded; they are not evaporation.",
    reference: "manual",
    section: "manual-experiment",
  },
] as const;

export type GlossaryId = (typeof glossary)[number]["id"];
