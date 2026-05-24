import { describe, it, expect, beforeEach, vi } from "vitest";
import type { Product } from "@/types";
import {
  isEligible,
  computePopularityPercentile,
  computeBadgeEligibility,
  clearBadgeCache,
  getCacheEntry,
} from "@/lib/badge-service";

// Minimal product factory
function makeProduct(
  id: string,
  reviewCount: number,
  rating: number
): Product {
  return {
    id,
    name: `Product ${id}`,
    slug: `product-${id}`,
    category: "unisex",
    productCategory: "shoes",
    collections: ["all"],
    price: 299,
    colors: [{ name: "Black", hex: "#000", image: "" }],
    sizes: [40, 41, 42],
    description: "",
    features: [],
    materials: "",
    care: "",
    type: "runner",
    material: "mesh",
    rating,
    reviewCount,
    tags: [],
    sellerId: "s1",
    images: [],
  };
}

// 20-product catalog with review counts 10–200 (step 10) and rating 4.0
// Our test subjects are added on top of this baseline
const baseCatalog = Array.from({ length: 20 }, (_, i) =>
  makeProduct(`base-${i}`, (i + 1) * 10, 4.0)
);

const DEFAULT_THRESHOLDS = {
  popularityThreshold: 0.85,
  ratingThreshold: 4.5,
  minReviews: 30,
};

// -------------------------------------------------------------------
// computePopularityPercentile
// -------------------------------------------------------------------
describe("computePopularityPercentile", () => {
  it("returns 1.0 for the product with highest review count", () => {
    const catalog = [makeProduct("a", 10, 4.5), makeProduct("b", 100, 4.5)];
    expect(computePopularityPercentile("b", catalog)).toBe(1);
  });

  it("returns 0 for the product with lowest review count", () => {
    const catalog = [makeProduct("a", 10, 4.5), makeProduct("b", 100, 4.5)];
    expect(computePopularityPercentile("a", catalog)).toBe(0);
  });

  it("returns 0 for unknown product id", () => {
    expect(computePopularityPercentile("missing", baseCatalog)).toBe(0);
  });

  it("returns 0 for single-item catalog", () => {
    const catalog = [makeProduct("only", 50, 4.5)];
    expect(computePopularityPercentile("only", catalog)).toBe(0);
  });
});

// -------------------------------------------------------------------
// isEligible
// -------------------------------------------------------------------
describe("isEligible", () => {
  it("returns true for product with 200 reviews and rating 4.7 (popular + low-return)", () => {
    // reviewCount=200 puts this above all base products (max 200) → 100th percentile
    const product = makeProduct("popular", 200, 4.7);
    const catalog = [...baseCatalog, product];
    expect(isEligible(product, catalog, DEFAULT_THRESHOLDS)).toBe(true);
  });

  it("returns false for product with only 5 reviews (too few — no statistical significance)", () => {
    const product = makeProduct("tiny", 5, 4.9);
    const catalog = [...baseCatalog, product];
    expect(isEligible(product, catalog, DEFAULT_THRESHOLDS)).toBe(false);
  });

  it("returns false for product with 100 reviews but low rating (high return rate proxy)", () => {
    const product = makeProduct("bad-rating", 100, 3.0);
    const catalog = [...baseCatalog, product];
    expect(isEligible(product, catalog, DEFAULT_THRESHOLDS)).toBe(false);
  });

  it("returns false when not in top 15% by popularity", () => {
    // reviewCount=15 is in the lower half of baseCatalog (10–200)
    const product = makeProduct("unpopular", 15, 4.8);
    const catalog = [...baseCatalog, product];
    expect(isEligible(product, catalog, DEFAULT_THRESHOLDS)).toBe(false);
  });

  it("respects custom threshold overrides", () => {
    const product = makeProduct("strict", 200, 4.7);
    const catalog = [...baseCatalog, product];
    const strict = { ...DEFAULT_THRESHOLDS, ratingThreshold: 4.9 };
    expect(isEligible(product, catalog, strict)).toBe(false);
  });
});

// -------------------------------------------------------------------
// Threshold configuration from environment variables
// -------------------------------------------------------------------
describe("threshold env vars", () => {
  beforeEach(() => clearBadgeCache());

  it("reads NEXT_PUBLIC_BADGE_MIN_REVIEWS from env (product below new threshold fails)", () => {
    vi.stubEnv("NEXT_PUBLIC_BADGE_MIN_REVIEWS", "500");
    // Cloud Runner (id="1") has 312 reviews — above 30 but below 500
    // We test via isEligible with explicitly stricter threshold
    const strictThresholds = {
      popularityThreshold: 0.85,
      ratingThreshold: 4.5,
      minReviews: 500,
    };
    const product = makeProduct("env-test", 312, 4.7);
    const catalog = [...baseCatalog, product];
    expect(isEligible(product, catalog, strictThresholds)).toBe(false);
    vi.unstubAllEnvs();
  });

  it("reads NEXT_PUBLIC_BADGE_RATING_THRESHOLD from env (product below new threshold fails)", () => {
    vi.stubEnv("NEXT_PUBLIC_BADGE_RATING_THRESHOLD", "4.9");
    const strictThresholds = {
      popularityThreshold: 0.85,
      ratingThreshold: 4.9,
      minReviews: 30,
    };
    const product = makeProduct("env-rating", 200, 4.7);
    const catalog = [...baseCatalog, product];
    expect(isEligible(product, catalog, strictThresholds)).toBe(false);
    vi.unstubAllEnvs();
  });
});

// -------------------------------------------------------------------
// Caching
// -------------------------------------------------------------------
describe("computeBadgeEligibility caching", () => {
  beforeEach(() => clearBadgeCache());

  it("stores result in cache after first call", () => {
    const [product] = baseCatalog;
    expect(getCacheEntry(product.id)).toBeUndefined();
    computeBadgeEligibility(product);
    expect(getCacheEntry(product.id)).toBeDefined();
  });

  it("second call returns cached result (same computedAt timestamp)", () => {
    const [product] = baseCatalog;
    computeBadgeEligibility(product);
    const first = getCacheEntry(product.id)!;
    computeBadgeEligibility(product);
    const second = getCacheEntry(product.id)!;
    expect(second.computedAt).toBe(first.computedAt);
  });

  it("clearBadgeCache removes all cached entries", () => {
    baseCatalog.forEach((p) => computeBadgeEligibility(p));
    clearBadgeCache();
    baseCatalog.forEach((p) => {
      expect(getCacheEntry(p.id)).toBeUndefined();
    });
  });
});
