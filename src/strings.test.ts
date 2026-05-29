import { describe, expect, it } from "vitest";
import { escapeHtml, slugify, titleCase, truncate } from "./strings";

describe("string helpers", () => {
  it("lowercases and dashifies basic input", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("removes punctuation and collapses repeated separators while slugifying", () => {
    expect(slugify("  Hello,   Tiny---Utils!!  ")).toBe("hello-tiny-utils");
  });

  it("truncates long strings with the default suffix", () => {
    expect(truncate("abcdef", 4)).toBe("abc…");
  });

  it("returns the original string when no truncation is needed", () => {
    expect(truncate("abc", 4)).toBe("abc");
  });

  it("returns an empty string for non-positive truncation lengths", () => {
    expect(truncate("abc", 0)).toBe("");
  });

  it("converts words to title case", () => {
    expect(titleCase("hELLO tiny UTILS")).toBe("Hello Tiny Utils");
  });

  it("escapes HTML-sensitive characters", () => {
    expect(escapeHtml(`<a href="x">Tom & 'Jerry'</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;Tom &amp; &#39;Jerry&#39;&lt;/a&gt;",
    );
  });
});
