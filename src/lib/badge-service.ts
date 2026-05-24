import type { Product } from "@/types";
import { products } from "@/data/products";

export interface BadgeThresholds {
  popularityThreshold: number;
  ratingThreshold: number;
  minReviews: number;
}

function getThresholds(): BadgeThresholds {
  return {
    popularityThreshold: parseFloat(
      process.env.NEXT_PUBLIC_BADGE_POPULARITY_THRESHOLD ?? "0.85"
    ),
    ratingThreshold: parseFloat(
      process.env.NEXT_PUBLIC_BADGE_RATING_THRESHOLD ?? "4.5"
    ),
    minReviews: parseInt(
      process.env.NEXT_PUBLIC_BADGE_MIN_REVIEWS ?? "30",
      10
    ),
  };
}

const CACHE_TTL_MS = 60 * 60 * 1000;

const cache = new Map<string, { eligible: boolean; computedAt: number }>();

/**
 * Computes the popularity percentile (0–1) of a product by review count
 * within the given catalog. Higher = more popular.
 */
export function computePopularityPercentile(
  productId: string,
  catalog: Product[]
): number {
  if (catalog.length <= 1) return 0;
  const sorted = [...catalog].sort((a, b) => a.reviewCount - b.reviewCount);
  const idx = sorted.findIndex((p) => p.id === productId);
  if (idx < 0) return 0;
  return idx / (sorted.length - 1);
}

/**
 * Pure eligibility check — no cache, no side effects.
 * Proxies: reviewCount ≈ order volume, rating ≈ inverse return rate.
 */
export function isEligible(
  product: Product,
  catalog: Product[],
  thresholds?: BadgeThresholds
): boolean {
  const t = thresholds ?? getThresholds();
  if (product.reviewCount < t.minReviews) return false;
  if (product.rating < t.ratingThreshold) return false;
  return computePopularityPercentile(product.id, catalog) >= t.popularityThreshold;
}

/** Cached eligibility using the live product catalog. */
export function computeBadgeEligibility(product: Product): boolean {
  const now = Date.now();
  const hit = cache.get(product.id);
  if (hit && now - hit.computedAt < CACHE_TTL_MS) return hit.eligible;

  const eligible = isEligible(product, products, getThresholds());
  cache.set(product.id, { eligible, computedAt: now });
  return eligible;
}

export function clearBadgeCache(): void {
  cache.clear();
}

/** Exposed for testing cache behavior — not part of public API. */
export function getCacheEntry(
  productId: string
): { eligible: boolean; computedAt: number } | undefined {
  return cache.get(productId);
}

export interface BadgeResult {
  badge: {
    type: "popular_low_return";
    eligible: boolean;
    label: string | null;
  };
}

export function getBadgeResult(product: Product): BadgeResult {
  const eligible = computeBadgeEligibility(product);
  return {
    badge: {
      type: "popular_low_return",
      eligible,
      label: eligible
        ? "Jest to jeden z naszych najpopularniejszych i najrzadziej zwracanych produktów."
        : null,
    },
  };
}
