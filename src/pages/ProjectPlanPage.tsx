import SectionTitle from "../shared/SectionTitle";
export default function ProjectPlanPage() {
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Development status</h1>
          <p>Current scope, validation needs, and planned model extensions.</p>
        </div>
      </div>
      <div className="plan-list">
        {[
          [
            "01",
            "Build an auditable evidence base",
            "Curate primary sources and ingredient specifications. Record access level, experimental conditions, findings and limitations. Keep study-specific results separate from universal chemistry.",
            "Included in this preview",
          ],
          [
            "02",
            "Establish the chemical bookkeeping",
            "Track oil SAP ranges, NaOH purity, discount, acid neutralization, water and product inventories. Check conservation and limiting reactants independently.",
            "Included in this preview",
          ],
          [
            "03",
            "Provide experiment tools",
            "Provide recipe editing, oil reference data, reaction/drying scenarios, baseline comparisons, randomized experiment plans and separate physical/analytical measurement records.",
            "Included in this preview",
          ],
          [
            "04",
            "Calibrate with real batches",
            "Collect repeated mass and temperature traces, supplier lot data, free-alkali/acid analyses and controlled physical tests. Fit parameters and reserve independent batches for validation.",
            "Next: measured batch data",
          ],
          [
            "05",
            "Expand where the evidence allows",
            "Add measured fatty-acid distributions, humidity/geometry response, quality models and KOH or mixed-alkali chemistry only with suitable data. Prepare public hosting, accessibility and privacy reviews while keeping records browser-local.",
            "Later / dependent on validation",
          ],
        ].map(([n, title, body, status]) => (
          <section className="panel plan-step" key={n}>
            <span className="plan-number">{n}</span>
            <div>
              <span className="plan-status">{status}</span>
              <h2>{title}</h2>
              <p>{body}</p>
            </div>
          </section>
        ))}
      </div>
      <section className="panel prose sheet">
        <SectionTitle icon="planner">First controlled experiment</SectionTitle>
        <p>
          Choose a fragrance-free reference blend. Record lot SAP/acid values
          and alkali purity, actual masses, temperature over time, mixing, mold
          dimensions, humidity, airflow and unmolding. Repeat independent
          batches and change one factor at a time before moving to a blocked
          factorial study.
        </p>
        <p>
          Log whole-batch mass daily at first, then twice weekly. Account for
          handling losses. Pair drying with standardized hardness and
          dissolution measurements. Use validated analytical methods for free
          alkali and moisture; pH or visual trace alone do not establish
          conversion.
        </p>
        <p>
          Keep kinetics and drying calibration separate. Check parameter
          identifiability, residuals and held-out batches before labeling any
          output a validated prediction.
        </p>
        <p className="caption">
          The full development plan, equations, research log and validation
          notes are included in the repository’s docs folder. Confirmed scope:
          browser-local research for fragrance-free NaOH cold/hot process bars,
          coconut/olive/lard/tallow plus alternative oils, metric units and
          portable backups. Soapbook is intended as free, open-source software
          for public use; scientific validation remains an active milestone.
        </p>
      </section>
    </>
  );
}
