# Model 0.8.2

## Units and inputs

The Start here practice recipe uses the same calculation engine with an
illustrative olive/coconut blend, midpoint SAP values, calculated alkali,
explicitly assumed 100% NaOH purity and no additives. Its bounded sliders are
teaching controls, not recommended formulation ranges. It has no empirical
performance predictions and never changes a workspace recipe. The lessons
distinguish calculated quantities, assumed time curves and recorded observations.

Oil, reagent and additive masses are grams. SAP is mg KOH/g oil. Temperatures are stored as `temperatureK` and `ambientK` in Kelvin and used directly in thermal/Arrhenius calculations. UI input and display can use Celsius, Fahrenheit and Kelvin. Reaction time is hours; drying half-life is days. Formulation quantities use mass, not volume; the cost worksheet's water allowances and quality observations have their own units. Molar masses (g/mol): NaOH 39.997, KOH 56.1056, glycerol 92.094, water 18.015, anhydrous citric acid 192.124, monohydrate 210.139. Rounded constants are sufficient for the displayed precision; products use mass closure rather than inconsistent separately rounded salt masses.

## Powder inputs

Kaolin and colloidal oatmeal enter as as-weighed powder masses. The entire
amount is assigned to retained additives as a nominal bookkeeping assumption,
without changing alkali demand, water, reaction rate or drying parameters.
The powder's own moisture and any added dispersion water are not separated or
added to the drying pool. Oat lipids and other constituents can have unresolved
alkali chemistry: the calculated lye does not account for their demand. This
approximation cannot establish the actual mass inventory, skin effects, product
stability or cure. Record the identified grade, lot, moisture and any separately
added water, and measure results. Extracts and premixed dispersions are excluded.

## Mass balance

Oil demands that underflow to zero in floating-point arithmetic are rejected
before inventory ratios are calculated. This numerical guard does not set a
measurement precision or change the mass-balance assumptions.

For oil i of mass mᵢ and SAP sᵢ, D = Σ mᵢ sᵢ × M(NaOH)/M(KOH)/1000. The working sᵢ is the source interval midpoint unless overridden. Source endpoints are recomputed with the **same entered alkali** to report residual-oil/free-alkali sensitivity. Overrides collapse that oil's interval; their measurement error is not modeled.

For citric acid amount A and molecular mass Mₐ: nₐ = A/Mₐ and acid demand Dₐ = 3nₐ M(NaOH). Auto-calculated reagent = [D(1−discount/100) + Dₐ if compensation enabled]/purityFraction. A positive discount reduces the midpoint oil-demand estimate; a negative value increases it. Manual mode uses entered reagent. Active reagent = reagent × purityFraction. Available alkali for oil = active reagent − Dₐ. Scenarios below zero are rejected without an absolute mass tolerance; partial citrate species are not modeled.

At the floating-point boundary, a compensated automatic reagent amount that
rounds below acid demand is rounded upward by a relative machine epsilon.
Manual reagent amounts are never adjusted.

Neutralization water = 3nₐ M(water), plus one nₐ M(water) of crystal water for monohydrate. Citrate mass = A + Dₐ − total neutralization/crystal water. Acid neutralization is assumed to precede t=0 in the oil reaction graph; the displayed initial state is **after acid neutralization**. Acid-generated and hydrate water join the drying pool.

Added lye water = active NaOH × (1−c)/c, where active NaOH = weighed reagent × purity fraction, and c = entered concentration percent/100 = active NaOH/(active NaOH + added lye water) by mass. Reagent impurities are excluded from this ratio and retained as inert mass. Water in acid neutralization, lactate carrier, glycerol/sorbitol solutions and other additives is separate; this is not a percentage of all batch water or all solution ingredients. Sodium lactate solution contributes 0.4×mass water and 0.6×mass retained solute. Salt and an identified, nonvolatile, nonreactive neutral additive are treated as retained. Unknown reagent impurity mass is retained inert material, which is an assumption, not a composition analysis.

