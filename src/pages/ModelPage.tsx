import SectionTitle from "../shared/SectionTitle";
import { ArrowRight } from "lucide-react";
import { oils } from "../data/oils";
import { fmt, MODEL_VERSION, sapToNaOH } from "../domain/model";
import { External } from "../shared/ui";
import EvidenceLinks from "../shared/EvidenceLinks";

export default function ModelPage({ onResearch }: { onResearch: () => void }) {
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">MODEL v{MODEL_VERSION} / ASSUMPTIONS</div>
          <h1>Model and assumptions</h1>
          <p>
            Mass balance calculations and uncalibrated reaction and drying
            scenarios.
          </p>
        </div>
        <button className="button secondary" onClick={onResearch}>
          View research <ArrowRight size={16} />
        </button>
      </div>
      <div className="model-grid">
        <section className="panel prose sheet">
          <span className="tag">Calculated</span>
          <SectionTitle icon="model">
            Ingredients → theoretical products
          </SectionTitle>
          <div className="equation">
            Triglyceride + 3 NaOH → glycerol + 3 soap salts
          </div>
          <p>
            Each oil contributes mass × SAP × 39.997 / 56.1056 / 1000 grams of
            pure NaOH demand. SAP is in mg KOH/g. The reference midpoint is a
            working value; endpoint ranges show sensitivity to ingredient
            variation.
          </p>
          <p>
            Calculated reagent = [oil demand × (1 − discount/100) + compensated
            acid demand] / purity. Manual mode uses exactly the reagent mass
            entered. Unknown reagent impurities are treated as inert retained
            mass.
          </p>
          <p>
            Let c = the entered concentration percent ÷ 100. Added lye water =
            active NaOH × (1 − c) / c. The displayed concentration is active
            NaOH ÷ (active NaOH + added lye water), by mass. Reagent impurities
            and water in other ingredient solutions are outside this ratio.
          </p>
          <p>
            Citric acid consumes 3 moles NaOH per mole acid. Anhydrous and
            monohydrate masses differ. Complete neutralization is assumed before
            saponification, producing trisodium citrate and water. Partial
            neutralization is outside the model’s domain.
          </p>
          <div className="equation">
            x∞ = min(1, available NaOH / oil demand)
          </div>
          <p>
            At fraction x, reacted oil = oil mass × x; reacted NaOH = oil demand
            × x; reaction-produced glycerol = reacted NaOH × 92.094 / (3 ×
            39.997); soap = reacted oil + reacted NaOH − reaction-produced
            glycerol. Added glycerol joins the glycerol inventory without
            changing this reaction balance.
          </p>
          <p>
            Added glycerol solution is split by its entered mass fraction, with
            the remainder assumed water. Pre-made trisodium citrate consumes no
            acid-compensation NaOH. Anhydrous salt is retained; dihydrate
            contributes two moles of water per mole of salt. These waters join
            the drying pool. Only the stated pure citrate form and
            glycerol/water mixture are modeled.
          </p>
          <p>
            Dry sodium gluconate adds retained mass, with no extra NaOH demand
            or water. Pure, dry salt is assumed; solutions, gluconic acid and
            lactone are excluded. Chelation and oxidation benefits are not
            predicted. Citrate/gluconate trials use weighed dose as a percentage
            of oil mass, with hydrate water recorded as a coupled change.
          </p>
          <p>
            Sorbitol/water material is split by its as-received sorbitol
            fraction. Sorbitol is assumed retained, while carrier water joins
            the drying pool; it changes no oil demand or reaction-produced
            glycerol. Its dose trials use purchased material mass with fraction
            held fixed. Mixed-polyol syrups and sorbitan esters are outside this
            input.
          </p>
          <p>
            This is a lumped triglyceride approximation. Feedstock free acids,
            mono-/diglycerides, unsaponifiables, preferential reactions,
            carbonate formation, and degradation products are not individually
            resolved. Reaction mass is conserved by construction; this does not
            validate species accuracy.
          </p>
          <p className="caption">Reference ranges and residual-lipid limits:</p>
          <EvidenceLinks ids={["codex210", "vidal2018"]} />
        </section>
        <section className="panel prose sheet" id="reaction-notes">
          <span className="tag warm">Scenario / uncalibrated</span>
          <SectionTitle icon="heat">
            Temperature & reaction progress
          </SectionTitle>
          <div className="equation">
            k(T) = ln(20)/t₉₅ × exp[−Eₐ/R (1/T − 1/313.15)]
            <br />
            x(t) = x∞ × (1 − exp[−∫ k(T) dt])
          </div>
          <p>
            Defaults of t₉₅ = 12 hours at 40 °C and Eₐ = 40 kJ/mol are
            illustrative choices, not literature-fitted values. Adaptive
            numerical integration resolves cooling and splits at the end of a
            hot hold. After 40 cooling time constants, remaining exposure uses
            ambient temperature. Time units are hours, temperatures kelvin, Eₐ
            converted to J/mol.
          </p>
          <p>
            Cold process follows exponential cooling from the entered
            temperature toward ambient. Hot process first holds the entered
            temperature. The default cooling constant is 6 hours and hot hold 2
            hours. These are prescribed paths; no reaction heat, heat transfer
            geometry, gel formation, mixing or trace prediction is calculated.
          </p>
          <p>
            Oil composition and additives affect the mass balance, but no
            unsupported kinetic multipliers are assigned. Water concentration
            changes water mass and drying, not the kinetic coefficient. Compare
            matched experiments to estimate those effects.
          </p>
          <p className="caption">
            The amount of oil recovered after separation depends on the
            measurement method. The studies below supply no fitted rate for this
            timeline.
          </p>
          <EvidenceLinks
            ids={["hussaini2026", "shamuratov2025", "cabezagil2020"]}
          />
          <SectionTitle id="drying-notes" icon="timeline">
            Curing & water loss
          </SectionTitle>
          <div className="equation">
            W(t) = Wfloor + (W₀ − Wfloor) × 2^(−days / half-life)
          </div>
          <p>
            Drying begins at unmolding (default 24 hours). The default half-life
            is 14 days and water floor 10% of starting water. Both are working
            assumptions, not a measured equilibrium or literature fit. Humidity,
            geometry and airflow are represented only through the chosen
            half-life and floor.
          </p>
          <p>
            Shading varies reaction or drying rate by 0.5× and 2×. It is a
            scenario envelope, not a statistical confidence band. The notebook
            fits only the drying half-life with a fixed floor using
            least-squares mass residuals; it does not validate reaction
            completion.
          </p>
          <p className="caption">
            A daily loss is the difference between two weighings. The curve
            needs the whole mass at each age. Thin-flake drying experiments do
            not supply a thickness correction for a molded bar.
          </p>
          <EvidenceLinks ids={["faruk2021", "ezaki1957", "demul2000"]} />
        </section>
        <section className="panel prose sheet">
          <SectionTitle icon="about">
            What this release does not predict
          </SectionTitle>
          <ul>
            <li>
              Safe-to-use dates, pH, free-alkali test results, trace or gel
              timing.
            </li>
            <li>
              Hardness, lather, longevity, oxidation, crystallinity or skin
              response.
            </li>
            <li>
              Detailed fragrance, milk, honey, botanical, colorant or
              preservative chemistry.
            </li>
            <li>
              Hot-process cook evaporation, selective post-cook superfatting,
              KOH or mixed-alkali liquid soap behavior.
            </li>
          </ul>
          <p>
            A batch can lose water and still contain excess alkali. Verify
            recipe data and use appropriate batch measurements; the app does not
            certify the soap.
          </p>
        </section>
        <section className="panel prose sheet">
          <SectionTitle icon="research">Ingredient provenance</SectionTitle>
          <p>
            References include source-linked standards and named supplier
            specifications. Some are older editions; source entries record scope
            and dates. These values are not lot certificates, and composition
            profiles remain illustrative.
          </p>
          <div
            className="table-scroll"
            role="region"
            aria-label="Ingredient provenance table"
            tabIndex={0}
          >
            <table>
              <thead>
                <tr>
                  <th>Oil</th>
                  <th>SAP mg KOH/g</th>
                  <th>Midpoint g NaOH/g</th>
                </tr>
              </thead>
              <tbody>
                {oils.map((o) => (
                  <tr key={o.id}>
                    <td>
                      <External href={o.source}>{o.name}</External>
                    </td>
                    <td>{o.sap.join("–")}</td>
                    <td>{fmt(sapToNaOH((o.sap[0] + o.sap[1]) / 2), 4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Sodium lactate solution is treated as 60% retained solute and 40%
            water. Salt and neutral additives are retained mass only. All such
            effects on phase behavior and rates remain unmodeled.
          </p>
        </section>
        <section id="ingredient-notes" className="panel prose sheet">
          <SectionTitle icon="oils">Ingredient grades & origin</SectionTitle>
          <p>
            Check the exact salt form, assay and water content. For glycerol or
            sorbitol, use the as-received fraction of an identified
            ingredient/water mixture; dry-basis assay and total syrup solids are
            not substitutes. Mixed-polyol syrups, crude glycerol, unknown
            impurities and sorbitan esters are excluded. Sorbitol retention is
            an accounting assumption, not a foam or drying-rate prediction.
          </p>
          <p>
            Pre-made citrate supports only pure trisodium salt, anhydrous or
            dihydrate. Other citrate salts, hydrates and solutions need separate
            accounting. Dry sodium gluconate excludes gluconic acid, lactone and
            solutions. Citric acid is assumed fully neutralized before oil
            reaction; acid compensation preserves the oil discount.
          </p>
          <p>
            Kaolin and colloidal oatmeal powders are carried as nominal retained
            mass. Powder moisture, extra dispersion water and oat reactions are
            not resolved; actual alkali demand and skin effects are unknown.
            Free fatty acids, waxes, phytate preparations and antioxidant blends
            remain research comparators. Their grades and reaction products
            cannot be represented by the triglyceride or neutral-additive
            inputs. The generic retained-additive field is not a fragrance
            input; exclude fragrances, essential oils, volatile materials, milk,
            oils, acids and unknown or reactive mixtures. Retention by mass
            supplies no performance or shelf-life prediction.
          </p>
          <EvidenceLinks
            ids={[
              "jecfacitrate2002",
              "spectrumgluconate2021",
              "jecfaglycerol2004",
              "cirpolyols2020",
              "ioifattyacids",
              "jecfawaxes2005",
            ]}
          />
          <h3>Origin & processing labels</h3>
          <p>
            “Naturally sourced” identifies biological oil feedstock; it does not
            guarantee cold pressing or an unrefined product. “Naturally derived”
            describes a typical conversion from natural feedstock. “Synthetic /
            manufactured” identifies deliberate synthesis, even when part of the
            feedstock is renewable. “Route dependent” leaves the origin
            unresolved until the supplier documents it.
          </p>
          <p>
            The processing bands describe extraction, refining, conversion or
            several synthesis stages. Oil refining can include chemical
            treatment without changing the main triglyceride identity. The
            numbered route chips show the stages summarized here, not a measured
            factory operation count. None is an ISO assessment, naturalness
            percentage, energy estimate or environmental ranking.
          </p>
          <p>
            Fractionated oils, isolated fatty acids and synthetic detergents
            need distinct ingredient models. A syndet is not simply another oil
            with a SAP value; its manufacturing route and finished formulation
            differ. “Natural” origin alone does not predict mildness.
          </p>
          <p>
            Soybean, sesame and grapeseed references support comparisons within
            the current triglyceride model. For a later soap-versus-syndet
            study, compare complete formulations using matched washing,
            water-hardness and measurement conditions. Do not put a syndet into
            the oil calculator.
          </p>
          <p>
            <External href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8954092/">
              Soap and syndet review
            </External>{" "}
            · The Research library records its scope and limitations.
          </p>
        </section>
      </div>
    </>
  );
}
