import { describe, expect, it } from "vitest";
import { matchesCatalogSearch, normalizeSearchText } from "@/lib/catalog-search";
import type { ProductSummary } from "@/lib/types";

const product = {
  slug: "stitch-teddy",
  name: "Stitch Teddy",
  short_description: "Soft blue plush toy",
  description: "A soft blue plush made for hugs",
  categories: [
    {
      id: "category-stitch",
      name: "Stitch",
      slug: "stitch",
      description: "Soft and funny Stitch favourites.",
    },
  ],
  tags: [],
} as unknown as ProductSummary;

describe("normalizeSearchText", () => {
  it("normalizes Arabic diacritics, letter variants, and spacing", () => {
    expect(normalizeSearchText("  سِتِّيْتَش  ")).toBe("ستيتش");
    expect(normalizeSearchText("أحمد إسلام آية")).toBe("احمد اسلام ايه");
    expect(normalizeSearchText("هدى")).toBe("هدي");
    expect(normalizeSearchText("  Gift   Box  ")).toBe("gift box");
  });
});

describe("matchesCatalogSearch", () => {
  it("matches Arabic localized names, descriptions, and categories", () => {
    expect(matchesCatalogSearch("ar", product, "ستيتش")).toBe(true);
    expect(matchesCatalogSearch("ar", product, "دبدوب")).toBe(true);
    expect(matchesCatalogSearch("ar", product, "مفضلات")).toBe(true);
  });

  it("keeps English search and English category descriptions working", () => {
    expect(matchesCatalogSearch("en", product, "Stitch Teddy")).toBe(true);
    expect(matchesCatalogSearch("en", product, "funny")).toBe(true);
    expect(matchesCatalogSearch("en", product, "plush")).toBe(true);
    expect(matchesCatalogSearch("en", product, "birthday")).toBe(false);
  });

  it("treats an empty query as matching everything", () => {
    expect(matchesCatalogSearch("ar", product, "   ")).toBe(true);
  });
});
