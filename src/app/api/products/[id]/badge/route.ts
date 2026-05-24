import { NextResponse } from "next/server";
import { products } from "@/data/products";
import { getBadgeResult } from "@/lib/badge-service";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (process.env.NEXT_PUBLIC_FEATURE_POPULAR_BADGE_ENABLED === "false") {
    return NextResponse.json(
      { badge: { type: "popular_low_return", eligible: false, label: null } },
      { status: 200 }
    );
  }

  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(getBadgeResult(product));
}
