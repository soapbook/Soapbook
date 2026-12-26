import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ArrowDownToLine,
  Upload,
  Check,
  TriangleAlert,
  X,
  ChevronDown,
  ChevronRight,
  HardDrive,
  BookOpen,
} from "lucide-react";
import type { Recipe, Workspace } from "../domain/schema";
import { preparedWorkspaceSchema, recipeSchema } from "../domain/schema";
import { calculate, MODEL_VERSION } from "../domain/model";
import {
  download,
  loadWorkspace,
  savePreparedWorkspace,
  saveWorkspace,
  saveWorkspaceEdit,
  StorageConflictError,
} from "../domain/storage";
import { createBackupImporter } from "./backupImport";
import WorkbenchPage from "../pages/workbench/WorkbenchPage";
import { createSavedRecipe, replaceWorkbenchRecipe } from "../domain/recipes";
import { PreferencesContext } from "../shared/PreferencesContext";
import PageBoundary from "../shared/PageBoundary";
import useViewLocation from "./useViewLocation";
import { pageLabels, projectScope } from "./navigation";
import WorkspaceNavigation from "./WorkspaceNavigation";
import useTabState, { clearTabStateGroup } from "../shared/useTabState";
import ViewAnchor from "./ViewAnchor";
import { NavigationContext } from "./NavigationContext";
import type { EditorTab } from "./tabState";
import {
  editorTab,
  tabId,
  tabText,
  recipeVisibility,
  timelineHours,
  timelineMode,
} from "./tabState";

const ResearchPage = lazy(() => import("../pages/ResearchPage"));
const NotebookPage = lazy(() => import("../pages/notebook/NotebookPage"));
const OilDataPage = lazy(() => import("../pages/OilDataPage"));
const ExperimentPlannerPage = lazy(
  () => import("../pages/ExperimentPlannerPage"),
);
const ModelPage = lazy(() => import("../pages/ModelPage"));
const RecipeLibraryPage = lazy(
  () => import("../pages/recipes/RecipeLibraryPage"),
);
const ProjectsPage = lazy(() => import("../pages/ProjectsPage"));
const CostsPage = lazy(() => import("../pages/CostsPage"));
const PreferencesPage = lazy(() => import("../pages/PreferencesPage"));
const AboutPage = lazy(() => import("../pages/AboutPage"));
const ProjectPlanPage = lazy(() => import("../pages/ProjectPlanPage"));
const ManualPage = lazy(() => import("../pages/ManualPage"));
const GlossaryPage = lazy(() => import("../pages/GlossaryPage"));
const LearnPage = lazy(() => import("../pages/LearnPage"));

function workspaceCounts(workspace: Workspace) {
  return [
    [workspace.recipes.length, "recipe"],
    [workspace.projects.length, "project"],
    [workspace.experiments.length, "batch"],
  ]
    .map(
      ([count, label]) =>
        `${count} ${label}${count === 1 ? "" : label === "batch" ? "es" : "s"}`,
    )
    .join(" · ");
}

