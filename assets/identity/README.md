# Vector identity and notebook details

All artwork here is original SVG geometry. Keep editable vectors in this
directory and shipping assets free of embedded bitmaps, external resources and
binary payloads. The SVG files can be opened directly in Inkscape.

Soapbook's original artwork, including these vectors and their application
exports, is dedicated to the public domain under
[CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).
See the [project notice](../../NOTICE) for scope.

| Asset                          | Role                                                                                      |
| ------------------------------ | ----------------------------------------------------------------------------------------- |
| `soapbook-mark.svg`            | Editable logo source; plain exports live in `public/`.                                    |
| `ingredient-icons.svg`         | Oil/fat source symbols at 36/20 px; paths live in `src/shared/OilIcon.tsx`.               |
| `ingredient-family-icons.svg`  | Ten ingredient-family symbols at 36/20 px; paths live in `src/shared/IngredientIcon.tsx`. |
| `workspace-icons.svg`          | Icon contact sheet; application paths live in `src/shared/WorkspaceIcon.tsx`.             |
| `soap-reaction.svg`            | Light/dark learning diagram; geometry lives in `src/shared/SoapReaction.tsx`.             |
| `workbench-soap.svg`           | Cut soap bars and olive sprig beside the workbench guidance.                              |
| `paper-fibres.svg`             | Sparse strokes and flecks behind the main page.                                           |
| `book-stitches.svg`            | Fine vertical running seam on working sheets.                                             |
| `book-stitches-horizontal.svg` | Matching horizontal seam on working sheets.                                               |
| `hem-edge.svg`                 | Short diagonal stitches meeting supporting cards' existing lower borders.                 |
| `cover-hem-vertical.svg`       | Right-edge cover stitches that reach the boundary and turn inward.                        |
| `cover-hem-horizontal.svg`     | Bottom-edge cover stitches that reach the boundary and turn inward.                       |
| `notebook-details.svg`         | Editable light/dark reference for fibres, seams, folded hems and spaced headings.         |

## Symbols and logo

The mark uses filled cream soap and book shapes on a desaturated tan tile, with
muted plum binding and teal bubbles. It avoids gradients and tiny page strokes.
The source and both plain public exports share the same geometry and palette;
review at favicon size as well as the sidebar size after changes. The soap and
bubbles form one group centered on the tile (including the soap outline); a
4.1-unit gap separates its lowest painted edge from the book. Keep that gap
visible at small sizes rather than allowing the silhouettes to nearly touch.

Ingredient symbols depict fruit, seeds, leaves or the animal source, without
implying measured composition, purity, performance or provenance certification.
The high-oleic sunflower variant uses a small H in the shared flower silhouette;
its full name remains the reliable variant label. Ingredient names and grams
stay visible. The editable ingredient sheet mirrors the twenty-three `OilIcon` entries.
The separate `ingredient-family-icons.svg` sheet mirrors the ten family symbols
in `src/shared/IngredientIcon.tsx`, including botanicals. Family symbols identify
browsing groups. They make no claims about molecular structures or performance.
When adding an ingredient, update the UI mapping and sheet together; unknown
presentation IDs have a generic drop fallback. Strokes use theme ink instead of
pale chart-fill colors so they remain readable in both themes.

`Select` can render a decorative icon beside a selected value and each option,
while deriving option labels, keyboard typeahead and values from plain option
text. `IngredientName` keeps the same icon/name pairing across reference headings,
profiles, table rows and input-mass summaries. Existing blend numbers and chart
colors retain their quantitative roles. Icons stay outside proportional bars.

`MethodLabel` uses a stirring vessel for cold process and a vessel/flame for hot
process. Both retain their labels; cold process is not represented by a snowflake
or a claimed temperature. These symbols identify the workflow, not a prediction
of heating or reaction. They appear in the process selector and saved-recipe list.

The workspace sheet covers all fifteen destinations and seven in-page symbols.
Start here uses a checked spread, Research a magnifier, Manual a folded page
and Glossary an alphabet tab. The model shows two inputs feeding an output.
Keep the sheet synchronized with `src/shared/WorkspaceIcon.tsx`.

In the three icon sheets, edit the larger drawing in the group named for
the icon. The two 20 px examples reference that group with `<use>` so both
update together. The geometry uses a 24-unit square. Preserve the round caps
and joins when transferring paths to the components. Workspace strokes are
1.8 units wide and ingredient strokes are 1.65 units wide.

The beginner reaction diagram pairs oils, a closed sodium hydroxide bottle,
and a soap bar with a separate glycerol drop. Equal icon heights and label rows
keep the flow aligned. Its blue, plum, amber and teal strokes use theme tokens;
visible text explains that glycerol stays in the bar. It is a conceptual overview,
not a chemical equation or measured reaction. On narrow screens the two inputs
stay together above the output. Keep the editable reference and runtime paths
synchronized.

`SectionTitle` pairs decorative symbols with semantic h2 headings. Manual
contents, destination links and selected research/library disclosures use the
same vocabulary. Keep text labels: symbols help scanning but are not a substitute
for scientific instructions, units or accessible names. SVGs use `currentColor`,
explicit theme tokens, `aria-hidden` and `focusable="false"`. Repeat ingredient
and workflow symbols consistently where they aid scanning; avoid redundant
decorative symbols within prose.

