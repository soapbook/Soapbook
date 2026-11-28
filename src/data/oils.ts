import { ingredientSources } from "./ingredientExpansion";

export const CODEX_OILS =
  "https://codex.fao.org/restapi/searchstandard/CXS_210e.pdf?lang=en&id=320";
export const CODEX_OILS_2015 =
  "https://www.fao.org/input/download/standards/336/CXS_210e_2015.pdf";
export const COCOA_SPEC =
  "https://www.heessoils.com/fileadmin/spezifikationen/160030-Cocoa-butter-refined.pdf";
export const CODEX_OLIVE =
  "https://codex.fao.org/restapi/searchstandard/CXS_033e.pdf?lang=en&id=106";
export const CODEX_ANIMAL =
  "https://codex.fao.org/restapi/searchstandard/CXS_211e.pdf?lang=en&id=321";
export const CODEX_SHEA =
  "https://codex.fao.org/restapi/searchstandard/CXS_325Re.pdf?lang=en&id=5145";
export const JECFA_CASTOR =
  "https://www.fao.org/food/food-safety-quality/scientific-advice/jecfa/jecfa-additives/detail/en/c/57/";
export const acids = [
  "Lauric",
  "Myristic",
  "Palmitic",
  "Stearic",
  "Oleic",
  "Linoleic",
  "Linolenic",
  "Ricinoleic",
  "Other",
] as const;
export type Oil = {
  id: string;
  name: string;
  sap: [number, number];
  profile: number[];
  source: string;
  note: string;
  color: string;
};
// SAP ranges: source specifications. Profiles: illustrative 100% compositions, not measured lots.
export const oils: Oil[] = [
  {
    id: "mango",
    name: "Mango butter · refined",
    sap: [183, 198],
    profile: [0, 0, 7, 43, 43, 3, 0, 0, 4],
    source: ingredientSources.mango,
    note: "Hallstar Biochemica Mango Butter Ultra (MB01), undated manufacturer page reviewed 8 October 2026. Named-grade SAP, not a universal category or lot assay. Original illustrative profile; excludes mango pulp, extracts and blended/reconstituted butters. No melting, hardness or skin effect is predicted.",
    color: "#bf9c68",
  },
  {
    id: "cocoa",
    name: "Cocoa butter · refined",
    sap: [188, 200],
    profile: [0, 0, 26, 36, 34, 3, 0, 0, 1],
    source: COCOA_SPEC,
    note: "Gustav Heess refined cocoa-butter specification, printed 22 January 2026. Supplier-grade range, not a universal category or lot assay. Illustrative profile; excludes cocoa powder, butter substitutes and blends. No hardness or melting behavior is predicted.",
    color: "#ae8c70",
  },
  {
    id: "peanut",
    name: "Peanut / groundnut oil",
    sap: [187, 196],
    profile: [0, 0, 10, 3, 50, 30, 0, 0, 7],
    source: CODEX_OILS_2015,
    note: "Arachis hypogaea seed oil. Archived 2015 Codex edition, Table 2; illustrative profile, with C20–C24 acids in Other. Confirm the lot and variant; not hydrogenated shortening or an oil blend.",
    color: "#be9e78",
  },
  {
    id: "maize",
    name: "Maize / corn oil",
    sap: [187, 195],
    profile: [0, 0, 12, 2, 29, 55, 1, 0, 1],
    source: CODEX_OILS_2015,
    note: "Zea mays germ oil, not corn starch or whole-kernel material. Archived 2015 Codex edition, Table 2; illustrative profile. Extraction and refining are supplier-dependent; check lot SAP.",
    color: "#c4ad66",
  },
  {
    id: "soybean",
    name: "Soybean oil",
    sap: [189, 195],
    profile: [0, 0, 11, 4, 23, 54, 7, 0, 1],
    source: CODEX_OILS_2015,
    note: "Conventional, non-hydrogenated soybean oil; not high-oleic soy or shortening. Archived 2015 Codex edition, Table 2; profile is illustrative. Check lot identity/SAP.",
    color: "#83a48f",
  },
  {
    id: "sesame",
    name: "Sesame oil",
    sap: [186, 195],
    profile: [0, 0, 9, 5, 41, 44, 0.5, 0, 0.5],
    source: CODEX_OILS_2015,
    note: "Unblended sesame seed oil. Archived 2015 Codex edition, Table 2; illustrative profile. Extraction, roasting and refining vary by product; no stability bonus is modeled.",
    color: "#c3a77e",
  },
  {
    id: "grapeseed",
    name: "Grapeseed oil",
    sap: [188, 194],
    profile: [0, 0, 7, 4, 18, 70, 0.5, 0, 0.5],
    source: CODEX_OILS_2015,
    note: "Grape seed oil, not grape extract. Archived 2015 Codex edition, Table 2; illustrative profile. Its seed origin does not establish a low-processing route or oxidation lifetime.",
    color: "#ac91bc",
  },
  {
    id: "olive",
    name: "Olive oil",
    sap: [184, 196],
    profile: [0, 0, 12, 3, 73, 10, 1, 0, 1],
    source: CODEX_OLIVE,
    note: "Virgin/refined olive; not olive pomace. CXS 33-1981 (2026), Appendix §2.3.",
    color: "#899a75",
  },
  {
    id: "coconut",
    name: "Coconut oil",
    sap: [248, 265],
    profile: [48, 18, 9, 3, 7, 2, 0, 0, 13],
    source: CODEX_OILS,
    note: "Whole coconut oil, not fractionated MCT. CXS 210-1999 (2026), Appendix §3, Table A2. Other includes caprylic/capric acids.",
    color: "#c8b484",
  },
  {
    id: "lard",
    name: "Lard",
    sap: [192, 203],
    profile: [0.1, 1.5, 26, 14, 44, 10, 1, 0, 3.4],
    source: CODEX_ANIMAL,
    note: "Rendered swine fat. CXS 211-1999 (2026), Appendix §2; profile is illustrative. Rendering, tissue source and lot can change composition.",
    color: "#b4aaa2",
  },
  {
    id: "tallow",
    name: "Beef tallow",
    sap: [190, 202],
    profile: [0.1, 3, 26, 22, 40, 3, 1, 0, 4.9],
    source: CODEX_ANIMAL,
    note: "Uses the broader edible-tallow reference category (bovine and/or ovine). CXS 211-1999 (2026), Appendix §2. Verify your beef lot; premier jus is a distinct category.",
    color: "#a99a7a",
  },
  {
    id: "palm",
    name: "Palm oil",
    sap: [190, 209],
    profile: [0.2, 1, 44, 4.5, 39.3, 10, 0.3, 0, 0.7],
    source: CODEX_OILS,
    note: "Palm fruit oil, not palm kernel or stearin. CXS 210-1999 (2026), Appendix §3, Table A2.",
    color: "#c88664",
  },
  {
    id: "sunflower",
    name: "Sunflower oil",
    sap: [187, 194],
    profile: [0, 0, 6, 4, 25, 64, 0.2, 0, 0.8],
    source: CODEX_OILS,
    note: "Conventional sunflower, not high-oleic. CXS 210-1999 (2026), Appendix §3, Table A2.",
    color: "#d0ac55",
  },
  {
    id: "canola",
    name: "Canola oil",
    sap: [182, 193],
    profile: [0, 0, 4, 2, 61, 21, 10, 0, 2],
    source: CODEX_OILS,
    note: "Low-erucic rapeseed oil. CXS 210-1999 (2026), Appendix §3, Table A2.",
    color: "#a1a45e",
  },
  {
    id: "rice",
    name: "Rice bran oil",
    sap: [180, 199],
    profile: [0, 0.3, 20, 2, 42, 33, 1, 0, 1.7],
    source: CODEX_OILS,
    note: "CXS 210-1999 (2026), Appendix §3, Table A2; unsaponifiable content can be substantial and is not resolved in this model.",
    color: "#9b8f7a",
  },
  {
    id: "avocado",
    name: "Avocado oil",
    sap: [170, 202],
    profile: [0, 0, 18, 1, 62, 13, 1, 0, 5],
    source: CODEX_OILS,
    note: "Broad reference range; a measured lot SAP is especially useful. CXS 210-1999 (2026), Appendix §3, Table A2.",
    color: "#667f5f",
  },
  {
    id: "castor",
    name: "Castor oil",
    sap: [176, 185],
    profile: [0, 0, 1, 2, 3, 4, 0, 90, 0],
    source: JECFA_CASTOR,
    note: "JECFA Monograph 1 (2006), Identity and Purity: primarily ricinoleic triglycerides. The 90% ricinoleic display is illustrative, not a percentage supplied by this monograph or a lot assay.",
    color: "#aa8872",
  },
  {
    id: "shea",
    name: "Shea butter · unrefined",
    sap: [160, 195],
    profile: [0, 0, 4, 45, 45, 6, 0, 0, 0],
    source: CODEX_SHEA,
    note: "CXS 325R-2017 (amended 2022), §3.3, Table 2, applies to unrefined shea. Its very broad unsaponifiable range (1–19%) is not resolved by the triglyceride model; soap/glycerol/residual-oil estimates need particular caution. Obtain lot data.",
    color: "#c2a988",
  },
  {
    id: "sunflower-ho",
    name: "Sunflower oil · high oleic",
    sap: [182, 194],
    profile: [0, 0, 4, 4, 83, 8, 0.2, 0, 0.8],
    source: CODEX_OILS,
    note: "High-oleic sunflower category, distinct from conventional and mid-oleic sunflower. CXS 210-1999 (2026), Appendix §3, Table A2. Confirm the supplier identity.",
    color: "#a39a46",
  },
  {
    id: "babassu",
    name: "Babassu oil",
    sap: [245, 256],
    profile: [48, 17, 8, 4, 13, 3, 0, 0, 7],
    source: CODEX_OILS,
    note: "CXS 210-1999 (2026), Appendix §3, Table A2. Illustrative profile chosen within Table 1 ranges; Other includes short-chain acids. Not a measured lot.",
    color: "#c0a47a",
  },
  {
    id: "almond",
    name: "Almond oil",
    sap: [183, 207],
    profile: [0, 0, 6, 1.5, 67, 25, 0.1, 0, 0.4],
    source: CODEX_OILS,
    note: "CXS 210-1999 (2026), Appendix §3, Table A2. Illustrative Table 1-range profile, not a lot certificate. Supplier SAP is preferable.",
    color: "#b99473",
  },
  {
    id: "palm-kernel",
    name: "Palm kernel oil",
    sap: [230, 254],
    profile: [49, 16, 8, 2, 16, 2, 0, 0, 7],
    source: CODEX_OILS,
    note: "CXS 210-1999 (2026), Appendix §3, Table A2. Kernel oil, distinct from palm fruit oil and fractionated kernel stearin/olein. Illustrative profile.",
    color: "#aa855d",
  },
  {
    id: "flaxseed",
    name: "Flaxseed / linseed oil",
    sap: [185, 197],
    profile: [0, 0, 6, 4, 20, 16, 53, 0, 1],
    source: CODEX_OILS,
    note: "CXS 210-1999 (2026), Appendix §3, Table A2. Food-grade oil only; not boiled linseed finishing products. Illustrative profile; no shelf-life prediction.",
    color: "#b5a16a",
  },
];
export const oilById = (id: string) => oils.find((o) => o.id === id)!;
