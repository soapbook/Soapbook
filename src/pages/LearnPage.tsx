import { useEffect, useId } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { calculate, fmt } from "../domain/model";
import {
  defaultPractice,
  lessonFromFragment,
  practiceRecipe,
  practiceSchema,
} from "../domain/learning";
import type { PracticeSettings } from "../domain/learning";
import ReferenceLink, { Term } from "../shared/ReferenceLink";
import WorkspaceIcon from "../shared/WorkspaceIcon";
import IngredientName from "../shared/IngredientName";
import SoapReaction from "../shared/SoapReaction";
import EvidenceLinks from "../shared/EvidenceLinks";
import useTabState from "../shared/useTabState";
import { Note } from "../shared/ui";

const lessons = [
  {
    id: "basics",
    title: "What becomes soap?",
    hint: "The basic ingredients",
    icon: "oils",
  },
  {
    id: "recipe",
    title: "Try a practice recipe",
    hint: "Move a slider; see a change",
    icon: "workbench",
  },
  {
    id: "numbers",
    title: "Read the numbers",
    hint: "Amounts, curves and readings",
    icon: "composition",
  },
  {
    id: "record",
    title: "Keep a useful record",
    hint: "Recipe → batch → observations",
    icon: "notebook",
  },
  {
    id: "compare",
    title: "Compare one change",
    hint: "Pin a starting point",
    icon: "comparison",
  },
] as const;