## Application treatment

`src/appearance.css` uses the six detail SVGs as alpha masks, colored by
explicit theme tokens. Black in these source files defines coverage, not the
display color. Vite's `?no-inline` suffix keeps even small SVGs as separate,
bundled files instead of base64 payloads. Relative asset URLs support the
established subdirectory publication.

Paper fibres have lower opacity in dark mode. Reading cards, inputs and chart
surfaces remain solid; the texture only shows through uncovered page areas.
The shared edge treatments are explicit classes on outer surfaces:

- `.sheet` replaces the solid perimeter with a fine running seam on recipe,
  project and batch record sheets, planner/cost editors, comparison panels,
  manual chapters, model explanations and workspace information/settings.
- `.hemmed` keeps a simple perimeter with an overcast lower edge on browsing lists,
  examples, oil/source reference cards, measurement guidance, help callouts and empty record states.
  Transparent research disclosures and numbered development steps use spacing, without hems.

Seam geometry uses 0.7 px threads on a 24 px repeat. Its centerline sits about
3 px inside the border rather than the former 9 px inset. Both treatments inherit
`--line-strong` through `--binding-ink` at 0.32 opacity in light mode and 0.38 in dark mode. No extra
padding is reserved, and the former stacked-page outlines are removed. Apply
these roles to outer surfaces rather than nesting decorated panels inside one
another. Inputs, controls and quantitative charts keep their existing styling.

The sidebar uses a continuous cover hem instead of a plain border or partial
running-stitch strip. Its 8 px strip occupies the rightmost part of the existing
sidebar width,
with the scrolling index and scrollbar ending before it. The strip has the
cover background and spans the desktop viewport; content positions stay fixed.
It becomes a horizontal fold within
the mobile index's lower edge, below its scrollbar in a reserved 8 px strip.
The header uses the matching horizontal cover hem. The sidebar uses the lighter cover ink on spruce and the header uses the neutral binding ink. Neither adds layout width.

Overcast stitches meet the owning surface's boundary and turn inward: left from
right edges and upward from bottom edges. The masks contain only the thread,
without an inset continuous fold line or tinted wash. Round caps reach the SVG
boundary at 8 px for covers and 5 px for supporting cards. `.hemmed::after` sits
at `bottom: 0`, so its threads meet the existing card border instead of forming
a second inset border. Keep corner clearance at the ends of card hems. Running
seams on `.sheet` surfaces remain separate: they have no solid perimeter line.

Index links have a rounded tab end and a colored leading mark for the active
page, together with the existing bookmark and `aria-current` semantics.
Buttons use soft elliptical corners, a fine upper glint and shallow lower
facet, with explicit highlight/shade theme tokens. Secondary buttons have a
solid paper surface and a fine outline. The page finder and mobile index
button use a light outline on the cover.
Pressed buttons deepen their inset shade, with a small press contraction when
workspace motion is allowed. Navigation symbols tilt on hover/focus and select
chevrons turn when opened under the same motion setting. Focus rings, labels,
disabled appearance and selected toggle cues remain independent of these details.
Print/forced-colors restore simple boundaries and omit the folds and facets.

The workbench illustration uses its own flat palette on a transparent canvas.
The two bars, olive sprig, bubbles and glints are separate named groups.
The leaf stamp echoes the one on the bar in the learning diagram.
The same SVG ships in both themes via `?no-inline`. It is decorative and stays
outside the chart and the sticky readout. The illustration represents no
specific recipe or measurement.

Page headings use a 32 px gap to the following content on desktop, reduced
to 20 px on the workbench. Library counts, guides, research disclosures and inner section headings
also use spacing rather than additional horizontal lines. Keep table row rules,
control boundaries and chart keys where they communicate structure or state.
The fibres and seams are decorative pseudo-elements, ignore pointer events
and have no accessible content. They use no animation, noise filters or new gradients.
Print and forced-colors modes omit decorative marks and restore simple borders
on sheets; printing removes surface shadows. Selection and focus cues remain
independent of the decorative edges.

The main landmark remains focusable for the Skip to workspace link. Its browser
outline is suppressed specifically on that landmark; keyboard arrival instead
underlines the page heading. Clicking the heading does not add that cue. Buttons,
links, form controls and sliders retain their normal keyboard focus styles.
Print omits the transient heading cue.

The contact sheets are design references, not runtime assets or screenshots.
Runtime colors come from `src/appearance.css`; the sheets' palettes are
illustrative. Keep symbol geometry synchronized with the application and inspect
both the saved SVG in Inkscape and the responsive application after artwork
changes. Dark reading surfaces deepen with nesting while text stays light;
check contrast on actual surfaces, including SVG labels and controls.

## Further directions

Possible later additions include a ruled observation sheet, a restrained
debossed soap stamp on empty states, and a small bookmark corner on selected
saved recipes. Add these only where they help identify a record or action.
Keep decorative lines outside inputs and quantitative charts, and avoid
textures that could be mistaken for measurements, dirty fields or disabled UI.

Slider tracks show the selected fraction using theme colors, with a paper-centered
thumb. Playback controls use existing interface symbols; they are outside the
quantitative SVG so chart sizing cannot stretch them. Expanded guidance and
selected controls use teal feedback while retaining text and native state cues.
