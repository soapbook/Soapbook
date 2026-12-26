import ReferenceLink from "../shared/ReferenceLink";
import WorkspaceIcon from "../shared/WorkspaceIcon";
import SectionTitle from "../shared/SectionTitle";
import type { Page } from "../app/navigation";
import EvidenceLinks from "../shared/EvidenceLinks";
import { External, Note } from "../shared/ui";
import type { ReactNode } from "react";

const chapters = [
  { id: "start", icon: "workbench", label: "Start a recipe" },
  { id: "compare", icon: "comparison", label: "Compare formulations" },
  { id: "read", icon: "composition", label: "Read the results" },
  { id: "experiment", icon: "measure", label: "Plan and measure" },
  { id: "heating", icon: "heat", label: "Heating and cost" },
  { id: "records", icon: "notebook", label: "Keep records" },
  { id: "terms", icon: "manual", label: "Definitions" },
  { id: "sources", icon: "research", label: "Use the research" },
] as const;

function OpenPage({
  page,
  onNavigate,
  children,
}: {
  page: Page;
  onNavigate: (page: Page) => void;
  children: ReactNode;
}) {
  return (
    <button
      className="text-button manual-page-link"
      onClick={() => onNavigate(page)}
    >
      <WorkspaceIcon name={page} size={18} />
      {children} ↗
    </button>
  );
}

