import { afterEach, describe, expect, it, vi } from "vitest";
import { recordDate } from "../shared/recordDate";

afterEach(() => vi.unstubAllEnvs());

describe("batch record dates", () => {
  it("retains legacy calendar dates in time zones either side of UTC", () => {
    for (const zone of ["Etc/GMT+6", "Etc/GMT-12"]) {
      vi.stubEnv("TZ", zone);
      expect(recordDate("2026-09-27", "en-US")).toBe("9/27/2026");
    }
  });
  it("displays timestamp instants using the browser's local calendar", () => {
    vi.stubEnv("TZ", "Etc/GMT+6");
    expect(recordDate("2026-09-27T01:00:00Z", "en-US")).toBe("9/26/2026");
  });
  it("marks missing or invalid dates without inventing a creation date", () => {
    for (const value of ["", "unknown", "2026-02-30", "2026-13-01"])
      expect(recordDate(value)).toBe("Date not recorded");
    expect(recordDate("2024-02-29", "en-US")).toBe("2/29/2024");
  });
});
