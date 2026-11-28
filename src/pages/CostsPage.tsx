import ReferenceLink, { Term } from "../shared/ReferenceLink";
import SectionTitle from "../shared/SectionTitle";
import {
  electricityRates,
  electricityPresetPeriod,
  electricityPresetSource,
  electricityPresetRelease,
} from "../data/costPresets";
import { useState } from "react";
import type { Calculation } from "../domain/model";
import { fmt } from "../domain/model";
import {
  changeCostCurrency,
  costInventory,
  costStudy,
  cycleOnMinutes,
  cyclePreview,
  heatingCost,
  newHeatingSetup,
  setupBudget,
  updateMaterialPrice,
} from "../domain/costs";
import type { CostSettings, HeatingSetup } from "../domain/costs";
import { download } from "../domain/storage";
import { External } from "../shared/ui";
import Select from "../shared/Select";

function NumberEntry({
  label,
  value,
  onChange,
  min = 0,
  max = 1e9,
}: {
  label: string;
  value: number | null;
  onChange: (n: number | null) => void;
  min?: number;
  max?: number;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type="number"
        min={min}
        max={max}
        step="any"
        value={draft ?? value ?? ""}
        placeholder="—"
        aria-label={label}
        aria-invalid={invalid}
        onChange={(e) => {
          setDraft(e.target.value);
          const n = e.target.value === "" ? null : Number(e.target.value);
          const bad =
            e.target.validity.badInput ||
            (n !== null && (!Number.isFinite(n) || n < min || n > max));
          setInvalid(bad);
          if (!bad) onChange(n);
        }}
        onBlur={() => {
          setDraft(null);
          setInvalid(false);
        }}
      />
      {invalid && (
        <small role="alert">
          Enter a value from {min} to {max}. Calculations keep the last valid
          value; leaving this field restores it.
        </small>
      )}
    </label>
  );
}
export default function CostsPage({
  calculation,
  settings,
  onChange,
}: {
  calculation: Calculation | null;
  settings: CostSettings;
  onChange: (s: CostSettings) => void;
}) {
  const patch = (next: Partial<CostSettings>) =>
    onChange({ ...settings, ...next });
  const [currencyDraft, setCurrencyDraft] = useState(settings.currency);
  const [openSetup, setOpenSetup] = useState(
    settings.setups.length === 1 ? settings.setups[0].id : "",
  );
  const update = (id: string, next: Partial<HeatingSetup>) =>
    patch({
      setups: settings.setups.map((s) => (s.id === id ? { ...s, ...next } : s)),
    });
  const regionalRates = electricityRates[settings.electricityRegion];
  const electricityPresetSelection =
    settings.currency === "USD" &&
    settings.electricityPreset !== "custom" &&
    settings.electricityRate === regionalRates[settings.electricityPreset]
      ? settings.electricityPreset
      : "custom";
  const inventory = calculation ? costInventory(calculation, settings) : null;
  const money = (n: number | null) =>
    n === null ? "Not entered" : `${fmt(n, 2)} ${settings.currency}`;
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Costs & heating</h1>
          <p>Estimate ingredients and heating costs for your current recipe.</p>
        </div>
      </div>
      {!inventory ? (
        <p className="note">
          Correct the workbench recipe to calculate material quantities.
        </p>
      ) : (
        <p className="cost-context">
          <strong>{calculation!.r.name}</strong> · {fmt(calculation!.totalOil)}{" "}
          g oils · known input subtotal {money(inventory.subtotal)}
          {inventory.missing.length > 0 ? " · incomplete" : ""}
        </p>
      )}
      <button
        className="button secondary cost-export"
        disabled={!calculation}
        onClick={() =>
          calculation &&
          download(
            "soapbook-cost-study.json",
            JSON.stringify(costStudy(calculation, settings), null, 2),
          )
        }
      >
        Export cost study
      </button>
      <div className="cost-grid">
        <section className="panel sheet">
          <SectionTitle icon="costs">Purchased inputs</SectionTitle>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const next = changeCostCurrency(settings, currencyDraft);
              onChange(next);
              setCurrencyDraft(next.currency);
            }}
          >
            <label className="field">
              <span>Currency label</span>
              <input
                aria-label="Currency label"
                maxLength={12}
                value={currencyDraft}
                onChange={(e) => setCurrencyDraft(e.target.value)}
              />
            </label>
            {currencyDraft.trim() !== settings.currency && (
              <div className="note">
                <div>
                  <p>
                    Existing custom prices will use the new label without
                    conversion.
                    {electricityPresetSelection !== "custom" &&
                      " The USD preset will be cleared. You can select it again in USD."}
                  </p>
                  <button
                    type="submit"
                    className="button secondary"
                    disabled={!currencyDraft.trim()}
                  >
                    Apply currency label
                  </button>
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => setCurrencyDraft(settings.currency)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </form>
          <p className="caption">
            Enter delivered prices in one currency. Blank means unknown; zero
            means no charge.
          </p>
          {inventory && (
            <div
              className="table-scroll"
              role="region"
              aria-label="Material costs"
              tabIndex={0}
            >
              <table>
                <thead>
                  <tr>
                    <th>Ingredient</th>
                    <th>kg</th>
                    <th>Price / kg</th>
                    <th>Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.rows.map((row) => (
                    <tr key={row.key}>
                      <td>{row.name}</td>
                      <td>{fmt(row.kg, 3)}</td>
                      <td>
                        <NumberEntry
                          label={`${row.name} price per kg`}
                          value={row.price}
                          onChange={(price) =>
                            patch({
                              prices: updateMaterialPrice(
                                settings.prices,
                                row.key,
                                price,
                              ),
                            })
                          }
                        />
                      </td>
                      <td>{money(row.cost)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <h3>Water use</h3>
          <p className="caption">
            Added lye water:{" "}
            {inventory ? fmt(inventory.addedLyeWaterLitres, 3) : "—"} L (1 kg/L
            budget estimate). Only separately added water is counted; solution
            carriers and neutralization water are not charged again. Use zero
            for unused cleaning or bath water.
          </p>
          <div className="two-fields">
            <NumberEntry
              label="Water price per litre"
              value={settings.waterRate}
              onChange={(waterRate) => patch({ waterRate })}
            />
            <NumberEntry
              label="Cleaning water (L)"
              value={settings.cleaningLitres}
              onChange={(cleaningLitres) => patch({ cleaningLitres })}
            />
            <NumberEntry
              label="Fresh bath water (L)"
              value={settings.bathLitres}
              onChange={(bathLitres) => patch({ bathLitres })}
            />
          </div>
          <p>
            Total purchased water:{" "}
            {inventory?.litres === null || !inventory
              ? "Incomplete"
              : fmt(inventory.litres, 3) + " L"}{" "}
            · {money(inventory?.waterCost ?? null)}
          </p>
          <p className="caption">
            Include relevant sewer charges and water-heating energy. Cleaning
            water is shared; each setup can have its own bath-water amount.
          </p>
          <h3>Energy prices</h3>
          <div className="two-fields">
            <label className="field">
              <span>Electricity rate location</span>
              <Select
                label="Electricity rate location"
                value={settings.electricityRegion}
                disabled={settings.currency !== "USD"}
                onValueChange={(selected) => {
                  const region = selected as CostSettings["electricityRegion"];
                  patch({
                    electricityRegion: region,
                    electricityPreset: electricityPresetSelection,
                    electricityRate:
                      electricityPresetSelection === "custom"
                        ? settings.electricityRate
                        : electricityRates[region][electricityPresetSelection],
                  });
                }}
              >
                {Object.entries(electricityRates).map(([region, rates]) => (
                  <option key={region} value={region}>
                    {rates.label}
                  </option>
                ))}
              </Select>
            </label>
            <label className="field">
              <span>Electricity rate preset</span>
              <Select
                label="Electricity rate preset"
                value={electricityPresetSelection}
                onValueChange={(selected) => {
                  const value = selected as CostSettings["electricityPreset"];
                  patch(
                    value === "custom"
                      ? { electricityPreset: value }
                      : {
                          electricityPreset: value,
                          electricityRate: regionalRates[value],
                        },
                  );
                }}
              >
                <option value="custom">Custom rate</option>
                <option
                  value="commercial"
                  disabled={settings.currency !== "USD"}
                >
                  Commercial · ${regionalRates.commercial.toFixed(4)}/kWh
                </option>
                <option
                  value="residential"
                  disabled={settings.currency !== "USD"}
                >
                  Residential · ${regionalRates.residential.toFixed(4)}/kWh
                </option>
              </Select>
            </label>
          </div>
          {settings.currency === "USD" ? (
            <p className="caption">
              Use your utility bill for local rates. USD presets use{" "}
              <External href={electricityPresetSource}>EIA averages</External>{" "}
              for {electricityPresetPeriod}. Rates last updated{" "}
              {electricityPresetRelease}.
            </p>
          ) : (
            <p className="caption">
              Enter an electricity price from your utility bill in{" "}
              {settings.currency} to calculate heating costs.
            </p>
          )}
          <div className="two-fields">
            <NumberEntry
              label="Electricity price per kWh"
              value={settings.electricityRate}
              onChange={(electricityRate) =>
                patch({ electricityRate, electricityPreset: "custom" })
              }
            />
            <NumberEntry
              label="Gas price per therm"
              value={settings.gasRate}
              onChange={(gasRate) => patch({ gasRate })}
            />
          </div>
          <p className="caption">
            Materials and heating only. Labour, packaging, equipment, rejects
            and overhead are excluded.
          </p>
        </section>
        <section className="panel sheet">
          <SectionTitle icon="heat">Heating setups</SectionTitle>
          <p className="caption">
            Each setup is an alternative for one batch. Enter a meter reading,
            or estimate from rated power, time and{" "}
            <Term id="duty-cycle">on-fraction</Term>.
          </p>
          <details>
            <summary>Starting power ratings & sources</summary>
            <p className="caption">
              Editable examples: 1,500 W resistance and 1,800 W induction—not
              readings from your burner.{" "}
              <External href="https://www.cadco-ltd.com/product/kr-1">
                Cadco KR-1
              </External>{" "}
              ·{" "}
              <External href="https://www.thesecura.com/wp-content/uploads/Duxtop-Induction-Cooktop-9610LS-IM.pdf">
                Duxtop manual
              </External>
              .
            </p>
          </details>
          {settings.setups.map((setup) => (
            <details
              className="heating-setup"
              key={setup.id}
              open={openSetup === setup.id}
            >
              <summary
                onClick={(event) => {
                  event.preventDefault();
                  setOpenSetup(openSetup === setup.id ? "" : setup.id);
                }}
              >
                {setup.name}
              </summary>
              <label className="field">
                <span>Energy basis</span>
                <Select
                  label={`Energy basis ${setup.id}`}
                  value={setup.basis}
                  onValueChange={(value) =>
                    update(setup.id, {
                      basis: value as HeatingSetup["basis"],
                    })
                  }
                >
                  <option value="metered">Metered consumption</option>
                  <option value="rated">Rated input-power scenario</option>
                </Select>
              </label>
              {setup.basis === "metered" ? (
                <div className="two-fields">
                  <NumberEntry
                    label={`Energy used · ${setup.name}`}
                    value={setup.energy}
                    onChange={(energy) => update(setup.id, { energy })}
                  />
                  <label className="field">
                    <span>Energy unit</span>
                    <Select
                      label={`Energy unit ${setup.id}`}
                      value={setup.energyUnit}
                      onValueChange={(value) =>
                        update(setup.id, {
                          energyUnit: value as HeatingSetup["energyUnit"],
                        })
                      }
                    >
                      <option>kWh</option>
                      <option>therm</option>
                    </Select>
                  </label>
                </div>
              ) : (
                <>
                  <div className="two-fields">
                    <NumberEntry
                      label={`Rated input watts · ${setup.name}`}
                      value={setup.watts}
                      onChange={(watts) => update(setup.id, { watts })}
                    />
                    <NumberEntry
                      label={`Duration minutes · ${setup.name}`}
                      value={setup.minutes}
                      onChange={(minutes) => update(setup.id, { minutes })}
                    />
                    <NumberEntry
                      label={`On-fraction % · ${setup.name}`}
                      value={setup.duty}
                      max={100}
                      onChange={(duty) => update(setup.id, { duty })}
                    />
                  </div>
                  <p className="caption">
                    On-fraction is how much of the heating time the device draws
                    its rated power. Use 100% for continuous power.
                  </p>
                  <label className="field">
                    <span>Power pattern</span>
                    <Select
                      label={`Power pattern ${setup.id}`}
                      value={setup.dutyMode}
                      onValueChange={(value) =>
                        update(setup.id, {
                          dutyMode: value as HeatingSetup["dutyMode"],
                        })
                      }
                    >
                      <option value="average">Average over the interval</option>
                      <option value="cycle">Repeating on/off cycle</option>
                    </Select>
                  </label>
                  {setup.dutyMode === "cycle" && (
                    <>
                      <div className="two-fields">
                        <NumberEntry
                          label={`Cycle length minutes · ${setup.name}`}
                          value={setup.cycleMinutes}
                          min={0.1}
                          max={240}
                          onChange={(cycleMinutes) =>
                            update(setup.id, { cycleMinutes })
                          }
                        />
                        <label className="field">
                          <span>At interval start</span>
                          <Select
                            label={`Cycle starts ${setup.id}`}
                            value={setup.cycleStartsOn ? "on" : "off"}
                            onValueChange={(value) =>
                              update(setup.id, {
                                cycleStartsOn: value === "on",
                              })
                            }
                          >
                            <option value="on">Element on</option>
                            <option value="off">Element off</option>
                          </Select>
                        </label>
                      </div>
                      {setup.minutes !== null &&
                        setup.cycleMinutes !== null &&
                        setup.duty !== null &&
                        setup.minutes > 0 && (
                          <div className="cycle-study">
                            <div
                              className="cycle-track"
                              role="img"
                              aria-label={`First ${fmt(Math.min(setup.minutes, setup.cycleMinutes * 3), 1)} minutes: ${setup.cycleStartsOn ? "on then off" : "off then on"}, repeating every ${fmt(setup.cycleMinutes, 1)} minutes`}
                            >
                              {cyclePreview(setup).map((segment, index) => (
                                <span
                                  key={index}
                                  className={
                                    segment.on ? "cycle-on" : "cycle-off"
                                  }
                                  style={{
                                    flexGrow: segment.minutes,
                                    flexBasis: 0,
                                  }}
                                  title={`${segment.on ? "On" : "Off"} ${fmt(segment.minutes, 2)} min`}
                                />
                              ))}
                            </div>
                            <p className="caption">
                              Shown: first{" "}
                              {fmt(
                                Math.min(setup.minutes, setup.cycleMinutes * 3),
                                1,
                              )}{" "}
                              min · on{" "}
                              {fmt((setup.cycleMinutes * setup.duty) / 100, 2)}{" "}
                              / off{" "}
                              {fmt(
                                (setup.cycleMinutes * (100 - setup.duty)) / 100,
                                2,
                              )}{" "}
                              min per cycle ·{" "}
                              {fmt(
                                cycleOnMinutes(
                                  setup.minutes,
                                  setup.cycleMinutes,
                                  setup.duty,
                                  setup.cycleStartsOn,
                                ),
                                2,
                              )}{" "}
                              min energized in the entered interval.
                            </p>
                          </div>
                        )}
                    </>
                  )}
                </>
              )}
              <p className="caption">
                Energy is purchased input, not heat reaching the soap. Use gas
                input power and do not treat a dial as a measured on-fraction.
                Cycle start/end affect totals; meter readings need no efficiency
                adjustment.
              </p>
              <details>
                <summary>Setup details and bath water</summary>
                <label className="field">
                  <span>Setup name</span>
                  <input
                    aria-label={`Setup name ${setup.id}`}
                    maxLength={100}
                    value={setup.name}
                    onChange={(e) => {
                      if (e.target.value.trim())
                        update(setup.id, { name: e.target.value });
                    }}
                  />
                </label>
                <div className="two-fields">
                  <label className="field">
                    <span>Heat source</span>
                    <Select
                      label={`Heat source ${setup.id}`}
                      value={setup.source}
                      onValueChange={(value) =>
                        update(setup.id, {
                          source: value as HeatingSetup["source"],
                        })
                      }
                    >
                      <option value="electric">Electric resistance</option>
                      <option value="gas">Gas burner</option>
                      <option value="induction">Induction</option>
                    </Select>
                  </label>
                  <label className="field">
                    <span>Arrangement</span>
                    <Select
                      label={`Arrangement ${setup.id}`}
                      value={setup.arrangement}
                      onValueChange={(value) =>
                        update(setup.id, {
                          arrangement: value as HeatingSetup["arrangement"],
                        })
                      }
                    >
                      {["direct", "water bath", "double boiler"].map((a) => (
                        <option key={a}>{a}</option>
                      ))}
                    </Select>
                  </label>
                  <label className="field">
                    <span>Pot / vessel</span>
                    <input
                      aria-label={`Vessel ${setup.id}`}
                      value={setup.vessel}
                      maxLength={200}
                      onChange={(e) =>
                        update(setup.id, { vessel: e.target.value })
                      }
                    />
                  </label>
                  <label className="field">
                    <span>Lid</span>
                    <Select
                      label={`Lid ${setup.id}`}
                      value={setup.lid}
                      onValueChange={(value) =>
                        update(setup.id, {
                          lid: value as HeatingSetup["lid"],
                        })
                      }
                    >
                      {["open", "partial", "covered"].map((a) => (
                        <option key={a}>{a}</option>
                      ))}
                    </Select>
                  </label>
                </div>
                <NumberEntry
                  label={`Fresh bath water override (L) · ${setup.name}`}
                  value={setup.bathLitres}
                  onChange={(bathLitres) => update(setup.id, { bathLitres })}
                />
                <p className="caption">
                  Blank uses the worksheet amount. Use zero for no bath; this
                  changes water cost only.
                </p>
                <label className="field">
                  <span>Conditions and observations</span>
                  <textarea
                    aria-label={`Conditions ${setup.id}`}
                    value={setup.conditions}
                    maxLength={2000}
                    placeholder="Batch, pot, temperatures, stirring, heating times and meter readings…"
                    onChange={(e) =>
                      update(setup.id, { conditions: e.target.value })
                    }
                  />
                </label>
              </details>
              <button
                className="text-button"
                onClick={() =>
                  patch({
                    setups: settings.setups.filter((s) => s.id !== setup.id),
                  })
                }
              >
                Remove setup
              </button>
            </details>
          ))}
          <button
            className="button secondary"
            disabled={settings.setups.length >= 12}
            onClick={() => {
              const setup = newHeatingSetup("electric", crypto.randomUUID());
              patch({ setups: [...settings.setups, setup] });
              setOpenSetup(setup.id);
            }}
          >
            Add heating setup
          </button>
          <p className="caption narrow-table-hint">
            Scroll the table for the cost columns.
          </p>
          <div
            className="table-scroll"
            role="region"
            aria-label="Heating comparison"
            tabIndex={0}
          >
            <table>
              <thead>
                <tr>
                  <th>Setup</th>
                  <th>Input energy / kWh</th>
                  <th>Energy cost</th>
                  <th>Inputs + heating</th>
                </tr>
              </thead>
              <tbody>
                {settings.setups.map((setup) => {
                  const result = calculation
                    ? setupBudget(calculation, settings, setup)
                    : { ...heatingCost(setup, settings), total: null };
                  return (
                    <tr key={setup.id}>
                      <td>
                        {setup.name}
                        <small className="cost-basis">
                          {setup.basis === "metered"
                            ? "Metered input"
                            : "Nameplate scenario"}
                        </small>
                      </td>
                      <td>
                        {result.energyKWh === null
                          ? "Not entered"
                          : fmt(result.energyKWh, 3)}
                      </td>
                      <td>{money(result.cost)}</td>
                      <td>
                        {result.total === null
                          ? "Incomplete"
                          : money(result.total)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <section className="panel prose hemmed">
        <SectionTitle icon="research">How to study heating</SectionTitle>
        <p>
          Keep recipe, starting temperature and stirring fixed. Change one setup
          detail and record energy and batch temperatures. Check that your pot
          works with the chosen heater.
        </p>
        <ReferenceLink page="manual" fragment="manual-heating">
          Heating study notes →
        </ReferenceLink>
      </section>
    </>
  );
}