The recipe storage key `fragrance` is retained for existing records, but the current UI treats it only as generic neutral-additive mass. It is not a fragrance or essential-oil input. Fragrance, volatile, reactive or unidentified materials have no supported calculation pathway; any such legacy entry makes retained-mass and drying scenarios inapplicable to that material.

Added glycerol solution G at as-received mass fraction f contributes Gf retained
glycerol and G(1−f) water; the remainder-water assumption excludes crude streams
and unidentified non-water impurities. Added trisodium citrate S is retained if
anhydrous; for dihydrate, crystal water = S × 2M(water)/(258.07 + 2M(water)). The
remaining mass joins citrate produced by acid neutralization. Pre-made salt adds
no acid demand. Pure stated salt forms are assumed; other citrate salts, hydrates
and solutions are excluded. Carrier/crystal water joins the drying pool. These
inputs add mass without empirical kinetic, sequestration, hardness or drying-rate
coefficients. See [ingredient scope](INGREDIENTS.md).

Sorbitol/water material P at as-received sorbitol fraction f contributes Pf
retained sorbitol and P(1−f) water. Both terms add to initial mass; only carrier
water evaporates in the scenario. Sorbitol is shown separately from glycerol and
other retained additives. No additional NaOH demand or reaction-produced glycerol
is assigned. This is a retained-polyol accounting assumption, not a stability or
water-binding measurement. Mixed-polyol syrups, sorbitan esters and unidentified
non-water impurities are excluded. A total-solids assay is not necessarily the
sorbitol fraction. CSV output includes `sorbitol_g`; purchased-material costs
and planner scaling use the full entered mass. Dose trials hold fraction fixed
and identify carrier-water changes as coupled treatments.

Refined mango butter uses the named Hallstar MB01 typical-property interval
183–198 mg KOH/g, reviewed 8 October 2026; no publication date is supplied. It
is not a lot assay or a universal category. Its displayed profile is an original
illustration. Free stearic/lauric acids and beeswax, candelilla and jojoba remain
reference comparators outside triglyceride slots. Acid neutralization generates
water without glycerol; wax-ester hydrolysis produces fatty alcohols. Neither
pathway is represented by the lumped triglyceride balance. Phytate preparations
and antioxidants likewise have no dedicated formulation slot or inferred
performance coefficient.

Dry sodium gluconate adds its full entered mass to retained additives and initial
batch mass, with no extra alkali demand or water. This assumes pure, dry sodium
gluconate; grade moisture and non-water impurities are unresolved. Gluconic acid,
glucono-delta-lactone and solutions are excluded. Chelation, soap-scum reduction
and oxidation lifetime are not predicted. Citrate/gluconate planner doses are
percentages of oil mass, not total batch mass. Citrate hydrate water changes with
dose; calculated reagent and its added water remain fixed for these pre-made
salts at fixed oil/alkali settings. Starting levels are illustrative trial inputs,
not established recommended doses.

Maximum oil conversion x∞ = min(1, available/D). At conversion x:

- Residual oil equivalents = total oil × (1−x).
- Reacted NaOH = D × x; modeled unreacted NaOH inventory = available − D×x.
- Reaction-produced glycerol = D × x × M(glycerol)/(3 M(NaOH)).
- Total glycerol inventory = reaction-produced glycerol + Gf.
- Soap salts = total oil × x + D × x − reaction-produced glycerol.

The reported remaining NaOH is a theoretical stoichiometric inventory under
this lumped reaction model. The SAP endpoints reuse the entered alkali amount
to show sensitivity to the reference interval; a possible remainder is not a
measured free-alkali result and does not establish whether a batch is safe to
use. The time curve approaches this modeled limit; cure time is not a test or
correction for excess alkali.

Total retained batch mass plus evaporated water equals total input mass at every evaluated time. This is a lumped effective-triglyceride balance; feedstock free acids and unsaponifiables are not separately represented, and glycerol/soap yields may therefore differ from measurements. Oil fatty-acid examples are visualization descriptors only and do not drive the mass balance or kinetics. Weighting by oil mass is approximate and not a chromatographic analysis of the mixture.

