import type { Factor } from "../domain/experiments";
import { lyeConcentrationBasis } from "./glossary";

export const evidenceThemes = [
  {
    id: "heating-cycle",
    title: "Heating input versus batch temperature",
    decision:
      "An on/off schedule describes electrical input, not heat absorbed by the pot or reaction mixture.",
    action:
      "Log power and batch temperature together for the actual steel pot, burner and batch; compare time-stamped responses before fitting heat transfer or kinetics.",
    sources: ["karunanithy2016", "cabezagil2020", "frontier2020"],
  },
  {
    id: "oil-references",
    title: "Oil identity and SAP ranges",
    decision:
      "The calculation uses the oil grade and its SAP range in mg KOH per gram of oil. A category midpoint cannot establish the SAP of a particular lot.",
    action:
      "Match the oil, refining history and grade to the source. Keep measured lot values with the recipe and check the endpoint range at the same weighed alkali.",
    sources: [
      "codex210",
      "codex210-2015",
      "codex33",
      "codex211",
      "codexshea",
      "jecfacastor",
      "heesscocoa2026",
      "hallstarmango",
      "vera2025",
      "glevitzky2026",
    ],
  },
  {
    id: "energy-inputs",
    title: "Equipment and purchased energy",
    decision:
      "Meter readings, appliance ratings and regional electricity rates describe different parts of a cost estimate.",
    action:
      "Check cookware compatibility and record the appliance, energy unit and metered input. Use a local price for the billing period when available.",
    sources: ["doe2023induction", "eiaretail2026", "eiaunits", "frontier2020"],
  },
  {
    id: "recipe-materials",
    title: "Reagent handling and additive grades",
    decision:
      "Ingredient names and supplier examples identify materials. They cannot establish an appropriate dose or the safety of a finished bar.",
    action:
      "Read the NaOH safety data sheet before handling it. Check each additive’s grade, water content and dose basis. Compare powders separately from gels and solutions.",
    sources: [
      "nioshnaoh",
      "fdaoatidentity",
      "circlays2023",
      "jblsoap2021",
      "andualem2026",
    ],
  },
  {
    id: "cleanser-comparisons",
    title: "Comparing cleanser formulations",
    decision:
      "Sodium soap, potassium soap and blends with synthetic surfactants differ in composition. Total fatty matter alone cannot establish equivalent performance.",
    action:
      "Identify the alkali and surfactants in each formula. Compare measured performance under matched wash conditions. Use the calculator only for the supported NaOH formulations.",
    sources: [
      "mijaljica2022",
      "scigrade",
      "veloso2026",
      "dastidar2023",
      "iso685",
    ],
  },
  {
    id: "plain-controls",
    title: "Matched controls and completion claims",
    decision:
      "A zero lye discount does not demonstrate zero residual lipid, and an iodine value alone does not establish shelf life. Scented laundry-soap results do not establish effects in fragrance-free skin bars.",
    action:
      "Use single-oil and unscented blend controls, matched oil lots and batch conditions. Measure residual lipid or free alkali and follow oxidation under stated storage conditions before claiming completion or stability.",
    sources: ["stanescu2025", "vidal2018", "adigun2019"],
  },
  {
    id: "structure",
    title: "Drying and bar properties",
    decision:
      "Keep drying, phase structure and mechanical performance separate. A lighter bar is not automatically a harder or longer-lasting bar.",
    action:
      "Reweigh the same whole batch at each age. Record humidity and any material removed. Use separate samples for loss on drying and mechanical tests. The water floor remains an assumption.",
    sources: [
      "ezaki1957",
      "faruk2021",
      "nurturehandmadecure",
      "joshi2026",
      "demul2000",
      "zayed2024",
      "cardenas2024",
      "imani2025",
    ],
  },
  {
    id: "additives",
    title: "Additive comparisons",
    decision:
      "Salt solubility, botanical assays and accelerated discoloration results do not supply universal performance bonuses.",
    action:
      "Use the salt or compensated citric-acid planner, include a zero-addition control and compare matched tests. Proposed levels are editable screening choices, not literature optima.",
    sources: ["lin2005", "dunn2005", "adigun2019", "zayed2024", "date2020"],
  },
  {
    id: "measurement",
    title: "Measurement definitions",
    decision:
      "A NaOH concentration in grams per 100 mL of solution cannot be entered directly as Soapbook’s percentage by mass. A pH reading cannot quantify free caustic alkali.",
    action:
      "Record the free caustic alkali method and reporting basis. Keep KOH results in notes. Distinguish penetration force from indentation depth and analytical drying loss from batch evaporation.",
    sources: [
      "glevitzky2026",
      "antonic2021",
      "jaravelez2025",
      "iso456",
      "iso685",
    ],
  },
  {
    id: "conditioning",
    title: "Conditioning and physical tests",
    decision:
      "Humidity and sample geometry affect drying; cutting force, penetration force and penetration work measure different responses.",
    action:
      "Condition matched samples with logged temperature/RH. Define probe, depth, speed and geometry; retain individual readings and independent batch IDs. A chamber reference point does not certify its actual humidity.",
    sources: [
      "ezaki1957",
      "greenspan1977",
      "lusiak2024",
      "faruk2021",
      "demul2000",
    ],
  },
  {
    id: "ingredient-origin",
    title: "Ingredient identity and processing",
    sources: [
      "codex210-2015",
      "jecfaglycerol2004",
      "jecfacitrate2002",
      "cirglycerin2015",
      "epaoils1995",
      "iso16128",
      "mijaljica2022",
      "heesscocoa2026",
      "spectrumgluconate2021",
      "lincocoa2022",
    ],
    decision:
      "Feedstock, chemical identity, solution strength and manufacturing route answer different questions.",
    action:
      "Use grade-specific oil references and additive accounting. Synthetic surfactants and EDTA remain reference comparators; provenance labels do not certify naturalness or predict performance.",
  },
  {
    id: "chelators",
    title: "Chelators and wash-water conditions",
    sources: [
      "jecfacitrate2002",
      "spectrumgluconate2021",
      "chelation2020",
      "basfedta",
      "evonikphytate",
      "takada2023",
      "lin2005",
    ],
    decision:
      "Salt identity, dose basis and wash-water ions matter. Solution chelation tests do not validate finished soap-bar performance.",
    action:
      "Compare pre-made citrate and dry gluconate against a zero-dose control; keep water chemistry and washing protocol fixed. Record hydrate water as a coupled change.",
  },
  {
    id: "models",
    title: "Model calibration requirements",
    decision:
      "A fitted rate needs a defined reaction measurement, consistent units and a matched comparison. A good fit alone cannot establish a temperature or additive effect.",
    action:
      "Capture mixing and temperature traces; validate by independent batch. A future phase module should first reproduce a bounded published system.",
    sources: [
      "hussaini2026",
      "wahyudi2025",
      "shamuratov2025",
      "king2011",
      "jaravelez2025",
      "joshi2026",
    ],
  },
  {
    id: "ingredient-pathways",
    title: "Polyols, free acids and waxes",
    sources: [
      "cirpolyols2020",
      "ioifattyacids",
      "jecfawaxes2005",
      "heessjojoba2024",
      "hallstarmango",
    ],
    decision:
      "Sorbitol/water can be split explicitly as retained polyol and carrier water. Free fatty acids and wax esters cannot share the triglyceride glycerol balance.",
    action:
      "Use a verified sorbitol/water grade and include a zero-dose control. Keep free acids and waxes in research records until their separate reaction and retained-species balances are implemented.",
  },
  {
    id: "antioxidant-comparison",
    title: "Antioxidants and measured storage outcomes",
    sources: [
      "dsmtocopherols",
      "elcbht",
      "dunn2005",
      "zayed2024",
      "adigun2019",
    ],
    decision:
      "Antioxidant assays can disagree on the same soap. An assay result or delayed discoloration cannot establish shelf life.",
    action:
      "Compare matched no-antioxidant, tocopherol and synthetic-comparator treatments. Document active assay, carrier, timing, oil lots and storage; retain separate observations for oxidation, color and microbial stability.",
  },
];

