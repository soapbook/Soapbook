# Workspace records and tab state

Soapbook stores records locally in the browser. Development and hosted HTTPS
origins have separate workspaces. There is no account, server copy,
synchronization or automatic backup.

## Hosting multiple copies

The browser shares local storage across an origin (protocol, hostname and
port), including pages at different paths. Host Soapbook on its own HTTPS
origin when the workspace needs to be separated from other applications.

Two trusted Soapbook copies on one origin can use separate workspace keys.
Build one copy with a stable, non-identifying namespace:

```bash
VITE_SOAPBOOK_WORKSPACE_NAMESPACE=preview npm run build
```

The namespace is included in the public JavaScript. Any other page on the origin
can still access its storage. The default key remains `soapwork.workspace.v1`.
When you change a namespace, the old workspace stays under its previous key.
Export it from the original copy and import it into the new copy to move it.

## What is stored

| State                                                                                       | Storage and lifetime                                         | In workspace backup |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ------------------- |
| Workbench, baseline, saved recipes, projects, batches and observations, costs, preferences  | Local storage; shared by tabs on the same origin             | Yes                 |
| Page and library/notebook project or notebook study scope                                   | URL query; survives reload, bookmarks and new-tab navigation | No                  |
| Searches, filters, selections, oil comparisons, editor tabs and chart settings              | Session storage; per tab and site path, survives reload      | No                  |
| Learning practice settings and practice baseline                                            | Session storage; per tab and site path, survives reload      | No                  |
| Planner design, source recipe snapshot, notes and destination                               | Session storage; per tab and site path, survives reload      | No                  |
| Drying and quality reading drafts, study mass drafts, date drafts and successful batch fits | Session storage; per tab and site path, survives reload      | No                  |

Quality drafts are specific to the batch and measurement type. On first use
a new type starts with the selected sample and day, an empty result and
an empty method. Switching back restores that test's own draft, including
any explicit zero. Saving clears the value for the next reading. Existing
single-test drafts are retained under their selected type.

Duplicating a tab can copy its initial session settings; subsequent changes are
independent. Closing a tab normally ends its session, though browser session
restore can retain it. With session storage unavailable, URL destinations still
work. Notebook selection/search and recipe search/status/category stay in
application memory across navigation; other view settings last while their
owning view is mounted. Reload may restore older cached settings when writes
were unavailable.

The Start here lessons use URL fragments (`?page=learn#learn-recipe`, for
example) for reload, bookmarks and browser history. A plain Start here link
opens the first lesson. Practice recipes and pinned practice baselines are
separate from the workbench, saved recipes and notebook: learning controls
never load or save a workspace recipe. New tabs start independently; a
duplicated tab can inherit the initial practice settings.

Lesson and ingredient-collection links select content without scrolling to a
heading or resetting the page position. Opening a different page starts at the
top; manual chapters, glossary definitions and other content anchors still
scroll to their targets. Browser history retains its normal scroll restoration.

Kaolin and colloidal-oatmeal masses are included in recipes and backups. Older
records missing these fields default to zero; existing records are retained.

Workspace format **2** stores temperatures in Kelvin and retains original numeric
entries and units. Reading supported format-1 Celsius records converts their
temperatures without changing notes or observations. The local-storage key
remains `soapwork.workspace.v1` to retain existing workspaces; its suffix is not
the current backup version. No downgrade compatibility is promised. Historical
snapshots retain model-version labels, but calculations use the installed model
and oil catalog.

Recipes additionally retain added glycerol solution mass/concentration and
pre-made citrate mass/hydrate form, dry sodium gluconate mass and sorbitol material mass/concentration. Earlier records default to zero added masses
without changing notes, observations or model-version labels. These defaults can
normalize stored JSON bytes on opening the updated app; substantive records are
preserved. Origin and processing are reference metadata, not lot certificates in
backups. Sorbitol defaults to zero mass and 100% fraction when absent; these
defaults apply to the workbench, baseline, saved recipes and batches.
Glossary searches, ingredient searches, use-case/family/origin/support filters and oil/additive comparison selections remain
per-tab. Collection links override the tab’s remembered ingredient section; without
a collection fragment, reopening the page keeps its last section. Filtering
does not remove selected comparison ingredients. Inactive collections stay
mounted during section switches, so their in-memory settings and disclosures
also survive when session storage is restricted.

## Export and restore

**Export backup** downloads the complete workspace JSON. Keep it outside the
repository. Site-data deletion, profile changes and storage loss require an
export for recovery. Research JSON, timeline/plan CSV and cost-study reports
cannot restore a workspace.

Before sharing an export, check the file itself for identifying names, notes,
sample and lot identifiers, timestamps and prices. A cost study also includes
the worksheet settings, including the selected electricity region. Share an
unfiltered library or notebook URL when you want to omit project or study
identifiers from the link.

Open **Backups** and choose **Import backup**. Soapbook validates the incoming
file and shows the filename and record counts for both workspaces. Cancel to
keep working, or choose **Download safety copy & replace**. The app prepares
the safety copy from the latest workspace, including edits made during the file
read. Invalid current fields, safety-copy preparation failures, or a failed or
stale browser-storage write stop replacement. Confirm that the safety copy
downloaded before relying on it. Successful import replaces the full workspace
and resets the planner draft and record editors. Ordinary per-tab selections
fall back to available records when their saved IDs no longer exist.

