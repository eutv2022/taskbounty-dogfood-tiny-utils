import { describe, it, expect } from "vitest";
import { daysBetween, isWeekend, addDays, startOfDayUTC } from "./dates";

describe("daysBetween", () => {
  it("calculates days between two dates", () => {
    const date1 = new Date("2024-01-01");
    const date2 = new Date("2024-01-10");
    expect(daysBetween(date1, date2)).toBe(9);
  });

  it("returns absolute value regardless of order", () => {
    const date1 = new Date("2024-01-10");
    const date2 = new Date("2024-01-01");
    expect(daysBetween(date1, date2)).toBe(9);
  });

  it("returns 0 for same date", () => {
    const date = new Date("2024-01-01");
    expect(daysBetween(date, date)).toBe(0);
  });

  it("handles dates with time components", () => {
    const date1 = new Date("2024-01-01T10:30:00");
    const date2 = new Date("2024-01-02T14:45:00");
    expect(daysBetween(date1, date2)).toBe(1);
  });
});

describe("isWeekend", () => {
  it("returns true for Saturday", () => {
    const saturday = new Date("2024-01-06"); // Saturday
    expect(isWeekend(saturday)).toBe(true);
  });

  it("returns true for Sunday", () => {
    const sunday = new Date("2024-01-07"); // Sunday
    expect(isWeekend(sunday)).toBe(true);
  });

  it("returns false for Monday", () => {
    const monday = new Date("2024-01-08"); // Monday
    expect(isWeekend(monday)).toBe(false);
  });

  it("returns false for weekdays", () => {
    const wednesday = new Date("2024-01-10"); // Wednesday
    expect(isWeekend(wednesday)).toBe(false);
  });
});

describe("addDays", () => {
  it("adds positive days to date", () => {
    const start = new Date("2024-01-01");
    const result = addDays(start, 5);
    expect(result.toISOString().split("T")[0]).toBe("2024-01-06");
  });

  it("subtracts days with negative number", () => {
    const start = new Date("2024-01-10");
    const result = addDays(start, -5);
    expect(result.toISOString().split("T")[0]).toBe("2024-01-05");
  });

  it("returns same date when adding 0", () => {
    const start = new Date("2024-01-01");
    const result = addDays(start, 0);
    expect(result.toISOString().split("T")[0]).toBe("2024-01-01");
  });

  it("does not modify original date", () => {
    const start = new Date("2024-01-01");
    const original = start.getTime();
    addDays(start, 5);
    expect(start.getTime()).toBe(original);
  });

  it("handles month boundary", () => {
    const start = new Date("2024-01-30");
    const result = addDays(start, 5);
    expect(result.toISOString().split("T")[0]).toBe("2024-02-04");
  });
});

describe("startOfDayUTC", () => {
  it("returns start of day in UTC", () => {
    const date = new Date("2024-01-15T14:30:45.123Z");
    const result = startOfDayUTC(date);
    expect(result.toISOString()).toBe("2024-01-15T00:00:00.000Z");
  });

  it("handles date already at start of day", () => {
    const date = new Date("2024-01-15T00:00:00.000Z");
    const result = startOfDayUTC(date);
    expect(result.toISOString()).toBe("2024-01-15T00:00:00.000Z");
  });

  it("handles end of day", () => {
    const date = new Date("2024-01-15T23:59:59.999Z");
    const result = startOfDayUTC(date);
    expect(result.toISOString()).toBe("2024-01-15T00:00:00.000Z");
  });
});
