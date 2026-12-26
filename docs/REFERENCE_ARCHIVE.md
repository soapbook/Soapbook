# Local research references

Keep the working archive in an external directory outside the Git checkout
and all deployment inputs. It holds source PDFs, derived text for
search, original review notes and a `manifest.json`. The site ships citations,
selected facts and original commentary; it neither fetches nor serves this
collection. Reading access and reuse permission remain separate.

## Layout and provenance

- `papers/<source-id>/<retrieval-date>/source.pdf`: unchanged downloaded bytes.
- `source.html`: unchanged publisher HTML where a full-text article was retrieved
  in that form; record its specific format and inspected sections.
- `text.txt`: derived search text; the PDF is authoritative for equations,
  tables, symbols and page references.
- `notes.md`: original appraisal, reviewed sections, limitations and open tasks.
- `manifest.json`: source ID/title/DOI, requested and resolved URLs, UTC retrieval
  time, review scope, rights evidence and each file's byte count/SHA-256.
- `verify.py`: checks the local manifest's file sizes and hashes.

From the archive directory, run `python3 verify.py` before relying on saved
files. A hash establishes identity, not scientific correctness or permission.
New versions belong in a new dated directory; preserve originals and correction
notices together. Record failed retrievals without saving an HTML error as a PDF.

## Collection and analysis

Retrieve selected relevant files from publishers, author/institution repositories
or official agencies. Respect access controls, licenses and host limits; record
restricted sources as links/metadata rather than bypassing access. Keep rights
evidence and attribution with each file. Noncommercial or uncleared material
does not acquire a redistribution license by entering this archive.

After an authentication redirect, explicit 403/429 response, or anti-automation
block, stop requesting that endpoint and do not probe URL variants to get around
the restriction. Record the access result and continue with sources that are
available. Reopen the retrieval only if the publisher changes access, an
authorized repository copy becomes available, or the user supplies authorized
source bytes.

Before updating an appraisal, inspect the relevant PDF pages, check corrections,
distinguish independent batches from repeated measurements, and audit units,
formulation, conditioning and reporting bases. State partial translation or
abstract-only access explicitly. Keep review dates with changed entries; do not
redate unrelated sources. Update the site, research log and source-rights notes
with original analysis, without copying article text, tables or figures.

## Catalog follow-up — 26 December 2026

