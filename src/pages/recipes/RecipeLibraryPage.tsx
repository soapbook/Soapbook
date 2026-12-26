import MethodLabel from "../../shared/MethodLabel";
import WorkspaceIcon from "../../shared/WorkspaceIcon";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import useTabState from "../../shared/useTabState";
import { tabId, timelineMode, timelineHours } from "../../app/tabState";
import {
  normalizeProjectScope,
  projectScope,
  scopeProjectId,
} from "../../app/navigation";
import {
  Archive,
  ArrowUpRight,
  Copy,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import type { Project, Recipe, SavedRecipe } from "../../domain/schema";
import { browseRecipes, createSavedRecipe } from "../../domain/recipes";
import type { RecipeBrowsing } from "../../domain/recipes";
import { calculate, fmt, inventory, MODEL_VERSION } from "../../domain/model";
import ResultsPanel from "../workbench/ResultsPanel";
import RecipeDetails from "./RecipeDetails";
import Select from "../../shared/Select";
import { IconButton } from "../../shared/ui";
import { oilColor } from "../../shared/palette";
import { exampleRecipes } from "../../data/exampleRecipes";

type Props = {
  browsing: RecipeBrowsing;
  onBrowse: (patch: Partial<RecipeBrowsing>) => void;
  recipes: SavedRecipe[];
  projects: Project[];
  current: Recipe;
  initialId: string;
  initialProjectId?: string;
  onProjectFilterChange: (id: string) => void;
  onSelect: (id: string) => void;
  onChange: (recipes: SavedRecipe[], timing?: "autosave") => void;
  onLoad: (recipe: Recipe) => void;
  onWorkbench: () => void;
};
export default function RecipeLibraryPage({
  browsing,
  onBrowse,
  recipes,
  projects,
  current,
  initialId,
  initialProjectId,
  onProjectFilterChange,
  onSelect,
  onChange,
  onLoad,
  onWorkbench,
}: Props) {
  const selectedId = initialId;
  const setSelectedId = onSelect;
  const { query, filter } = browsing;
  const setQuery = (query: string) => onBrowse({ query });
  const setFilter = (filter: RecipeBrowsing["filter"]) => onBrowse({ filter });
  const [sort, setSort] = useTabState(
    "recipes.sort",
    "updated",
    z.enum(["updated", "name", "mass"]),
  );
  const validProject = (id: string) =>
    id === "all" ||
    id === "none" ||
    projects.some((p) => p.id === scopeProjectId(id) || p.id === id);
  const [storedProjectFilter, rememberProjectFilter] = useTabState(
    "recipes.project",
    "all",
    tabId.refine(validProject),
    initialProjectId && validProject(initialProjectId)
      ? initialProjectId
      : undefined,
  );
  const projectFilter = normalizeProjectScope(
    storedProjectFilter,
    projects.map((p) => p.id),
  );
  useEffect(() => {
    if (initialProjectId !== undefined)
      rememberProjectFilter(
        validProject(initialProjectId) ? initialProjectId : "all",
      );
  }, [initialProjectId, projects, rememberProjectFilter]);
  const setProjectFilter = (id: string) => {
    rememberProjectFilter(id);
    onProjectFilterChange(id);
  };
  const categories = [
    ...new Set(recipes.map((r) => r.category).filter(Boolean)),
  ].sort();
  const categoryFilter = categories.includes(browsing.category)
    ? browsing.category
    : "";
  const setCategoryFilter = (category: string) => onBrowse({ category });
  const browsingSummary = [
    projectFilter === "none"
      ? "Project: Unassigned"
      : projectFilter !== "all"
        ? `Project: ${projects.find((p) => p.id === scopeProjectId(projectFilter))?.name ?? "Unavailable"}`
        : "",
    categoryFilter ? `Category: ${categoryFilter}` : "",
    sort === "name"
      ? "Sort: Name A–Z"
      : sort === "mass"
        ? "Sort: Oil mass"
        : "",
  ]
    .filter(Boolean)
    .join(" · ");
  const [view, setView] = useTabState(
    "recipes.view",
    "Details",
    z.enum(["Details", "Timeline", "Compare"]),
  );
  const [compareId, setCompareId] = useTabState("recipes.compare", "", tabId);
  const [mode, setMode] = useTabState("recipes.mode", "curing", timelineMode);
  const [hours, setHours] = useTabState(
    "recipes.hours",
    mode === "making" ? 24 : 672,
    timelineHours.max(mode === "making" ? 72 : 56 * 24),
  );
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [examplesOpen, setExamplesOpen] = useState(recipes.length === 0);
  const [confirmation, setConfirmation] = useState<{
    recipeId: string;
    action: "delete" | "replace";
  } | null>(null);
  const [deleted, setDeleted] = useState<SavedRecipe | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const visible = useMemo(
    () =>
      browseRecipes(
        recipes,
        query,
        filter,
        sort,
        projectFilter === "all"
          ? undefined
          : projectFilter === "none"
            ? ""
            : scopeProjectId(projectFilter),
        categoryFilter || undefined,
      ),
    [recipes, query, filter, sort, projectFilter, categoryFilter],
  );
  const selected =
    recipes.find((r) => r.id === editingId) ??
    visible.find((r) => r.id === selectedId) ??
    visible[0];
  const confirm =
    confirmation?.recipeId === selected?.id ? confirmation?.action : null;
  const setConfirm = (action: "delete" | "replace" | null) =>
    setConfirmation(
      action && selected ? { recipeId: selected.id, action } : null,
    );
  const comparison = recipes.find(
    (r) => r.id === compareId && r.id !== selected?.id,
  );
  const result = useMemo(() => {
    try {
      return { calc: selected ? calculate(selected.recipe) : null, error: "" };
    } catch (e) {
      return { calc: null, error: (e as Error).message };
    }
  }, [selected?.recipe]);
  const base = useMemo(() => {
    try {
      return {
        calc: comparison ? calculate(comparison.recipe) : null,
        error: "",
      };
    } catch (e) {
      return { calc: null, error: (e as Error).message };
    }
  }, [comparison?.recipe]);
  const commit = (next: SavedRecipe[], message = "", timing?: "autosave") => {
    try {
      onChange(next, timing);
      setError("");
      setNotice(message);
      return true;
    } catch (e) {
      setError((e as Error).message);
      setNotice("");
      return false;
    }
  };
  const update = (patch: Partial<SavedRecipe>, timing?: "autosave") =>
    selected &&
    commit(
      recipes.map((r) =>
        r.id === selected.id
          ? { ...r, ...patch, updated: new Date().toISOString() }
          : r,
      ),
      "",
      timing,
    );
  const add = (
    source: Recipe,
    notes = "",
    projectId: string | null = projectFilter !== "all" &&
    projectFilter !== "none"
      ? scopeProjectId(projectFilter)
      : null,
    category = "",
  ) => {
    try {
      const entry = createSavedRecipe(source, notes);
      entry.projectId = projectId;
      entry.category = category;
      if (commit([entry, ...recipes], "Recipe saved as a separate copy.")) {
        setSelectedId(entry.id);
        setEditingId(null);
        setQuery("");
        setFilter("active");
        if (projectFilter !== "all")
          setProjectFilter(
            entry.projectId === null ? "none" : projectScope(entry.projectId),
          );
        setCategoryFilter("");
        setConfirm(null);
      }
    } catch (e) {
      setError((e as Error).message);
    }
  };
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Recipe library</h1>
          <p>
            Save recipes and compare changes. Keep batch readings in the
            notebook.
          </p>
        </div>
        <div className="heading-actions">
          <button className="button secondary" onClick={onWorkbench}>
            Return to workbench <ArrowUpRight size={16} />
          </button>
          <button className="button primary" onClick={() => add(current)}>
            <Plus size={16} /> Save current recipe
          </button>
        </div>
      </div>
      <div className="recipe-library-summary">
        <span>
          <strong>{recipes.filter((r) => !r.archived).length}</strong>{" "}
          {recipes.filter((r) => !r.archived).length === 1
            ? "active recipe"
            : "active recipes"}
        </span>
        <span>
          <strong>
            {recipes.filter((r) => r.favorite && !r.archived).length}
          </strong>{" "}
          {recipes.filter((r) => r.favorite && !r.archived).length === 1
            ? "favorite"
            : "favorites"}
        </span>
        <span>
          <strong>{recipes.filter((r) => r.archived).length}</strong> archived
        </span>
        <small>Saved recipes stay in this browser and its backups.</small>
      </div>
      {error && (
        <div className="error" role="alert">
          {error}
        </div>
      )}
      {notice && (
        <p className="recipe-notice" role="status">
          {notice}
        </p>
      )}
      {deleted && (
        <div className="baseline-banner">
          <span>Deleted “{deleted.recipe.name}”.</span>
          <button
            className="button small secondary"
            onClick={() => {
              if (commit([deleted, ...recipes], "Recipe restored.")) {
                setSelectedId(deleted.id);
                setFilter("all");
                setQuery("");
                setProjectFilter("all");
                setCategoryFilter("");
                setConfirm(null);
                setDeleted(null);
              }
            }}
          >
            Undo delete
          </button>
        </div>
      )}
      <details
        className="panel example-recipes hemmed"
        open={examplesOpen}
        onToggle={(event) => setExamplesOpen(event.currentTarget.open)}
      >
        <summary>
          <span className="disclosure-title">
            <WorkspaceIcon name="recipes" size={18} />
            Example formulations ({exampleRecipes.length})
          </span>
        </summary>
        <p className="caption">
          Each example uses 1,000 g of oils, a 5% lye discount, 98% NaOH purity
          and 33% solution concentration. These fragrance-free recipes are
          untested. Check supplier data before making a batch.
        </p>
        <ul className="example-list">
          {exampleRecipes.map(({ recipe, note }, index) => (
            <li className="example-recipe" key={recipe.name}>
              <strong id={`example-${index}`}>
                <WorkspaceIcon
                  className={recipe.method}
                  name={recipe.method === "hot" ? "heated" : "mix"}
                />
                {recipe.name}
              </strong>
              <div className="example-blend">
                <div className="example-blend-bar" aria-hidden="true">
                  {recipe.oils.map((oil) => (
                    <span
                      key={oil.id}
                      style={{ flex: oil.grams, background: oilColor(oil.id) }}
                    />
                  ))}
                </div>
                {recipe.oils
                  .map((oil) => `${oil.grams / 10}% ${oil.id}`)
                  .join(", ")}
              </div>
              <p>{note}</p>
              <button
                className="button small secondary"
                aria-describedby={`example-${index}`}
                onClick={() => add(recipe, `Example starting point: ${note}`)}
              >
                <Plus size={14} aria-hidden="true" /> Save a copy
              </button>
            </li>
          ))}
        </ul>
      </details>
      <div className="recipe-library-grid">
        <aside
          className="panel recipe-browser hemmed"
          aria-label="Saved recipes"
        >
          <label className="field">
            <span>
              <Search size={14} /> Search recipes
            </span>
            <input
              type="search"
              value={query}
              placeholder="Name, oil, or notes…"
              onChange={(e) => {
                setQuery(e.target.value);
                setConfirm(null);
              }}
            />
          </label>
          <label className="field">
            <span>Show</span>
            <Select
              label="Show recipes"
              value={filter}
              onValueChange={(value) => {
                setFilter(value as typeof filter);
                setConfirm(null);
              }}
            >
              <option value="active">Active</option>
              <option value="favorites">Favorites</option>
              <option value="archived">Archived</option>
              <option value="all">All recipes</option>
            </Select>
          </label>
          <details className="recipe-browse-options">
            <summary>
              Project, category &amp; sort
              {browsingSummary && <small>{browsingSummary}</small>}
            </summary>
            <label className="field">
              <span>Sort by</span>
              <Select
                label="Sort recipes by"
                value={sort}
                onValueChange={(value) => {
                  setSort(value as typeof sort);
                  setConfirm(null);
                }}
              >
                <option value="updated">Last edited</option>
                <option value="name">Name A–Z</option>
                <option value="mass">Oil mass</option>
              </Select>
            </label>
            <label className="field">
              <span>Project</span>
              <Select
                label="Filter recipes by project"
                value={projectFilter}
                onValueChange={(value) => {
                  setProjectFilter(value);
                  setConfirm(null);
                }}
              >
                <option value="all">All projects</option>
                <option value="none">Unassigned</option>
                {projects.map((p) => (
                  <option key={p.id} value={projectScope(p.id)}>
                    {p.name}
                  </option>
                ))}
              </Select>
            </label>
            <label className="field">
              <span>Category</span>
              <Select
                label="Filter recipes by category"
                value={categoryFilter}
                onValueChange={(value) => {
                  setCategoryFilter(value);
                  setConfirm(null);
                }}
              >
                <option value="">All categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </Select>
            </label>
          </details>
          <p className="caption">
            {visible.length} of {recipes.length} recipes
          </p>
          <div className="recipe-list">
            {visible.map((entry) => (
              <button
                key={entry.id}
                className={`recipe-card ${selected?.id === entry.id ? "active" : ""}`}
                aria-pressed={selected?.id === entry.id}
                onClick={() => {
                  setSelectedId(entry.id);
                  setConfirm(null);
                  setError("");
                  setNotice("");
                }}
              >
                <span className="recipe-card-title">
                  {entry.recipe.name}
                  {entry.favorite && <Star size={14} fill="currentColor" />}
                </span>
                <span>
                  <MethodLabel method={entry.recipe.method} /> ·{" "}
                  {fmt(
                    entry.recipe.oils.reduce((n, o) => n + o.grams, 0),
                    0,
                  )}{" "}
                  g oils
                </span>
                <small>
                  {entry.category ? `${entry.category} · ` : ""}
                  {entry.projectId
                    ? `${projects.find((p) => p.id === entry.projectId)?.name ?? "Project"} · `
                    : ""}
                  {entry.archived ? "Archived · " : ""}Edited{" "}
                  {new Date(entry.updated).toLocaleDateString()}
                </small>
              </button>
            ))}
          </div>
          {!visible.length && (
            <div className="recipe-empty">
              <h2>
                {recipes.length ? "No matching recipes" : "No saved recipes"}
              </h2>
              <p>
                {recipes.length
                  ? "Try another search or show all recipes."
                  : "Save your current workbench recipe to keep a reusable copy."}
              </p>
              {recipes.length > 0 && (
                <button
                  className="button secondary"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                    setProjectFilter("all");
                    setCategoryFilter("");
                    setConfirm(null);
                  }}
                >
                  Show all recipes
                </button>
              )}
            </div>
          )}
        </aside>
        <div
          className="recipe-library-content"
          onPointerDownCapture={(event) => {
            if (event.button !== 0) return;
            // Some browsers do not focus mouse-clicked buttons. Move focus
            // before the editor blurs so its filtered recipe stays the target.
            (event.target as Element)
              .closest<HTMLButtonElement>("button")
              ?.focus({ preventScroll: true });
          }}
          onFocusCapture={() => selected && setEditingId(selected.id)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setEditingId(null);
          }}
        >
          {selected ? (
            <>
              <section className="panel sheet saved-recipe">
                <div className="panel-heading">
                  <div>
                    <span className="caption">
                      {selected.archived ? "Archived recipe" : "Saved recipe"}
                    </span>
                    <h2>{selected.recipe.name}</h2>
                  </div>
                  <button
                    className="button primary"
                    onClick={() => onLoad(selected.recipe)}
                  >
                    Load in workbench <ArrowUpRight size={16} />
                  </button>
                </div>
                <p className="caption">
                  Saved {new Date(selected.created).toLocaleDateString()} ·
                  Saved model {selected.modelVersion} · Calculations use{" "}
                  {MODEL_VERSION}
                </p>
                {result.calc && (
                  <dl className="saved-amounts">
                    <div>
                      <dt>Total oils</dt>
                      <dd>{fmt(result.calc.totalOil)} g</dd>
                    </div>
                    <div>
                      <dt>NaOH reagent</dt>
                      <dd>{fmt(result.calc.lye)} g</dd>
                    </div>
                    <div>
                      <dt>Added water</dt>
                      <dd>{fmt(result.calc.water)} g</dd>
                    </div>
                  </dl>
                )}
                <div className="recipe-actions">
                  <button
                    className="button secondary"
                    onClick={() => {
                      setView("Compare");
                      requestAnimationFrame(() =>
                        document.getElementById("recipe-compare")?.focus(),
                      );
                    }}
                  >
                    <WorkspaceIcon name="comparison" size={16} /> Compare
                    recipes
                  </button>
                  <IconButton
                    label={
                      selected.favorite
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                    aria-pressed={selected.favorite}
                    onClick={() => update({ favorite: !selected.favorite })}
                  >
                    <Star
                      size={15}
                      fill={selected.favorite ? "currentColor" : "none"}
                      aria-hidden="true"
                    />
                  </IconButton>
                  <IconButton
                    label="Duplicate recipe"
                    onClick={() =>
                      add(
                        {
                          ...selected.recipe,
                          name: selected.recipe.name.slice(0, 93) + " (copy)",
                        },
                        selected.notes,
                        selected.projectId,
                        selected.category,
                      )
                    }
                  >
                    <Copy size={16} aria-hidden="true" />
                  </IconButton>
                  <button
                    className="button small secondary"
                    onClick={() => update({ archived: !selected.archived })}
                  >
                    <Archive size={15} />
                    {selected.archived ? "Restore" : "Archive"}
                  </button>
                  <div className="recipe-actions">
                    <button
                      className="button small secondary"
                      onClick={() => setConfirm("replace")}
                    >
                      Update from workbench
                    </button>
                    <button
                      className="icon-button"
                      aria-label="Delete saved recipe"
                      onClick={() => setConfirm("delete")}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                {confirm && (
                  <div className="recipe-confirm" role="alert">
                    <p>
                      {confirm === "delete"
                        ? `Delete “${selected.recipe.name}”? Batch records are kept. Undo is available until you leave the library.`
                        : `Replace this saved formulation with “${current.name}” from the workbench? Your library notes and favorite status will be kept.`}
                    </p>
                    <div className="recipe-actions">
                      <button
                        className="button primary"
                        onClick={() => {
                          if (confirm === "delete") {
                            if (
                              commit(
                                recipes.filter((r) => r.id !== selected.id),
                              )
                            ) {
                              setDeleted(selected);
                              setConfirm(null);
                            }
                          } else {
                            try {
                              calculate(current);
                              if (
                                update({
                                  recipe: structuredClone(current),
                                  modelVersion: MODEL_VERSION,
                                })
                              ) {
                                setConfirm(null);
                                setNotice(
                                  "Saved formulation updated from the workbench.",
                                );
                              }
                            } catch (e) {
                              setError((e as Error).message);
                            }
                          }
                        }}
                      >
                        {confirm === "delete"
                          ? "Confirm delete"
                          : "Replace formulation"}
                      </button>
                      <button
                        className="button secondary"
                        onClick={() => setConfirm(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
                <RecipeNotes
                  key={selected.id}
                  entry={selected}
                  onSave={update}
                />
                <div className="two-fields">
                  <label className="field">
                    <span>Project</span>
                    <Select
                      label="Recipe project"
                      value={selected.projectId ?? ""}
                      onValueChange={(value) =>
                        update({ projectId: value || null })
                      }
                    >
                      <option value="">Unassigned</option>
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </Select>
                  </label>
                  <RecipeCategory
                    key={selected.id}
                    entry={selected}
                    categories={categories}
                    onSave={(category) => update({ category })}
                  />
                </div>
              </section>
              <div
                className="editor-tabs recipe-view-tabs"
                aria-label="Recipe views"
              >
                {(["Details", "Timeline", "Compare"] as const).map((v) => (
                  <button
                    key={v}
                    aria-pressed={v === view}
                    className={v === view ? "active" : ""}
                    onClick={() => setView(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              {view === "Compare" && (
                <section
                  className="panel sheet"
                  id="recipe-compare"
                  tabIndex={-1}
                >
                  <label className="field">
                    <span>Compare with</span>
                    <Select
                      label="Compare with"
                      value={comparison?.id ?? ""}
                      onValueChange={setCompareId}
                    >
                      <option value="">Choose another saved recipe</option>
                      {recipes
                        .filter((r) => r.id !== selected.id)
                        .map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.recipe.name}
                            {r.archived ? " (archived)" : ""}
                          </option>
                        ))}
                    </Select>
                  </label>
                  <p className="caption">
                    Compare actual batch sizes. Ingredient percentages in the
                    table help compare blends of different sizes.
                  </p>
                  {comparison && result.calc && base.calc && (
                    <>
                      <p className="caption narrow-table-hint">
                        Scroll the table to see both recipes.
                      </p>
                      <div
                        className="table-scroll comparison-scroll"
                        role="region"
                        aria-label="Recipe comparison table"
                        tabIndex={0}
                      >
                        <table>
                          <thead>
                            <tr>
                              <th>Calculated quantity</th>
                              <th>{selected.recipe.name}</th>
                              <th>{comparison.recipe.name}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              [
                                "NaOH to weigh (g)",
                                result.calc.lye,
                                base.calc.lye,
                              ],
                              [
                                "Mixing water (g)",
                                result.calc.water,
                                base.calc.water,
                              ],
                              [
                                "Initial batch mass (g)",
                                result.calc.initialMass,
                                base.calc.initialMass,
                              ],
                              [
                                `Mass at ${mode === "curing" ? "day " + fmt(hours / 24) : fmt(hours) + " h"} (g)`,
                                inventory(result.calc, hours).mass,
                                inventory(base.calc, hours).mass,
                              ],
                            ].map(([label, a, b]) => (
                              <tr key={label}>
                                <th scope="row">{label}</th>
                                <td>{fmt(Number(a))}</td>
                                <td>{fmt(Number(b))}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}
                  {!comparison && (
                    <p className="muted">
                      Choose a second recipe to compare ingredients, process
                      settings, and timelines.
                    </p>
                  )}
                </section>
              )}
              {(view === "Details" || (view === "Compare" && comparison)) && (
                <RecipeDetails
                  recipe={selected.recipe}
                  compare={view === "Compare" ? comparison?.recipe : undefined}
                />
              )}
              {view !== "Details" && (
                <>
                  {(result.error || (view === "Compare" && base.error)) && (
                    <div className="error" role="alert">
                      {result.error || base.error}
                    </div>
                  )}
                  {result.calc && (view === "Timeline" || comparison) && (
                    <ResultsPanel
                      stateKey="recipes.results"
                      calc={result.calc}
                      baseline={view === "Compare" ? base.calc : null}
                      currentName={selected.recipe.name}
                      baselineName={comparison?.recipe.name}
                      clearBaseline={() => setCompareId("")}
                      mode={mode}
                      hours={hours}
                      setHours={setHours}
                      setMode={(m) => {
                        setMode(m);
                        setHours(m === "making" ? 24 : 672);
                      }}
                    />
                  )}
                </>
              )}
            </>
          ) : (
            <section className="panel recipe-welcome hemmed">
              <Archive size={32} />
              <h2>Save your first recipe</h2>
              <p>
                Keep a reusable copy of your workbench recipe, then add notes or
                compare changes.
              </p>
              <button className="button primary" onClick={() => add(current)}>
                <Plus size={16} /> Save current recipe
              </button>
            </section>
          )}
        </div>
      </div>
    </>
  );
}

function RecipeCategory({
  entry,
  categories,
  onSave,
}: {
  entry: SavedRecipe;
  categories: string[];
  onSave: (category: string) => void;
}) {
  const [draft, setDraft] = useState(entry.category);
  return (
    <label className="field">
      <span>Category</span>
      <input
        aria-label="Recipe category"
        list="recipe-categories"
        maxLength={80}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          const category = draft.trim();
          setDraft(category);
          if (category !== entry.category) onSave(category);
        }}
        placeholder="e.g. High olive"
      />
      <datalist id="recipe-categories">
        {categories.map((category) => (
          <option key={category} value={category} />
        ))}
      </datalist>
    </label>
  );
}

function RecipeNotes({
  entry,
  onSave,
}: {
  entry: SavedRecipe;
  onSave: (
    patch: Partial<SavedRecipe>,
    timing?: "autosave",
  ) => boolean | undefined;
}) {
  const [name, setName] = useState(entry.recipe.name);
  const [editing, setEditing] = useState(false);
  return (
    <div className="recipe-notes">
      {editing ? (
        <form
          className="recipe-rename"
          onSubmit={(e) => {
            e.preventDefault();
            if (onSave({ recipe: { ...entry.recipe, name: name.trim() } }))
              setEditing(false);
          }}
        >
          <label className="field">
            <span>Saved recipe name</span>
            <input
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <button className="button small primary" type="submit">
            Save name
          </button>
          <button
            className="button small secondary"
            type="button"
            onClick={() => setEditing(false)}
          >
            Cancel
          </button>
        </form>
      ) : (
        <button
          className="text-button"
          onClick={() => {
            setName(entry.recipe.name);
            setEditing(true);
          }}
        >
          Rename recipe
        </button>
      )}
      <label className="field">
        <span>
          Recipe notes <small>Saved with the recipe</small>
        </span>
        <textarea
          maxLength={10000}
          value={entry.notes}
          placeholder="What worked? What would you change? Keep formulation ideas and observations here…"
          onChange={(e) => onSave({ notes: e.target.value }, "autosave")}
        />
      </label>
      <small className="caption">
        {entry.notes.length.toLocaleString()} / 10,000 characters · Use the
        experiment notebook for batch measurements.
      </small>
    </div>
  );
}
