import SectionTitle from "./SectionTitle";
import { External } from "./ui";
import EvidenceLinks from "./EvidenceLinks";
export default function MeasurementGuide() {
  return (
    <section className="panel measurement-guide hemmed">
      <div className="panel-heading">
        <SectionTitle icon="measure">Measurement guidance</SectionTitle>
        <span className="tag">Planning reference</span>
      </div>
      <p>
        Define the method before comparing batches. These are planning
        suggestions; they are not validated laboratory methods or product
        acceptance criteria.
      </p>
      <div
        className="table-scroll"
        role="region"
        aria-label="Measurement guidance table"
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              <th>Question</th>
              <th>Record</th>
              <th>Keep consistent / interpretation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>How is the batch drying?</td>
              <td>
                Whole-batch mass at unmolding, then days 3, 7, 14, 21, 28 and
                42.
              </td>
              <td>
                Reweigh the same material on the same balance. Comparing
                different pieces across days cannot establish a mass gain.
                Record sample geometry, airflow, temperature and humidity near
                the samples. Account for handling and sampling losses. Moisture
                uptake may fall outside the drying scenario.
              </td>
            </tr>
            <tr>
              <td>Is the bar harder?</td>
              <td>
                Depth in mm under fixed load, or force in N at fixed
                penetration; cure age and sample ID.
              </td>
              <td>
                Same probe diameter, sample dimensions, conditioning,
                temperature and measurement sites. For a fixed-load test, also
                fix load and dwell time. Lower penetration means greater
                resistance under that particular test, not a universal hardness
                rating. For a force test, fix depth and speed. Record individual
                forces in newtons at that depth. Keep peak force over the
                stroke, cutting force, penetration work and impression diameter
                in notes with their units. Verify any instrument reading labeled
                g before conversion.
              </td>
            </tr>
            <tr>
              <td>How much is lost during analytical drying?</td>
              <td>
                Loss on drying as % of initial sample mass, with temperature,
                duration and endpoint.
              </td>
              <td>
                Distinguish oven loss from water-specific analysis and
                whole-batch evaporation. Record humidity and conditioning.
                Destructive sampling must not silently reduce the batch used for
                fitting.
              </td>
            </tr>
            <tr>
              <td>Does an additive improve storage stability?</td>
              <td>
                Matched control, additive preparation/dose, storage conditions,
                color observations and laboratory oxidation results in batch
                notes.
              </td>
              <td>
                Antioxidant assay activity is not a shelf-life measurement.
                Accelerated color change needs real-time validation; neither
                establishes microbial preservation.
              </td>
            </tr>
            <tr>
              <td>How does it behave during use?</td>
              <td>Foam volume and mass loss under a fixed wash test.</td>
              <td>
                Same soap dose, water volume, hardness, temperature, agitation
                and reading time. For mass loss, dry/condition samples
                consistently before and after. Declare the denominator and
                wash-cycle count.
              </td>
            </tr>
            <tr>
              <td>Is there free caustic alkali?</td>
              <td>
                Analytical result as mass % NaOH or % Na₂O equivalent;
                laboratory/method and reporting basis.
              </td>
              <td>
                pH is a separate solution measurement. Record dilution,
                temperature and meter calibration; do not use pH alone as a
                free-alkali assay. Keep results reported as KOH in notes. Do not
                enter them as NaOH or Na₂O equivalents.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="caption">
        Research informing these additions:{" "}
        <EvidenceLinks
          ids={[
            "ezaki1957",
            "nurturehandmadecure",
            "greenspan1977",
            "lusiak2024",
            "antonic2021",
            "faruk2021",
            "zayed2024",
            "adigun2019",
            "glevitzky2026",
          ]}
        />
      </p>
      <p className="caption">
        Method references:{" "}
        <External href="https://www.iso.org/standard/4478.html">
          ISO 456: free caustic alkali
        </External>{" "}
        ·{" "}
        <External href="https://www.iso.org/standard/69675.html">
          ISO 685: total alkali and total fatty matter
        </External>
        . Catalog scopes reviewed; full procedures were not obtained. Total
        fatty matter is distinct from the model’s sodium-soap mass.
      </p>
      <p className="caption">
        Record individual bars as subsamples of their batch. Repeating a test on
        one batch estimates measurement/sample variation; independent batches
        are needed to assess production repeatability.{" "}
        <External href="https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm">
          NIST: randomized blocks
        </External>
      </p>
    </section>
  );
}
