import {
  ArrowDown,
  ArrowRight,
  Droplet,
  FlaskConical,
  Beaker,
  BookOpen,
  GitCompareArrows,
  Info,
} from "lucide-react";
import soapBars from "../../../assets/identity/workbench-soap.svg?no-inline";
import type { Recipe } from "../../domain/schema";
import { fmt } from "../../domain/model";
import type { Calculation } from "../../domain/model";
import type { Page } from "../../app/navigation";
import type { EditorTab } from "../../app/tabState";
import ResultsPanel from "./ResultsPanel";
import RecipeEditor from "./RecipeEditor";
import WorkspaceIcon from "../../shared/WorkspaceIcon";
import ReferenceLink from "../../shared/ReferenceLink";
import { useLayoutEffect, useRef } from "react";

type WorkbenchPageProps = {
  recipe: Recipe;
  result: {
    calc: Calculation | null;
    error: string | null;
    invalidTab: EditorTab | null;
  };
  baseline: Calculation | null;
  tab: EditorTab;
  setTab: (tab: EditorTab) => void;
  mode: "making" | "curing";
  hours: number;
  setHours: (hours: number) => void;
  setMode: (mode: "making" | "curing") => void;
  change: (patch: Partial<Recipe>) => void;
  updateOil: (index: number, patch: Partial<Recipe["oils"][number]>) => void;
  onSetBaseline: () => void;
  onClearBaseline: () => void;
  onSaveExperiment: () => void;
  onSaveRecipe: () => void;
  onNavigate: (page: Page) => void;
  showPractice: boolean;
};

export default function WorkbenchPage({
  recipe,
  result,
  baseline,
  tab,
  setTab,
  mode,
  hours,
  setHours,
  setMode,
  change,
  updateOil,
  onSetBaseline,
  onClearBaseline,
  onSaveExperiment,
  onSaveRecipe,
  onNavigate,
  showPractice,
}: WorkbenchPageProps) {
  const inputs = useRef<HTMLDivElement>(null);
  const focusInvalid = useRef(false);
  const focusInput = () => {
    const input = inputs.current?.querySelector<HTMLInputElement>(
      'input[aria-invalid="true"]',
    );
    if (input) {
      const details = input.closest("details");
      if (details) details.open = true;
      input.focus({ preventScroll: true });
      input.scrollIntoView({ block: "center" });
    } else inputs.current?.focus();
  };
  useLayoutEffect(() => {
    if (focusInvalid.current) {
      focusInvalid.current = false;
      focusInput();
    }
  }, [tab]);
  const changeMode = (nextMode: "making" | "curing") => {
    setMode(nextMode);
    setHours(nextMode === "making" ? 24 : 672);
  };

  return (
    <>
      <div className="page-heading workbench-heading">
        <h1>Recipe workbench</h1>
        <div className="heading-actions">
          <button
            className="button secondary"
            disabled={!result.calc}
            onClick={onSetBaseline}
          >
            <GitCompareArrows size={16} />
            {baseline ? "Replace baseline" : "Pin baseline"}
          </button>
          <button
            className="button secondary"
            disabled={!result.calc}
            onClick={onSaveExperiment}
          >
            <WorkspaceIcon name="notebook" size={17} />
            Record & open notebook
          </button>
          <button
            className="button primary"
            disabled={!result.calc}
            onClick={onSaveRecipe}
          >
            <WorkspaceIcon name="recipes" size={17} /> Save & open library
          </button>
        </div>
      </div>
      <div className="workbench-summary">
        <div className="workbench-readout">
          {result.calc ? (
            <div
              className="workbench-amounts"
              role="group"
              aria-label="Calculated lye and water"
            >
              <div>
                <span>
                  <FlaskConical size={16} aria-hidden="true" /> NaOH reagent
                </span>
                <strong>
                  {fmt(result.calc.lye)} <small>g</small>
                </strong>
                {baseline && <span>Baseline {fmt(baseline.lye)} g</span>}
              </div>
              <div>
                <span>
                  <Droplet size={16} aria-hidden="true" /> Added water
                </span>
                <strong>
                  {fmt(result.calc.water)} <small>g</small>
                </strong>
                {baseline && <span>Baseline {fmt(baseline.water)} g</span>}
              </div>
            </div>
          ) : (
            <span role="status">Calculated amounts paused</span>
          )}
          {result.invalidTab ? (
            <button
              className="text-button"
              onClick={() => {
                if (result.invalidTab === tab) focusInput();
                else if (result.invalidTab) {
                  focusInvalid.current = true;
                  setTab(result.invalidTab);
                }
              }}
            >
              Go to {result.invalidTab}
            </button>
          ) : (
            <a
              href={result.calc ? "#recipe-timeline" : "#workbench-results"}
              className="text-button"
            >
              {result.calc ? "Timeline" : "View details"}{" "}
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          )}
        </div>
        <div className="scope-banner">
          <div>
            <Info size={17} aria-hidden="true" />
            <strong>Calculated amounts and example curves</strong>
            <p>Time curves cannot tell you when soap is ready to use.</p>
            <ReferenceLink page="model">
              Model assumptions <ArrowRight size={14} aria-hidden="true" />
            </ReferenceLink>
          </div>
          <img src={soapBars} width="176" height="97" alt="" />
        </div>
      </div>
      <div className="workbench-tools">
        <div className="workbench-learning-link">
          <ReferenceLink page="learn" fragment="learn-recipe">
            <WorkspaceIcon name="learn" size={18} />
            Try a practice recipe
          </ReferenceLink>
          {showPractice && (
            <span className="caption">Practice uses a separate recipe.</span>
          )}
        </div>
        <details className="workflow-help">
          <summary>Quick guide</summary>
          <ol className="workflow-steps">
            <li>
              <WorkspaceIcon name="oils" />
              <div>
                <strong>Enter inputs</strong>
                <p>Enter oil weights and check your supplier’s lye data.</p>
              </div>
            </li>
            <li>
              <WorkspaceIcon name="preferences" />
              <div>
                <strong>Set conditions</strong>
                <p>Set water, additives and making conditions.</p>
              </div>
            </li>
            <li>
              <WorkspaceIcon name="notebook" />
              <div>
                <strong>Compare & record</strong>
                <p>
                  Pin a recipe to compare changes. Save it to reuse, or record a
                  batch to add measurements.
                </p>
              </div>
            </li>
          </ol>
        </details>
      </div>
      <div className="workbench-grid">
        <div ref={inputs} tabIndex={-1}>
          <RecipeEditor
            recipe={recipe}
            calculation={result.calc}
            tab={tab}
            setTab={setTab}
            change={change}
            updateOil={updateOil}
          />
        </div>
        <div className="results-column" id="workbench-results" tabIndex={-1}>
          {result.calc ? (
            <ResultsPanel
              calc={result.calc}
              baseline={baseline}
              clearBaseline={onClearBaseline}
              mode={mode}
              hours={hours}
              setHours={setHours}
              setMode={changeMode}
              onModel={() => onNavigate("model")}
            />
          ) : (
            <div className="panel error-state" role="alert">
              <Beaker size={32} />
              <h2>Making &amp; drying paused</h2>
              <p>{result.error}</p>
              <p className="caption">
                Results are paused until these inputs are valid.
              </p>
            </div>
          )}
          <div className="research-callout hemmed">
            <BookOpen size={23} />
            <div>
              <span className="eyebrow">RESEARCH</span>
              <h3>Drying and hardness are different</h3>
              <p>Weigh the batch and test the bar separately.</p>
            </div>
            <button
              className="icon-button"
              aria-label="View curing research"
              onClick={() => onNavigate("research")}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
