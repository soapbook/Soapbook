import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Menu, Search, X } from "lucide-react";
import type { Page } from "./navigation";
import { pageLabels, viewHref, matchesPageSearch } from "./navigation";
import WorkspaceIcon from "../shared/WorkspaceIcon";
import { IconButton } from "../shared/ui";

const groups = [
  {
    label: "Formulate",
    items: ["learn", "workbench", "recipes", "projects", "oils", "costs"],
  },
  { label: "Observe", items: ["planner", "notebook"] },
  { label: "Reference", items: ["research", "manual", "glossary", "model"] },
  { label: "Workspace", items: ["plan", "preferences", "about"] },
] satisfies { label: string; items: Page[] }[];

export default function WorkspaceNavigation({
  page,
  onNavigate,
  version,
}: {
  page: Page;
  onNavigate: (page: Page) => void;
  version: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const openIndex = () => {
    setQuery("");
    dialog.current?.showModal();
    search.current?.focus();
  };
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        !event.repeat &&
        !event.isComposing &&
        !event.defaultPrevented &&
        event.key.toLowerCase() === "k"
      ) {
        // Keep confirmation dialogs in control of their own keyboard flow.
        if (document.querySelector("dialog[open]:not(.navigation-dialog)"))
          return;
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else {
          setQuery("");
          dialog.current?.showModal();
          search.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 781px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);
  const activate = (event: MouseEvent<HTMLAnchorElement>, next: Page) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    dialog.current?.close();
    onNavigate(next);
  };
  const matchingGroups = groups
    .map((group) => ({
      ...group,
      items: group.items.filter((id) =>
        matchesPageSearch(id, group.label, query),
      ),
    }))
    .filter((group) => group.items.length > 0);
  const matchCount = matchingGroups.reduce(
    (sum, group) => sum + group.items.length,
    0,
  );
  const renderLinks = (sections: typeof groups | typeof matchingGroups) =>
    sections.map((group) => (
      <div
        className="nav-group"
        data-section={group.label.toLowerCase()}
        key={group.label}
      >
        <div className="nav-label">{group.label}</div>
        {group.items.map((id) => (
          <a
            key={id}
            className={`nav-link${page === id ? " active" : ""}`}
            href={viewHref(window.location.search, id)}
            aria-current={page === id ? "page" : undefined}
            onClick={(event) => activate(event, id)}
          >
            <WorkspaceIcon name={id} />
            <span>
              {id === "model" ? "How the model works" : pageLabels[id]}
            </span>
          </a>
        ))}
      </div>
    ));
  return (
    <aside className="sidebar">
      <a
        className="brand"
        aria-label="Soapbook workbench"
        href={viewHref(window.location.search, "workbench")}
        onClick={(event) => activate(event, "workbench")}
      >
        <img
          className="brand-mark"
          src="./soapbook-mark.svg"
          width="48"
          height="48"
          alt=""
        />
        <div className="brand-wordmark">
          soapbook<span>SOAP RESEARCH NOTEBOOK</span>
        </div>
      </a>
      <button
        type="button"
        className="button secondary page-finder"
        onClick={openIndex}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
      >
        <Search size={16} aria-hidden="true" /> Find a page{" "}
        <kbd>Ctrl / ⌘ K</kbd>
      </button>
      <nav aria-label="Main navigation">{renderLinks(groups)}</nav>
      <div className="mobile-navigation">
        <span>{pageLabels[page]}</span>
        <button
          type="button"
          className="button secondary"
          aria-haspopup="dialog"
          onClick={openIndex}
        >
          <Menu size={18} aria-hidden="true" /> All pages
        </button>
      </div>
      <dialog
        ref={dialog}
        className="navigation-dialog"
        aria-labelledby="navigation-title"
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === "Escape") {
            event.preventDefault();
            dialog.current?.close();
            return;
          }
          if (event.key !== "Tab") return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>(
            "button, input, a[href]",
          );
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
      >
        <div className="navigation-dialog-heading">
          <h2 id="navigation-title">All pages</h2>
          <IconButton
            label="Close navigation"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} aria-hidden="true" />
          </IconButton>
        </div>
        <label className="field page-finder-search">
          <span>Find a page</span>
          <input
            ref={search}
            type="search"
            value={query}
            placeholder="Recipe, observations, research…"
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.nativeEvent.isComposing &&
                matchingGroups.flatMap((group) => group.items).length === 1
              ) {
                event.preventDefault();
                dialog.current?.close();
                onNavigate(matchingGroups[0].items[0]);
              }
            }}
          />
        </label>
        <p className="caption" role="status">
          {matchCount} {matchCount === 1 ? "page" : "pages"} · Tab to a page;
          Enter to open. Escape to close.
        </p>
        {matchingGroups.length === 0 && (
          <p>
            No pages match. Try a page name or Formulate, Observe, Reference or
            Workspace.
          </p>
        )}
        <nav aria-label="All pages">{renderLinks(matchingGroups)}</nav>
      </dialog>
      <div className="sidebar-bottom">
        <span className="sidebar-records">Records saved in this browser</span>
        <span className="version">RESEARCH PREVIEW · v{version}</span>
      </div>
    </aside>
  );
}
