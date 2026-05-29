import { describe, expect, it } from "vitest";
import { addDays, daysBetween, isWeekend, startOfDayUTC } from "./dates";

describe("date helpers", () => {
  it("calculates absolute day differences", () => {
    expect(daysBetween(new Date("2026-05-01T00:00:00Z"), new Date("2026-05-04T00:00:00Z"))).toBe(3);
    expect(daysBetween(new Date("2026-05-04T00:00:00Z"), new Date("2026-05-01T00:00:00Z"))).toBe(3);
  });

  it("detects weekend days", () => {
    expect(isWeekend(new Date("2026-05-30T12:00:00Z"))).toBe(true);
    expect(isWeekend(new Date("2026-05-31T12:00:00Z"))).toBe(true);
    expect(isWeekend(new Date("2026-05-29T12:00:00Z"))).toBe(false);
  });

  it("adds days without mutating the original date", () => {
    const original = new Date("2026-05-29T10:30:00Z");
    const result = addDays(original, 5);

    expect(result.toISOString()).toBe("2026-06-03T10:30:00.000Z");
    expect(original.toISOString()).toBe("2026-05-29T10:30:00.000Z");
  });

  it("returns the UTC start of the provided day", () => {
    expect(startOfDayUTC(new Date("2026-05-29T23:59:59Z")).toISOString()).toBe(
      "2026-05-29T00:00:00.000Z",
    );
  });
});
