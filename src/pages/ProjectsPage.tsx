import { useState } from "react";
import useTabState from "../shared/useTabState";
import { tabId } from "../app/tabState";
import { FolderPlus, Trash2 } from "lucide-react";
import WorkspaceIcon from "../shared/WorkspaceIcon";
import type { Project, Workspace } from "../domain/schema";

export default function ProjectsPage({
  workspace,
  onChange,
  onOpenRecipes,
  onOpenExperiments,
}: {
  workspace: Workspace;
  onChange: (next: Workspace, timing?: "autosave") => void;
  onOpenRecipes: (projectId: string) => void;
  onOpenExperiments: (projectId: string) => void;
}) {
  const [name, setName] = useState("");
  const [selectedId, setSelectedId] = useTabState(
    "projects.selected",
    "",
    tabId,
  );
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState("");
  const selected =
    workspace.projects.find((p) => p.id === selectedId) ??
    workspace.projects[0];
  const save = (next: Workspace, timing?: "autosave") => {
    try {
      onChange(next, timing);
      setError("");
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    }
  };
  const update = (patch: Partial<Project>, timing?: "autosave") => {
    if (!selected) return;
    save(
      {
        ...workspace,
        projects: workspace.projects.map((p) =>
          p.id === selected.id
            ? { ...p, ...patch, updated: new Date().toISOString() }
            : p,
        ),
      },
      timing,
    );
  };
  const recipeCount = (id: string) =>
    workspace.recipes.filter((r) => r.projectId === id).length;
  const experimentCount = (id: string) =>
    workspace.experiments.filter((e) => e.projectId === id).length;
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Projects</h1>
          <p>
            Group related recipes and batches. Keep your questions and decisions
            together.
          </p>
        </div>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div className="recipe-library-grid">
        <aside className="panel recipe-browser hemmed" aria-label="Projects">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const trimmed = name.trim();
              if (!trimmed) return;
              const now = new Date().toISOString();
              const project: Project = {
                id: crypto.randomUUID(),
                name: trimmed,
                notes: "",
                created: now,
                updated: now,
              };
              if (
                save({
                  ...workspace,
                  projects: [...workspace.projects, project],
                })
              ) {
                setSelectedId(project.id);
                setConfirmDelete(false);
                setName("");
              }
            }}
          >
            <label className="field">
              <span>New project name</span>
              <input
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Olive oil comparison"
              />
            </label>
            <button className="button primary" type="submit">
              <FolderPlus size={16} /> Create project
            </button>
          </form>
          <p className="caption">{workspace.projects.length} of 100 projects</p>
          <div className="recipe-list">
            {workspace.projects.map((project) => (
              <button
                key={project.id}
                className={`recipe-card ${selected?.id === project.id ? "active" : ""}`}
                aria-pressed={selected?.id === project.id}
                onClick={() => {
                  setSelectedId(project.id);
                  setConfirmDelete(false);
                }}
              >
                <span className="recipe-card-title">{project.name}</span>
                <small>
                  {recipeCount(project.id)} recipes ·{" "}
                  {experimentCount(project.id)} batches
                </small>
              </button>
            ))}
          </div>
        </aside>
        <div className="recipe-library-content">
          {selected ? (
            <section className="panel sheet">
              <div className="panel-heading">
                <div>
                  <span className="eyebrow">PROJECT RECORD</span>
                  <h2>{selected.name}</h2>
                </div>
              </div>
              <ProjectName
                key={selected.id}
                project={selected}
                onSave={(value) => update({ name: value })}
              />
              <label className="field">
                <span>Project notes</span>
                <textarea
                  maxLength={10000}
                  value={selected.notes}
                  onChange={(e) =>
                    update({ notes: e.target.value }, "autosave")
                  }
                  placeholder="Question, planned comparisons, observations, and next steps…"
                />
              </label>
              <p className="caption">
                {selected.notes.length.toLocaleString()} / 10,000 characters.
                Batch conditions and measurements belong in each batch record.
              </p>
              <div className="recipe-actions">
                <button
                  className="button secondary"
                  aria-label={`Open project recipes (${recipeCount(selected.id)})`}
                  onClick={() => onOpenRecipes(selected.id)}
                >
                  <WorkspaceIcon name="recipes" size={17} /> Recipes{" "}
                  <span className="tag">{recipeCount(selected.id)}</span>
                </button>
                <button
                  className="button secondary"
                  aria-label={`Open project batches (${experimentCount(selected.id)})`}
                  onClick={() => onOpenExperiments(selected.id)}
                >
                  <WorkspaceIcon name="notebook" size={17} /> Batches{" "}
                  <span className="tag">{experimentCount(selected.id)}</span>
                </button>
              </div>
              <button
                className="button small secondary"
                onClick={() => setConfirmDelete(true)}
              >
                <Trash2 size={15} /> Delete project
              </button>
              {confirmDelete && (
                <div className="recipe-confirm" role="alert">
                  <p>
                    Delete “{selected.name}”? Its recipes and batch records will
                    remain, with no project assigned.
                  </p>
                  <div className="recipe-actions">
                    <button
                      className="button primary"
                      onClick={() => {
                        if (
                          save({
                            ...workspace,
                            projects: workspace.projects.filter(
                              (p) => p.id !== selected.id,
                            ),
                            recipes: workspace.recipes.map((r) =>
                              r.projectId === selected.id
                                ? { ...r, projectId: null }
                                : r,
                            ),
                            experiments: workspace.experiments.map((e) =>
                              e.projectId === selected.id
                                ? { ...e, projectId: null }
                                : e,
                            ),
                          })
                        ) {
                          setSelectedId("");
                          setConfirmDelete(false);
                        }
                      }}
                    >
                      Confirm delete
                    </button>
                    <button
                      className="button secondary"
                      onClick={() => setConfirmDelete(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </section>
          ) : (
            <section className="panel recipe-welcome hemmed">
              <h2>Start a project</h2>
              <p>
                Create a project to group related recipes and experiments.
                Existing records stay unassigned until you place them in a
                project.
              </p>
            </section>
          )}
        </div>
      </div>
    </>
  );
}

function ProjectName({
  project,
  onSave,
}: {
  project: Project;
  onSave: (name: string) => void;
}) {
  const [draft, setDraft] = useState(project.name);
  return (
    <label className="field">
      <span>Project name</span>
      <input
        required
        maxLength={100}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          const value = draft.trim();
          if (value && value !== project.name) onSave(value);
          else setDraft(project.name);
        }}
      />
    </label>
  );
}
