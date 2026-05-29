import { describe, expect, it } from "vitest";
import { chunk, dedupe, groupBy } from "./arrays";

describe("array helpers", () => {
  it("splits arrays into fixed-size chunks and keeps a short tail", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it("returns an empty array for non-positive chunk sizes", () => {
    expect(chunk([1, 2, 3], 0)).toEqual([]);
    expect(chunk([1, 2, 3], -1)).toEqual([]);
  });

  it("deduplicates values while preserving first-seen order", () => {
    expect(dedupe(["ts", "js", "ts", "go", "js"])).toEqual(["ts", "js", "go"]);
  });

  it("groups items by the key returned from the callback", () => {
    const grouped = groupBy(
      [
        { type: "fruit", name: "apple" },
        { type: "veg", name: "carrot" },
        { type: "fruit", name: "pear" },
      ],
      (item) => item.type,
    );

    expect(grouped).toEqual({
      fruit: [
        { type: "fruit", name: "apple" },
        { type: "fruit", name: "pear" },
      ],
      veg: [{ type: "veg", name: "carrot" }],
    });
  });
});
