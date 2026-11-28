# Soapbook usability review

**26 November 2026 · Hosted research preview · Model 0.8.2**

Soapbook works well as a research notebook once I know where to look. I could
change a recipe, compare it with a baseline, save it, plan a controlled trial
and fit a drying curve. The main friction was seeing the result of the action
I had just taken. This was most apparent when a result was far below its
inputs, an action replaced another record, or the app changed pages after
saving. I would address the four findings in the first section before a
wider release.

## Fix first

### A currency change silently relabels the U.S. rate

In Costs & heating I changed the currency from USD to EUR while the U.S.
national commercial preset supplied 0.1407 USD/kWh. The preset switched to
Custom rate, the location control became disabled, and the input kept
`0.1407`. The electric setup then priced 0.563 kWh at **0.08 EUR** without
requiring me to confirm a rate in euros. The U.S. source and update date were
still visible. Separately, clearing the currency input before typing produced
`USDEUR`. Selecting the text and typing over it produced `EUR`.

Let the currency field be blank during editing. When a currency change
invalidates the active preset, mark the electricity rate as needing input or
explicit confirmation before calculating its cost. Preserve the previous
value where the user can recover it. Keep the existing distinction between
unknown and zero prices. Verify USD → EUR → USD with a preset and with a
manually entered rate.

### Import replaces the workspace immediately

I exported a workspace with one project, one recipe and seven batch
snapshots. I changed the workbench name and chose the exported backup. The
app restored the old name immediately, downloaded
`soapbook-before-import.json`, and told me to check the safety copy after
replacement. A malformed file left the workspace intact. Its rejection
message listed several possible causes, including duplicate IDs and the
20 MiB limit, without identifying the parse error.

Show a confirmation after reading a valid file. Include the filename, the
record counts in each workspace, and what will be replaced. Keep Cancel and
an explicit replacement action. Give the safety copy a visible step and
name the actual failure when a file cannot be imported. Recheck both the
successful recovery path and the case where the previous copy is unavailable.

### An invalid field pauses results without showing where to fix it

In Workbench I cleared **NaOH purity**. Calculated results and the chart
disappeared. The page showed a workspace-wide message about valid fields and
the storage limit, plus `purity: Invalid input: expected number, received NaN`
in the results area. Re-entering 98 brought the results back. The raw property
name and parser wording made the message harder to connect to the field.

Show a short field-specific error beside the input and link to it from any
summary. Keep a stable results area with a clear paused state, so correcting
the field does not require finding the chart again. Exercise keyboard focus
and error announcements for missing values and out-of-range values.

### The mobile workbench puts the payoff several screens down

At **390 × 844** in dark mode the first screen showed the product header, two
Workbench labels, backup icons, three actions, help, the recipe name and the
editor tabs. The oil controls continued for several screens. The
**Making & drying** heading started about **2,610 CSS pixels** down the page,
and lye and water amounts sat below the blend editor. This makes it hard to
see whether an oil or alkali edit changed the amount I care about.

Give the narrow layout a compact recipe-and-results summary or an **Inputs /
Results** switch that preserves scroll position. Put the calculated lye and
water amounts within reach of the fields that change them. Consolidate the two
mobile page labels and make backup controls discoverable through a named
workspace action. At desktop width, bring the editable and calculated
quantities into the first useful screen while keeping the model caveat nearby.

## Make the research workflow easier to follow

### Make “baseline,” “saved recipe,” and “batch snapshot” visible as distinct records

I named the workbench recipe, pinned it at a 5% discount, then changed the
discount to 7%. The reagent changed from 142.5 g to 139.5 g, and the timeline
showed a current-minus-baseline difference. The baseline carried the same
recipe name, and the chart legend labeled the live series **Current recipe**.
To remember which formulation I had pinned, I had to rely on my memory of
the edit. The **Pin comparison** action kept the same label after pinning.

Use a stable **Pinned baseline** label and show a small identifier with
salient settings such as the discount, batch scale or pin time. Label the
action **Replace baseline** after pinning. Show the current and baseline lye
and water amounts side by side when the baseline is active. Preserve the
existing clearing, curve toggles and keyboard timeline controls.

### Make recipe save and replacement actions predictable

