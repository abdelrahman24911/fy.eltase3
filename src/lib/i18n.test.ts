import { describe, expect, it } from "vitest";
import {
  alternateLocalePath,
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
