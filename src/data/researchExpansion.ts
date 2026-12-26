import type { Source } from "./research";
import { lyeConcentrationBasis } from "./glossary";
import {
  electricityPresetPeriod,
  electricityPresetRelease,
  electricityPresetSource,
} from "./costPresets";

// Original appraisals; full-text access is recorded per source, not inferred from open-access labels.
export const researchExpansion: Source[] = [
  {
    id: "lusiak2024",
    year: 2024,
    title:
      "Evaluation of physical parameters and spectral characterization of the quality of soaps containing by-products from the food industry",
    authors:
      "Patrycja Łusiak, Renata Różyło, Jacek Mazur, Paweł Sobczak & Arkadiusz Matwijczuk",
    publication: "Scientific Reports · 14, 4687 · corrected publication",
    doi: "10.1038/s41598-024-54794-3",
    url: "https://www.nature.com/articles/s41598-024-54794-3",
    related: [
      {
        label: "Author correction · funding statement",
        doi: "10.1038/s41598-024-64152-y",
        url: "https://www.nature.com/articles/s41598-024-64152-y",
      },
    ],
    reviewed: "2026-12-26",
    topic: "Measurements",
    type: "Original study",
    access:
      "Full publisher PDF and funding correction reviewed. Rechecked sample preparation, mechanical tests and Figs. 3–5.",
    methods:
      "An oil/beeswax base with or without apple or carrot pomace. The authors measured cutting force, peak force during penetration (2 mm probe, 5 mm depth, 1 mm/s), friction on wet synthetic leather and infrared spectra. They report five mechanical test repetitions.",
    finding:
      "Soaps with pomace had lower cutting and peak penetration forces than the control. The authors found no significant difference in sliding friction on wet synthetic leather.",
    limitations:
      "Seven groups at 18 soaps each would give 126, yet the paper reports 114. Independent batch counts are unclear. Figure 5 plots force (N). The conclusion mentions work (mJ) without a comparable series of group results. No moisture or cure-age series establishes how these differences developed.",
    implication:
      "Record geometry, probe, speed, depth, conditioning and test temperature. Keep peak force, penetration work and indentation depth distinct. These tests do not establish skin effects, crystal phases or a general hardness correction.",
    status: "Context only",
  },
  {
    id: "ezaki1957",
    year: 1957,
    title:
      "A Study of Equilibrium Moisture Content of Soap and Drying of Soap Flakes",
    authors: "H. Ezaki, K. Owada & S. Noguchi",
    publication: "Chemical Engineering, Japan · 21(10), 666–672",
    doi: "10.1252/kakoronbunshu1953.21.666",
    url: "https://doi.org/10.1252/kakoronbunshu1953.21.666",
    reviewed: "2026-12-26",
    topic: "Curing",
    type: "Original study",
    access:
      "English abstract and selected Japanese sections reviewed, including Eq. 2, Tables 3–4 and conclusions on pp. 671–672. Partial translation.",
    methods:
      "Equilibrium conditioning of milled/unmilled soap, sphere drying and thin-flake experiments at varied humidity, temperature and thickness.",
    finding:
      "The authors observed moisture uptake at high humidity in sphere tests. Thin flakes dried faster early on. They also describe surface hardening at low humidity.",
    limitations:
      "Both the Japanese conclusion and English summary describe drying time as inversely proportional to thickness squared. Equation 2 assigns that dependence to the slope. At fixed coefficients and a fixed moisture ratio it implies a longer time for thicker flakes. The paper does not resolve this conflict.",
    implication:
      "Record humidity, airflow, dimensions and processing history. Industrial soap flakes cannot supply a thickness correction or humidity threshold for molded bars. Moisture uptake can defeat a monotonic drying fit.",
    status: "Context only",
  },
  {
    id: "greenspan1977",
    year: 1977,
    title: "Humidity Fixed Points of Binary Saturated Aqueous Solutions",
    authors: "Lewis Greenspan · National Bureau of Standards",
    publication: "Journal of Research of the NBS · 81A(1), 89–96",
    doi: "10.6028/jres.081A.011",
    url: "https://nvlpubs.nist.gov/nistpubs/jres/81A/jresv81An1p89_A1b.pdf",
    reviewed: "2026-10-07",
    topic: "Measurements",
    type: "Reference compilation",
    access: "Full NIST PDF, methods and uncertainty tables reviewed",
    methods:
      "Evaluated 1,106 measurements from 21 investigations; temperature-dependent equilibrium RH fits for 28 saturated solutions with uncertainty estimates.",
    finding:
      "Saturated solutions provide temperature-dependent humidity reference points for conditioning and sensor checks.",
    limitations:
      "Equilibrium reference values do not prove the actual chamber RH. Temperature gradients, saturation, equilibration and sensor uncertainty still matter. This compilation measures no soap kinetics, moisture floor or hardness.",
    implication:
      "Use a documented humidity-control method and verify the chamber near samples; log temperature, measured RH and equilibration. Keep reference-point uncertainty separate from batch variation.",
    status: "Context only",
  },
  {
    id: "stanescu2025",
    year: 2025,
    title:
      "Cleaner Processes for Making Laundry Soap from Vegetable Oils and an Essential Oil",
    authors: "Valentina-Gabi Stănescu and colleagues",
    publication: "Applied Sciences · 15(7), 3821",
    doi: "10.3390/app15073821",
    url: "https://www.mdpi.com/2076-3417/15/7/3821",
    reviewed: "2026-12-26",
    topic: "Process",
    type: "Original study",
    access:
      "Publisher HTML reviewed, including preparation, oil identity, the zero-discount assumption and the table of measured soap properties. Supplement not appraised.",
    methods:
      "Olive-pomace/coconut laundry-soap blends and single-oil controls prepared by cold and hot processes; scented variants and fabric-washing assays also reported.",
    finding:
      "The authors compared plain olive-pomace and coconut soaps, their blend and variants with essential oils. They report different pH readings for single-oil and blend controls and test cleaning on soiled fabric.",
    limitations:
      "The zero lye discount is a recipe setting. The study does not verify zero residual oil with a lipid assay. Iodine value alone cannot establish storage life. Fabric cleaning and laundry-soap pH do not establish skin effects or safe cure times.",
    implication:
      "Use unscented matched oil controls to separate oil choice from process method. Measure residual lipids and oxidation over storage before making completion or shelf-life claims. Our example ratios are original illustrations, not copies of this formulation.",
    status: "Context only",
  },
  {
    id: "karunanithy2016",
    reviewed: "2026-12-26",
    year: 2016,
    title:
      "Heat transfer characteristics and cooking efficiency of different sauce pans on various cooktops",
    authors: "C. Karunanithy & K. Shafer",
    publication: "Applied Thermal Engineering · 93, 1202–1215",
    doi: "10.1016/j.applthermaleng.2015.10.061",
    url: "https://www.sciencedirect.com/science/article/abs/pii/S1359431115011084",
    topic: "Heating & costs",
    type: "Original study",
    access: "Publisher abstract and metadata reviewed; full article restricted",
    methods:
      "Seven pans were tested on electric coil, gas and induction cooktops. The authors tracked pan temperatures at the base and wall. Their energy-cost example concerns heating a liter of water.",
    finding:
      "The authors report that heating time, cooling time and cooking efficiency depend on the pan, the cooktop and their interaction.",
    limitations:
      "The time to reach a pan-base temperature cannot be read as the time for the contents to reach that temperature. The utility charges are historical and location-specific.",
    implication:
      "Log pot and burner geometry and measured input alongside batch temperature; do not transfer a published efficiency into the cost worksheet.",
    status: "Context only",
  },
  {
    id: "cabezagil2020",
    reviewed: "2026-12-26",
    year: 2020,
    title:
      "Thermal analysis of a cooking pan with a power control induction system",
    authors: "I. Cabeza-Gil and colleagues",
    publication: "Applied Thermal Engineering · 180, 115789",
    doi: "10.1016/j.applthermaleng.2020.115789",
    url: "https://www.sciencedirect.com/science/article/pii/S1359431120332713",
    topic: "Heating & costs",
    type: "Original study",
    access:
      "Publisher abstract, methods summary and metadata reviewed; full article restricted",
    methods:
      "The authors modeled a multilayer pan on two induction hobs. Tests informed heat-transfer parameters and characterized heat transfer to food. Simulations varied the size and position of the load.",
    finding:
      "Under the modeled conditions the authors found that the power distribution and load placement mattered for temperature uniformity across the pan surface.",
    limitations:
      "An induction frying pan with food is unlike a resistance burner and viscous soap batch. The abstract supplies no independent validation for a soap batch, cycle period or transferable temperature parameter.",
    implication:
      "Represent an on/off input schedule without deriving soap temperature or reaction speed. Measure both power and batch temperature before fitting thermal response.",
    status: "Context only",
  },
  {
    id: "eiaretail2026",
    year: 2026,
    title: "Electric Power Monthly · U.S. average retail electricity prices",
    authors: "U.S. Energy Information Administration",
    publication: `Table 5.6.B · ${electricityPresetPeriod} · released ${electricityPresetRelease}`,
    url: electricityPresetSource,
    topic: "Heating & costs",
    type: "Statistical reference",
    access:
      "Direct EIA table reviewed on 26 November 2026. The current-year residential and commercial columns were checked for the U.S., 50 states and the District of Columbia.",
    reviewed: "2026-11-26",
    methods:
      "Year-to-date average retail prices by geography and end-use sector, based on Form EIA-861M.",
    finding:
      "The U.S. averages for Jan–Sep 2026 were 14.07 cents/kWh commercial and 18.19 cents/kWh residential. The table also reports values for individual states and D.C.",
    limitations:
      "The 2026 values are preliminary. A regional average does not account for the user's utility, season, rate schedule or fixed charges. The source URL advances with each release.",
    implication:
      "Dated editable USD presets; preserve user overrides and use local bills when available.",
    status: "Reference input",
  },

  {
    id: "frontier2020",
    year: null,
    title: "Induction Cooktop Analysis",
    authors: "Frontier Energy / Food Service Technology Center",
    publication:
      "California Energy Commission plug-load project · report undated",
    url: "https://frontierfstc.com/cecplug/Induction_Cooktop_Analysis_Report.pdf",
    reviewed: "2026-12-26",
    topic: "Heating & costs",
    type: "Technical study",
    access:
      "Eight-page Frontier report reviewed, including boil, simmer and sauté tests. No publication year found in the report text.",
    methods:
      "Commercial cooktop tests compared full-power water heating to 200 °F, simmering and cooking a solid food load. Six induction units underwent the simmer test.",
    finding:
      "The tests distinguish energy used to heat water from power needed to hold a simmer. The simmer power varied among induction units.",
    limitations:
      "Cooking tests do not establish soap-batch efficiency. No pot-independent efficiency or soap reaction coefficient follows.",
    implication:
      "Record purchased energy and the actual setup. Keep rated-power estimates separate from metered readings.",
    status: "Context only",
  },
  {
    id: "doe2023induction",
    reviewed: "2026-12-26",
    year: 2023,
    title: "Making the Switch to Induction Stoves or Cooktops",
    authors: "U.S. Department of Energy",
    publication: "Energy.gov guidance",
    url: "https://www.energy.gov/articles/making-switch-induction-stoves-or-cooktops",
    topic: "Heating & costs",
    type: "Technical guidance",
    access:
      "DOE consumer guidance on how induction heats cookware and how to check compatibility reviewed.",
    methods: "Consumer technology overview, not a soap experiment.",
    finding:
      "Induction compatibility depends on a suitable magnetic, flat cookware base.",
    limitations:
      "A compatible base does not determine the energy drawn or the heat delivered to a particular batch.",
    implication:
      "Record vessel construction and check the actual base before treating induction as a usable alternative.",
    status: "Context only",
  },
  {
    id: "eiaunits",
    year: null,
    title: "Energy units and calculators explained",
    authors: "U.S. Energy Information Administration",
    publication:
      "Energy Explained · conversion table · publication date not shown",
    url: "https://www.eia.gov/energyexplained/units-and-calculators/",
    reviewed: "2026-12-26",
    topic: "Heating & costs",
    type: "Unit reference",
    access: "Conversion table inspected",
    methods: "Energy-equivalence conversion reference.",
    finding:
      "EIA lists 100,000 Btu per therm and a rounded 3,412 Btu per kWh. Their ratio is about 29.31 kWh of energy per therm.",
    limitations:
      "Energy equivalence is not heat-transfer efficiency or a local tariff.",
    implication:
      "Convert therm readings to kWh-equivalent for comparison; bill gas using the entered therm rate.",
    status: "Reference input",
  },
  {
    id: "mijaljica2022",
    reviewed: "2026-12-26",
    year: 2022,
    title: "Skin Cleansing without or with Compromise: Soaps and Syndets",
    authors: "Dalibor Mijaljica, Fabrizio Spada & Ian P. Harrison",
    publication: "Molecules · 27(6), 2010",
    doi: "10.3390/molecules27062010",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8954092/",
    topic: "Alternative processes",
    type: "Review",
    access:
      "PMC full-text chemistry sections and license inspected; not every cited experiment reappraised",
    methods: "Narrative synthesis of cleanser chemistry and skin literature.",
    finding:
      "The review distinguishes fatty-acid salts from syndet formulations, which can contain blends of synthetic surfactants. An ingredient name alone does not describe the complete cleanser.",
    limitations:
      "Authors are affiliated with a cleanser manufacturer. Review-level statements do not predict the performance of our recipes.",
    implication:
      "Keep syndets outside the triglyceride calculator; design separate formulation comparisons.",
    status: "Context only",
  },

  {
    id: "joshi2026",
    year: 2026,
    title: "Beyond Clean: Unraveling Phase Behavior and Rheology of Soaps",
    authors: "Yogesh M. Joshi, Teanoosh Moaddel & Janhavi S. Raut",
    publication:
      "Annual Review of Chemical and Biomolecular Engineering · 17, 91–115",
    doi: "10.1146/annurev-chembioeng-082223-055237",
    url: "https://www.annualreviews.org/content/journals/10.1146/annurev-chembioeng-082223-055237",
    reviewed: "2026-10-14",
    topic: "Structure",
    type: "Review",
    access:
      "Publisher abstract, metadata and CC BY-NC-ND 4.0 notice reviewed; full-text endpoint returned HTTP 403, so the review was not appraised",
    methods:
      "Synthesis of soap phase behavior, rheology and industrial processing literature.",
    finding:
      "Connects coexisting soap phases with elasticity, yielding, time-dependent structure and behavior during dilution.",
    limitations:
      "A review is a route to underlying experiments, not an independent calibration dataset. Industrial extrusion and stamping differ from molded artisan bars.",
    implication:
      "Keep reaction, drying and mechanical properties as separate model components. Add phase-sensitive measurements before predicting hardness from moisture alone.",
    status: "Context only",
  },
  {
    id: "glevitzky2026",
    year: 2026,
    title:
      "Resource Recovery from Waste Cooking Oil Through Cold-Process Saponification for Sustainable Solid Soap Production",
    authors:
      "Mirel Glevitzky, Gabriela-Alina Dumitrel, Mihai-Teopent Corcheş, Alexandru Avram & Mihaela Laura Vică",
    publication: "Sustainability · 18(18), 9558 · 17 September 2026",
    doi: "10.3390/su18189558",
    url: "https://www.mdpi.com/2071-1050/18/18/9558",
    topic: "Oil data",
    type: "Original study",
    reviewed: "2026-12-26",
    related: [
      {
        label: "RePEc · indexed abstract",
        url: "https://ideas.repec.org/a/gam/jsusta/v18y2026i18p9558-d2044358.html",
      },
    ],
    access:
      "Earlier PDF review covered §§2.4–2.8 and Tables 1–3. Rechecked the treatment comparisons in the indexed abstract. The publisher PDF remained rate-limited.",
    methods:
      "Treated used sunflower oil with coconut oil; plain controls and essential-oil variants; oil assays, Raman and soap measurements after curing.",
    finding:
      "The authors report similar Raman profiles for soaps from the two purification treatments. They report moisture and free alkali separately from pH.",
    limitations:
      "Used oil is not a fresh-oil reference. Essential-oil variants change the treatment blend too. Free-alkali results use Na₂O equivalents, not NaOH; Raman bands are not a calibrated conversion time series.",
    implication:
      "Record feedstock history and analytical reporting basis. Include loss-on-drying observations separately from whole-batch weight. Do not transfer antimicrobial claims or replace catalog SAP with this recipe.",
    status: "Context only",
  },
  {
    id: "shamuratov2025",
    year: 2025,
    title:
      "Investigation of the Kinetics of Cotton Soapstock Saponification under Ultrasonic Illumination",
    authors: "Sanjarbek Shamuratov and colleagues",
    publication: "Eurasian Chemico-Technological Journal · 27(4), 323–335",
    doi: "10.18321/ectj1679",
    url: "https://ect-journal.kz/index.php/ectj/article/view/1883",
    related: [
      {
        label: "Publisher supplement · Tables S1–S3",
        url: "https://ect-journal.kz/index.php/ectj/article/view/1883/1035",
      },
    ],
    reviewed: "2026-10-14",
    topic: "Kinetics",
    type: "Original study",
    access: "Publisher full PDF and supplementary Tables S1–S3 reviewed",
    methods:
      "Diluted cotton soapstock was treated conventionally or with 20 kHz ultrasound at 333–368 K. Reported conversion is inferred from stoichiometric alkali demand and titrated residual free alkalinity; experiments are stated to be triplicate.",
    finding:
      "Reports faster target free-alkalinity endpoints and smaller dispersed phases under ultrasound, with apparent activation energies of 21.40 and 18.38 kJ/mol for conventional and ultrasonic treatment.",
    limitations:
      "The listed same-temperature endpoints imply 30–45 minutes saved, not the abstract's 1.2–1.3 hours; the results give 4.5 vs 3.75 hours, while the energy example assumes 5 vs 3.75 hours. Results prose reverses the reported direction of free-alkalinity change. Printed Arrhenius Eq. 19 does not reproduce Table S3 log-rate values, and the triplicate basis does not establish independent feedstock batches. Conversion is titration-based, not independently assayed. Soapstock differs from fresh oils and artisan bars; apparent barriers may include transport effects.",
    implication:
      "Log mixing equipment, duration and temperature history. Treat this as a bounded industrial soapstock study; its internally inconsistent timing and kinetic calculations support no reaction constant, activation energy, mixing multiplier or cure-time estimate for the app.",
    status: "Do not transfer",
  },
  {
    id: "jaravelez2025",
    year: 2025,
    title:
      "Analytical optimisation of eco-friendly soap production using hyperspectral imaging and chemometric modelling of physicochemical properties",
    authors: "Joe Jara-Vélez and colleagues",
    publication: "Microchemical Journal · 215, 114259",
    doi: "10.1016/j.microc.2025.114259",
    url: "https://www.sciencedirect.com/science/article/pii/S0026265X25016133",
    reviewed: "2026-12-26",
    topic: "Modeling",
    type: "Original study",
    access:
      "Publisher-indexed abstract and highlights reviewed. Full methods and validation data unavailable for appraisal.",
    methods:
      "Taguchi screening and a central composite design varied NaOH concentration and the NaOH-to-used-oil ratio. The authors calibrated regression models using near-infrared hyperspectral images.",
    finding:
      "The authors report R² of 0.83 for pH and below 0.60 for hardness. They label a separate regression result (R² of 0.87) “alkalinity” without specifying a free caustic alkali assay in the abstract.",
    limitations: `The paper reports NaOH in % w/v (grams per 100 mL of solution). ${lyeConcentrationBasis} The abstract does not establish performance on independent batches.`,
    implication:
      "Do not enter the published % w/v as a recipe percentage or infer free alkali from pH. A local calibration needs spectra paired with defined reference assays and separate production batches for training and validation.",
    status: "Calibration candidate",
  },
  {
    id: "zayed2024",
    year: 2024,
    title:
      "Utilizing Used Cooking Oil and Organic Waste: A Sustainable Approach to Soap Production",
    authors: "Leila Zayed, Natalia Gablo, Ludmila Kalcakova and colleagues",
    publication: "Processes · 12(6), 1279",
    doi: "10.3390/pr12061279",
    url: "https://www.mdpi.com/2227-9717/12/6/1279",
    reviewed: "2026-12-26",
    topic: "Additives",
    type: "Original study",
    access: "Publisher PDF reviewed, especially §§2.1–2.5 and Tables 2–4",
    methods:
      "Used-oil bars with orange peel, spent coffee grounds or neither were conditioned for four weeks. Tests included foam, drying loss, antioxidant assays and penetration at five sites per bar (5 mm probe, 5 mm depth, 1 mm/s).",
    finding:
      "All six additive groups had lower mean penetration force than the control. Antioxidant assays differed in direction. Mean ABTS radical scavenging was higher in all six groups, while mean ferric reducing power (FRAP) was lower.",
    limitations:
      "These are comparisons of means. Test sites do not establish independent batch replication. Antioxidant assays cannot establish skin benefit or shelf life, and dissolution cannot demonstrate biodegradation. Total fatty matter was estimated indirectly. The zeros labeled total alkali do not establish zero free caustic alkali.",
    implication:
      "Follow oxidation over time under matched storage conditions. Table 3 labels force in g. Verify the instrument units before comparing with newtons. Keep fixed-load indentation depth separate.",
    status: "Context only",
  },
  {
    id: "antonic2021",
    year: 2021,
    title: "Reused Plant Fried Oil: A Case Study with Home-Made Soaps",
    authors: "Bojan Antonic, Dani Dordevic, Simona Jancikova and colleagues",
    publication: "Processes · 9(3), 529",
    doi: "10.3390/pr9030529",
    url: "https://www.mdpi.com/2227-9717/9/3/529",
    reviewed: "2026-12-26",
    topic: "Oil data",
    type: "Original study",
    access:
      "Publisher PDF reviewed. Rechecked the abstract, §§2.1–2.2, Tables 1–3 and the discussion on pp. 6–7.",
    methods:
      "Rapeseed, sunflower and palm oils were sampled before and during frying. Each soap used the same lye solution dose per mass of oil. After four weeks the authors tested penetration at five sites (5 mm probe, 5 mm depth, 1 mm/s), oxidation markers, moisture and foam.",
    finding:
      "At the highest total polar material level, mean penetration force was lower than the unheated control for rapeseed and palm soaps and higher for sunflower soap. Table 3 and the results text agree. The abstract reverses these directions.",
    limitations:
      "Intermediate means did not change monotonically. The table labels force in g. A common lye dose does not ensure equal alkali balance across oils. Multiple probe sites and analytical repeats do not establish independent production batches.",
    implication:
      "Track storage/heating history as well as oil identity. Match alkali balance and cure conditions in oil comparisons; assess oxidation and mechanical performance separately.",
    status: "Context only",
  },
  {
    id: "adigun2019",
    year: 2019,
    title:
      "Use of Natural Antioxidants from Newfoundland Wild Berries to Improve the Shelf Life of Natural Herbal Soaps",
    authors:
      "Oludoyin Adigun, Charles Manful, Natalia Prieto Vidal and colleagues",
    publication: "Antioxidants · 8(11), 536",
    doi: "10.3390/antiox8110536",
    url: "https://www.mdpi.com/2076-3921/8/11/536",
    related: [
      {
        label: "PubMed Central · earlier citation",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6929008/",
      },
    ],
    reviewed: "2026-12-26",
    topic: "Stability",
    type: "Original study",
    access:
      "Publisher HTML reviewed, including lipid analysis, storage observations, Table 1 and the shelf-life interpretation.",
    methods:
      "The study names three soap bases, compares botanical extracts and profiles extracted lipids. The authors checked appearance and odor weekly and reported a separate screen at six months.",
    finding:
      "The authors detected mono-, di- and triglycerides in the extracts. They report no visible deterioration during storage, yet the six-month screen included positive results.",
    limitations:
      "A single endpoint cannot date the first change or establish a six-month shelf life. The storage discussion mentions four soap types while Table 1 names three bases. Lipid proportions in the extract cannot quantify how much starting oil survived.",
    implication:
      "Retain the residual-oil-equivalent label. Test botanical additives against a matched fragrance-free control and record oxidation observations separately from curing mass loss.",
    status: "Context only",
  },
  {
    id: "king2011",
    reviewed: "2026-12-26",
    year: 2011,
    title:
      "Using Molecular Dynamics to Study Liquid Phase Behavior: Simulations of the Ternary Sodium Laurate/Sodium Oleate/Water System",
    authors:
      "Dylan T. King, Dallas B. Warren, Colin W. Pouton & David K. Chalmers",
    publication: "Langmuir · 27(18), 11381–11393",
    doi: "10.1021/la2022903",
    url: "https://doi.org/10.1021/la2022903",
    related: [
      {
        label: "PubMed · author abstract",
        url: "https://pubmed.ncbi.nlm.nih.gov/21838286/",
      },
    ],
    topic: "Modeling",
    type: "Original simulation study",
    access:
      "Author abstract in PubMed and DOI metadata reviewed; full paper not appraised",
    methods:
      "The authors compared 33 molecular dynamics simulations of sodium laurate, sodium oleate and water with experimental liquid phase behavior. The reported 4.4 microseconds is the combined simulation time.",
    finding:
      "The model reproduced micellar, hexagonal and lamellar phases in the investigated system.",
    limitations:
      "Nonreactive liquid-phase simulation does not model triglyceride hydrolysis, evaporation or a multicomponent solid bar. Its time scale cannot be mapped directly onto weeks of curing.",
    implication:
      "Provides a bounded future phase-model benchmark. Keep molecular simulation separate from the current reaction/drying scenario until phase-specific validation is available.",
    status: "Context only",
  },
  {
    id: "lin2005",
    reviewed: "2026-12-26",
    year: 2005,
    title: "Solubility of sodium soaps in aqueous salt solutions",
    authors: "Bin Lin, Alon V. McCormick, H. Ted Davis & Reinhard Strey",
    publication: "Journal of Colloid and Interface Science · 291(2), 543–549",
    doi: "10.1016/j.jcis.2005.05.036",
    url: "https://www.sciencedirect.com/science/article/pii/S0021979705006089",
    topic: "Structure",
    type: "Original study",
    access:
      "Publisher-indexed abstract/methods reviewed; full PDF not appraised",
    methods:
      "Visual phase-boundary measurements of dilute sodium-soap/salt/water systems, primarily sodium myristate.",
    finding:
      "NaCl reduced soap solubility in these tests. The authors observed the opposite effect for several organic salts. The direction depends on the electrolyte.",
    limitations:
      "Dilute single-soap solutions are not concentrated curing bars. Salt type, composition and temperature matter; neither a bar-hardness coefficient nor a NaCl-to-lactate substitution rule follows.",
    implication:
      "Use a zero-dose control and fix oil, water and wash conditions. The calculator retains the salt mass without predicting precipitation, foam or hardness changes.",
    status: "Context only",
  },
  {
    id: "dunn2005",
    year: 2005,
    title: "The Dreaded Orange Spot",
    authors: "Kevin M. Dunn",
    publication:
      "Soap Guild Journal · 2005 · guild web reprint 23 January 2019",
    url: "https://www.soapguild.org/tools-and-resources/resource-center/174/dreaded-orange-spot/",
    topic: "Stability",
    type: "Practitioner experiment",
    reviewed: "2026-12-26",
    access:
      "Full author guild article: lye-discount, gas-exposure, vitamin E, citrate, BHT and combination comparisons reviewed",
    methods:
      "The author reports two samples per soap, one under oxygen and one under nitrogen. A scanner tracked color saturation during accelerated aging at 60 °C.",
    finding:
      "Olive soaps at 0% and 10% lye discount began discoloring at similar times. The 10% soap eventually showed more color. Citrate and vitamin E alone gave little change. BHT and rosemary oleoresin extract each delayed discoloration. Adding citrate improved the BHT result but worsened the rosemary result.",
    limitations:
      "The gas exposures are different treatments. Independent replication within each condition is unclear. This practitioner report measured accelerated color change and cannot establish room-temperature shelf life or microbial preservation.",
    implication:
      "Screen citrate and antioxidant treatments separately before studying combinations. Record extract identity and color changes without promising DOS prevention or an expiry date.",
    status: "Context only",
  },
  {
    id: "demul2000",
    reviewed: "2026-12-26",
    year: 2000,
    title:
      "Solution Phase Behavior and Solid Phase Structure of Long-Chain Sodium Soap Mixtures",
    authors:
      "Marc N. G. de Mul, H. Ted Davis, D. Fennell Evans, Aparna V. Bhave & James R. Wagner",
    publication: "Langmuir · 16(22), 8276–8284",
    doi: "10.1021/la000467n",
    url: "https://doi.org/10.1021/la000467n",
    topic: "Structure",
    type: "Original study",
    access: "Publisher abstract reviewed; full paper not appraised",
    methods:
      "The authors measured solubility boundaries at low soap fractions and used scattering, spectroscopy and calorimetry to examine the solid phases of sodium stearate, arachidate and behenate mixtures.",
    finding:
      "The authors found a mixed crystalline phase over much of the composition range and greater disorder near equal proportions. Crystal water content increased continuously with humidity.",
    limitations:
      "Selected C18–C22 salts omit glycerol, residual oils and the broader composition of artisan bars. No transferable sorption curve or drying coefficient was extracted.",
    implication:
      "Treat the water floor as an adjustable scenario parameter. Record humidity and conditioning alongside moisture and mechanical observations; do not invent an RH correction.",
    status: "Context only",
  },
  {
    id: "imani2025",
    year: 2025,
    title:
      "Understanding the Impact of Curing Duration on Characteristics of Durian Extract-Based Solid Soap",
    authors:
      "Nadya Alfa Cahaya Imani, Meidwiarta Cahya Pribadi, Muhamad Zakky Irsyada, Maharani Kusumaningrum, Sarwi Asri & Hanif Ardhiansyah",
    publication: "Indonesian Journal of Chemical Research · 13(1), 15–22",
    doi: "10.30598/ijcr.2025.13-nad",
    url: "https://doi.org/10.30598/ijcr.2025.13-nad",
    reviewed: "2026-10-14",
    topic: "Curing",
    type: "Original study",
    access:
      "Publisher PDF text opened once; abstract, methods and early results (pp. 15–19) reviewed. Follow-up page requests timed out; no local source bytes archived.",
    methods:
      "Cold-process durian-peel ethanolic-extract bars (8%) and a no-extract comparison were assessed at 14, 21, 28 and 35 days. The paper reports pH, oven-loss moisture, free-alkali/FFA titrations, foam and panel texture. The method describes 80 g of ‘NaOH solution’ plus 190 g water, then refers to 30% NaOH; a quantitative hardness method is not given in the reviewed methods.",
    finding:
      "Authors report declining oven-loss moisture and free alkali, pH rising to a plateau by days 28–35, and improving firmness and foam. The abstract describes 2–6 weeks, while the listed test days span 14–35 days (2–5 weeks).",
    limitations:
      "The NaOH amount/concentration description is ambiguous; the article claims hardness outcomes but the reviewed methods describe only panel texture, not instrumented hardness. Replicate counts, independent-batch structure, and curing temperature/humidity are not reported in the reviewed sections. The abstract's time span conflicts with the methods. pH and one formulation's reported titration do not establish skin safety or a general safe cure date. Only pp. 15–19 were available for appraisal.",
    implication:
      "Use only as an example of candidate cure-time measurements. Do not transfer its pH, moisture, hardness or alkali values into the model, infer a generic cure timeline, or adopt a safety claim. A transferable study needs explicit active NaOH mass and assay, complete oil/water formulation, independent batches, conditioning records, and validated analytical/mechanical methods.",
    status: "Do not transfer",
  },
  {
    id: "nurturehandmadecure",
    year: 2023,
    title: "Cure & Cold Process Soap",
    authors: "Amber Beltran",
    publication:
      "Nurture Handmade blog · 26 April 2023 · updated 28 September 2026",
    url: "https://nurturehandmade.com/blogs/nurture-handmade-blog/cure-cold-process-soap-properties",
    reviewed: "2026-12-26",
    topic: "Curing",
    type: "Practitioner experiment",
    access:
      "Full first-party article reviewed. Checked the byline, publication metadata, sample assignments and readings in the archived HTML.",
    methods:
      "One batch (40% olive, 30% coconut, 20% shea, 10% castor, stated 5% superfat and 30% lye concentration) supplied seven pieces trimmed to 12.0 g at 24 hours. A different piece was assessed at each age from day 1 to day 30. The author used a 0.1 g scale, finger pressure and subjective lather and skin-feel observations.",
    finding:
      "The day-10 piece weighed 11.7 g, down 0.3 g from its starting mass. It was 0.4 g heavier than the separate day-5 piece. The day-25 and day-30 pieces each weighed 9.9 g.",
    limitations:
      "Different pieces cannot demonstrate a gain between days 5 and 10 or a plateau after day 25. Humidity and temperature were unmeasured. One batch and subjective wash tests cannot establish repeatability, mildness or safety. Neither moisture nor free alkali was assayed.",
    implication:
      "Reweigh the same identified material to measure change. Keep separate pieces for wash tests. Log temperature and relative humidity, and repeat across independent batches. Do not infer a drying rate or a safe cure time from these observations.",
    status: "Context only",
  },
];