Added the [Hussaini publisher PDF](https://jobasrfudutsinma.com/index.php/ojs-files/article/view/517),
derived text and dated notes. Verified 33 documents and 104 artifacts. The
manifest records the retrieval, hashes, sections and journal license notice.
The [review record](RESEARCH_REVIEW_2026-12-26.md) separates saved sources,
online checks and earlier appraisals. No source bytes are distributed.

The Frontier report was readable online, but a separate request for archival
access returned HTTP 406. After access challenges at PubMed Central,
the original journal HTML supplied the Adigun and Prieto Vidal methods
and results. The Hallstar sheet and PALMAC brochure were readable online.
Separate archival requests returned HTTP 403. The Spectrum certificate
and Glevitzky PDF could not be checked again. The manifest records the
failed retrievals. No error response was archived as a paper.

## Findings review — 26 December 2026

Verified the existing 32 documents and 101 artifacts before reusing the
October 2026 publisher PDFs for Antonic, Zayed, Łusiak and the funding
correction, plus the archived Nurture Handmade HTML. The [research log](RESEARCH_LOG.md)
records the sections checked and corrections to our earlier interpretations.
The original files, dated notes and manifest remain unchanged.

The Lin and Choong and Dunn articles, Takada abstract, Jara-Vélez indexed
abstract and highlights, ISO 685 scope, Wahyudi landing page and registry
metadata were checked online. Direct web opens of the Łusiak publisher
page, the Jara-Vélez repository record and the Faruk Zenodo page were
unavailable in the review tool. The archived Łusiak PDF and correction,
publisher-indexed Jara-Vélez material and DataCite metadata for Faruk
provided the respective evidence. No new source files were archived.

## Codex portal follow-up — 26 November 2026

The new [Codex text finder](https://codex.fao.org/codex-texts/find-a-codex-text)
provided official English PDF links for the current vegetable-oil, olive-oil,
animal-fat and unrefined-shea standards. The relevant headed values matched
the 20 Codex SAP intervals and the JECFA castor interval used by Soapbook.
The current vegetable-oil PDF confirms the July 2026 palm composition-table correction
and refers the methods sections to CXS 234-1999. The five historically
sourced oil entries retain their 2015 citation.

Archived the retrieved PDFs for the current Codex standards, the 2015 edition
and JECFA castor separately from Git. The earlier retrieval failures remain
in the manifest. The scope, hashes and publication notices are recorded with
the files. The [rights review](RESEARCH_RIGHTS.md#codex-and-jecfa-reference-values--26-november-2026)
describes which material the project distributes.

## Codex retrieval follow-up — 13 October 2026

The current CXS 210-1999 workspace URL redirected to Microsoft sign-in; the
followed response was HTML, not a PDF, and was discarded. The official proxy
also returned HTTP 502. The failed attempt is recorded in the manifest; no
source bytes or review artifacts were added. A third-party rendering of the
2026 text was visible but was not treated as primary evidence. The five
historically selected oil ranges remain tied to the archived 2015 edition.

## Codex indexed-text follow-up — 14 October 2026

The VM request for the current official CXS 210-1999 PDF returned HTTP 403;
opening the official proxy through the web tool returned HTTP 502. The official
FAO search index did expose parsed cover/correction-history text and headed
Table 2 rows. It lists amendments through 2024 and corrigenda in 2025; its
sesame-oil SAP row is 186–195 mg KOH/g. An earlier unheaded excerpt had been
misattributed to sesame; the headed row resolves that mapping. The current PDF
bytes were not retrieved, hashed or archived; this is a limited indexed-text
check, not a complete direct-PDF review. The app retains the five historical
oil values and edition labels pending direct retrieval. The 14 October attempt
and access limits are recorded in the manifest; no third-party mirror was used.

The same official [CXS 210 Table 2](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXS+210-1999%252FCXS_210e.pdf)
index lists conventional sunflower SAP as 187–194 and high-oleic sunflower as
182–194 mg KOH/g. The official [2022 CCFO27 report](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FMeetings%252FCX-709-27%252FREPORT%252FFinal%252520Report%252FREP22_FOe.pdf)
records the conventional sunflower minimum changing from 188 to 187; the
current values match the two app entries. Headed Table 2 rows on pages 12–15
also match all 16 Codex-sourced SAP intervals used by the app, including the
five inputs still attributed to the archived 2015 edition. No value correction
is indicated by this check. A further query of the official indexed correction
history found that, following CCMAS44 in May 2025, Section 8 was corrected to
restore a fatty-acid composition method that had been removed in error. This
method correction does not change the SAP intervals used by the app. The
indexed text resolves the listed history and SAP values, but does not replace
direct current-PDF retrieval, visual review or archival. No current source
bytes were retained.

## Full-text research follow-up — 14 October 2026

Added publisher source bytes for Shamuratov et al. (2025) and supplementary
Tables S1–S3, plus Vera et al. (2025). The Shamuratov record includes the PDF,
supplementary DOCX, derived text and original appraisal notes. Its publisher
page states CC BY 4.0. Vera's record includes the publisher PDF, derived text
and notes; its PDF states author copyright, and no explicit reuse license was
identified. Both working copies remain outside Git and deployment inputs.

The verified archive now contains **24 documents / 77 artifacts**. Source bytes,
resolved URLs, reviewed scope, license evidence, sizes and SHA-256 hashes are in
the manifest. The source PDFs remain authoritative where derived extraction
loses layout or equation formatting.

Publisher access was also rechecked for Joshi et al. (2026) and Dastidar et al.
(2023). The Joshi page identifies CC BY-NC-ND 4.0, but its full-text endpoint
returned HTTP 403. Wiley's Dastidar full-text route returned to the abstract and
the supplement request returned HTTP 403. These failures and the scope retained
for each catalog entry are recorded in the manifest; no challenge responses or
publisher material were saved.

## Ingredient-use references — 9 October 2026

The verified archive contains 22 documents / 69 artifacts. Added unchanged
Jungbunzlauer soap-demo PDF, NIOSH NaOH HTML and named SCI-grade HTML, each with
derived search text and original notes. Three new dated CIR function-review
notes extend glycerol, sorbitol and kaolin scope without altering earlier source
bytes or notes. The manifest retains their prior scope in review history.

Selected authoritative PDF pages were visually inspected; local review renders
are working files outside Git. Supplier formulas and function tables are not
bundled. Dunn and Hallstar were reviewed online rather than newly archived.
Lin's full-paper retrieval failed; no full-text appraisal or file is claimed.

## Ingredient extension — 8 October 2026

The verified archive now contains nineteen documents / 57 artifacts. New source
bytes are three PDFs (`cirpolyols2020`, `heessjojoba2024`, `circlays2023`) and four
manufacturer/agency HTML pages (`evonikphytate`, `dsmtocopherols`, `elcbht`,
`jecfawaxes2005`), each with derived search text and original scoped notes.
Prior source bytes and hashes remain unchanged. Toxicology and food-use sections
were not appraised for soap merely because the complete reports were retained.

Hallstar mango and IOI fatty-acid file retrievals returned HTTP 403; the manifest
records those failures and no error response was saved as source material.
Online/indexed primary access is described separately in the appraisals.
All new files remain outside Git and publication inputs; reproduction rights
were not inferred from download access.

## Initial collection — 7 October 2026

The collection contains seven PDFs. Six support cataloged sources: Ezaki 1957,
Greenspan 1977, Łusiak 2024 plus its funding correction, Antonic 2021 and
Zayed 2024. The seventh, Rosman 2025, is a screened reference outside the site
catalog: scented waste-oil formulations,
limited replication reporting and a CC BY-NC-SA notice constrain its use here.
See the local manifest for document-specific status and reviewed scope.

This is a local working copy, not an automatic or off-VM backup. Preserve the
whole directory with its manifest when arranging a backup; keep any copy's access
consistent with source terms. Do not add PDFs, extracted text, reference renders
or personal batch exports to Git, `public/` or `dist/`. The repository ignores
`research-files/` and `local-references/` as a safeguard if a future checkout uses
a local directory, but the external archive is preferred.

## Ingredient references — 8 October 2026

The archive now contains nine unchanged PDFs (27 source/text/note artifacts).
Added the CIR glycerin final report and EPA AP-42 vegetable-oil processing
section, with chemistry/manufacturing review scope, retrieval hashes and rights
notes. Existing seven source files and their metadata were preserved.

VM downloads of two JECFA specifications and the current Codex oil proxy failed.
The manifest records failed retrievals; no error response was saved as a source.
Selected JECFA and archived 2015 Codex sections were reviewed online, without
retained PDF bytes. ISO 16128 was inspected at public catalog-scope level only;
no full standard is held. Manufacturer pages are linked context, not archived
product imagery. These access differences remain explicit in site appraisals.

## Cocoa and chelator references — 8 October 2026

Added three unchanged PDFs: the refined cocoa-butter supplier specification,
Jungbunzlauer's chelation report and BASF's tetrasodium EDTA grade bulletin.
The verifier now covers twelve documents / 36 artifacts. Earlier bytes and
metadata were preserved. Dates distinguish the cocoa specification's 2026
print date, the chelation report's 2020 copyright and the undated EDTA bulletin.

The Spectrum gluconate package returned HTTP 403 to VM retrieval; the cocoa
paper's publisher HTML timed out. Both failures are recorded without retained
source bytes. Selected sections were reviewed through online access, including
the paper's article-specific CC BY 4.0 notice. JECFA sodium-gluconate metadata
was inspected, but its full specification was not obtained. These are not
additional privately held full-text files.

## Cure-time and independent online experiment follow-up — 14 October 2026

Added the unchanged Nurture Handmade blog HTML, a derived search-text file and
original review notes under `papers/nurturehandmadecure/2026-10-14/`, outside
Git and publication inputs. The manifest records all three SHA-256 hashes and
the scope reviewed. No reuse grant was identified on the page; private retention
does not grant publication rights.

The publisher PDF for Imani et al. (2025) was opened once in the research
browser, exposing the abstract, methods and early results on pp. 15–19. Later
page-level requests timed out. No original PDF bytes were saved, hashed or
archived, and no alternate URL or access workaround was attempted. The manifest
records that access limit; the app marks the appraisal as partial. Reddit and
YouTube material was screened online only and is not archived.
