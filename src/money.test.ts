import { describe, it, expect } from "vitest";
import { formatCents, platformFeeCents, netPayoutCents, splitEvenly } from "./money";

describe("formatCents", () => {
  it("formats USD by default", () => {
    expect(formatCents(1299)).toBe("$12.99");
  });

  it("formats USD explicitly", () => {
    expect(formatCents(1000, "USD")).toBe("$10.00");
  });

  it("formats EUR", () => {
    expect(formatCents(1550, "EUR")).toBe("€15.50");
  });

  it("formats other currencies with code prefix", () => {
    expect(formatCents(2000, "GBP")).toBe("GBP 20.00");
  });

  it("handles zero cents", () => {
    expect(formatCents(0)).toBe("$0.00");
  });

  it("handles single cent", () => {
    expect(formatCents(1)).toBe("$0.01");
  });

  it("handles large amounts", () => {
    expect(formatCents(1000000)).toBe("$10000.00");
  });
});

describe("platformFeeCents", () => {
  it("calculates fee in basis points", () => {
    expect(platformFeeCents(10000, 250)).toBe(250); // 2.5% of $100
  });

  it("rounds to nearest cent", () => {
    expect(platformFeeCents(10050, 250)).toBe(251); // 2.5% of $100.50
  });

  it("returns 0 for zero gross", () => {
    expect(platformFeeCents(0, 250)).toBe(0);
  });

  it("returns 0 for negative gross", () => {
    expect(platformFeeCents(-1000, 250)).toBe(0);
  });

  it("returns 0 for zero bps", () => {
    expect(platformFeeCents(10000, 0)).toBe(0);
  });

  it("returns 0 for negative bps", () => {
    expect(platformFeeCents(10000, -100)).toBe(0);
  });

  it("handles 100% fee (10000 bps)", () => {
    expect(platformFeeCents(5000, 10000)).toBe(5000);
  });
});

describe("netPayoutCents", () => {
  it("calculates net payout after fee", () => {
    expect(netPayoutCents(10000, 250)).toBe(9750); // $100 - $2.50
  });

  it("returns gross amount when fee is 0", () => {
    expect(netPayoutCents(10000, 0)).toBe(10000);
  });

  it("handles zero gross", () => {
    expect(netPayoutCents(0, 250)).toBe(0);
  });

  it("handles high fee percentage", () => {
    expect(netPayoutCents(10000, 5000)).toBe(5000); // 50% fee
  });
});

describe("splitEvenly", () => {
  it("splits amount evenly when divisible", () => {
    expect(splitEvenly(1000, 4)).toEqual([250, 250, 250, 250]);
  });

  it("distributes remainder to first recipients", () => {
    expect(splitEvenly(1000, 3)).toEqual([334, 333, 333]);
  });

  it("handles single recipient", () => {
    expect(splitEvenly(1000, 1)).toEqual([1000]);
  });

  it("returns empty array for n <= 0", () => {
    expect(splitEvenly(1000, 0)).toEqual([]);
    expect(splitEvenly(1000, -1)).toEqual([]);
  });

  it("handles zero amount", () => {
    expect(splitEvenly(0, 3)).toEqual([0, 0, 0]);
  });

  it("distributes small amounts", () => {
    expect(splitEvenly(5, 3)).toEqual([2, 2, 1]);
  });

  it("handles more recipients than cents", () => {
    expect(splitEvenly(2, 5)).toEqual([1, 1, 0, 0, 0]);
  });
});
