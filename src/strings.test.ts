import { describe, it, expect } from "vitest";
import { slugify } from "./strings";
describe("slugify", () => {
  it("lowercases and dashifies basic input", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });
});