export type FactorEvidence = {
  rationale: string;
  controls: string;
  measurements: string;
  sources: string[];
};
export const factorEvidence: Record<Factor, FactorEvidence> = {
  sorbitol: {
    rationale:
      "Sorbitol is retained polyol mass under an explicit accounting assumption. Its carrier water is separate; no foam or drying benefit is parameterized.",
    controls:
      "Include zero dose. Keep as-received sorbitol fraction fixed and verify a sorbitol/water-only grade. Fix oil/alkali lots, addition timing, mixing, mold geometry and conditioning. Carrier water varies with solution dose; record this coupled change.",
    measurements:
      "Whole-batch mass, sample moisture, defined mechanical response and matched wash-loss/foam tests. Record temperature/RH and wash-water Ca/Mg; distinguish bars from independent batches.",
    sources: ["cirpolyols2020", "ezaki1957", "takada2023"],
  },
  discount: {
    rationale:
      "Residual oil equivalents do not identify the surviving lipid species or predict oxidation life.",
    controls:
      "Use the same oil lots, mixing, geometry and storage. Water changes with calculated alkali at fixed solution concentration.",
    measurements:
      "Free alkali with its reporting basis, standardized wash loss, and separate storage/color observations.",
    sources: ["adigun2019", "dunn2005"],
  },
  concentration: {
    rationale:
      "At a fixed active NaOH mass, raising concentration reduces added water. A published % w/v value uses solution volume and cannot be entered directly.",
    controls: `${lyeConcentrationBasis} Hold oil lots, discount, mixing and mold geometry constant. Record humidity and unmolding time.`,
    measurements:
      "Whole-batch mass, loss on drying, and force or depth under a fixed mechanical protocol.",
    sources: ["jaravelez2025", "demul2000", "zayed2024"],
  },
  temperature: {
    rationale:
      "Temperature and mixing can affect observed rates together; literature apparent activation energies are not universal constants.",
    controls:
      "Fix mixing device, duration, batch scale and insulation. Record actual temperature over time; keep fats fully melted.",
    measurements:
      "Temperature trace, analytical free alkali at defined times, process loss and independently measured bar properties.",
    sources: ["hussaini2026", "shamuratov2025", "joshi2026", "cabezagil2020"],
  },
  replacement: {
    rationale:
      "Oil identity alone misses lot history, residual-lipid differences and nonlinear phase behavior.",
    controls:
      "Use documented fresh lots and supplier SAP when available. Hold discount and conditioning constant; alkali/water are recalculated.",
    measurements:
      "Analytical moisture/drying loss, mechanical response, standardized wash loss and foam under the same water hardness.",
    sources: ["antonic2021", "demul2000", "takada2023"],
  },
  salt: {
    rationale:
      "NaCl can alter soap solubility. The dilute-solution evidence does not quantify hardness or lather in a curing bar.",
    controls:
      "Use NaCl of fixed grade and addition timing, with identical oils, alkali, added water and cure conditions. Include 0% salt.",
    measurements:
      "Mechanical response, standardized foam and wash loss, plus visible crystallization or separation.",
    sources: ["lin2005", "joshi2026"],
  },
  citric: {
    rationale:
      "This experiment forms citrate by fully compensating citric acid with alkali. Citrate is not assigned an oxidation-prevention or foam coefficient.",
    controls:
      "Keep acid hydrate form, purity and timing fixed. Include 0% acid. Compensating alkali and its solution water increase together; this is a coupled recipe treatment.",
    measurements:
      "Free alkali, foam/wash loss in controlled-hardness water, and separate long-term color or oxidation observations.",
    sources: ["dunn2005", "takada2023", "adigun2019"],
  },
  sodiumCitrate: {
    rationale:
      "Pre-made citrate avoids the acid-neutralization alkali change. Hydrate water can still couple to dose; chelation effectiveness is not predicted.",
    controls:
      "Include zero dose. Keep citrate form, grade, addition timing, oil/alkali lots, mixing and conditioning fixed. Record total water, including dihydrate water; match wash-water Ca/Mg, pH and temperature.",
    measurements:
      "Free alkali with reporting basis, standardized foam and wash loss, plus separate color/storage observations. Report water hardness and the washing method.",
    sources: ["jecfacitrate2002", "chelation2020", "takada2023"],
  },
  sodiumGluconate: {
    rationale:
      "Dry sodium gluconate is retained mass, not an acid input. Manufacturer precipitation tests do not establish a soap-bar dosage or performance coefficient.",
    controls:
      "Include zero dose. Verify dry salt identity, moisture and grade; exclude acids, lactones and solutions. Keep oil/alkali lots, reagent water, addition timing, mixing and conditioning fixed; match wash-water Ca/Mg, pH and temperature.",
    measurements:
      "Free alkali with reporting basis, standardized foam and wash loss, plus separate color/storage observations. Distinguish independent batches from bars cut from one batch.",
    sources: ["spectrumgluconate2021", "chelation2020", "takada2023"],
  },
};
