import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import type { Product } from "@/types";

// Mock the badge service before importing the component
vi.mock("@/lib/badge-service", () => ({
  computeBadgeEligibility: vi.fn(),
}));

import { PopularLowReturnBadge } from "@/components/popular-low-return-badge";
import { computeBadgeEligibility } from "@/lib/badge-service";

const mockProduct: Product = {
  id: "test-1",
  name: "Test Shoe",
  slug: "test-shoe",
  category: "unisex",
  productCategory: "shoes",
  collections: ["all"],
  price: 299,
  colors: [{ name: "Black", hex: "#000", image: "" }],
  sizes: [40, 41],
  description: "",
  features: [],
  materials: "",
  care: "",
  type: "runner",
  material: "mesh",
  rating: 4.7,
  reviewCount: 200,
  tags: [],
  sellerId: "s1",
  images: [],
};

describe("PopularLowReturnBadge", () => {
  beforeEach(() => {
    vi.mocked(computeBadgeEligibility).mockReset();
    vi.unstubAllEnvs();
  });

  it("shows skeleton while eligibility is being computed (initial render)", () => {
    vi.mocked(computeBadgeEligibility).mockReturnValue(true);
    const { container } = render(<PopularLowReturnBadge product={mockProduct} />);
    // Before useEffect fires the skeleton should be visible
    const skeleton = container.querySelector('[aria-hidden="true"]');
    expect(skeleton).not.toBeNull();
  });

  it("renders badge when eligible=true (after effect runs)", async () => {
    vi.mocked(computeBadgeEligibility).mockReturnValue(true);
    await act(async () => {
      render(<PopularLowReturnBadge product={mockProduct} />);
    });
    expect(screen.getByRole("note")).toBeInTheDocument();
    expect(
      screen.getByText(/najpopularniejszych i najrzadziej zwracanych/i)
    ).toBeInTheDocument();
  });

  it("renders nothing when eligible=false", async () => {
    vi.mocked(computeBadgeEligibility).mockReturnValue(false);
    const { container } = await act(async () =>
      render(<PopularLowReturnBadge product={mockProduct} />)
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("has role=note and aria-label with full badge text", async () => {
    vi.mocked(computeBadgeEligibility).mockReturnValue(true);
    await act(async () => {
      render(<PopularLowReturnBadge product={mockProduct} />);
    });
    const note = screen.getByRole("note");
    expect(note).toHaveAttribute(
      "aria-label",
      "Jest to jeden z naszych najpopularniejszych i najrzadziej zwracanych produktów."
    );
  });

  it("renders nothing when feature flag is disabled", async () => {
    vi.stubEnv("NEXT_PUBLIC_FEATURE_POPULAR_BADGE_ENABLED", "false");
    vi.mocked(computeBadgeEligibility).mockReturnValue(true);
    const { container } = await act(async () =>
      render(<PopularLowReturnBadge product={mockProduct} />)
    );
    expect(container).toBeEmptyDOMElement();
  });
});