The planner draft retains cleared levels across reload so they can be completed
without resetting the other levels or settings. The project destination is part
of the draft. Saving assigns
all randomized runs to that project; Unassigned saves null assignments. If the
selected project is deleted while the planner is hidden, saving is disabled
until another project or Unassigned is selected. Changing the destination applies
to the next save, which creates new snapshots; it does not move previously saved
batches. Workspace validation still rejects assignments to missing projects.

Opening a project's recipes clears recipe search/category filters and includes
archived recipes in that project. Opening its batches clears notebook search.
Project-specific filter links encode the project ID separately from the All and
Unassigned choices, including for imported IDs named `all` or `none`. Ordinary
older project links remain usable.
Saving a workbench or notebook recipe copy clears conflicting recipe filters
and selects the new copy, including when session storage cannot be written.

Notebook search matches every query term against the saved batch name and planned
factor, combined with the selected project scope. Editable notes do not determine
visibility. Search and selected batch remain per-tab. **Record & open notebook** saves an
independent snapshot and opens that new record. **Open saved batches** in the
planner opens the first surviving run with the study and project filters applied.
Both actions clear notebook search so older search terms cannot hide the saved
records. These handoffs also work in memory when session storage is unavailable.
**Date made** is an optional calendar date for mixing (day 0), stored
separately from the day the record or plan was saved. It travels in workspace
backups. Adding, correcting or removing that date leaves the recorded
measurement ages and recipe snapshot intact. Older batches keep their notes
and can be dated when the mixing date is known.
With a study selected, expand **Study mass readings** to view saved masses and
enter missing masses for a common day since mixing. The table includes all
surviving runs in the study, including any moved to a different project. A save
adds the entered readings together to the notebook. Use the individual batch
to add notes, correct earlier readings or add same-day replicates.
Unsaved study masses stay with the day entered. If you switch days, return to
the draft's day to save it. Use **Use entered masses for day …** if the masses
were entered under the wrong age.
Notebook drafts and drying fits stay in the same tab when switching batches
or reloading, when session storage is available.
A fit is shown while its day and mass inputs match the saved readings. A change
to those inputs prompts a refit. Replacing the workspace from a backup clears
these drafts and fits. Use **Edit** to correct a saved reading. If a reading
changed since you opened a correction, reopen the current reading before
applying the correction.

Loading a recipe replaces the full workbench formulation, including optional
original temperature entries; it does not merge metadata from the previous
recipe. **Delete batch** in the notebook asks for confirmation identifying the
batch and its drying/quality observation counts. It removes that snapshot, notes
and observations, freeing a slot at the 100-batch limit; other batches, saved
recipes and projects are kept. Export a backup first if you may need the record;
batch deletion cannot be undone in the app. Observation removal asks for confirmation before deleting the reading
and its note or test conditions. Quality-entry failures appear beside the form
and retain its inputs for correction. Both observation editors support Enter
from single-line inputs and an explicit add button; Enter in method/conditions
textareas keeps its normal newline behavior. Explicit notebook saves check
browser storage before reporting success. When a write fails, retry from the
retained draft after fixing the cause. If another tab changed the workspace,
export any unsaved session records before reloading. An unreadable workspace
still opens a recovery session and can collect records for export.

Library and project actions also check browser storage before applying a save,
rename, assignment or deletion. **Save current & load** keeps the current
workbench and the load dialog open if saving the previous recipe fails. Notes
autosave and remain in the session if storage rejects a write. Export a backup
to keep session records, including edits made during recovery.

Limits are 100 projects, 200 saved recipes, 100 batches, and 500 drying plus 500
quality observations per batch. IDs must be unique within their collections,
project assignments must exist, and backup size is at most 20 MiB of UTF-8 text.
Browser quotas can be lower. Invalid incoming records are rejected without
truncation. Invalid current workbench fields also prevent import because a valid
before-import backup cannot be made; complete those fields first.

## Save failures and recovery

- **Unsaved changes:** the workspace is invalid. Use the workbench's
  **Go to** button to reach the marked input. An invalid discount, weighed
  NaOH amount or heated hold remains editable after switching modes. Complete
  indicated fields before relying on persistence or export.
- **Session only / storage error:** export this session before leaving and
  check the displayed reason. After restoring space or write access, choose
  **Retry save** to save the session as entered. The retry checks for a newer
  workspace before writing.
- **Unreadable stored data:** a fresh session opens without overwriting the
  original. Use the recovery action to download its exact contents. Import a
  valid backup to restore persistence; import first prepares a single
  `soapbook-before-import-recovery.json` download containing the validated
  current session, including records created during recovery, plus the exact
  original text in `recovery.unreadableOriginal`. This file can restore the
  session through Import backup; its extra recovery field remains in the
  downloaded file and is not stored as a workspace record. The separate recovery
  action still downloads the original text directly. Invalid current records,
  a combined file over 20 MiB or a download preparation error prevents
  replacement. Confirm the download completed before relying on it.
- **Another tab changed this workspace:** its stale save is refused. Export
  that session before reloading to read the stored revision. Reconcile useful
  records deliberately; importing a backup replaces the workspace.

The stale-tab check compares expected stored bytes immediately before writing.
It is optimistic protection, not an atomic multi-tab transaction; truly
simultaneous writers can race. Prefer one editing tab and other tabs for browsing
when reliable retention matters. Browsing settings do not modify workspace
records. Navigation and tab-cache failures do not clear records.

Legacy batch calendar dates display without a timezone shift; timestamps display
in local time. Missing or unparseable dates show “Date not recorded”; the original
value remains in backups.

Glossary links use `?page=glossary#term-id` and retain the destination on reload,
bookmarks and new-tab navigation. A linked definition stays visible even when
that tab has a saved search. In-app reference links preserve the open planner
draft.