**Save recipe** opened the library with the new saved recipe selected.
**Record batch** opened the notebook with a new batch. Those destinations
were useful, but switching context after a save interrupted iterative edits.
In the library I could duplicate the recipe and use **Compare with**.
The recipe detail retained functional controls for loading and updating the
selected record, but mixed editing metadata, archive actions and formulation
info in one long panel.

Make the destination explicit on actions that navigate, and provide a quick
way to return to the same workbench view. Put the saved lye and water amounts
and the Comparison entry point above management actions. Put the less common
actions together where their effects on the saved copy are clear.

### Give planner variants an identity when they enter the workbench

In the planner, I opened the 3% variant of my 7% working recipe. The warning
correctly offered **Save current & load**, **Replace without saving**, and
**Cancel**. The incoming and current recipes had the same name in the
dialog. It gave me no compact way to identify the incoming 3% variant or
its smaller batch scale.

Show the factor, level and scaled oil mass in the prompt. Carry the study
and variant identity into the working copy so two variants saved separately
can be recognized in the library. Keep the existing save-before-replace
choice.

### Keep a planner draft recoverable and take the user to the saved runs

I used three levels and two blocks, selected a project, and saved six
snapshots. The planner showed the run order and disabled the save action
after recording them. **Open saved batches** selected the newly saved first run, but
opened **All projects** and included my unrelated seventh batch. An unsaved
study name later reset to **Reference blend trial** when I reopened the
planner via a full page load.

Restore an unfinished draft in the same tab after reload and show which
workbench snapshot supplied its inputs. Have **Open saved batches** filter
to the just-saved runs or the selected project. Label notebook rows as
planned snapshots where appropriate. The selected detail already has a run
number, block and seed. A short identifier in the list would make it easier
to pick the correct batch before entering a reading.

### Make repeated readings deliberate

After adding a drying reading, the form retained the exact day and mass
with **Add reading** still available. Adding another mass on day 8 saved a
separate observation, so the list contained two entries at that time. The
chart inspector identified the second as **Reading 4**. Multiple readings can be useful,
but an accidental repeat click on an unchanged form is easy to miss.

Keep the time as a starting point for a repeat and clear or explicitly mark
the submitted mass. Flag an exact duplicate and make a same-day replicate a
clear choice. Give corrections a visible edit path so a transcription error
does not require interpreting removal as the only correction mechanism.

### Connect measurement errors and fit results to the next action

With the required quality fields blank, **Add quality observation** returned
one message covering day, value, sample ID and test conditions. Adding a
sample ID and conditions let me save a synthetic indentation observation.
On the drying side, three readings gave an 11.88-day fitted half-life with a
fixed floor, and the chart exposed measured-minus-model differences at exact
days. Adding a fourth reading cleared the earlier fit from the chart.

Mark the missing quality fields next to their controls. When readings change,
say that the fit needs to be rerun and offer the action close to the chart.
Make **Use fit in workbench** explain which recipe and assumption it will
apply before loading. Preserve the fixed-floor note and the distinction
between a fitted curve and observed readings.

## Improve discovery and reading

### Route common tasks, including backup and lye calculation

The mobile page finder focused its search field, announced result counts,
and put focus back on **All pages** when I pressed Escape. Searching for
**drying** found the notebook. **backup** and **lye calculator** returned
zero pages. The icon-only backup actions also depend on recognizing an
up-arrow and a down-arrow.

Add common task aliases, including lye calculation and backup. Include a
named entry for backups and local records, with visible upload and download
labels where space permits. Keep the current page-group navigation for
users who want to browse.

### Remove the hidden keyboard stop after Export backup

Tabbing from **Export backup** focused **Backup file**, a visually hidden
1 × 1 pixel input. The adjacent **Import backup** button already opens the
native chooser. Sighted keyboard users can lose track of where focus went.

Keep the labeled Import button as the keyboard target and move the helper
input out of sequential focus. Verify the next visible focus target and
check focus after both selecting and cancelling a file.

### Let a search result replace a default ingredient comparison

The Ingredient page opens with all four oil comparison slots filled. I
searched for **ricinoleic** and got Castor oil with a helpful matching-use
excerpt. The four unrelated defaults still filled the comparison, and the
page told me to uncheck an ingredient to replace it. I had to manage the
default selection before inspecting the match alongside it.

Offer **Inspect Castor oil** or **Replace an oil** directly on the result
while retaining the four-item comparison. Keep the detailed match excerpts
and the Clear/Restore controls. A standalone ingredient view would also
make an individual reference easier to reach from the workbench.