## Making scenario

k(T) = ln(20)/t95 × exp[−Ea/R × (1/T − 1/313.15)]. Ea input is multiplied by 1000 to J/mol; R = 8.314462618 J/(mol K). Conversion x(t) = x∞ × [1 − exp(−∫k(T)dt)]. This is an empirical approach-to-limit scenario, not a mechanistic elementary reaction order. It does not capture viscosity, phase separation or mass-transfer limits near completion.

Temperature is ambient + (entered − ambient) × exp[−max(0,t−hold)/coolingConstant]. Hold = 0 for cold process and user-selected duration for hot process. Default temperatures are 40°C cold and 70°C hot, ambient 22°C. The temperature path is prescribed, not derived from energy balance; it cannot forecast exothermic peaks or boiling. Adaptive Simpson quadrature integrates the cooling segment with absolute exposure tolerance 10⁻⁹ and a maximum recursion depth of 24; nonconvergence throws an error. The constant-temperature hot hold is integrated exactly. After 40 cooling time constants, later exposure uses ambient temperature.

The heating worksheet's repeating duty cycle integrates rated _electrical input_
over on intervals; it is not connected to this prescribed temperature path.
Even if two schedules have equal purchased energy, different pot and batch
temperature paths are possible. No heat-capacity, heat-transfer, evaporative
or reaction-enthalpy term has been inferred from cooking studies. See
[heating and costs](HEATING_AND_COSTS.md) for the cycle schedule and evidence.

## Curing scenario and calibration

After unmolding, W = Wfloor + (W₀−Wfloor) × 2^(−days/halfLife). Before unmolding, W = W₀. Wfloor = W₀ × floorPercent/100, not a percent of finished-soap mass. All modeled mass loss is assigned to water; volatile-additive loss and hot-cook evaporation are not represented. Changing ambient temperature affects reaction exposure, not the drying coefficient; environment/geometry must be represented through a measured or chosen half-life and floor.

The notebook requires measurements at three or more distinct ages at or
after unmolding, spanning at least two days. It checks those boundaries
with a floating-point rounding allowance for fractional ages. The fit
searches 1,501 logarithmically spaced half-lives from 0.5 to 100 days. It
minimizes squared mass residuals at a fixed water floor and theoretical
initial mass. Each eligible reading contributes one residual, including
repeat weighings. The output reports RMSE, reading count and proximity to
a search boundary.

Readings above 100.1% of initial mass or below dry mass plus the water floor
are rejected. At the lower boundary, the check allows roundoff of
`16 × Number.EPSILON × initial mass` because summing retained components
and subtracting water from the input total can round differently. This
allowance is only for arithmetic. It does not estimate weighing uncertainty.
The fit rejects a modeled water change too small to distinguish at the
precision of the batch mass.

The fitted half-life depends on handling losses, starting water and the
chosen floor. It has no confidence interval or held-out validation. Applying
it passes the unrounded estimate to the workbench and preserves the original
batch snapshot.

The notebook comparison plots whole-batch mass from the same inventory function
as the workbench, using the saved recipe and, after fitting, a second scenario
with only its half-life changed. Lines run from day zero through at least day 56,
extending to the latest observation when later. They include the unmolding corner
and exact reading times. Dots retain every recorded reading, including repeats
and masses outside the fit's accepted range. The inspector reports measured
minus scenario mass in grams at the reading's exact day. Extending a line beyond
observations is a scenario, not evidence of cure completion. The fit is temporary;
changing drying readings clears it, while editing batch notes or quality records
does not. These displays add no empirical coefficients or validation claims.

## Planned comparisons and quality observations

