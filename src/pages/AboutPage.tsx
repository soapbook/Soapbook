import SectionTitle from "../shared/SectionTitle";
import type { Page } from "../app/navigation";
import { MODEL_VERSION } from "../domain/model";
import { External } from "../shared/ui";

export default function AboutPage({
  onNavigate,
}: {
  onNavigate: (page: Page) => void;
}) {
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>About Soapbook</h1>
          <p>Compare recipes, plan trials and keep batch records.</p>
        </div>
        <span className="tag">Model {MODEL_VERSION} · Research preview</span>
      </div>
      <div className="about-grid">
        <section className="panel prose sheet">
          <SectionTitle icon="about">Project and scope</SectionTitle>
          <p>
            Built by <strong>bluehexagons</strong> using{" "}
            <External href="https://github.com/bluehexagons/basaltwater">
              Basaltwater on GitHub
            </External>
            .
          </p>
          <p>
            Soapbook is a free, open-source notebook for fragrance-free cold-
            and hot-process NaOH bar soap. It helps compare recipes and study
            batches; it does not certify finished products.
          </p>
          <h3>What the results mean</h3>
          <dl className="meaning-list">
            <dt>Calculated</dt>
            <dd>Ingredient amounts from your inputs and stated assumptions.</dd>
            <dt>Scenario</dt>
            <dd>
              Example time curves with adjustable assumptions, not measured
              predictions.
            </dd>
            <dt>Measured</dt>
            <dd>
              Your batch readings. A drying fit does not prove reaction
              completion, hardness or readiness for use.
            </dd>
          </dl>
          <button className="text-button" onClick={() => onNavigate("model")}>
            Read model equations and limits
          </button>
        </section>
        <section className="panel prose sheet">
          <SectionTitle icon="notebook">Records and privacy</SectionTitle>
          <p>
            Soapbook stores recipes and records in this browser. Pages on the
            same origin share browser storage, even at different paths. Soapbook
            has no account, cloud sync or analytics. Source links open external
            sites.
          </p>
          <p>
            <strong>Keep backups private.</strong> A backup contains the entire
            workspace, including names and notes. Export one before changing
            browsers or site addresses. Import offers a backup before replacing
            the workspace.
          </p>
          <p>
            Saved recipes and batches are separate copies; workbench edits do
            not change them. Old records are calculated with the installed model
            and ingredient catalog.
          </p>
          <button className="text-button" onClick={() => onNavigate("recipes")}>
            Open recipe library
          </button>
        </section>
        <section className="panel prose sheet">
          <SectionTitle icon="research">
            Research and source material
          </SectionTitle>
          <p>
            The library contains citations, factual findings and original
            critical commentary. It does not distribute full papers, publisher
            abstracts, figures or standards. Each entry states whether the
            review used full text, an abstract or a catalog record.
          </p>
          <p>
            Authors and other rights holders retain rights in their source
            material. Free access is not a reuse license. Some papers explicitly
            permit reuse under Creative Commons terms; others require permission
            for reproduction. Check the article and any figure-specific credit
            before reusing material.
          </p>
          <p>
            Research summaries are not author endorsements. Reference standards
            supply context and selected factual values, not proof that a soap
            meets a standard. Access restrictions and unresolved research
            questions remain visible.
          </p>
          <p>
            <a href="./research-rights.md">
              Download the source-rights review and release checklist
            </a>{" "}
            ·{" "}
            <External href="https://pmc.ncbi.nlm.nih.gov/about/copyright/">
              PMC reuse guidance
            </External>
          </p>
          <button
            className="text-button"
            onClick={() => onNavigate("research")}
          >
            Open research library
          </button>
        </section>
        <section className="panel prose sheet">
          <SectionTitle icon="manual">Copyright and licensing</SectionTitle>
          <p>
            © 2026 bluehexagons and contributors, for their respective
            contributions.
          </p>
          <p>
            Soapbook's original code is licensed under the{" "}
            <External href="https://www.apache.org/licenses/LICENSE-2.0">
              Apache License 2.0
            </External>
            . Read the full license text in the{" "}
            <a href="./LICENSE.txt">project license</a>.
          </p>
          <p>
            Soapbook's original artwork is dedicated to the public domain under{" "}
            <External href="https://creativecommons.org/publicdomain/zero/1.0/">
              CC0 1.0 Universal
            </External>
            . See the <a href="./NOTICE.txt">project notice</a> for scope.
          </p>
          <p>
            The code license does not relicense research papers, standards,
            third-party software, fonts or user records. Their applicable rights
            and licenses remain separate.
          </p>
          <p>
            The app uses React, React DOM, Scheduler and Zod (MIT), Lucide icons
            (ISC, with MIT notices for Feather-derived icons), and DM Sans (SIL
            Open Font License 1.1). Full bundled notices are available in{" "}
            <a href="./third-party-notices.txt">Third-party notices</a>.
          </p>
          <p className="caption">
            The source-rights review records access, reuse terms and review
            dates for individual sources.
          </p>
        </section>
      </div>
    </>
  );
}
