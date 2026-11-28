import type { Source } from "./research";

export const ingredientUseResearch: Source[] = [
  {
    id: "jblsoap2021",
    year: 2021,
    title: "Caring soap bar with sodium lactate, sodium gluconate and ERYLITE",
    authors: "Jungbunzlauer",
    publication: "Formulation demonstration · © 2021-002",
    url: "https://www.jungbunzlauer.com/wp-content/uploads/2025/06/JBL_FC_Caring_soap_bar_2021-002.pdf",
    topic: "Additives",
    type: "Manufacturer formulation example",
    reviewed: "2026-10-09",
    access:
      "Both PDF pages reviewed, including ingredient table, reporting basis, directions and disclaimer",
    methods:
      "Demonstrates an olive/coconut/castor blend with a named 60% lactate solution, sodium gluconate and optional erythritol. Additive quantities are referenced to total fat mass; no comparative control or independent replication is reported.",
    finding:
      "Documents supplier use of lactate and gluconate together in a sodium soap formulation.",
    limitations:
      "Several ingredients occur together, so individual hardening, moisturizing or chelation effects cannot be isolated. Limited stability claims do not supply a complete protocol, safe cure time or general shelf life. Erythritol is not sorbitol. Copyright year differs from the current file-hosting path.",
    implication:
      "Cite as an application example and motivation for matched trials, not a recommended recipe, dose, pH or cure schedule. No formula or empirical coefficient is imported.",
    status: "Context only",
  },
  {
    id: "nioshnaoh",
    year: null,
    title: "NIOSH Pocket Guide to Chemical Hazards · sodium hydroxide",
    authors: "CDC / National Institute for Occupational Safety and Health",
    publication: "Official chemical-hazard reference · online entry",
    url: "https://www.cdc.gov/niosh/npg/npgd0565.html",
    related: [
      {
        label: "NIOSH · handling controls for strong acids and alkalis",
        url: "https://www.cdc.gov/niosh/engcontrols/ecd/detail28.html",
      },
      {
        label: "NIOSH · first-aid procedure definitions",
        url: "https://www.cdc.gov/niosh/npg/firstaid.html",
      },
    ],
    topic: "Process",
    type: "Official hazard guidance",
    reviewed: "2026-10-14",
    access:
      "Official NIOSH Pocket Guide entry and linked prevention/control/first-aid guidance reviewed",
    methods:
      "NIOSH online chemical-hazard entry plus general strong-acid/alkali handling controls and first-aid definitions; not a soap-formulation experiment.",
    finding:
      "Identifies inhalation, ingestion, skin and eye exposure routes; respiratory irritation and pneumonitis; corrosive contact burns; heat generation with water; and incompatible metals including aluminum, tin and zinc. Linked NIOSH controls recommend local exhaust ventilation for inhalation exposures. Handling guidance advises adding alkali slowly to water with stirring, keeping immediate flushing available, dusting solid chemical off skin before flushing, removing clothing penetrated by chemical, and immediate eye irrigation.",
    limitations:
      "These workplace references are not a complete home soapmaking procedure and do not select PPE or approve a particular container; follow the reagent supplier's SDS. Reagent hazards do not establish finished-bar safety. No exposure-limit compliance advice is adopted. An online review date is not a publication year.",
    implication:
      "Show concise, linked handling basics and direct users to the product SDS and current emergency guidance. A calculation does not certify a batch or finished bar.",
    status: "Context only",
  },
  {
    id: "scigrade",
    year: null,
    title: "Sodium cocoyl isethionate · named commercial grade",
    authors: "MakingCosmetics",
    publication: "Supplier ingredient page · publication date not stated",
    url: "https://www.makingcosmetics.com/SRF-SODCOISETH-01-125.html?lang=en_US",
    topic: "Alternative processes",
    type: "Supplier grade description",
    reviewed: "2026-10-09",
    access:
      "Primary supplier page: ingredient composition and active-content description reviewed",
    methods: "Named-grade listing, not an independent cleanser comparison.",
    finding:
      "The listed material contains cocoyl isethionate, fatty acids, sodium isethionate and water rather than a single pure surfactant.",
    limitations:
      "The grade is not a universal SCI composition or a user-lot certificate. Supplier application and mildness descriptions do not establish the performance of a complete bar; free acids need separate alkali accounting.",
    implication:
      "Support grade-specific concerns on the SCI reference card. Keep the material out of oil and neutral-additive inputs until coingredient accounting is explicit.",
    status: "Context only",
  },
];
