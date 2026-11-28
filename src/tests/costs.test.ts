import { describe, it, expect } from "vitest";
import {
  defaultCostSettings,
  changeCostCurrency,
  newHeatingSetup,
  costInventory,
  costStudy,
  updateMaterialPrice,
  setupBudget,
  heatingCost,
  heatingEnergy,
  cycleOnMinutes,
  cyclePreview,
  KWH_PER_THERM,
} from "../domain/costs";
import { calculate } from "../domain/model";
import {
  defaultRecipe,
  freshWorkspace,
  workspaceSchema,
} from "../domain/schema";
import { serializeBackup, parseBackup } from "../domain/storage";
import { preferencesSchema, defaultPreferences } from "../domain/preferences";
describe("cost and resource accounting", () => {
  it("keeps imported prices at the dictionary boundary editable and exportable", () => {
    const ws = freshWorkspace();
    const recorded = Object.fromEntries(
      Array.from({ length: 100 }, (_, i) => [`recorded-${i}`, i]),
    );
    ws.costs.prices = recorded;
    const imported = parseBackup(serializeBackup(ws));
    imported.costs.prices = updateMaterialPrice(
      imported.costs.prices,
      "oil:olive",
      5,
    );
    expect(parseBackup(serializeBackup(imported)).costs.prices).toEqual({
      ...recorded,
      "oil:olive": 5,
    });
    imported.costs.prices = updateMaterialPrice(
      imported.costs.prices,
      "oil:olive",
      null,
    );
    expect(parseBackup(serializeBackup(imported)).costs.prices).toEqual(
      recorded,
    );
    expect(ws.costs.prices).toEqual(recorded);
    expect(
      workspaceSchema.safeParse({
        ...ws,
        costs: { ...ws.costs, prices: { ...recorded, extra: 1 } },
      }).success,
    ).toBe(false);
  });
  it("exports original metered units and an explicitly named kWh result", () => {
    const settings = defaultCostSettings();
    settings.gasRate = 1.5;
    settings.setups = [{ ...newHeatingSetup("gas", "gas"), energy: 1 }];
    const report = JSON.parse(
      JSON.stringify(
        costStudy(
          calculate(defaultRecipe),
          settings,
          "2026-10-20T12:00:00.000Z",
        ),
      ),
    );
    expect(report.heating[0].setup.energy).toBe(1);
    expect(report.heating[0].setup.energyUnit).toBe("therm");
    expect(report.heating[0].energyKWh).toBeCloseTo(KWH_PER_THERM);
    expect(report.heating[0].cost).toBeCloseTo(1.5);
    expect(report.heating[0]).not.toHaveProperty("energy");
    expect(report.recordedAt).toBe("2026-10-20T12:00:00.000Z");
  });
  it("compares bath-water overrides without double counting the shared allowance", () => {
    const settings = defaultCostSettings();
    settings.prices = { "oil:olive": 0, lye: 0 };
    settings.cleaningLitres = 0;
    settings.bathLitres = 2;
    settings.waterRate = 1;
    settings.electricityRate = 0;
    const calc = calculate({
      ...defaultRecipe,
      oils: [{ id: "olive", grams: 1000, sap: null }],
    });
    const setup = {
      ...settings.setups[0],
      basis: "metered" as const,
      energy: 0,
      bathLitres: 5,
    };
    expect(setupBudget(calc, settings, setup).total).toBeCloseTo(
      calc.water / 1000 + 5,
    );
    expect(
      setupBudget(calc, settings, { ...setup, bathLitres: 0 }).total,
    ).toBeCloseTo(calc.water / 1000);
    expect(
      setupBudget(calc, settings, { ...setup, bathLitres: null }).total,
    ).toBeCloseTo(calc.water / 1000 + 2);
  });
  it("starts with the dated U.S. commercial average and one electric setup", () => {
    const settings = defaultCostSettings();
    expect(settings.currency).toBe("USD");
    expect(settings.electricityRegion).toBe("US");
    expect(settings.electricityPreset).toBe("commercial");
    expect(settings.electricityRate).toBe(0.1407);
    expect(settings.setups.map((setup) => setup.watts)).toEqual([1500]);
    expect(
      settings.setups.every((setup) => heatingEnergy(setup) === null),
    ).toBe(true);
  });
  it("clears an active USD preset across currency changes and preserves custom zero rates", () => {
    const settings = defaultCostSettings();
    const setup = { ...settings.setups[0], minutes: 45, duty: 50 };
    expect(heatingCost(setup, settings).cost).toBeGreaterThan(0);
    expect(changeCostCurrency(settings, "")).toBe(settings);
    const euros = changeCostCurrency(settings, " EUR ");
    expect(euros.currency).toBe("EUR");
    expect(euros.electricityPreset).toBe("custom");
    expect(heatingCost(setup, euros)).toMatchObject({
      energyKWh: 0.5625,
      cost: null,
    });
    expect(changeCostCurrency(euros, "USD").electricityRate).toBeNull();
    expect(
      changeCostCurrency({ ...euros, electricityRate: 0 }, "USD")
        .electricityRate,
    ).toBe(0);
    expect(settings.electricityRate).toBe(0.1407);
  });
  it("imports retired electricity presets as custom rates without changing their amounts", () => {
    const workspace = freshWorkspace();
    for (const [electricityPreset, electricityRate] of [
      ["mo-commercial-2026-ytd", 0.1056],
      ["mo-residential-2026-ytd", 0.1345],
    ] as const) {
      const imported = parseBackup(
        JSON.stringify({
          ...workspace,
          costs: {
            ...workspace.costs,
            electricityRegion: undefined,
            electricityPreset,
            electricityRate,
          },
        }),
      );
      expect(imported.costs).toMatchObject({
        electricityRegion: "US",
        electricityPreset: "custom",
        electricityRate,
      });
    }
  });
  it("round-trips a state selection and rejects unknown regions", () => {
    const workspace = freshWorkspace();
    workspace.costs.electricityRegion = "CA";
    workspace.costs.electricityPreset = "residential";
    workspace.costs.electricityRate = 0.3235;
    expect(parseBackup(serializeBackup(workspace)).costs).toEqual(
      workspace.costs,
    );
    expect(
      workspaceSchema.safeParse({
        ...workspace,
        costs: { ...workspace.costs, electricityRegion: "toString" },
      }).success,
    ).toBe(false);
  });
  it("uses purchased NaOH and excludes carrier water double billing", () => {
    const settings = defaultCostSettings();
    settings.prices = { lye: 10, lactate: 20 };
    settings.waterRate = 2;
    settings.cleaningLitres = 3;
    settings.bathLitres = 0;
    const calc = calculate({ ...defaultRecipe, lactate: 50 });
    const report = costInventory(calc, settings);
    expect(report.addedLyeWaterLitres).toBeCloseTo(calc.water / 1000);
    expect(report.rows.find((r) => r.key === "lye")!.cost).toBeCloseTo(
      (calc.lye / 1000) * 10,
    );
    expect(report.rows.find((r) => r.key === "lactate")!.cost).toBe(1);
    expect(report.litres).toBeCloseTo(calc.water / 1000 + 3);
    expect(report.waterCost).toBeCloseTo((calc.water / 1000 + 3) * 2);
    expect(report.missing).toContain("Olive oil");
  });
  it("keeps unknown and zero distinct; groups repeated oils", () => {
    const s = defaultCostSettings();
    const c = calculate({
      ...defaultRecipe,
      oils: [
        { id: "olive", grams: 100, sap: null },
        { id: "olive", grams: 200, sap: null },
      ],
    });
    let report = costInventory(c, s);
    expect(report.rows[0].kg).toBeCloseTo(0.3);
    expect(report.rows[0].cost).toBeNull();
    s.prices = { "oil:olive": 0, lye: 0 };
    s.waterRate = 0;
    s.cleaningLitres = 0;
    s.bathLitres = 0;
    report = costInventory(c, s);
    expect(report.subtotal).toBe(0);
    expect(report.missing).toEqual([]);
  });
  it("prices measured and nameplate energy on the correct input basis", () => {
    const s = defaultCostSettings();
    s.electricityRate = 0.2;
    s.gasRate = 1.5;
    const electric = {
      ...s.setups[0],
      basis: "rated" as const,
      watts: 1500,
      minutes: 120,
      duty: 50,
    };
    expect(heatingEnergy(electric)).toBe(1.5);
    expect(heatingCost(electric, s).cost).toBeCloseTo(0.3);
    const gas = { ...newHeatingSetup("gas", "gas"), energy: 2 };
    expect(heatingEnergy(gas)).toBeCloseTo(2 * KWH_PER_THERM);
    expect(heatingCost(gas, s).cost).toBe(3);
    expect(heatingEnergy(s.setups[0])).toBeNull();
    expect(heatingEnergy({ ...electric, duty: null })).toBeNull();
  });
  it("counts complete and partial on/off cycles without averaging away phase", () => {
    expect(cycleOnMinutes(23, 10, 30, true)).toBeCloseTo(9);
    expect(cycleOnMinutes(23, 10, 30, false)).toBeCloseTo(6);
    expect(cycleOnMinutes(23, 10, 0, true)).toBe(0);
    expect(cycleOnMinutes(23, 10, 100, false)).toBe(23);
    const setup = {
      ...defaultCostSettings().setups[0],
      dutyMode: "cycle" as const,
      watts: 1500,
      minutes: 23,
      duty: 30,
      cycleMinutes: 10,
    };
    expect(heatingEnergy(setup)).toBeCloseTo(0.225);
    expect(heatingEnergy({ ...setup, cycleStartsOn: false })).toBeCloseTo(0.15);
    expect(
      cyclePreview(setup).reduce((sum, segment) => sum + segment.minutes, 0),
    ).toBeCloseTo(23);
    expect(heatingEnergy({ ...setup, cycleMinutes: null })).toBeNull();
    expect(heatingEnergy({ ...setup, cycleMinutes: 0 })).toBeNull();
  });
  it("rejects invalid cycle inputs without hanging the preview", () => {
    const setup = {
      ...defaultCostSettings().setups[0],
      minutes: 23,
      cycleMinutes: 10,
      duty: 30,
    };
    for (const [duration, period, duty] of [
      [NaN, 10, 30],
      [Infinity, 10, 30],
      [-1, 10, 30],
      [23, NaN, 30],
      [23, Infinity, 30],
      [23, 0, 30],
      [23, -1, 30],
      [23, 10, NaN],
      [23, 10, Infinity],
      [23, 10, -1],
      [23, 10, 101],
    ]) {
      expect(() => cycleOnMinutes(duration, period, duty, true)).toThrow(
        RangeError,
      );
      expect(
        cyclePreview({
          ...setup,
          minutes: duration,
          cycleMinutes: period,
          duty,
        }),
      ).toEqual([]);
    }
    for (const duty of [0, 100]) {
      const segments = cyclePreview({ ...setup, minutes: 1e9, duty });
      expect(segments).toHaveLength(3);
      expect(segments.every((s) => s.on === (duty === 100))).toBe(true);
      expect(segments.reduce((sum, s) => sum + s.minutes, 0)).toBe(30);
    }
    expect(cyclePreview({ ...setup, minutes: 0 })).toEqual([]);
    expect(cyclePreview({ ...setup, cycleMinutes: 1.5e-9, duty: 50 })).toEqual(
      [],
    );
  });
  it("round trips costs and validates imports without erasing prior workspaces", () => {
    const ws = freshWorkspace();
    ws.costs.setups[0].energy = 1.2;
    expect(parseBackup(serializeBackup(ws)).costs).toEqual(ws.costs);
    const legacy = structuredClone(ws);
    const oldSetup = legacy.costs.setups[0] as Record<string, unknown>;
    delete oldSetup.dutyMode;
    delete oldSetup.cycleMinutes;
    delete oldSetup.cycleStartsOn;
    expect(workspaceSchema.parse(legacy).costs.setups[0].dutyMode).toBe(
      "average",
    );
    expect(
      workspaceSchema.safeParse({
        ...ws,
        costs: {
          ...ws.costs,
          setups: [{ ...ws.costs.setups[0], cycleMinutes: 0 }],
        },
      }).success,
    ).toBe(false);
    const { costs: _, ...prior } = ws;
    expect(workspaceSchema.parse(prior).costs).toEqual(defaultCostSettings());
    expect(
      workspaceSchema.safeParse({
        ...ws,
        costs: { ...ws.costs, electricityRate: -1 },
      }).success,
    ).toBe(false);
    expect(
      workspaceSchema.safeParse({
        ...ws,
        costs: {
          ...ws.costs,
          setups: [ws.costs.setups[0], ws.costs.setups[0]],
        },
      }).success,
    ).toBe(false);
  });
  it("retains existing motion intent and validates the three choices", () => {
    expect(
      preferencesSchema.parse({ ...defaultPreferences, reduceMotion: true })
        .reduceMotion,
    ).toBe("enabled");
    expect(
      preferencesSchema.parse({ ...defaultPreferences, reduceMotion: false })
        .reduceMotion,
    ).toBe("auto");
    for (const reduceMotion of ["auto", "enabled", "disabled"])
      expect(
        preferencesSchema.parse({ ...defaultPreferences, reduceMotion })
          .reduceMotion,
      ).toBe(reduceMotion);
  });
});