export default function App() {
  const [loaded] = useState(loadWorkspace);
  const [ws, setWs] = useState<Workspace>(loaded.data);
  const [blocked, setBlocked] = useState(!!loaded.error);
  const [saveFailure, setSaveFailure] = useState<{
    message: string;
    retryable: boolean;
  } | null>(null);
  const storageError = blocked ? loaded.error : saveFailure?.message;
  const storedRawRef = useRef(loaded.storedRaw);
  const commitWorkspace = (
    next: Workspace,
    invalidMessage: string,
    timing?: "autosave",
  ) => {
    const edit = saveWorkspaceEdit(next, storedRawRef.current, {
      // Notes remain editable on write failure, as do records in a recovery session.
      writeToStorage: !blocked && timing !== "autosave",
      invalidMessage,
    });
    storedRawRef.current = edit.storedRaw;
    setWs(timing === "autosave" ? next : edit.data);
  };
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      document.documentElement.dataset.theme =
        ws.preferences.theme === "auto"
          ? system.matches
            ? "dark"
            : "light"
          : ws.preferences.theme;
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute(
          "content",
          getComputedStyle(document.documentElement)
            .getPropertyValue("--page")
            .trim(),
        );
    };
    apply();
    system.addEventListener("change", apply);
    return () => system.removeEventListener("change", apply);
  }, [ws.preferences.theme]);
  useEffect(() => {
    const system = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      document.documentElement.dataset.motion =
        ws.preferences.reduceMotion === "auto"
          ? system.matches
            ? "reduce"
            : "full"
          : ws.preferences.reduceMotion === "enabled"
            ? "reduce"
            : "full";
    };
    apply();
    system.addEventListener("change", apply);
    return () => system.removeEventListener("change", apply);
  }, [ws.preferences.reduceMotion]);
  const [
    { page, projectId: projectFocusId, studyId: studyFocusId },
    navigate,
    updateScope,
    fragment,
    clearFragment,
  ] = useViewLocation();
  useEffect(() => {
    document.title = `${pageLabels[page]} · Soapbook`;
  }, [page]);
  const [tab, setTab] = useTabState(
    "workbench.editor",
    "Oils & alkali",
    editorTab,
  );
  const [mode, setMode] = useTabState("workbench.mode", "curing", timelineMode);
  const [hours, setHours] = useTabState(
    "workbench.hours",
    mode === "making" ? 24 : 28 * 24,
    timelineHours.max(mode === "making" ? 72 : 56 * 24),
  );
  const [toast, setToast] = useState<string | { error: string }>("");
  const [libraryId, setLibraryId] = useTabState("recipes.selected", "", tabId);
  const [recipeQuery, setRecipeQuery] = useTabState(
    "recipes.query",
    "",
    tabText,
  );
  const [recipeFilter, setRecipeFilter] = useTabState(
    "recipes.filter",
    "active",
    recipeVisibility,
  );
  const [recipeCategory, setRecipeCategory] = useTabState(
    "recipes.category",
    "",
    tabText,
  );
  const [notebookId, setNotebookId] = useTabState(
    "notebook.selected",
    "",
    tabId,
  );
  const [notebookQuery, setNotebookQuery] = useTabState(
    "notebook.query",
    "",
    tabText,
  );
  const openNotebook = (id: string, scope = "all", studyId?: string) => {
    setNotebookId(id);
    setNotebookQuery("");
    navigate("notebook", scope, undefined, studyId);
  };
  const [loadError, setLoadError] = useState("");
  const [pendingRecipe, setPendingRecipe] = useState<Recipe | null>(null);
  const [pendingRecipeDetails, setPendingRecipeDetails] = useState("");
  const workbenchReturn = useRef<number | null>(null);
  const returnToWorkbench = () => {
    navigate("workbench");
    if (workbenchReturn.current !== null) {
      const top = workbenchReturn.current;
      workbenchReturn.current = null;
      requestAnimationFrame(() => window.scrollTo(0, top));
    }
  };
  const loadDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (pendingRecipe) loadDialog.current?.showModal();
    else loadDialog.current?.close();
  }, [pendingRecipe]);
  const saveRecipe = (
    source: Recipe = ws.recipe,
    notes = "",
    projectId: string | null = null,
  ) => {
    try {
      const entry = createSavedRecipe(source, notes);
      entry.projectId = projectId;
      commitWorkspace(
        { ...ws, recipes: [entry, ...ws.recipes] },
        "Could not save recipe. Check the formulation, 200-recipe limit, and workspace size.",
      );
      if (page === "workbench") workbenchReturn.current = window.scrollY;
      setLibraryId(entry.id);
      // A previous browsing filter must not hide the just-saved copy.
      setRecipeQuery("");
      setRecipeFilter("active");
      setRecipeCategory("");
      navigate("recipes", projectId === null ? "all" : projectScope(projectId));
      setToast(
        blocked
          ? "Recipe added to this session's library. Export a backup to keep it."
          : "Recipe saved to your library.",
      );
    } catch (error) {
      setToast({ error: (error as Error).message });
    }
  };
  const fileRef = useRef<HTMLInputElement>(null);
  const backups = useRef<HTMLDetailsElement>(null);
  const backupTrigger = useRef<HTMLElement>(null);
  const backupDialog = useRef<HTMLDialogElement>(null);
  const [importPreview, setImportPreview] = useState<{
    name: string;
    incoming: Workspace;
    finish: (accepted: boolean) => void;
  } | null>(null);
  const [backupError, setBackupError] = useState("");
  useEffect(() => {
    const dialog = backupDialog.current;
    if (importPreview) dialog?.showModal();
    else if (dialog?.open) {
      dialog.close();
      backupTrigger.current?.focus({ preventScroll: true });
    }
  }, [importPreview]);
  useEffect(() => {
    if (backups.current) backups.current.open = false;
  }, [page, projectFocusId, fragment]);
  useEffect(() => {
    const dismissOutside = (event: Event) => {
      const menu = backups.current;
      if (
        menu?.open &&
        event.target instanceof Node &&
        !menu.contains(event.target)
      )
        menu.open = false;
    };
    document.addEventListener("pointerdown", dismissOutside, true);
    document.addEventListener("focusin", dismissOutside);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside, true);
      document.removeEventListener("focusin", dismissOutside);
    };
  }, []);
  const finishImport = (accepted: boolean) => {
    importPreview?.finish(accepted);
    setImportPreview(null);
  };
  const [workspaceEpoch, setWorkspaceEpoch] = useState(0);
  const [plannerVisited, setPlannerVisited] = useState(false);
  const [backupImporter] = useState(createBackupImporter);
  const [importing, setImporting] = useState(false);
  const importCurrent = useRef({
    workspace: ws,
    unreadable: blocked ? loaded.unreadable : null,
    page,
  });
  useLayoutEffect(() => {
    importCurrent.current = {
      workspace: ws,
      unreadable: blocked ? loaded.unreadable : null,
      page,
    };
  }, [ws, blocked, loaded.unreadable, page]);
  useEffect(() => {
    if (page === "planner") setPlannerVisited(true);
  }, [page]);
  const preparedWorkspace = useMemo(
    () => preparedWorkspaceSchema.safeParse(ws),
    [ws],
  );
  const recipe = ws.recipe;
  const result = useMemo(() => {
    try {
      return { calc: calculate(recipe), error: null, invalidTab: null };
    } catch (e) {
      const parsed = recipeSchema.safeParse(recipe);
      const key = parsed.success ? "" : parsed.error.issues[0].path[0];
      const invalidTab: EditorTab = [
        "name",
        "oils",
        "discount",
        "purity",
        "concentration",
        "manualLye",
      ].includes(String(key))
        ? "Oils & alkali"
        : [
              "method",
              "temperatureK",
              "ambientK",
              "temperatureEntry",
              "ambientEntry",
              "holdHours",
              "coolingHours",
              "t95",
              "activation",
              "halfLife",
              "waterFloor",
              "unmoldHours",
            ].includes(String(key))
          ? "Process"
          : "Additives";
      return {
        calc: null,
        error: parsed.success
          ? (e as Error).message
          : "Correct the marked recipe input to resume calculations.",
        invalidTab: parsed.success ? null : invalidTab,
      };
    }
  }, [recipe]);
  const baseline = useMemo(() => {
    try {
      return ws.baseline ? calculate(ws.baseline) : null;
    } catch {
      return null;
    }
  }, [ws.baseline]);
  const saveCurrentWorkspace = useCallback(() => {
    if (blocked || !preparedWorkspace.success) return false;
    try {
      storedRawRef.current = savePreparedWorkspace(
        preparedWorkspace.data,
        storedRawRef.current,
      );
      setSaveFailure(null);
      return true;
    } catch (e) {
      setSaveFailure(
        e instanceof StorageConflictError
          ? { message: e.message, retryable: false }
          : {
              message:
                "Browser storage is unavailable or full. Export a backup to preserve this session.",
              retryable: true,
            },
      );
      return false;
    }
  }, [blocked, preparedWorkspace]);
  useEffect(() => {
    saveCurrentWorkspace();
  }, [saveCurrentWorkspace]);
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(""), 4500);
      return () => clearTimeout(timer);
    }
  }, [toast]);
  const change = (patch: Partial<Recipe>) =>
    setWs((x) => ({ ...x, recipe: { ...x.recipe, ...patch } }));
  const updateOil = (index: number, patch: Partial<Recipe["oils"][number]>) =>
    change({
      oils: recipe.oils.map((o, i) => (i === index ? { ...o, ...patch } : o)),
    });
  const saveExperiment = () => {
    if (!result.calc) return;
    if (ws.experiments.length >= 100) {
      setToast(
        "Notebook limit reached. Export a backup, then delete unwanted batch records in the notebook to free space.",
      );
      return;
    }
    const experiment = {
      id: crypto.randomUUID(),
      created: new Date().toISOString(),
      recipe: structuredClone(recipe),
      notes: "",
      measurements: [],
      quality: [],
      projectId: null,
      modelVersion: MODEL_VERSION,
    };
    try {
      commitWorkspace(
        { ...ws, experiments: [experiment, ...ws.experiments] },
        "Could not save: check recipe fields and the 20 MiB workspace limit.",
      );
      workbenchReturn.current = window.scrollY;
      openNotebook(experiment.id);
      setToast("Batch snapshot saved to the notebook.");
    } catch (error) {
      setToast({ error: (error as Error).message });
    }
  };
  const applyRecipe = (r: Recipe) => {
    setWs((current) => replaceWorkbenchRecipe(current, r));
    setPendingRecipe(null);
    navigate("workbench");
    setToast("Recipe loaded into the workbench.");
  };
  const loadRecipe = (r: Recipe, details = "") => {
    setLoadError("");
    setPendingRecipeDetails(details);
    if (JSON.stringify(r) === JSON.stringify(recipe)) applyRecipe(r);
    else setPendingRecipe(structuredClone(r));
  };
  const downloadWorkspace = (name: string, text: string) => {
    try {
      download(name, text);
    } catch {
      setToast({
        error:
          "Could not prepare the backup download. Check browser downloads and try again.",
      });
    }
  };
  const backup = () => {
    if (!preparedWorkspace.success) {
      setToast({
        error: result.invalidTab
          ? "Correct the marked workbench input before exporting a backup."
          : "The workspace exceeds its record or size limits and could not be exported.",
      });
      return;
    }
    downloadWorkspace("soapbook-backup.json", preparedWorkspace.data.text);
  };
  return (
    <PreferencesContext.Provider value={ws.preferences}>
      <NavigationContext.Provider value={navigate}>
        <div
          className={`app-shell${ws.preferences.largerText ? " larger-text" : ""}`}
        >
          <a className="skip-link" href="#main-content">
            Skip to workspace
          </a>
          <WorkspaceNavigation
            page={page}
            onNavigate={navigate}
            version={MODEL_VERSION}
          />
          <div className="main-shell">
            <header className="topbar">
              <span className="topbar-context">
                <BookOpen size={17} aria-hidden="true" />
                Notebook
                <ChevronRight size={14} aria-hidden="true" />
                <strong>{pageLabels[page]}</strong>
              </span>
              <div className="top-actions">
                <span className="local-status">
                  {storageError || !preparedWorkspace.success ? (
                    <TriangleAlert size={16} aria-hidden="true" />
                  ) : (
                    <Check size={16} aria-hidden="true" />
                  )}
                  {storageError
                    ? "Session only"
                    : !preparedWorkspace.success
                      ? "Unsaved changes"
                      : "Saved in this browser"}
                </span>
                <details
                  className="backup-menu"
                  ref={backups}
                  onKeyDown={(event) => {
                    if (event.key === "Escape" && event.currentTarget.open) {
                      event.currentTarget.open = false;
                      backupTrigger.current?.focus();
                    }
                  }}
                >
                  <summary className="button secondary" ref={backupTrigger}>
                    <HardDrive size={16} aria-hidden="true" />
                    Backups
                    <ChevronDown size={14} aria-hidden="true" />
                  </summary>
                  <div className="panel backup-options">
                    <button
                      className="button secondary"
                      aria-disabled={importing}
                      onClick={() => {
                        if (!importing) fileRef.current?.click();
                      }}
                    >
                      <Upload size={16} aria-hidden="true" />{" "}
                      {importing ? "Import in progress…" : "Import backup"}
                    </button>
                    <button className="button secondary" onClick={backup}>
                      <ArrowDownToLine size={16} aria-hidden="true" /> Export
                      backup
                    </button>
                  </div>
                </details>
                <input
                  ref={fileRef}
                  hidden
                  type="file"
                  disabled={importing}
                  accept=".json,application/json"
                  aria-label="Backup file"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = "";
                    if (!file || backupImporter.busy) return;
                    setImporting(true);
                    setBackupError("");
                    try {
                      const replaced = await backupImporter.run(file, {
                        current: () => importCurrent.current,
                        confirm: (incoming) =>
                          new Promise((finish) =>
                            setImportPreview({
                              name: file.name,
                              incoming,
                              finish,
                            }),
                          ),
                        backup: download,
                        replace: (incoming) => {
                          try {
                            storedRawRef.current = saveWorkspace(
                              incoming,
                              storedRawRef.current,
                            );
                          } catch (error) {
                            if (error instanceof StorageConflictError)
                              throw error;
                            throw new Error(
                              "The backup could not be saved in this browser. Check storage permissions or available space.",
                            );
                          }
                          setWs(incoming);
                          clearTabStateGroup("planner");
                          clearTabStateGroup("notebook.record");
                          clearTabStateGroup("notebook.study");
                          workbenchReturn.current = null;
                          setWorkspaceEpoch((x) => x + 1);
                          setPlannerVisited(
                            importCurrent.current.page === "planner",
                          );
                          setPendingRecipe(null);
                          setLoadError("");
                          setBlocked(false);
                          setSaveFailure(null);
                        },
                      });
                      if (replaced)
                        setToast(
                          "Backup imported. A safety copy of the previous workspace was requested.",
                        );
                    } catch (error) {
                      setBackupError(
                        error instanceof Error
                          ? error.message
                          : "Could not read this backup.",
                      );
                    } finally {
                      setImporting(false);
                    }
                  }}
                />
              </div>
            </header>
            <main id="main-content" tabIndex={-1}>
              {backupError && (
                <div className="error" role="alert">
                  {backupError} The current workspace was kept.
                </div>
              )}
              {storageError && (
                <div className="error workspace-save-error">
                  <div role="alert">{storageError}</div>
                  {saveFailure?.retryable &&
                    preparedWorkspace.success &&
                    !blocked && (
                      <button
                        className="button small secondary"
                        onClick={() => {
                          if (saveCurrentWorkspace()) {
                            document
                              .getElementById("main-content")
                              ?.focus({ preventScroll: true });
                            setToast("Workspace saved in this browser.");
                          }
                        }}
                      >
                        Retry save
                      </button>
                    )}
                </div>
              )}
              {!preparedWorkspace.success && (
                <div className="error" role="alert">
                  {result.invalidTab
                    ? "Recipe changes are unsaved while an input needs attention."
                    : "Changes are unsaved because the workspace exceeds its record or size limits."}
                </div>
              )}
              {blocked && loaded.unreadable !== null && (
                <button
                  className="button secondary"
                  onClick={() =>
                    downloadWorkspace(
                      "soapbook-unreadable-original.json",
                      loaded.unreadable!,
                    )
                  }
                >
                  Download original unreadable data
                </button>
              )}
              <PageBoundary page={`${page}-${workspaceEpoch}`}>
                <Suspense
                  fallback={
                    <p className="caption" role="status">
                      Loading view…
                    </p>
                  }
                >
                  {page === "workbench" && (
                    <WorkbenchPage
                      recipe={recipe}
                      result={result}
                      baseline={baseline}
                      tab={tab}
                      setTab={setTab}
                      mode={mode}
                      hours={hours}
                      setHours={setHours}
                      setMode={setMode}
                      change={change}
                      updateOil={updateOil}
                      onSetBaseline={() => {
                        setWs((x) => ({
                          ...x,
                          baseline: structuredClone(recipe),
                        }));
                        setToast(
                          "Baseline pinned. Edit the recipe to compare.",
                        );
                      }}
                      onClearBaseline={() =>
                        setWs((x) => ({ ...x, baseline: null }))
                      }
                      onSaveExperiment={saveExperiment}
                      onSaveRecipe={() => saveRecipe()}
                      onNavigate={navigate}
                      showPractice={
                        ws.recipes.length + ws.experiments.length === 0
                      }
                    />
                  )}
                  {page === "recipes" && (
                    <RecipeLibraryPage
                      key={workspaceEpoch}
                      browsing={{
                        query: recipeQuery,
                        filter: recipeFilter,
                        category: recipeCategory,
                      }}
                      onBrowse={(patch) => {
                        if (patch.query !== undefined)
                          setRecipeQuery(patch.query);
                        if (patch.filter !== undefined)
                          setRecipeFilter(patch.filter);
                        if (patch.category !== undefined)
                          setRecipeCategory(patch.category);
                      }}
                      initialId={libraryId}
                      initialProjectId={projectFocusId}
                      onProjectFilterChange={updateScope}
                      onSelect={setLibraryId}
                      recipes={ws.recipes}
                      projects={ws.projects}
                      current={recipe}
                      onChange={(recipes, timing) =>
                        commitWorkspace(
                          { ...ws, recipes },
                          "Recipe changes could not be saved. Check the workbench fields, recipe name, 200-recipe limit, and 20 MiB workspace limit.",
                          timing,
                        )
                      }
                      onLoad={loadRecipe}
                      onWorkbench={returnToWorkbench}
                    />
                  )}
                  {page === "projects" && (
                    <ProjectsPage
                      key={workspaceEpoch}
                      workspace={ws}
                      onChange={(next, timing) =>
                        commitWorkspace(
                          next,
                          "Project changes could not be saved. Check the workbench fields, project name, 100-project limit, and 20 MiB workspace limit.",
                          timing,
                        )
                      }
                      onOpenRecipes={(id) => {
                        setRecipeQuery("");
                        setRecipeFilter("all");
                        setRecipeCategory("");
                        navigate("recipes", projectScope(id));
                      }}
                      onOpenExperiments={(id) => {
                        setNotebookQuery("");
                        navigate("notebook", projectScope(id));
                      }}
                    />
                  )}
                  {page === "costs" && (
                    <CostsPage
                      key={workspaceEpoch}
                      calculation={result.calc}
                      settings={ws.costs}
                      onChange={(costs) => setWs((x) => ({ ...x, costs }))}
                    />
                  )}
                  {page === "research" && <ResearchPage />}
                  {page === "learn" && <LearnPage fragment={fragment} />}
                  {page === "manual" && <ManualPage onNavigate={navigate} />}
                  {page === "glossary" && (
                    <GlossaryPage
                      fragment={fragment}
                      onSearch={clearFragment}
                    />
                  )}
                  {page === "oils" && <OilDataPage fragment={fragment} />}
                  <div hidden={page !== "planner"}>
                    {(plannerVisited || page === "planner") && (
                      <ExperimentPlannerPage
                        projects={ws.projects}
                        key={workspaceEpoch}
                        recipe={recipe}
                        remaining={100 - ws.experiments.length}
                        onLoad={loadRecipe}
                        onOpenNotebook={(ids) => {
                          const batch = ws.experiments.find((experiment) =>
                            ids.includes(experiment.id),
                          );
                          if (batch)
                            openNotebook(
                              batch.id,
                              batch.projectId
                                ? projectScope(batch.projectId)
                                : "none",
                              batch.design?.studyId,
                            );
                          else
                            setToast(
                              "These saved batches are no longer in the notebook.",
                            );
                        }}
                        onSave={(experiments) => {
                          if (experiments.length + ws.experiments.length > 100)
                            throw new Error("Notebook limit reached.");
                          if (!preparedWorkspace.success)
                            throw new Error(
                              "Complete valid workbench fields before saving the plan.",
                            );
                          commitWorkspace(
                            {
                              ...ws,
                              experiments: [...experiments, ...ws.experiments],
                            },
                            "Plan not saved. Check the recipe fields and the 20 MiB workspace limit.",
                          );
                          setToast(
                            `${experiments.length} planned batches saved to the notebook.`,
                          );
                        }}
                      />
                    )}
                  </div>
                  {page === "notebook" && (
                    <NotebookPage
                      selectedId={notebookId}
                      onSelect={setNotebookId}
                      query={notebookQuery}
                      onQueryChange={setNotebookQuery}
                      onWorkbench={returnToWorkbench}
                      key={workspaceEpoch}
                      experiments={ws.experiments}
                      projects={ws.projects}
                      initialProjectId={projectFocusId}
                      onProjectFilterChange={updateScope}
                      studyId={studyFocusId}
                      onStudyFilterChange={(id) =>
                        updateScope(projectFocusId, id)
                      }
                      onSaveRecipe={saveRecipe}
                      onChange={(experiments, timing) =>
                        commitWorkspace(
                          { ...ws, experiments },
                          "Record not saved. Complete valid workbench fields and check the 20 MiB workspace limit.",
                          timing,
                        )
                      }
                      onLoad={loadRecipe}
                    />
                  )}
                  {page === "model" && (
                    <ModelPage onResearch={() => navigate("research")} />
                  )}
                  {page === "plan" && <ProjectPlanPage />}
                  {page === "about" && <AboutPage onNavigate={navigate} />}
                  {page === "preferences" && (
                    <PreferencesPage
                      preferences={ws.preferences}
                      onBackups={() => {
                        if (backups.current) {
                          backups.current.open = true;
                          backupTrigger.current?.focus();
                        }
                      }}
                      onChange={(preferences) =>
                        setWs((current) => ({ ...current, preferences }))
                      }
                    />
                  )}
                  <ViewAnchor page={page} fragment={fragment} />
                </Suspense>
              </PageBoundary>
              <footer className="page-footer">
                <span className="footer-brand">
                  <img
                    src="./soapbook-mark.svg"
                    width="24"
                    height="24"
                    alt=""
                  />
                  Soapbook <span> / </span> Soap formulation and research.
                </span>
                <button
                  className="text-button"
                  onClick={() => navigate("about")}
                >
                  About, data & licensing
                </button>
              </footer>
            </main>
          </div>
          <dialog
            ref={backupDialog}
            className="recipe-load-dialog"
            aria-labelledby="backup-import-title"
            onCancel={(event) => {
              event.preventDefault();
              finishImport(false);
            }}
          >
            <h2 id="backup-import-title">Replace this workspace?</h2>
            {importPreview && (
              <>
                <p>
                  Import <strong dir="auto">{importPreview.name}</strong> to
                  replace the workbench, baseline, saved records, costs and
                  preferences.
                </p>
                <ul>
                  <li>Current workspace · {workspaceCounts(ws)}</li>
                  <li>
                    Incoming backup · {workspaceCounts(importPreview.incoming)}
                  </li>
                </ul>
                <p>
                  Before replacing the workspace, Soapbook requests a download
                  of the current records. Keep it to recover this workspace
                  later.
                </p>
                <div className="recipe-actions">
                  <button
                    autoFocus
                    className="button secondary"
                    onClick={() => finishImport(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="button primary"
                    onClick={() => finishImport(true)}
                  >
                    Download safety copy & replace
                  </button>
                </div>
              </>
            )}
          </dialog>
          <dialog
            ref={loadDialog}
            className="recipe-load-dialog"
            onCancel={() => setPendingRecipe(null)}
            aria-labelledby="load-recipe-title"
          >
            <h2 id="load-recipe-title">Load “{pendingRecipe?.name}”?</h2>
            <p>
              This replaces the current workbench formulation, “{recipe.name}”.
              Save a library copy first if you want to keep it.
            </p>
            {pendingRecipe && (
              <p className="caption">
                Incoming ·{" "}
                {pendingRecipeDetails ||
                  `${pendingRecipe.oils.reduce((sum, oil) => sum + oil.grams, 0).toLocaleString(undefined, { maximumFractionDigits: 2 })} g oils · ${pendingRecipe.lyeMode === "manual" ? "manual NaOH" : `${pendingRecipe.discount}% lye discount`}`}
              </p>
            )}
            {loadError && (
              <div className="error" role="alert">
                {loadError}
              </div>
            )}
            <div className="recipe-actions">
              <button
                className="button primary"
                onClick={() => {
                  if (!pendingRecipe) return;
                  try {
                    const entry = createSavedRecipe(recipe);
                    commitWorkspace(
                      {
                        ...ws,
                        recipes: [entry, ...ws.recipes],
                        recipe: pendingRecipe,
                      },
                      "Could not save the current recipe. Check its fields, the 200-recipe limit, and workspace size.",
                    );
                    setPendingRecipe(null);
                    navigate("workbench");
                    setToast(
                      "Previous workbench recipe saved to the library. Selected recipe loaded.",
                    );
                  } catch (error) {
                    setLoadError((error as Error).message);
                  }
                }}
              >
                Save current & load
              </button>
              <button
                className="button secondary"
                onClick={() => pendingRecipe && applyRecipe(pendingRecipe)}
              >
                Replace without saving
              </button>
              <button
                className="button secondary"
                onClick={() => setPendingRecipe(null)}
              >
                Cancel
              </button>
            </div>
          </dialog>
          {toast && (
            <div
              className="toast"
              role={typeof toast === "string" ? "status" : "alert"}
            >
              {typeof toast === "string" ? (
                <Check size={17} aria-hidden="true" />
              ) : (
                <TriangleAlert size={17} aria-hidden="true" />
              )}
              <span>{typeof toast === "string" ? toast : toast.error}</span>
              <button
                className="icon-button"
                aria-label="Dismiss notification"
                onClick={() => setToast("")}
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>
      </NavigationContext.Provider>
    </PreferencesContext.Provider>
  );
}
