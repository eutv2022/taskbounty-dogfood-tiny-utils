import { describe, it, expect } from "vitest";
import { slugify, truncate, titleCase, escapeHtml } from "./strings";

describe("slugify", () => {
  it("lowercases and dashifies basic input", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("removes special characters", () => {
    expect(slugify("Hello! World?")).toBe("hello-world");
  });

  it("trims whitespace", () => {
    expect(slugify("  Hello World  ")).toBe("hello-world");
  });

  it("collapses multiple spaces to single dash", () => {
    expect(slugify("Hello    World")).toBe("hello-world");
  });

  it("collapses multiple dashes to single dash", () => {
    expect(slugify("Hello---World")).toBe("hello-world");
  });

  it("removes leading and trailing dashes", () => {
    expect(slugify("-Hello World-")).toBe("hello-world");
  });

  it("handles empty string", () => {
    expect(slugify("")).toBe("");
  });
});

describe("truncate", () => {
  it("truncates long strings", () => {
    expect(truncate("Hello World", 5)).toBe("Hell…");
  });

  it("returns original if shorter than max", () => {
    expect(truncate("Hello", 10)).toBe("Hello");
  });

  it("returns original if equal to max", () => {
    expect(truncate("Hello", 5)).toBe("Hello");
  });

  it("returns empty string for max <= 0", () => {
    expect(truncate("Hello", 0)).toBe("");
    expect(truncate("Hello", -1)).toBe("");
  });

  it("uses custom suffix", () => {
    expect(truncate("Hello World", 8, "...")).toBe("Hello...");
  });

  it("handles suffix longer than max", () => {
    expect(truncate("Hello World", 2, "...")).toBe("...");
  });

  it("accounts for suffix length", () => {
    expect(truncate("Hello World", 6, "...")).toBe("Hel...");
  });
});

describe("titleCase", () => {
  it("capitalizes first letter of each word", () => {
    expect(titleCase("hello world")).toBe("Hello World");
  });

  it("lowercases rest of each word", () => {
    expect(titleCase("hELLO wORLD")).toBe("Hello World");
  });

  it("handles multiple spaces", () => {
    expect(titleCase("hello    world")).toBe("Hello World");
  });

  it("handles empty string", () => {
    expect(titleCase("")).toBe("");
  });

  it("handles single word", () => {
    expect(titleCase("hello")).toBe("Hello");
  });
});

describe("escapeHtml", () => {
  it("escapes ampersand", () => {
    expect(escapeHtml("a & b")).toBe("a &amp; b");
  });

  it("escapes less than", () => {
    expect(escapeHtml("a < b")).toBe("a &lt; b");
  });

  it("escapes greater than", () => {
    expect(escapeHtml("a > b")).toBe("a &gt; b");
  });

  it("escapes double quote", () => {
    expect(escapeHtml('Say "Hello"')).toBe("Say &quot;Hello&quot;");
  });

  it("escapes single quote", () => {
    expect(escapeHtml("It's ok")).toBe("It&#39;s ok");
  });

  it("escapes all special characters together", () => {
    expect(escapeHtml('<div class="test">A&B\'s</div>')).toBe(
      "&lt;div class=&quot;test&quot;&gt;A&amp;B&#39;s&lt;/div&gt;"
    );
  });

  it("handles empty string", () => {
    expect(escapeHtml("")).toBe("");
  });

  it("handles string with no special characters", () => {
    expect(escapeHtml("Hello World")).toBe("Hello World");
  });
});
