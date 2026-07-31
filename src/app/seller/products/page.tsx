"use client";

import { useState } from "react";
import { products as allProducts } from "@/data/products";

const SELLER_ID = "s1"; // mock: current seller is UrbanEdge

export default function SellerProductsPage() {
  const myProducts = allProducts.filter((p) => p.sellerId === SELLER_ID);
  const [search, setSearch] = useState("");

  const filtered = myProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <input
          type="text"
          placeholder="Szukaj produktu…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-white border border-black/10 rounded-xl px-3 py-2 text-[13px] outline-none focus:border-charcoal transition-colors"
        />
        <button className="btn-cta text-[11px] whitespace-nowrap px-4 py-2">
          + Dodaj produkt
        </button>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-warm-gray text-[13px]">Brak produktów.</div>
      )}

      <div className="space-y-2">
        {filtered.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-cream-light flex-shrink-0 overflow-hidden">
              {p.images[0] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-charcoal m-0 truncate">{p.name}</p>
              <p className="text-[12px] text-warm-gray m-0 mt-0.5">
                {p.price} zł · {p.colors.length} kolor{p.colors.length > 1 ? "y" : ""} · {p.sizes.length} rozmiarów
              </p>
              {p.badge && (
                <span className="inline-block mt-1 text-[10px] uppercase tracking-wide font-semibold px-1.5 py-0.5 bg-charcoal text-white rounded-md">
                  {p.badge}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-[12px] font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                Aktywny
              </span>
              <button className="text-[12px] text-warm-gray underline hover:text-charcoal">Edytuj</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
