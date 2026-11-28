import SectionTitle from "../../shared/SectionTitle";
import type { Recipe } from "../../domain/schema";
import type { Calculation } from "../../domain/model";
import OilAlkaliEditor from "./OilAlkaliEditor";
import ProcessEditor from "./ProcessEditor";
import AdditivesEditor from "./AdditivesEditor";
import { editorTab } from "../../app/tabState";
import type { EditorTab } from "../../app/tabState";

type RecipeEditorProps = {
  recipe: Recipe;
  calculation: Calculation | null;
  tab: EditorTab;
  setTab: (tab: EditorTab) => void;
  change: (patch: Partial<Recipe>) => void;
  updateOil: (index: number, patch: Partial<Recipe["oils"][number]>) => void;
};

export default function RecipeEditor({
  recipe,
  calculation,
  tab,
  setTab,
  change,
  updateOil,
}: RecipeEditorProps) {
  const emptyName = !recipe.name.trim();
  return (
    <section className="panel recipe-panel sheet">
      <div className="panel-heading">
        <div>
          <SectionTitle icon="workbench">Your recipe</SectionTitle>
        </div>
        <span className="tag">NaOH bar soap</span>
      </div>
      <label className="field recipe-name">
        <span>Recipe name</span>
        <input
          aria-label="Recipe name"
          aria-invalid={emptyName || undefined}
          aria-describedby={emptyName ? "recipe-name-error" : undefined}
          value={recipe.name}
          maxLength={100}
          onChange={(e) => change({ name: e.target.value })}
        />
        {emptyName && (
          <small className="field-error" role="alert" id="recipe-name-error">
            Enter a recipe name.
          </small>
        )}
      </label>
      <div className="editor-tabs">
        {editorTab.options.map((t) => (
          <button
            key={t}
            className={tab === t ? "active" : ""}
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div key={tab} className="editor-tab-content">
        {tab === "Oils & alkali" && (
          <OilAlkaliEditor
            recipe={recipe}
            calculation={calculation}
            change={change}
            updateOil={updateOil}
          />
        )}
        {tab === "Process" && <ProcessEditor recipe={recipe} change={change} />}
        {tab === "Additives" && (
          <AdditivesEditor
            recipe={recipe}
            calculation={calculation}
            change={change}
          />
        )}
      </div>
    </section>
  );
}
