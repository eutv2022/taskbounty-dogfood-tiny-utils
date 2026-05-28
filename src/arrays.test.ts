import { describe, it, expect } from "vitest";
import { chunk, dedupe, groupBy } from "./arrays";

describe("chunk", () => {
  it("splits array into chunks of specified size", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it("returns empty array for size <= 0", () => {
    expect(chunk([1, 2, 3], 0)).toEqual([]);
    expect(chunk([1, 2, 3], -1)).toEqual([]);
  });

  it("handles empty array", () => {
    expect(chunk([], 2)).toEqual([]);
  });

  it("returns single chunk when size >= array length", () => {
    expect(chunk([1, 2, 3], 5)).toEqual([[1, 2, 3]]);
  });
});

describe("dedupe", () => {
  it("removes duplicate values from array", () => {
    expect(dedupe([1, 2, 2, 3, 1, 4])).toEqual([1, 2, 3, 4]);
  });

  it("handles empty array", () => {
    expect(dedupe([])).toEqual([]);
  });

  it("handles array with no duplicates", () => {
    expect(dedupe([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it("works with strings", () => {
    expect(dedupe(["a", "b", "a", "c"])).toEqual(["a", "b", "c"]);
  });
});

describe("groupBy", () => {
  it("groups array elements by key function", () => {
    const data = [
      { type: "fruit", name: "apple" },
      { type: "veggie", name: "carrot" },
      { type: "fruit", name: "banana" },
    ];
    const result = groupBy(data, (x) => x.type);
    expect(result).toEqual({
      fruit: [
        { type: "fruit", name: "apple" },
        { type: "fruit", name: "banana" },
      ],
      veggie: [{ type: "veggie", name: "carrot" }],
    });
  });

  it("handles empty array", () => {
    expect(groupBy([], (x) => x)).toEqual({});
  });

  it("groups numbers by even/odd", () => {
    const result = groupBy([1, 2, 3, 4, 5, 6], (x) => (x % 2 === 0 ? "even" : "odd"));
    expect(result).toEqual({
      odd: [1, 3, 5],
      even: [2, 4, 6],
    });
  });
});
