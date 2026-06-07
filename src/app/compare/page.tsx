"use client";

import Link from "next/link";
import Image from "next/image";
import { useComparison } from "@/components/comparison-provider";
import { getSellerById } from "@/data/sellers";

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-[11px] text-warm-gray">
      {"★".repeat(Math.round(rating))}{"☆".repeat(5 - Math.round(rating))} {rating.toFixed(1)}
    </span>
  );
}

const rows = [
  { label: "Image", key: "image" },
  { label: "Name", key: "name" },
  { label: "Price", key: "price" },
  { label: "Seller", key: "seller" },
  { label: "Category", key: "category" },
  { label: "Collection", key: "collection" },
  { label: "Rating", key: "rating" },
  { label: "Description", key: "description" },
  { label: "Features", key: "features" },
  { label: "Material", key: "material" },
  { label: "", key: "cta" },
] as const;

type RowKey = (typeof rows)[number]["key"];

export default function ComparePage() {
  const { comparisonItems, removeFromComparison, clearComparison } = useComparison();

  if (comparisonItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-warm-gray text-sm uppercase tracking-wider">No products selected for comparison</p>
        <Link href="/" className="btn-cta px-6 py-3 text-xs">
          Browse products
        </Link>
      </div>
    );
  }

  function renderCell(key: RowKey, index: number) {
    const product = comparisonItems[index];
    if (!product) {
      return <div className="text-white/20 text-[11px] text-center">—</div>;
    }
    const seller = getSellerById(product.sellerId);
    const img = product.colors[0]?.image;
    const showImg = img?.startsWith("/images/");

    switch (key) {
      case "image":
        return (
          <div className="relative w-full aspect-square bg-cream overflow-hidden">
            {showImg ? (
              <Image src={img} alt={product.name} fill className="object-cover" />
            ) : (
              <div
                className="w-full h-full"
                style={{
                  background: `radial-gradient(ellipse at 50% 60%, ${product.colors[0]?.hex}33 0%, #ece9e2 70%)`,
                }}
              />
            )}
            <button
              onClick={() => removeFromComparison(product.id)}
              aria-label="Remove from comparison"
              className="absolute top-2 right-2 w-6 h-6 bg-white/90 rounded-full text-charcoal text-sm flex items-center justify-center hover:bg-white shadow-sm"
            >
              ×
            </button>
          </div>
        );
      case "name":
        return (
          <p className="text-[13px] font-medium uppercase tracking-wider text-center">
            {product.name}
          </p>
        );
      case "price":
        return (
          <div className="flex items-center justify-center gap-2">
            <span className="text-[15px] font-medium">{product.price} zł</span>
            {product.originalPrice && (
              <span className="text-xs text-warm-gray line-through">{product.originalPrice} zł</span>
            )}
          </div>
        );
      case "seller":
        return seller ? (
          <p className="text-[12px] text-warm-gray text-center">
            {seller.name}
            {seller.rating >= 4.5 && (
              <span className="ml-1 text-[9px] bg-charcoal/10 text-charcoal/70 px-1 py-0.5 rounded uppercase tracking-wide">
                Pro
              </span>
            )}
          </p>
        ) : (
          <span className="text-warm-gray/40 text-[11px]">—</span>
        );
      case "category":
        return (
          <p className="text-[12px] text-warm-gray text-center capitalize">
            {product.productCategory} · {product.category}
          </p>
        );
      case "collection":
        return (
          <p className="text-[11px] text-warm-gray/70 text-center">
            {product.collections.filter((c) => c !== "all").slice(0, 2).join(", ")}
          </p>
        );
      case "rating":
        return (
          <div className="flex flex-col items-center gap-0.5">
            <StarRating rating={product.rating} />
            <span className="text-[10px] text-warm-gray/60">{product.reviewCount} reviews</span>
          </div>
        );
      case "description":
        return (
          <p className="text-[12px] text-warm-gray leading-relaxed text-center line-clamp-4">
            {product.description}
          </p>
        );
      case "features":
        return (
          <ul className="text-[11px] text-warm-gray space-y-1">
            {product.features.slice(0, 4).map((f, i) => (
              <li key={i} className="flex items-start gap-1">
                <span className="mt-0.5 shrink-0">·</span>
                {f}
              </li>
            ))}
          </ul>
        );
      case "material":
        return (
          <p className="text-[11px] text-warm-gray text-center capitalize">{product.material}</p>
        );
      case "cta":
        return (
          <Link
            href={`/products/${product.slug}`}
            className="block text-center text-[11px] font-medium uppercase tracking-wider underline underline-offset-4 hover:text-warm-gray transition-colors"
          >
            View product
          </Link>
        );
    }
  }

  const slots = [0, 1, 2];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 pb-32">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-[13px] font-medium uppercase tracking-[1px]">
          Compare Products
        </h1>
        <button
          onClick={clearComparison}
          className="text-[11px] uppercase tracking-wider text-warm-gray hover:text-charcoal transition-colors"
        >
          Clear all
        </button>
      </div>

      {/* Comparison table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <colgroup>
            <col className="w-[140px]" />
            {slots.map((i) => (
              <col key={i} className="w-1/3" />
            ))}
          </colgroup>
          <tbody>
            {rows.map(({ label, key }) => (
              <tr key={key} className="border-b border-charcoal/10 last:border-0">
                {/* Row label */}
                <td className="py-4 pr-4 text-[11px] uppercase tracking-wider text-warm-gray/60 align-top shrink-0">
                  {label}
                </td>
                {/* Product cells */}
                {slots.map((i) => (
                  <td key={i} className="py-4 px-3 align-top">
                    {renderCell(key, i)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
