"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import type { Product } from "@/types";
import { computeBadgeEligibility } from "@/lib/badge-service";

const BADGE_LABEL =
  "Jest to jeden z naszych najpopularniejszych i najrzadziej zwracanych produktów.";

function BadgeSkeleton() {
  return (
    <div
      className="w-full h-[60px] rounded-sm bg-[#F0F0F0] animate-pulse"
      aria-hidden="true"
    />
  );
}

interface PopularLowReturnBadgeProps {
  product: Product;
}

export function PopularLowReturnBadge({ product }: PopularLowReturnBadgeProps) {
  const [state, setState] = useState<"loading" | "eligible" | "hidden">("loading");

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_FEATURE_POPULAR_BADGE_ENABLED === "false") {
      setState("hidden");
      return;
    }
    setState(computeBadgeEligibility(product) ? "eligible" : "hidden");
  }, [product]);

  if (state === "hidden") return null;
  if (state === "loading") return <BadgeSkeleton />;

  return (
    <div
      role="note"
      aria-label={BADGE_LABEL}
      className="flex items-start gap-2.5 bg-[#F5F5F5] px-3.5 py-3 rounded-sm"
    >
      <Heart
        className="h-4 w-4 text-charcoal flex-shrink-0 mt-0.5"
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <p className="text-xs text-charcoal leading-relaxed">{BADGE_LABEL}</p>
    </div>
  );
}