Planner dose percentages use total oil mass. Salt levels change the entered NaCl
mass while calculated alkali and added water stay fixed. Citric-acid levels
require compensation and retain the oil discount; the added alkali and its
solution water, as well as acid-generated water, change with the acid dose. This
is a coupled formulation comparison, not an isolated citrate effect. Pre-made
citrate and dry gluconate doses do not change calculated alkali or reagent
water; citrate dihydrate adds crystal water. These editable trial levels are
design inputs, not recommended doses. None adds an empirical performance or
kinetic coefficient.

Plan CSV distinguishes weighed NaOH reagent, active NaOH, acid demand and
NaOH available to the oils. Added water refers to the lye solution. Total
water includes the modeled carrier, hydrate and neutralization water. Use
the recipe JSON for form, grade assumptions and purity. The study rationale
and source applicability accompany the links in both CSV and saved notes.

### Comparing study measurements

The notebook groups runs from a selected study by their planned factor level.
The study ID, factor, unit and seed must agree. Each run number must be
unique and a block may contain a level only once. Missing runs are allowed.
Conflicting records remain individually accessible without a pooled result.
For each batch and exact day since mixing, it takes the arithmetic mean of
whole-batch masses recorded at that age. The single-day view uses this mass
in grams. For two ages, each batch contributes
`100 × (later mean − earlier mean) / earlier mean` in percent. A run missing
either age contributes no change value. There is no interpolation or substitution
of a recipe mass. A recorded gain retains its positive sign.

The displayed level mean weights contributing batches equally. The range
spans their minimum and maximum. Counts refer to the remaining study records,
including runs without usable readings in the denominator. The chart is
descriptive and uses a shared observed scale across levels. It makes no
adjustment for blocks, handling loss, environment or missing runs. The run
CSV includes block numbers, reading counts and unrounded means so the
comparison can be checked. A mass difference alone cannot identify water loss
or establish cure completion.

### Quality observations

Quality observations are separate from whole-batch drying measurements and do
not feed the drying fit. Force at stated penetration, indentation depth,
analytical drying loss and free alkali retain distinct units and reporting
bases. Keep impression diameters and calculated hardness numbers in notes.
Keep free alkali reported as KOH in notes as well. The two assay fields use
NaOH and Na₂O bases. Measurements need sample identity, method and conditions.
The app sets no acceptance thresholds.

## Default provenance

The [December catalog review](RESEARCH_REVIEW_2026-12-26.md) checked the
reference intervals and found no transferable kinetic or thickness correction.
Drying fits require whole-batch masses at the recorded ages. Daily losses
alone cannot establish the mass remaining.