export default function LearnPage({ fragment }: { fragment: string }) {
  const linked = lessonFromFragment(fragment);
  const lesson = linked ?? "basics";
  const [practice, setPractice] = useTabState(
    "learn.practice",
    defaultPractice,
    practiceSchema,
  );
  const [baseline, setBaseline] = useTabState<PracticeSettings | null>(
    "learn.baseline",
    null,
    practiceSchema.nullable(),
  );
  const index = lessons.findIndex((item) => item.id === lesson);
  const current = lessons[index];
  useEffect(() => {
    if (linked) {
      document
        .getElementById(`learn-${linked}`)
        ?.focus({ preventScroll: true });
    }
  }, [linked]);
  const calc = calculate(practiceRecipe(practice));
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Start here</h1>
          <p>
            Learn the basics, try a recipe, then make sense of your own records.
          </p>
        </div>
        <ReferenceLink page="manual" className="button secondary">
          <WorkspaceIcon name="manual" size={18} /> Full manual
        </ReferenceLink>
      </div>
      <div className="learning-layout">
        <nav className="learning-nav" aria-label="Beginner lessons">
          <span className="eyebrow">FIVE SHORT LESSONS</span>
          <ol>
            {lessons.map((item, n) => (
              <li key={item.id}>
                <ReferenceLink
                  page="learn"
                  fragment={`learn-${item.id}`}
                  current={item.id === lesson}
                >
                  <span className="learning-step" aria-hidden="true">
                    {n + 1}
                  </span>
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.hint}</small>
                  </span>
                </ReferenceLink>
              </li>
            ))}
          </ol>
          <p className="caption">
            Go at your own pace. Your practice settings stay in this tab.
          </p>
          <ReferenceLink page="glossary">
            <WorkspaceIcon name="glossary" size={17} /> Look up a word
          </ReferenceLink>
        </nav>
        <section
          className="panel sheet learning-lesson"
          aria-labelledby={`learn-${lesson}`}
        >
          <span className="eyebrow">{index + 1} OF 5 / LEARN BY TRYING</span>
          <h2 id={`learn-${lesson}`} tabIndex={-1}>
            <WorkspaceIcon name={current.icon} size={24} />
            {current.title}
          </h2>
          {lesson === "basics" && (
            <>
              <p>Soapmaking turns fats and lye into soap and glycerol.</p>
              <SoapReaction />
              <div className="learning-cards">
                <div>
                  <strong>Cold or hot process?</strong>
                  <p>
                    Both make soap through the same reaction. Hot process adds
                    heat during making. Neither name tells you when a particular
                    bar is ready.
                  </p>
                  <Term id="cold-process">Cold process</Term> ·{" "}
                  <Term id="hot-process">Hot process</Term>
                </div>
                <div>
                  <strong>Start with fewer variables</strong>
                  <p>
                    Explore the oils, lye and water first. Additives add
                    questions about grade, concentration and how to compare
                    results.
                  </p>
                  <ReferenceLink page="oils">
                    Explore ingredients →
                  </ReferenceLink>
                </div>
              </div>
              <Note tone="warning">
                <span>
                  <strong>Before handling NaOH:</strong> Read the supplier’s
                  safety data sheet. Wear the eye and skin protection it
                  specifies. Avoid breathing dust or mist and use ventilation
                  appropriate for the product. Add NaOH slowly to water while
                  stirring; never add water to solid NaOH. Use compatible
                  equipment: NaOH attacks aluminum, tin and zinc. Keep running
                  water immediately available. If dry NaOH contacts skin, dust
                  it off immediately, then flush with plenty of water. For lye
                  solution on skin or clothing, flush at once and remove
                  contaminated clothing while flushing. Get medical help
                  promptly for skin exposure; eye contact needs immediate
                  irrigation and medical help, and swallowing needs immediate
                  medical attention. This lesson is not a complete handling
                  procedure.
                  <EvidenceLinks ids={["nioshnaoh"]} />
                </span>
              </Note>
            </>
          )}
          {lesson === "recipe" && (
            <>
              <p>
                Try moving <strong>Coconut share</strong>. The oil total stays
                fixed, but the calculated lye changes because different oils
                need different amounts.
              </p>
              <Practice
                practice={practice}
                setPractice={setPractice}
                baseline={null}
              />
              <div className="learning-task">
                <WorkspaceIcon name="learn" />
                <div>
                  <strong>Try this</strong>
                  <p>
                    Double the oil total. Oil, lye and water amounts double
                    together. Then use Reset practice to start again.
                  </p>
                </div>
              </div>
            </>
          )}
          {lesson === "numbers" && (
            <>
              <p>
                Three kinds of information appear in Soapbook. They answer
                different questions.
              </p>
              <div className="learning-cards learning-result-kinds">
                <div>
                  <WorkspaceIcon name="composition" />
                  <strong>Calculated amounts</strong>
                  <p>
                    Your practice mix calls for{" "}
                    <strong>{fmt(calc.lye)} g NaOH</strong> and{" "}
                    <strong>{fmt(calc.water)} g added water</strong>, using
                    reference oil values and assumed 100% NaOH purity.
                  </p>
                  <p>Check actual ingredient data before making a recipe.</p>
                </div>
                <div>
                  <WorkspaceIcon name="timeline" />
                  <strong>Example curves</strong>
                  <p>
                    Adjustable sketches of reaction and drying over time. Their
                    starting settings have not been fitted to your batch.
                  </p>
                  <p>A curve is not a countdown to ready-to-use soap.</p>
                </div>
                <div>
                  <WorkspaceIcon name="measure" />
                  <strong>Your readings</strong>
                  <p>
                    Weights, dates and test results you record in the notebook.
                  </p>
                  <p>
                    A lighter bar shows mass loss; it does not prove hardness or
                    that all lye has reacted.
                  </p>
                </div>
              </div>
              <details className="learning-detail">
                <summary>Why doesn’t “5%” mean 5% leftover oil?</summary>
                <p>
                  A <Term id="lye-discount">lye discount</Term> reduces
                  calculated lye demand by that percentage. It is a recipe
                  setting, not a measurement of the finished bar. The oils’
                  actual properties and lye purity affect the result.
                </p>
              </details>
              <div className="learning-task">
                <WorkspaceIcon name="learn" />
                <div>
                  <strong>When reading a result, ask</strong>
                  <p>
                    Was this calculated from inputs, drawn from assumptions, or
                    measured from my batch?
                  </p>
                </div>
              </div>
              <ReferenceLink page="manual" fragment="manual-read">
                More about reading results →
              </ReferenceLink>
            </>
          )}
          {lesson === "record" && (
            <>
              <p>
                A recipe is your plan. A batch is one time you made it.
                Observations describe what happened afterward.
              </p>
              <ol className="learning-record-steps">
                <li>
                  <WorkspaceIcon name="recipes" />
                  <div>
                    <strong>Save a recipe</strong>
                    <p>
                      In the workbench, use Save & open library to keep a
                      formulation you can return to.
                    </p>
                  </div>
                </li>
                <li>
                  <WorkspaceIcon name="notebook" />
                  <div>
                    <strong>Record each batch</strong>
                    <p>
                      Use Record & open notebook when you make that recipe. Give
                      it a date and name; note ingredient lots and changes
                      during making. Later recipe edits leave the batch’s saved
                      recipe intact.
                    </p>
                  </div>
                </li>
                <li>
                  <WorkspaceIcon name="measure" />
                  <div>
                    <strong>Add repeatable readings</strong>
                    <p>
                      Use the notebook to log dates, mass and conditions. Weigh
                      the same defined batch on the same scale; note trimming or
                      removed samples. Keep sample tests separate from
                      whole-batch mass.
                    </p>
                  </div>
                </li>
              </ol>
              <div className="learning-task">
                <WorkspaceIcon name="learn" />
                <div>
                  <strong>A useful first question</strong>
                  <p>
                    “How did this batch’s mass change?” is easier to answer than
                    “Is this soap better?” Record humidity and temperature
                    alongside readings when possible.
                  </p>
                </div>
              </div>
              <Note>
                <span>
                  <strong>Keep a backup.</strong> Records live in this browser
                  for this site address. Use Export backup in the header to keep
                  a copy.
                </span>
              </Note>
              <div className="learning-links">
                <ReferenceLink page="notebook">Open notebook →</ReferenceLink>
                <ReferenceLink page="manual" fragment="manual-experiment">
                  Measurement guide →
                </ReferenceLink>
              </div>
            </>
          )}
          {lesson === "compare" && (
            <>
              <p>
                Pin a practice starting point, then change{" "}
                <strong>one slider</strong>. Look at the difference before
                adding another change.
              </p>
              <div className="learning-pin-actions">
                <button
                  className="button secondary"
                  onClick={() => setBaseline({ ...practice })}
                >
                  <WorkspaceIcon name="comparison" size={18} />
                  {baseline
                    ? "Replace practice baseline"
                    : "Pin practice baseline"}
                </button>
                {baseline && (
                  <button
                    className="text-button"
                    onClick={() => setBaseline(null)}
                  >
                    Clear practice baseline
                  </button>
                )}
              </div>
              <Practice
                practice={practice}
                setPractice={setPractice}
                baseline={baseline}
              />
              <div className="learning-task">
                <WorkspaceIcon name="learn" />
                <div>
                  <strong>Try a water-only change</strong>
                  <p>
                    Increase solution concentration. The lye amount stays the
                    same while added water decreases. This is a calculated
                    difference; the app does not predict a harder or
                    faster-curing bar from it.
                  </p>
                </div>
              </div>
              <p>
                For a real comparison, use Pin baseline in the workbench. Keep
                other inputs and measurement conditions alike, and record each
                batch separately.
              </p>
              <div className="learning-links">
                <ReferenceLink page="workbench" className="button primary">
                  <WorkspaceIcon name="workbench" size={18} />
                  Open your workbench
                </ReferenceLink>
                <ReferenceLink page="manual" fragment="manual-compare">
                  Comparison guide →
                </ReferenceLink>
              </div>
            </>
          )}
          <nav className="learning-pagination" aria-label="Lesson navigation">
            {index > 0 ? (
              <ReferenceLink
                page="learn"
                fragment={`learn-${lessons[index - 1].id}`}
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Previous lesson
              </ReferenceLink>
            ) : (
              <span />
            )}
            {index < lessons.length - 1 && (
              <ReferenceLink
                page="learn"
                fragment={`learn-${lessons[index + 1].id}`}
              >
                Next: {lessons[index + 1].title}
                <ArrowRight size={16} aria-hidden="true" />
              </ReferenceLink>
            )}
          </nav>
        </section>
      </div>
    </>
  );
}

