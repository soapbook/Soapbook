import type { Source } from "./research";

export const naohExposureGuidance =
  "https://wwwn.cdc.gov/TSP/MMG/MMGDetails.aspx?mmgid=246&toxid=45";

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
        label:
          "ATSDR · sodium hydroxide decontamination and medical management",
        url: naohExposureGuidance,
      },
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
    reviewed: "2026-12-26",
    access:
      "NIOSH Pocket Guide entry, first-aid definitions and engineering controls reviewed with ATSDR’s sodium hydroxide decontamination guidance.",
    methods:
      "Checked the specific skin and eye instructions selected by the NaOH entry. Matched the separate dry-solid precaution to the ATSDR guidance for sodium hydroxide.",
    finding:
      "NaOH can burn skin and eyes, injure the respiratory tract and release heat in water. NIOSH calls for immediate skin flushing and eye irrigation after contact. ATSDR specifies brushing off solid NaOH while protecting the eyes, removing contaminated clothing and flushing exposed skin.",
    limitations:
      "These workplace references are not a complete home soapmaking procedure and do not select PPE or approve a particular container; follow the reagent supplier's SDS. Reagent hazards do not establish finished-bar safety. No exposure-limit compliance advice is adopted. An online review date is not a publication year.",
    implication:
      "NIOSH controls recommend local exhaust, slow addition of alkali to water and stirring. Avoid aluminum, tin and zinc. Follow the product safety data sheet and obtain urgent medical help for exposures. A calculation cannot certify a finished bar.",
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
