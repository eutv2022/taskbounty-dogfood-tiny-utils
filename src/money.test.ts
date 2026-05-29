import { describe, expect, it } from "vitest";
import { formatCents, netPayoutCents, platformFeeCents, splitEvenly } from "./money";

describe("money helpers", () => {
  it("formats cents for USD, EUR, and fallback currency codes", () => {
    expect(formatCents(12345)).toBe("$123.45");
    expect(formatCents(987, "EUR")).toBe("€9.87");
    expect(formatCents(500, "GBP")).toBe("GBP 5.00");
  });

  it("calculates platform fees in basis points and guards invalid inputs", () => {
    expect(platformFeeCents(10_000, 250)).toBe(250);
    expect(platformFeeCents(999, 333)).toBe(33);
    expect(platformFeeCents(0, 250)).toBe(0);
    expect(platformFeeCents(10_000, 0)).toBe(0);
  });

  it("subtracts platform fees from gross payout", () => {
    expect(netPayoutCents(10_000, 250)).toBe(9_750);
  });

  it("splits cents evenly and distributes remainder to early recipients", () => {
    expect(splitEvenly(10, 3)).toEqual([4, 3, 3]);
    expect(splitEvenly(4, 2)).toEqual([2, 2]);
    expect(splitEvenly(10, 0)).toEqual([]);
  });
});