### Keep mobile comparison rows legible while scrolling

At 320 pixels with larger interface text enabled, the outer page still fit.
The saved-recipe comparison table was about 621 pixels wide inside a
242-pixel region. The readings, planned runs and heating comparisons also
scrolled within their tables. At 390 pixels, the recipe comparison wrappers
were keyboard-focusable. Reading the right-hand values requires scrolling
past some of the row labels.

Keep row names visible in the two-recipe comparison or show paired values
and deltas in a stacked row on narrow screens. Add visible scroll cues to
tables that retain a wide layout. Preserve semantic table markup and focus
access. Check the action columns and units with larger text at 320 pixels.

### Surface the short path into the learning and reference material

The **Try a practice recipe** lesson gave one action immediately. I changed
Coconut share with an arrow key, saw the amount update, and the workbench
recipe stayed separate. I reached the lesson through the workbench's
beginner link. On a fresh visit, the default landing page presented the
busy editor before I understood which parts were practice and which edits
would autosave. The mobile Research library also opened with all 66 cards
on one page. Searching for **CXS 210-1999** found both the current and older
records, and a zero-result search offered a clear recovery action.

Make **Try a practice recipe** a stronger first-visit entry and keep a direct
path to the workbench for returning users. On a narrow Research page, give
the search and scope filters precedence, and consider compact cards with
the finding, review scope and source link visible. Keep year and edition
clear at a glance. Preserve the detailed rights, methods and limitations.

### Lead the costs worksheet with one complete heating estimate

I could enter a power rating, duration and on-fraction and see the estimated
energy. The defaults began with three alternatives, all with **Not entered**
or **Incomplete** in the comparison. A person who just wants a first
estimate has to connect the collapsed setup to several missing inputs.
The regional menu handled 52 locations and keyboard typeahead moved to
California. The date, sector and utility-bill guidance were available.

Show one editable setup in a clear first-run state, with the specific inputs
needed to calculate it. Follow with adding a second setup for comparison.
Explain on-fraction beside the field in everyday terms. Preserve the
distinction between metered input, rated-power estimates and incomplete
material costs.

## What to preserve

- The app consistently distinguishes calculated amounts, assumed time curves
  and measured observations. The model caveats belong close to the results.
- Ingredient provenance and source review scope are visible and specific.
  Search can explain why an ingredient matched within its notes.
- Batch snapshots, recipe copies, planner blocks and separate quality records
  give a comparison enough context to reproduce it.
- The notebook visual identity remains legible in both tested themes. Narrow
  pages kept their outer width. Keyboard controls and scoped table scrolling
  helped the dense views remain usable.

## Coverage and limits

I used the hosted HTTPS preview in a disposable T3 Chrome 158 profile with
synthetic records. I rendered all 15 destinations and exercised the workflows
below. I inspected a 1280 × 800 light layout and a 390 × 844 dark layout, then
checked the main work surfaces at 320 × 756 with larger text enabled.

| Area                     | Actions exercised                                                                                                                                                                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Start here and Workbench | Opened the practice lesson, moved a slider by key, checked practice isolation, changed discount, pinned a baseline, stepped the timeline, corrected an invalid input, saved a recipe and recorded a batch.                                                |
| Recipes and projects     | Created a project, duplicated a recipe, selected a comparison with the keyboard and inspected the narrow tables.                                                                                                                                          |
| Planner and notebook     | Planned three levels in two blocks, examined variant load confirmation, saved six snapshots, entered four drying readings and a quality observation, and fitted the first three readings. Checked planner reload behavior.                                |
| Costs and references     | Changed currency, entered a rated-power scenario, checked the location list and typeahead, searched oil use notes and research records, and inspected the no-results state. Opened the manual, model explanation, glossary, development status and About. |
| Preferences and recovery | Checked larger text, light and dark layouts, page-finder focus return and backup keyboard order. Exported a workspace, rejected a malformed import and restored a valid backup.                                                                           |

This was an interface and workflow review. I checked responsive CSS widths
with a desktop browser and keyboard. Physical touch, assistive technologies,
Firefox, Safari, formal contrast measurements and concurrent edits from
tabs sharing the same workspace were outside coverage. The synthetic readings
were used to exercise the controls and provide no scientific validation.