function Practice({
  practice,
  setPractice,
  baseline,
}: {
  practice: PracticeSettings;
  setPractice: (settings: PracticeSettings) => void;
  baseline: PracticeSettings | null;
}) {
  const id = useId();
  const calc = calculate(practiceRecipe(practice));
  const base = baseline ? calculate(practiceRecipe(baseline)) : null;
  const controls = [
    {
      key: "oilMass",
      label: "Oil total",
      unit: "g",
      min: 100,
      max: 1000,
      step: 50,
      help: "Amount of oils before lye or water.",
    },
    {
      key: "coconutPercent",
      label: "Coconut share",
      unit: "%",
      min: 0,
      max: 40,
      step: 1,
      help: "The rest is olive oil. Changing oils changes lye demand.",
    },
    {
      key: "discount",
      label: "Lye discount",
      unit: "%",
      min: 0,
      max: 10,
      step: 1,
      help: "Reduces the calculated lye amount.",
    },
    {
      key: "concentration",
      label: "Solution concentration",
      unit: "%",
      min: 25,
      max: 40,
      step: 1,
      help: "Higher means less added water for the same lye amount.",
    },
  ] as const;
  const rows = [
    { label: "Oils", value: calc.totalOil, base: base?.totalOil },
    { label: "NaOH reagent", value: calc.lye, base: base?.lye },
    { label: "Added water", value: calc.water, base: base?.water },
  ];
  return (
    <div className="learning-practice">
      <div className="learning-practice-heading">
        <strong>Practice only</strong>
        <button
          className="text-button"
          onClick={() => setPractice({ ...defaultPractice })}
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset practice
        </button>
      </div>
      <p className="caption">
        Separate from your recipes and records. An illustrative mix, not a
        tested recipe. Assumes 100% NaOH purity and reference oil values. Slider
        ranges are for learning.
      </p>
      <div className="learning-controls">
        {controls.map((control) => (
          <div className="learning-control" key={control.key}>
            <label htmlFor={`${id}-${control.key}`}>
              {control.label}
              <output htmlFor={`${id}-${control.key}`}>
                {fmt(practice[control.key], 0)} {control.unit}
              </output>
            </label>
            <input
              id={`${id}-${control.key}`}
              type="range"
              style={
                {
                  "--range-progress": `${((practice[control.key] - control.min) / (control.max - control.min)) * 100}%`,
                } as React.CSSProperties
              }
              min={control.min}
              max={control.max}
              step={control.step}
              value={practice[control.key]}
              aria-label={control.label}
              aria-valuetext={`${fmt(practice[control.key], 0)} ${control.unit}`}
              aria-describedby={`${id}-${control.key}-help`}
              onChange={(event) =>
                setPractice({
                  ...practice,
                  [control.key]: Number(event.target.value),
                })
              }
            />
            <small id={`${id}-${control.key}-help`}>{control.help}</small>
          </div>
        ))}
      </div>
      <div
        className="learning-blend"
        aria-label={`Oil blend: ${100 - practice.coconutPercent}% olive oil, ${practice.coconutPercent}% coconut oil`}
      >
        <div aria-hidden="true">
          <span
            style={{
              width: `${100 - practice.coconutPercent}%`,
              background: "var(--oil-olive)",
            }}
          />
          <span
            style={{
              width: `${practice.coconutPercent}%`,
              background: "var(--oil-coconut)",
            }}
          />
        </div>
        <span>
          <IngredientName id="olive" /> {100 - practice.coconutPercent}%
        </span>
        <span>
          <IngredientName id="coconut" /> {practice.coconutPercent}%
        </span>
      </div>
      <div
        className="learning-table-wrap"
        role="region"
        aria-label="Practice ingredient amounts"
        tabIndex={0}
      >
        <table className="learning-amounts">
          <caption>
            {base
              ? "Calculated amounts compared with your practice baseline"
              : "Calculated amounts"}
          </caption>
          <thead>
            <tr>
              <th scope="col">Ingredient</th>
              <th scope="col">Current / g</th>
              {base && (
                <>
                  <th scope="col">Baseline / g</th>
                  <th scope="col">Change / g</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{fmt(row.value)}</td>
                {base && (
                  <>
                    <td>{fmt(row.base!)}</td>
                    <td>
                      {row.value - row.base! > 0.05 ? "+" : ""}
                      {fmt(
                        Math.abs(row.value - row.base!) < 0.05
                          ? 0
                          : row.value - row.base!,
                      )}
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="caption" role="status">
        Calculated starting batch: {fmt(calc.initialMass)} g
        {base ? ` · Change: ${fmt(calc.initialMass - base.initialMass)} g` : ""}
        .
      </p>
      {baseline && (
        <p className="caption">
          Baseline: {fmt(baseline.oilMass, 0)} g oils ·{" "}
          {baseline.coconutPercent}% coconut · {baseline.discount}% discount ·{" "}
          {baseline.concentration}% concentration.
        </p>
      )}
      <details className="learning-detail">
        <summary>Practice assumptions &amp; useful terms</summary>
        <p>
          NaOH purity is fixed at 100% here to show the relationships clearly.
          The example uses midpoint <Term id="sap">SAP values</Term>, calculated
          NaOH, and no additives. Actual lot values and purchased lye purity
          need checking in the workbench.
        </p>
        <p>
          <Term id="lye-discount">Lye discount</Term> ·{" "}
          <Term id="lye-concentration">Solution concentration</Term> ·{" "}
          <Term id="naoh-purity">NaOH purity</Term>
        </p>
      </details>
    </div>
  );
}