The [October follow-up](RESEARCH_LOG.md#conditioning-and-measurement-follow-up--7-october-2026)
supports logging conditioning and test geometry. It supplies no universal RH,
hardness or drying coefficient. The fixed-floor curve is monotonic; it cannot
represent moisture uptake or changing ambient conditions. Humidity reference
points and mechanical-test protocols inform measurements, not new predictions.

| Quantity                    | Default              | Basis                                             |
| --------------------------- | -------------------- | ------------------------------------------------- |
| Oil SAP intervals           | See ingredient table | Codex, JECFA and named supplier specifications    |
| Added glycerol fraction     | 99.5% by mass        | Editable project starting value, not lot assay    |
| Pre-made citrate form       | Dihydrate            | Editable identity choice, not supplier guarantee  |
| SAP working point           | Interval midpoint    | Project choice, not a measured lot                |
| Fatty-acid profiles         | 100% example vectors | Illustrative compositions, not official means     |
| t95 at 40°C                 | 12 h                 | Hypothesis, not fitted literature data            |
| Activation energy           | 40 kJ/mol            | Hypothesis, not fitted literature data            |
| Hot hold / cooling constant | 2 h / 6 h            | Prescribed operating scenario                     |
| Drying start                | 24 h                 | User-selectable unmolding assumption              |
| Drying half-life            | 14 d                 | Hypothesis; notebook can fit measurements         |
| Water floor                 | 10% of initial water | Hypothesis, not a sorption equilibrium            |
| Rate envelope               | 0.5×–2×              | Arbitrary sensitivity, not uncertainty statistics |

## Unmodeled outputs

pH, analytical free alkalinity in a test solution, safe-to-use dates, trace, gel phase, crystal polymorphs, hardness, lather, wash durability, oxidation, microbial stability, skin responses, individual triglyceride/mono-/diglyceride distributions, and potassium/mixed-alkali behavior. A declining water curve does not imply any of these endpoints have been achieved.

## Preferences and temperature representation

Workspace format 2 stores canonical temperatures in Kelvin. The original numeric
entry and unit are retained separately as `temperatureEntry` and `ambientEntry`
objects (`value`, `unit`). For example, an entry of 83.1 °F is retained as 83.1/F
alongside its Kelvin value. Schema validation rejects inconsistent pairs.
IEEE-754 arithmetic still applies; this is not arbitrary-precision arithmetic.

Unit changes only select a display conversion; they do not rewrite stored values.
The original unit displays the entered number. Other conversions are rounded to
at most two decimal places. Calculations always use the unrounded canonical value.
The prescribed temperature curve and `temperatureAt` return Kelvin; the Arrhenius
reference remains 313.15 K and the thermal assumptions/equations are unchanged.

Preferences contain one or more temperature units, with the entry unit first,
plus a Light/Dark/Auto theme, a larger-text flag and Auto/Enabled/Disabled reduced
motion. New workspaces and missing theme/motion fields default to Auto, which
follows the corresponding system preference; explicit choices are retained.
Enabled reduces motion; Disabled permits transitions even when the system asks
for reduced motion. Preferences are stored in the workspace and included in
backups. Temperature experiment levels and numeric plan CSV values use Kelvin;
recipe JSON also includes original entries. Saved plan names use the
entered unit. The existing browser storage key is retained. Existing format-1
Celsius records are converted once on reading to avoid misinterpreting current
user data; the current format is version 2, and backward compatibility is not a
future release requirement. No new empirical model coefficients were introduced.

## Interactive visualization reporting bases

The timeline inspector evaluates the existing inventory function at the indicated
preview/selected time. Hovering does not change the selected inventory; click/tap,
slider and shortcut buttons do. Pointer selection snaps to the existing half-hour
making / half-day curing grid. Baseline differences are current minus baseline,
in grams for batch mass and percentage points for conversion. Hiding curves or
rate shading does not rescale axes or change calculations. These are uncalibrated
scenarios, not observations or newly fitted models.

Opt-in playback advances along the same half-hour/half-day grid, stopping at
the endpoint. Manual time selection, scenario/mode changes, leaving the view,
or hiding the browser tab stops playback. Reduced motion disables playback;
single-step controls and the slider remain available. Playback speed is an
interface choice and does not represent physical time or a new model parameter.

Timeline CSV uses the selected Making (0–72 hours, half-hour steps) or Curing
(0–56 days, half-day steps) grid. Comparisons include separate current and
baseline rows with recipe names, mode and explicit elapsed-hour/day columns.
Inventories use each recipe's own mass and the same inventory function as the
chart. The nine component columns include sodium citrate, retained additives
and reagent impurities. Their sum gives retained batch mass, which plus
evaporated water recovers initial mass to floating-point precision. The
temperature column is the prescribed scenario in kelvin.
`scenario_not_validated` remains true. User-entered recipe names are quoted
and spreadsheet formula prefixes escaped.

Composition percentages use each recipe's own retained batch mass. The separate
mass-accounting bars use retained plus evaporated water (the conserved initial
batch mass), with one normalized bar per recipe and masses printed alongside.
These denominators intentionally differ. Rounded displayed shares may not sum
to exactly 100%. No kinetics, evaporation, species or endpoint assumptions changed.

## Costs, heating and expanded oil catalog (September 2026)

See [Heating and costs](HEATING_AND_COSTS.md) for the purchasing basis, energy
equations, uncertainty and storage contract. This worksheet does not feed heater
type or power into kinetics. Added babassu, almond, palm-kernel and flaxseed
reference oils retain the existing illustrative triglyceride profile contract.
