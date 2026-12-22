import { describe, expect, it } from "vitest";
import {
  alternateLocalePath,
  formatGiftCount,
  localePath,
  normalizeIndexPath,
} from "@/lib/i18n";

describe("normalizeIndexPath", () => {
  it("collapses English and Arabic index paths to their canonical roots", () => {
    expect(normalizeIndexPath("/index")).toBe("/");
    expect(normalizeIndexPath("/index.html")).toBe("/");
    expect(normalizeIndexPath("/index/")).toBe("/");
    expect(normalizeIndexPath("/ar/index")).toBe("/ar");
    expect(normalizeIndexPath("/ar/index/")).toBe("/ar");
  });

  it("preserves queries, hashes and nested paths", () => {
    expect(normalizeIndexPath("/index?category=boxes-hampers")).toBe(
      "/?category=boxes-hampers",
    );
    expect(normalizeIndexPath("/index.html#top")).toBe("/#top");
    expect(normalizeIndexPath("/ar/index?page=2")).toBe("/ar?page=2");
    expect(normalizeIndexPath("/ar/index/shop")).toBe("/ar/shop");
    expect(normalizeIndexPath("/indexed")).toBe("/indexed");
    expect(normalizeIndexPath("/shop")).toBe("/shop");
  });
});

describe("localePath", () => {
  it("normalizes index paths before prefixing the locale", () => {
    expect(localePath("en", "/index")).toBe("/");
    expect(localePath("ar", "/index")).toBe("/ar");
    expect(localePath("ar", "/index?x=1")).toBe("/ar?x=1");
    expect(localePath("ar", "/ar/index")).toBe("/ar");
    expect(localePath("ar", "/shop")).toBe("/ar/shop");
  });
});

describe("alternateLocalePath", () => {
  it("never emits an /ar/index link", () => {
    expect(alternateLocalePath("en", "/index")).toBe("/ar");
    expect(alternateLocalePath("en", "/")).toBe("/ar");
    expect(alternateLocalePath("ar", "/ar/index")).toBe("/");
    expect(alternateLocalePath("ar", "/ar")).toBe("/");
    expect(alternateLocalePath("ar", "/ar/shop")).toBe("/shop");
    expect(alternateLocalePath("ar", "/ar?x=1")).toBe("/?x=1");
  });
});

describe("formatGiftCount", () => {
  it("uses Egyptian Arabic singular, dual, and plural forms", () => {
    expect(formatGiftCount("ar", 1)).toBe("هدية واحدة");
    expect(formatGiftCount("ar", 2)).toBe("هديتين");
    expect(formatGiftCount("ar", 3)).toBe("3 هدايا");
    expect(formatGiftCount("ar", 10)).toBe("10 هدايا");
    expect(formatGiftCount("ar", 11)).toBe("11 هدية");
  });

  it("keeps English gift counts unchanged", () => {
    expect(formatGiftCount("en", 1)).toBe("1 gift");
    expect(formatGiftCount("en", 2)).toBe("2 gifts");
  });
});
