// Source access and reproduction rights are separate. This records checked notices,
// not a license for Soapbook's code or permission to copy every embedded figure.
import { ingredientExpansion } from "./ingredientExpansion";
import { ingredientUseResearch } from "./ingredientUseResearch";

export const rightsReviewed = "2026-09-28";
type Reuse = { status: string; note: string; url?: string; reviewed: string };
export function sourceRights(id: string): Reuse {
  if (["codex210", "codex33", "codex211"].includes(id))
    return {
      reviewed: "2026-11-26",
      status: "CC BY-NC 4.0 notice verified on the 2026 PDF",
      note: "Soapbook cites the standard and uses individual SAP intervals with original commentary. The notice applies to the source publication. Source pages, tables and figures stay outside the project and its exports.",
      url: "https://creativecommons.org/licenses/by-nc/4.0/",
    };
  if (["codex210-2015", "codexshea", "jecfacastor"].includes(id))
    return {
      reviewed: "2026-11-26",
      status: "Selected factual inputs and citation",
      note: "The checked PDF carries no explicit reuse grant. Soapbook includes individual reference values and original commentary with a source link. Obtain document-specific permission for protected material where required.",
      url: "https://www.fao.org/contact-us/terms/en/",
    };
  if (id === "eiaretail2026")
    return {
      reviewed: "2026-11-26",
      status: "Public-domain EIA price data",
      note: "EIA permits redistribution of its data with dated acknowledgment. Soapbook uses the residential and commercial averages in USD/kWh and credits Table 5.6.B and its release date.",
      url: "https://www.eia.gov/about/copyrights_reuse.php",
    };
  if (id === "fdaoatidentity")
    return {
      reviewed: "2026-11-03",
      status: "Identity and link only",
      note: "Only the substance identity and original commentary are included; no monograph text, source graphics or dataset is bundled.",
      url: "https://precision.fda.gov/uniisearch/srs/unii/8pi54v663y",
    };
  const useSource = ingredientUseResearch.find((source) => source.id === id);
  if (useSource)
    return {
      reviewed: "2026-10-09",
      status: "Original analysis and links only",
      note: "Selected factual findings and original guidance only. Supplier formulas, source text, tables, figures and medical protocols are not bundled. Reading access is separate from reproduction permission; no source-wide reuse license is asserted.",
      url: useSource.url,
    };
  const addition = ingredientExpansion.find((source) => source.id === id);
  if (addition)
    return {
      reviewed: "2026-10-08",
      status: "Original analysis and links only",
      note: "Selected identity facts and original appraisals only; source documents, figures, tables, procedures and marketing text are not bundled. Access does not establish reproduction permission. FAO/JECFA commercial/data reuse and other source-specific rights remain unverified.",
      url: addition.url,
    };
  if (id === "lincocoa2022")
    return {
      reviewed: "2026-10-08",
      status: "CC BY 4.0 notice checked",
      note: "Article-specific publisher HTML attributes copyright to the authors and links CC BY 4.0. Preserve attribution and change notices; check separately credited material. Only original analysis and links are bundled.",
      url: "https://pubs.sciepub.com/jfnr/10/2/8/index.html",
    };
  if (id === "stanescu2025" || id === "vidal2018")
    return {
      reviewed: "2026-12-26",
      status: "CC BY 4.0 notice checked",
      note: "The publisher’s article notice identifies CC BY 4.0. Check separate credits before reusing material. Soapbook includes a citation and original commentary only.",
      url:
        id === "stanescu2025"
          ? "https://www.mdpi.com/2076-3417/15/7/3821"
          : "https://www.mdpi.com/1420-3049/23/9/2356",
    };
  if (id === "faruk2021")
    return {
      reviewed: "2026-12-26",
      status: "CC BY-NC 4.0 notice checked",
      note: "The first page of the journal PDF links this noncommercial license. Soapbook includes a citation and original analysis only.",
      url: "https://creativecommons.org/licenses/by-nc/4.0/",
    };
  if (id === "hussaini2026")
    return {
      reviewed: "2026-12-26",
      status: "CC BY-NC 4.0 notice checked",
      note: "The journal page identifies a noncommercial license. Soapbook includes the citation and original analysis only. The PDF and extracted results stay outside the distribution.",
      url: "https://jobasrfudutsinma.com/index.php/ojs-files/article/view/517",
    };
  if (id === "joshi2026")
    return {
      reviewed: "2026-10-14",
      status: "CC BY-NC-ND 4.0 notice checked",
      note: "The publisher page identifies a noncommercial, no-derivatives license. The full review was not appraised; Soapbook includes only a citation and original commentary, with no article text or figures.",
      url: "https://www.annualreviews.org/content/journals/10.1146/annurev-chembioeng-082223-055237",
    };
  if (id === "shamuratov2025")
    return {
      reviewed: "2026-10-14",
      status: "CC BY 4.0 notice verified",
      note: "The publisher article page identifies CC BY 4.0. Soapbook includes original commentary and a citation only; no article text or supplement is bundled. Any future reproduction must follow attribution, license-link and change-notice terms and check third-party credits.",
      url: "https://ect-journal.kz/index.php/ectj/article/view/1883",
    };
  if (id === "vera2025")
    return {
      reviewed: "2026-10-14",
      status: "Author copyright notice checked; reuse license not located",
      note: "The publisher PDF states © 2025 The Authors, but no explicit reuse grant was found in the reviewed copy. Soapbook includes a citation and original analysis only; the private working PDF is not a publication grant.",
      url: "https://doi.org/10.26656/fr.2017.9(1).021",
    };
  if (id === "dastidar2023")
    return {
      reviewed: "2026-10-14",
      status: "Article-specific reuse permission not verified",
      note: "The accessible publisher record supplied the abstract but no article-specific reuse license was identified. Full text and supporting data were not accessible; Soapbook includes a citation and original commentary only.",
      url: "https://aocs.onlinelibrary.wiley.com/doi/10.1002/jsde.12699",
    };
  if (id === "imani2025")
    return {
      reviewed: "2026-10-14",
      status: "CC BY-NC-ND 4.0 notice checked",
      note: "The publisher page identifies a noncommercial, no-derivatives license. Soapbook includes a citation and original factual summary/critique; no article text, figures or dataset file is reproduced or adapted.",
      url: "https://ojs3.unpatti.ac.id/index.php/ijcr/article/view/17142",
    };
  if (id === "nurturehandmadecure")
    return {
      reviewed: "2026-10-14",
      status: "Reuse terms not identified",
      note: "The reviewed commercial blog page did not identify a source-wide reuse license. Soapbook includes a citation and original analysis only; the private working copy is outside Git and deployment inputs.",
      url: "https://nurturehandmade.com/blogs/nurture-handmade-blog/cure-cold-process-soap-properties",
    };
  const manufacturerSources: Record<string, string> = {
    heesscocoa2026:
      "https://www.heessoils.com/fileadmin/spezifikationen/160030-Cocoa-butter-refined.pdf",
    spectrumgluconate2021:
      "https://www.spectrumchemical.com/media/sd/SO168_SD.pdf",
    chelation2020:
      "https://www.jungbunzlauer.com/wp-content/uploads/2025/04/Effective-chelation-with-Citrates-and-Gluconates.pdf",
    basfedta:
      "https://promo.basf.com/campaign/Projetos/Melhorias_DCXSA_AR/Documentos/Trilon%20B%20LQ/Trilon%20B%20-%20Technical%20Information.pdf",
  };
  if (Object.hasOwn(manufacturerSources, id))
    return {
      reviewed: "2026-10-08",
      status: "Original analysis and links only",
      note: "Manufacturer document access does not establish reproduction permission. Selected identity facts and original commentary only; no certificate, specification table, figures or full report is bundled.",
      url: manufacturerSources[id],
    };
  if (
    [
      "jecfaglycerol2004",
      "jecfacitrate2002",
      "cirglycerin2015",
      "epaoils1995",
      "iso16128",
    ].includes(id)
  )
    return {
      reviewed: "2026-10-08",
      status: "Original analysis and links only",
      note: id.startsWith("jecfa")
        ? "Selected identity facts and original commentary only. FAO/JECFA document-specific reproduction and commercial/data reuse remain unverified; no full specification, table or procedure is bundled."
        : "Access scope is recorded separately. No report, standard, figures or tables are bundled; article/document-specific reproduction permission was not established for this addition.",
      url:
        id === "iso16128"
          ? "https://www.iso.org/copyright.html"
          : id === "cirglycerin2015"
            ? "https://cir-safety.org/sites/default/files/glycer_122014_FR.pdf"
            : id === "epaoils1995"
              ? "https://www.epa.gov/sites/default/files/2020-10/documents/c9s11-1.pdf"
              : "https://www.fao.org/contact-us/terms/en/",
    };
  const latest = { reviewed: "2026-10-07" };
  if (id === "lusiak2024")
    return {
      ...latest,
      status: "CC BY 4.0 notice checked",
      note: "Article PDF and funding correction carry CC BY 4.0. Preserve attribution, license and change notices; check separately credited material. The site includes only original commentary and links.",
      url: "https://www.nature.com/articles/s41598-024-54794-3",
    };
  if (id === "greenspan1977")
    return {
      ...latest,
      status: "NBS reference; US public-domain guidance checked",
      note: "NBS-authored report retained locally with attribution. NIST guidance describes federal publications as generally public domain in the US; this does not clear separately credited material or every jurisdiction. No report copy is bundled.",
      url: "https://www.nist.gov/nist-research-library/library-faqs",
    };
  if (id === "ezaki1957")
    return {
      ...latest,
      status: "Reproduction permission not verified",
      note: "J-STAGE assigns rights to publishers/authors and distinguishes private use or citation from republication. Article-specific reuse permission was not established. Original analysis and a DOI link only; no translation, figures or full text bundled.",
      url: "https://www.jstage.jst.go.jp/static/pages/TermsAndPolicies/ForIndividuals/-char/en",
    };
  return { ...earlierSourceRights(id), reviewed: rightsReviewed };
}
function earlierSourceRights(id: string) {
  if (["zayed2024", "antonic2021", "adigun2019"].includes(id))
    return {
      status: "CC BY 4.0 notice checked",
      note: "The article permits reuse under CC BY 4.0, subject to attribution, a license link, change notices and any separately credited material. Soapbook includes commentary and a citation, not the article.",
      url: "https://creativecommons.org/licenses/by/4.0/",
    };
  if (id === "mijaljica2022")
    return {
      status: "CC BY 4.0 verified",
      note: "PMC license notice inspected on 28 September 2026. Citation and original commentary only; no figures or article text bundled.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8954092/",
    };
  if (id === "glevitzky2026")
    return {
      status: "CC BY notice checked",
      note: "The publisher PDF states CC BY without a version in the reviewed notice. Confirm the applicable license version and any separate material credits before reproducing content. No article content is bundled.",
      url: "https://www.mdpi.com/2071-1050/18/18/9558",
    };
  if (id.startsWith("iso"))
    return {
      status: "Standards text not included",
      note: "ISO asserts copyright and requires permission for reproduction. This record identifies the standard and discusses its scope; it does not reproduce a test procedure.",
      url: "https://www.iso.org/copyright.html",
    };
  return {
    status: "Reproduction permission not verified",
    note: "Citation and original commentary only. Access to an abstract or full text does not establish reuse rights. Check this specific publication's license before copying text, figures, tables or supplementary data.",
  };
}