export default function ManualPage({
  onNavigate,
}: {
  onNavigate: (page: Page) => void;
}) {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">SOAPBOOK / MANUAL</span>
          <h1>Using the workbench</h1>
          <p>A guide to recipes, comparisons and batch records.</p>
        </div>
      </div>
      <div className="manual-learning-link">
        <WorkspaceIcon name="learn" size={22} />
        <div>
          <strong>New to the hobby?</strong>
          <p>
            Try five short lessons and a practice recipe before using all the
            workbench controls.
          </p>
        </div>
        <ReferenceLink page="learn" className="button secondary">
          Start here <WorkspaceIcon name="learn" size={17} />
        </ReferenceLink>
      </div>
      <nav
        className="manual-contents panel hemmed"
        aria-label="Manual contents"
      >
        <strong>Contents</strong>
        <div>
          {chapters.map((chapter) => (
            <a key={chapter.id} href={`#manual-${chapter.id}`}>
              <WorkspaceIcon name={chapter.icon} size={18} />
              {chapter.label}
            </a>
          ))}
        </div>
      </nav>
      <div className="manual-chapters">
        <section className="panel prose manual-chapter sheet">
          <span className="eyebrow">01 / INPUTS</span>
          <SectionTitle id="manual-start" icon="workbench">
            Start a recipe
          </SectionTitle>
          <ol>
            <li>
              In <strong>Oils &amp; alkali</strong>, enter weighed oil masses.
              Choose the oils and check their supplier data. The blend strip
              lets you adjust shares without changing the total oil weight.
            </li>
            <li>
              Check your lye purity, then set lye discount and solution
              concentration. These control the calculated lye and water amounts.
            </li>
            <li>
              In <strong>Process</strong>, choose cold or hot process and enter
              the conditions. Add supported ingredients in{" "}
              <strong>Additives</strong> when needed: open an ingredient to set
              its amount, form or concentration. Amounts stay visible when
              closed; set an amount to 0 to remove it. Review warnings before
              saving a recipe or recording a batch.
            </li>
          </ol>
          <Note tone="warning">
            Sodium hydroxide is corrosive, releases heat when mixed with water,
            and can burn eyes and skin. Read the supplier&apos;s safety data
            sheet before handling it. Use eye and skin protection specified by
            that sheet. Avoid breathing dust or mist and use ventilation
            appropriate for the product. Add NaOH slowly to water while
            stirring, and never add water to solid NaOH. Use compatible
            equipment; NaOH attacks aluminum, tin and zinc. Keep running water
            immediately available. If dry NaOH contacts skin, dust it off
            immediately, then flush with plenty of water. For lye solution on
            skin or clothing, flush at once and remove contaminated clothing
            while flushing. Get medical help promptly for skin exposure; eye
            contact needs immediate irrigation and medical help, and swallowing
            needs immediate medical attention. This manual is not a complete
            handling procedure.
            <EvidenceLinks ids={["nioshnaoh"]} />
          </Note>
          <p>
            The oil references are category ranges, not certificates for an
            individual container. A calculated 5% lye discount is an alkali
            reduction, not a measured 5% residual oil fraction.
          </p>
          <EvidenceLinks
            ids={["codex210", "codex33", "codex211", "vidal2018"]}
          />
          <details className="manual-input-details">
            <summary>
              Oil values, lye settings and additional ingredients
            </summary>
            <p>
              Replace an oil’s reference SAP midpoint with a documented lot
              value when you have one. Lye solution concentration is active NaOH
              mass divided by active NaOH plus added water, by mass. Reagent
              purity determines active NaOH; impurity mass and water in other
              ingredient solutions are outside that ratio. Manual lye mode
              overrides the calculated reagent mass.
            </p>
            <h3>Ingredient origin and additional inputs</h3>
            <p>
              Ingredient data separates feedstock origin from typical
              processing. Naturally sourced oils can be refined; chemically made
              surfactants can contain renewable feedstock. Route labels are
              research descriptors, not certification or evidence of safety,
              mildness or environmental advantage. Keep supplier/lot and process
              declarations in recipe or batch notes.
            </p>
            <p>
              In Additives, enter added glycerol solution mass and its
              as-received glycerol percentage. The remainder is assumed water; a
              dry-basis assay does not establish that percentage. Use identified
              refined material rather than a crude stream. Pre-made trisodium
              citrate needs its anhydrous/dihydrate form selected and consumes
              no acid-compensation NaOH. Do not enter other citrate salts or
              unspecified solutions there. Carrier and crystal water join the
              uncalibrated drying pool; no performance bonus is assigned.
            </p>
            <p>
              Dry sodium gluconate is retained as mass without extra NaOH
              demand. Verify grade and moisture; gluconic acid, lactone and
              solutions do not fit this field. The planner supports pre-made
              citrate and dry gluconate dose trials, including zero-dose
              controls. Record wash-water hardness, pH and protocol; trial
              levels are examples, not recommended doses or predicted
              performance.
            </p>
            <p>
              Sorbitol accepts assumed pure powder or an identified
              sorbitol/water solution. Enter purchased mass and as-received
              sorbitol percentage; the remainder is water. Total solids in a
              mixed-polyol syrup are not a sorbitol assay. Planner doses use
              purchased material as % of oils; keep concentration fixed and
              record carrier water as a coupled change.
            </p>
            <p>
              Kaolin and colloidal oatmeal can be entered as as-weighed powders.
              Their full masses are nominally retained; moisture, extra
              dispersion water and oat reactions are not modeled. The calculated
              lye does not include possible oat alkali demand. Record grade and
              lot, and do not infer skin benefits or stability from these
              inputs.
            </p>
            <p>
              The generic neutral-additive field is a retained-mass placeholder
              for an identified, nonvolatile material known not to react with
              alkali. It is not for fragrance or essential oils, volatile
              materials, acids, milk, or ingredients with unknown chemistry.
            </p>
            <p>
              The ingredient catalog also includes free fatty acids, waxes,
              sodium phytate, tocopherols and BHT as reference comparators.
              Filter by family, origin and support. Keep complete comparator
              formulas and methods in study notes; each card explains the
              accounting needed before specialized formulation support.
            </p>
            <p>
              SLS and SCI are reference-only synthetic surfactants. They have no
              triglyceride SAP slot; mixed grades can contain reactive free
              acids. For a soap/syndet study, retain the complete comparator
              formula in project or batch notes and use matched washing
              conditions. Tetrasodium EDTA is also a reference comparator: salt
              form, hydrate and solution strength need explicit accounting
              before support.
            </p>
            <EvidenceLinks
              ids={[
                "jecfaglycerol2004",
                "jecfacitrate2002",
                "cirglycerin2015",
                "iso16128",
                "spectrumgluconate2021",
                "chelation2020",
                "cirpolyols2020",
                "ioifattyacids",
                "jecfawaxes2005",
              ]}
            />
            <OpenPage page="oils" onNavigate={onNavigate}>
              Open ingredient data
            </OpenPage>
          </details>
          <OpenPage page="workbench" onNavigate={onNavigate}>
            Open workbench
          </OpenPage>
        </section>

        <section className="panel prose manual-chapter sheet">
          <span className="eyebrow">02 / COMPARISON</span>
          <SectionTitle id="manual-compare" icon="comparison">
            Compare formulations
          </SectionTitle>
          <p>
            Pin the current workbench recipe as a baseline, then change one
            input. The results show the difference in theoretical ingredients
            and inventories. Save a formulation to the recipe library to keep an
            independent copy. The five built-in examples are starting points;
            copying one does not overwrite your current recipe.
          </p>
          <p>
            Library comparisons use each recipe&apos;s actual batch size. Check
            oil percentages when comparing blends of different sizes, and
            compare matched process settings when interpreting a single oil
            substitution. A different SAP value changes calculated alkali and
            water as well as the oil name.
          </p>
          <p>
            The CSV button beside the timeline exports the selected Making or
            Curing grid. When comparing, it includes both recipes with names,
            current/baseline labels and elapsed hours and days. These are
            scenario inventories, not recorded measurements.
          </p>
          <EvidenceLinks ids={["antonic2021", "codex211", "stanescu2025"]} />
          <OpenPage page="recipes" onNavigate={onNavigate}>
            Open recipe library
          </OpenPage>
        </section>

        <section className="panel prose manual-chapter sheet">
          <span className="eyebrow">03 / INTERPRETATION</span>
          <SectionTitle id="manual-read" icon="composition">
            Read the results
          </SectionTitle>
          <div className="manual-distinction">
            <div>
              <strong>Calculated inventory</strong>
              <p>
                A bookkeeping estimate from masses, SAP and limiting alkali.
                Residual oil is reported as an equivalent mass, without naming
                which molecules remain.
              </p>
            </div>
            <div>
              <strong>Making and curing curves</strong>
              <p>
                Adjustable scenarios. Their default reaction rate, temperature
                path, drying half-life and water floor were not fitted to your
                batches. The shaded rate range is sensitivity, not confidence.
              </p>
            </div>
            <div>
              <strong>Measured observation</strong>
              <p>
                A recorded batch or sample result with a stated method. A fitted
                drying half-life describes the entered mass readings; it does
                not validate reaction completion.
              </p>
            </div>
            <ReferenceLink page="glossary" className="button secondary">
              Glossary
            </ReferenceLink>
          </div>
          <p>
            A lower bar mass does not establish more complete saponification,
            greater hardness or readiness for use. Soap phase structure and
            humidity can affect water retention; those effects are not a
            universal cure clock.
          </p>
          <EvidenceLinks
            ids={["vidal2018", "demul2000", "faruk2021", "joshi2026"]}
          />
          <OpenPage page="model" onNavigate={onNavigate}>
            Read model assumptions
          </OpenPage>
        </section>

        <section className="panel prose manual-chapter sheet">
          <span className="eyebrow">04 / EXPERIMENTS</span>
          <SectionTitle id="manual-experiment" icon="measure">
            Plan and measure
          </SectionTitle>
          <ol>
            <li>
              Choose one factor in the planner and keep oil lots, batch scale,
              mixing, mold, conditioning and measurement method fixed where
              possible. Save each run as its own notebook batch. Bars from one
              batch are subsamples, not independent production repeats. Choose a
              project for all runs before saving, then Open saved batches to
              begin recording results.
            </li>
            <li>
              Choose a common start time and reweigh the same whole batch at
              each age. Comparing different pieces across days cannot show how
              much an individual piece gained or lost. Log humidity and handling
              losses. A separate sample&apos;s oven loss may include material
              other than water.
            </li>
            <li>
              For physical or chemical tests, record sample ID, day, method and
              conditions. Keep force at fixed penetration separate from
              indentation depth under fixed load. State wash-water hardness for
              foam or dissolution comparisons.
            </li>
          </ol>
          <h3>Compare runs in a study</h3>
          <p>
            Select a study in the notebook. Use Record masses to enter a
            whole-batch mass for each run weighed at the same age since mixing.
            Leave unweighed runs blank. Compare runs uses the whole selected
            study, even when search or project filters hide some batches.
          </p>
          <p>
            Choose Mass (g) for one day or Change (%) for two days. For example,
            a batch weighing 700 g on day 1 and 665 g on day 7 changed by −5%.
            Repeated weighings on one day are averaged within the batch. Only
            batches measured on both days contribute to change. Check the
            counts, especially when different runs are missing at different
            levels.
          </p>
          <p>
            Circles show runs, the line spans the observed range, and the
            vertical mark shows the mean at each planned level. Overlapping
            points can look like one run. Readings by run lists the values and
            blocks. Export runs CSV includes every run, with blanks for missing
            masses. Review handling losses and block differences before
            interpreting a pattern.
          </p>
          <h3>Compare drying readings</h3>
          <p>
            In the notebook, search by batch name or planned factor and select a
            batch. Add whole-batch readings to see them against its saved recipe
            scenario. Fit drying half-life adds a dashed fitted curve. Select a
            dot or use Inspect a reading with the keyboard to see the measured
            mass, scenario masses and differences at that exact day. Both curves
            retain the assumed initial mass and water floor; agreement with
            readings does not establish cure completion.
          </p>
          <p>
            Free caustic alkali, total alkali, pH and total fatty matter are
            different endpoints. ISO 456&apos;s public preview also warns that
            sample preparation can affect a free-caustic result. Use an
            applicable complete laboratory method and record its reporting
            basis; the app does not assign a pass/fail threshold.
          </p>
          <h3>Conditioning and mechanical tests</h3>
          <p>
            Log temperature and relative humidity near the samples, their
            dimensions, exposed faces, airflow and conditioning time. A humidity
            reference solution needs stable temperature, saturation and time to
            equilibrate; verify the chamber with a suitable sensor. Changing
            conditions or moisture uptake cannot be represented by the current
            monotonic drying curve.
          </p>
          <p>
            For penetration force, define probe diameter, speed and target
            depth; for indentation, define load and dwell time. The force field
            records N at the stated depth. A peak over the whole trace and work
            in J describe different responses. Cutting, friction, peak force and
            penetration work have no dedicated notebook metric; retain those
            results with their units in batch notes. Keep individual readings
            and independent batch IDs for later analysis.
          </p>
          <EvidenceLinks
            ids={[
              "ezaki1957",
              "nurturehandmadecure",
              "greenspan1977",
              "lusiak2024",
              "iso456",
              "iso685",
              "zayed2024",
              "takada2023",
            ]}
          />
          <OpenPage page="planner" onNavigate={onNavigate}>
            Open experiment planner
          </OpenPage>
          <OpenPage page="notebook" onNavigate={onNavigate}>
            Open notebook
          </OpenPage>
        </section>

        <section className="panel prose manual-chapter sheet">
          <span className="eyebrow">05 / ENERGY</span>
          <SectionTitle id="manual-heating" icon="heat">
            Heating and cost
          </SectionTitle>
          <p>
            Enter delivered prices per kg and local energy rates. Blank means
            unknown; zero means a known zero charge. The known subtotal is
            incomplete until all needed prices, cleaning/bath volumes and energy
            readings are entered. Setups represent alternatives for one batch.
          </p>
          <p>
            A metered value is purchased input energy. A rated scenario uses
            nameplate watts, duration and on-fraction. The repeating-cycle
            option also needs a cycle length and starting on/off state; it
            counts partial cycles exactly. Neither approach computes heat
            transferred into the soap or changes the reaction curve. For
            experiments, record wall power and batch temperature together.
          </p>
          <EvidenceLinks
            ids={["karunanithy2016", "cabezagil2020", "frontier2020"]}
          />
          <details>
            <summary>Heating research & setup details</summary>
            <p>
              Start with your steel pot on an electric burner. Keep oil mass,
              recipe, starting temperature, stirring and target temperature
              fixed. Change one factor—source, lid, pot base or bath—and repeat
              independent runs. Log temperatures during heat-up and after
              switching off to compare overshoot and retained heat. We do not
              infer reaction speed from heater type.
            </p>
            <p>
              Check induction compatibility for the actual pot base; “steel”
              alone is not a specification. Gas introduces flame-to-pot and room
              losses; an electric element and pot can retain heat after
              switching off. A bath adds water and vessel mass, so its energy
              cost needs its own measurement.
            </p>
            <p>
              <External href="https://frontierfstc.com/cecplug/Induction_Cooktop_Analysis_Report.pdf">
                Frontier Energy cooktop tests
              </External>{" "}
              compare controlled cooking loads; their efficiencies are not
              calibration data for viscous soap.{" "}
              <External href="https://www.energy.gov/articles/making-switch-induction-stoves-or-cooktops">
                DOE cookware guidance
              </External>{" "}
              and{" "}
              <External href="https://www.eia.gov/energyexplained/units-and-calculators/">
                EIA energy units
              </External>{" "}
              inform the setup notes and conversions. Research library entries
              discuss access and limits.
            </p>
          </details>
          <OpenPage page="costs" onNavigate={onNavigate}>
            Open costs &amp; heating
          </OpenPage>
        </section>

        <section className="panel prose manual-chapter sheet">
          <span className="eyebrow">06 / RECORDS</span>
          <SectionTitle id="manual-records" icon="notebook">
            Keep the evidence with the recipe
          </SectionTitle>
          <p>
            Workbench recipes, saved formulations, experiment snapshots,
            observations, costs and preferences are stored in this browser for
            this origin. An origin is the protocol, hostname and port. Export a
            JSON backup regularly and keep it private. Different origins use
            separate storage. Import prepares a safety-copy download before
            replacing the workspace. Check that the download completed. During
            recovery, one file keeps both new session records and the original
            unreadable text; that file can restore the session through Import
            backup.
          </p>
          <p>
            A saved experiment is a snapshot of its recipe at the time of
            saving. Later workbench edits do not rewrite that batch. A research
            export contains source appraisals, while a cost-study export
            contains dated worksheet inputs and results. Neither is a full
            workspace backup. Check exports for identifying names, notes,
            measurements and prices before sharing. If storage fails or another
            tab has saved newer data, export the current session before
            reloading.
          </p>
          <p>
            The notebook holds up to 100 batches. To free space, export a
            backup, select an unwanted batch and choose Delete batch. Confirming
            removes that snapshot, its notes and all its observations. Batch
            deletion cannot be undone in the app; other records are kept.
          </p>
          <OpenPage page="preferences" onNavigate={onNavigate}>
            Open preferences
          </OpenPage>
        </section>

        <section className="panel prose manual-chapter sheet">
          <span className="eyebrow">07 / TERMS</span>
          <SectionTitle id="manual-terms" icon="manual">
            Working definitions
          </SectionTitle>
          <p>
            Look up ingredient, chart and measurement terms in the searchable
            glossary.
          </p>
          <OpenPage page="glossary" onNavigate={onNavigate}>
            Open glossary
          </OpenPage>
          <EvidenceLinks
            ids={["codex210", "iso456", "iso685", "dastidar2023"]}
          />
        </section>

        <section className="panel prose manual-chapter sheet">
          <span className="eyebrow">08 / EVIDENCE</span>
          <SectionTitle id="manual-sources" icon="research">
            Use the research library
          </SectionTitle>
          <p>
            Search across citations and appraisals with an author, DOI, year or
            finding; separate words can match different fields. Narrow by topic,
            study set or model use, then sort by year or title. Study sets
            connect sources to specific research decisions. On small screens,
            More filters opens study set, model use and sorting. Browsing
            settings stay in this tab after reload; Clear filters keeps your
            chosen sort order.
          </p>
          <p>
            Skim the reported finding and actual access scope on each card, then
            open Methods, limitations & interpretation to review the study
            design and our analysis before using the result. A source marked{" "}
            <strong>Reference input</strong> supplies a defined value such as a
            SAP range. <strong>Context only</strong>
            frames a question but supplies no model coefficient. A
            <strong> calibration candidate</strong> needs local data and
            independent validation. <strong>Do not transfer</strong> flags an
            unresolved measurement, unit or applicability problem.
          </p>
          <p>
            Abstract-level appraisals cannot establish unreported methods or
            effect sizes. Source access is separate from permission to republish
            figures or text. The site links papers and provides original
            commentary; it does not distribute the papers.
          </p>
          <OpenPage page="research" onNavigate={onNavigate}>
            Open research library
          </OpenPage>
          <OpenPage page="about" onNavigate={onNavigate}>
            Read licensing notes
          </OpenPage>
        </section>
      </div>
    </>
  );
}
