# Recipe library

The library stores reusable formulations separately from experiment batch records. Save a copy from the workbench or notebook, then search names, ingredient names and notes; sort by last edit, name or total oil mass. Favorites exclude archived recipes. Archives remain available for comparison and backups.

Search and **Show** stay visible above the saved recipes. Open **Project,
category & sort** for the other browsing controls. Closing it keeps the selected
settings; applied project/category filters and nondefault sorting remain visible
in its summary. Reopening the page starts with this disclosure closed without
resetting the tab's browsing settings. **Show all recipes** clears filters when
no records match.

Projects group related saved recipes and batch records. Create a project on the Projects page and record its question, plan and next steps in project notes. Assign a saved recipe in its details or a batch in the experiment notebook; filter either list by project. The planner's **Save batches to project** destination assigns every run in that save together; Unassigned is the default. A recipe also has a free-text category, with existing categories suggested while typing and available as a library filter. Favorites remain independent of projects and categories. Records stay unassigned until you place them in a project. A recipe copied from a batch keeps that batch's project; duplicating a library recipe keeps its project and category.

The project's **Recipes** action clears search, category and visibility filters
and shows all its recipes, including archives counted in the project total.
**Batches** clears notebook search and shows the project's batches. Ordinary
navigation retains browsing settings. These actions work in application memory
when session storage is restricted; they do not depend on writing the view cache.

Deleting a project requires confirmation. Its recipes and batches remain, become unassigned, and retain their own notes and measurements. Project names and notes are included in workspace backups. The limit is 100 projects; each name is at most 100 characters and notes at most 10,000 characters. Recipe categories are at most 80 characters. Imports reject duplicate project IDs or assignments to missing projects.

Select a recipe to rename it, write notes, duplicate it, archive/restore it, or delete it with confirmation and a session undo. Changing search, sorting, or filters cancels a pending action confirmation. Undo clears the filters so the restored recipe is visible. Editing in the workbench does not change a saved copy. Use **Update from workbench** and confirm the replacement to update that formulation while preserving its library notes and favorite status.

While focus remains within the selected recipe's details and actions, it stays
open even if an edit removes its search match. Moving from notes to Favorite,
Archive or Load keeps that recipe as the action target. Filtering resumes when
focus leaves the details pane or you change the browsing controls.

**Details** lists ingredients, oil percentages, supplier SAP overrides and all process/additive settings. **Timeline** reuses the model's reaction and drying results, inventory, sensitivity scenarios, numerical table and CSV export. **Compare** selects a second saved recipe, highlights formulation differences, and overlays its timeline at the same elapsed time. The two batches retain their actual masses; oil percentages help compare different batch sizes. These remain illustrative scenarios, not validated cure-completion predictions.

Comparison highlights use entered values before display rounding. Repeated rows
of the same oil retain each mass/SAP pair; reordering those rows does not change
the comparison.

The timeline CSV follows the selected Making or Curing mode and includes both
recipes when comparing. Each row identifies the current/baseline scenario,
recipe name, mode, elapsed hours and days, and theoretical inventories. It
exports the full displayed time grid, including half-hour Making points, rather
than only the inspected time. It does not include measurements or restore records.

Loading a different formulation prompts to save a library copy of the current workbench, replace it without saving, or cancel. Original notebook experiments remain unchanged.

## Data and compatibility

- Up to 200 library records, each with a unique ID, creation/update timestamps, model version, full recipe, notes (10,000 characters), favorite flag and archive flag.
- The existing validated workspace backup and browser-local persistence include the library.
- Supported backups without a library field default that field to an empty list;
  the import retains records present in the backup and replaces the workspace.
- Existing 20 MiB workspace validation and stale-tab storage protection continue to apply.
- Browser storage may be smaller than the backup limit; the app displays persistence errors.
- Older app versions do not preserve the added library field. Retain a current backup before downgrading.
- Historical calculations use the installed model/catalog; the saved model version is displayed for reference.

See [storage and recovery](STORAGE.md) for the current import contract and
[the validation record](VALIDATION.md) for dated checks of this feature.
