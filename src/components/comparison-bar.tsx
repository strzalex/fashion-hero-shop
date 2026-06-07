"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useComparison } from "./comparison-provider";
import { cn } from "@/lib/utils";

export function ComparisonBar() {
  const { comparisonItems, removeFromComparison, clearComparison, isFull } = useComparison();
  const [limitMsg, setLimitMsg] = useState(false);

  if (comparisonItems.length === 0) return null;

  function handleLimitFlash() {
    if (!isFull) return;
    setLimitMsg(true);
    setTimeout(() => setLimitMsg(false), 2500);
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-charcoal text-white shadow-2xl border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4 flex-wrap">
        <span className="text-[11px] uppercase tracking-wider text-white/60 shrink-0 hidden sm:block">
          Compare
        </span>

        {/* Product slots */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {comparisonItems.map((product) => {
            const img = product.colors[0]?.image;
            const showImg = img?.startsWith("/images/");
            return (
              <div
                key={product.id}
                className="relative flex items-center gap-2 bg-white/10 rounded px-2 py-1.5 shrink-0"
              >
                {showImg && (
                  <Image
                    src={img}
                    alt={product.name}
                    width={32}
                    height={32}
                    className="w-8 h-8 object-cover rounded"
                  />
                )}
                <span className="text-[11px] font-medium max-w-[80px] truncate hidden sm:block">
                  {product.name}
                </span>
                <button
                  onClick={() => removeFromComparison(product.id)}
                  aria-label={`Remove ${product.name} from comparison`}
                  className="text-white/50 hover:text-white transition-colors ml-1 text-sm leading-none"
                >
                  ×
                </button>
              </div>
            );
          })}

          {/* Empty slots */}
          {Array.from({ length: 3 - comparisonItems.length }).map((_, i) => (
            <div
              key={i}
              onClick={handleLimitFlash}
              className={cn(
                "w-20 h-9 border border-dashed border-white/20 rounded text-[10px] text-white/30 flex items-center justify-center shrink-0 hidden sm:flex"
              )}
            >
              + add
            </div>
          ))}
        </div>

        {/* Limit message */}
        {limitMsg && (
          <span className="text-[11px] text-amber-300 shrink-0">
            Max 3 products
          </span>
        )}

        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <button
            onClick={clearComparison}
            className="text-[11px] uppercase tracking-wider text-white/50 hover:text-white transition-colors"
          >
            Clear
          </button>
          <Link
            href="/compare"
            className="bg-white text-charcoal text-[11px] font-medium uppercase tracking-wider px-4 py-2 hover:bg-white/90 transition-colors"
          >
            Compare now ({comparisonItems.length})
          </Link>
        </div>
      </div>
    </div>
  );
}
